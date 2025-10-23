import { Router } from 'express';
import { z } from 'zod';
import { jobStore } from '../core/JobStore.js';
import { resultCache } from '../core/ResultCache.js';

export const tasks = Router();

const CompleteBody = z.object({
  counts: z.record(z.string(), z.number().int().nonnegative()),
});

tasks.get('/next', async (req, res) => {
  const chunks = req.app.locals.chunks;

  const workerId = String(req.query.workerId ?? 'unknown');
  for (const job of jobStore.getAllJobs()) {
    if (job.status !== 'active') continue;

    const idx = jobStore.leaseNextChunk(job, workerId);

    if (idx !== null && idx !== undefined) {
      return res.json({ jobId: job.id, chunkIndex: idx, words: job.words, chunk: chunks[idx] });
    }
  }
  return res.status(204).end();
});

tasks.post('/:jobId/:chunkIndex/complete', async (req, res, next) => {
  try {
    const job = jobStore.getJob(req.params.jobId);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    const chunkIndex = Number(req.params.chunkIndex);
    if (!Number.isInteger(chunkIndex) || chunkIndex < 0) {
      return res.status(400).json({ error: 'Invalid chunkIndex' });
    }

    const parsed = CompleteBody.safeParse(req.body);
    if (!parsed.success)
      return res.status(400).json({ error: 'Invalid payload', issues: parsed.error.issues });

    if (job.completed.has(chunkIndex)) return res.json({ ok: true, idempotent: true });

    // Aggregate only requested words
    for (const [w, n] of Object.entries(parsed.data.counts)) {
      if (!job.words.includes(w)) continue;
      job.counts[w] = (job.counts[w] ?? 0) + Number(n);
    }

    job.completed.add(chunkIndex);
    jobStore.releaseLease(job, chunkIndex);

    const processed = job.completed.size;
    const total = job.totalChunks;
    const percentage = total ? Math.floor((processed * 100) / total) : 0;
    for (const sse of job.sseClients) {
      sse.write(
        `event: progress\ndata:${JSON.stringify({
          processed,
          total,
          percentage,
          status: job.status,
        })}\n\n`,
      );
    }

    if (processed === total) {
      // Merge prefill + computed, write caches, mark done, notify
      const finalCounts = resultCache.merge(job.prefill, job.counts);
      for (const [w, c] of Object.entries(finalCounts)) resultCache.setWord(w, c);
      resultCache.setSet(job.originalWords, finalCounts);

      job.counts = finalCounts;
      jobStore.finish(job);

      for (const sse of job.sseClients) {
        sse.write(`event: done\ndata:${JSON.stringify({ counts: finalCounts })}\n\n`);
        sse.end();
      }
      job.sseClients.clear();
    }

    return res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});
