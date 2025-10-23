import { Router, Response } from 'express';
import { CreateJobSchema } from '@drac/common';
import { jobStore } from '../core/JobStore.js';
import { userAuth } from '../core/Auth.js';
import { getChunks } from '../middlewares/preloadChunks.js';
import { v4 as uuid } from 'uuid';
import { resultCache } from '../core/ResultCache.js';
import { logger } from '../core/Logger.js';

export const jobs = Router();

/**
 * POST /api/jobs
 * Create a new counting job for the provided words.
 * - Normalizes and sorts words
 * - Returns cached result if available
 * - Otherwise creates a job and returns jobId + totalChunks
 */
jobs.post('/', userAuth, async (req, res, next) => {
  try {
    const parsed = CreateJobSchema.parse(req.body);
    const words = parsed.words;

    // Split into known vs unknown (per-word cache)
    const { known, unknown } = resultCache.splitKnown(words);

    if (unknown.length === 0) {
      // All words already known individually → answer immediately
      return res.json({ jobId: null, cached: true, counts: known });
    }

    const chunks = req.app.locals.chunks;

    // Create a job only for the missing words
    const jobId = uuid();
    const job = jobStore.createJob(jobId, unknown, words, chunks.length);
    job.prefill = known; // remember pre-known counts for final merge

    logger.info(`jobId: ${jobId}`);

    return res.json({ jobId, totalChunks: chunks.length });
  } catch (e) {
    next(e);
  }
});

/**
 * GET /api/jobs/:jobId/stream
 * Server-Sent Events stream for live progress updates.
 * Emits:
 *   - event: progress  data: { processed, total, percentage }
 *   - event: done      data: { counts }
 */
jobs.get('/:jobId/stream', userAuth, (req, res) => {
  const job = jobStore.getJob(req.params.jobId);
  if (!job) return res.status(404).end();

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  (res as any).flushHeaders?.();

  // Track client so task completions can push immediately
  job.sseClients.add(res as Response);

  const sendProgress = () => {
    const p = jobStore.progress(job);
    res.write(`event: progress\ndata:${JSON.stringify(p)}\n\n`);
    if (p.processed === p.total) {
      res.write(`event: done\ndata:${JSON.stringify({ counts: job.counts })}\n\n`);
      res.end();
      job.sseClients.delete(res as Response);
      clearInterval(interval);
    }
  };

  // Kick off with an immediate progress snapshot
  sendProgress();
  // And keep sending periodic updates (workers also push on completion)
  const interval = setInterval(sendProgress, 1000);

  req.on('close', () => {
    clearInterval(interval);
    job.sseClients.delete(res as Response);
  });
});
