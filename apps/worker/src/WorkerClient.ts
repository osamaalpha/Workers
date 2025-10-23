import { countWords } from '@drac/common';

type Task = {
  jobId: string;
  chunkIndex: number;
  words: string[];
  chunk: string[];
};

export class WorkerClient {
  constructor(private cfg: { managerUrl: string; token: string; workerId?: string }) {
    this.workerId = cfg.workerId ?? `worker-${Math.random().toString(36).slice(2, 10)}`;
  }
  private workerId: string;

  private headers() {
    return { Authorization: `Bearer ${this.cfg.token}`, 'Content-Type': 'application/json' };
  }

  private async poll(): Promise<Task | null> {
    const url = `${this.cfg.managerUrl}/tasks/next?workerId=${encodeURIComponent(this.workerId)}`;
    const res = await fetch(url, { headers: this.headers() });

    if (res.status === 204) return null;
    if (res.status === 503) return null;
    if (!res.ok) throw new Error(await res.text());

    return (await res.json()) as Task;
  }

  async workOnce(): Promise<boolean> {
    const task = await this.poll();
    if (!task) return false;

    const counts = countWords(task.chunk, new Set(task.words));

    const url = `${this.cfg.managerUrl}/tasks/${encodeURIComponent(task.jobId)}/${
      task.chunkIndex
    }/complete`;
    const res = await fetch(url, {
      method: 'POST',
      headers: this.headers(),
      body: JSON.stringify({ counts }),
    });
    if (!res.ok) throw new Error(await res.text());

    return true;
  }
}
