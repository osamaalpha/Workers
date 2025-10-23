import type { Response } from 'express';
import EventEmitter from 'events';

export type WordCounts = Record<string, number>;
export type Lease = { workerId: string; leaseUntil: number };

export type JobStatus = 'active' | 'done';

export type Job = {
  id: string;
  words: string[];
  originalWords: string[];
  prefill: WordCounts;
  status: JobStatus;
  totalChunks: number;
  completed: Set<number>;
  counts: WordCounts;
  leases: Map<number, Lease>;
  sseClients: Set<Response>;
  createdAt: number;
  updatedAt: number;
  finishedAt?: number;
  signal: EventEmitter;
};

class JobStore {
  private jobs = new Map<string, Job>();
  private readonly leaseMs = Number(process.env.LEASE_SECONDS ?? 10) * 1000;

  createJob(
    id: string,
    wordsToCompute: string[],
    originalWords: string[],
    totalChunks: number,
  ): Job {
    const now = Date.now();
    const job: Job = {
      id,
      words: wordsToCompute,
      originalWords,
      prefill: {},
      status: 'active',
      totalChunks,
      completed: new Set(),
      counts: Object.fromEntries(wordsToCompute.map((w) => [w, 0])),
      leases: new Map(),
      sseClients: new Set(),
      createdAt: now,
      updatedAt: now,
      signal: new EventEmitter(),
    };
    this.jobs.set(id, job);
    return job;
  }

  getJob(id: string) {
    return this.jobs.get(id);
  }
  getAllJobs() {
    return Array.from(this.jobs.values()).sort((a, b) => a.createdAt - b.createdAt);
  }

  progress(job: Job) {
    const processed = job.completed.size;
    const total = job.totalChunks;
    const percentage = total ? Math.floor((processed * 100) / total) : 0;
    return { processed, total, percentage, status: job.status };
  }

  releaseLease(job: Job, idx: number) {
    job.leases.delete(idx);
    job.updatedAt = Date.now();
  }

  leaseNextChunk(job: Job, workerId: string): number | null {
    const now = Date.now();

    for (const [i, lease] of job.leases) {
      if (lease.leaseUntil <= now) job.leases.delete(i);
    }
    for (let i = 0; i < job.totalChunks; i++) {
      if (job.completed.has(i)) continue;
      if (job.leases.has(i)) continue;
      job.leases.set(i, { workerId, leaseUntil: now + this.leaseMs });
      job.updatedAt = now;
      return i;
    }
    return null;
  }

  finish(job: Job) {
    job.status = 'done';
    job.finishedAt = Date.now();
    job.updatedAt = job.finishedAt;
  }
}

export const jobStore = new JobStore();
