import { useEffect, useRef, useState } from 'react';
import { endpoints } from '../../api/endpoints';
import { useUI } from '../../store/ui';

type Counts = Record<string, number>;

export function useProgressSSE(jobId: string, onDone: (c: Counts) => void) {
  const jobEndpoint = endpoints.createJob;
  const [progress, setProgress] = useState<{
    processed: number;
    total: number;
    percentage: number;
  } | null>(null);
  const esRef = useRef<EventSource | null>(null);
  const { showToast } = useUI.getState();

  useEffect(() => {
    if (!jobId) return;

    const url = `${import.meta.env.VITE_API_BASE}${jobEndpoint}/${encodeURIComponent(
      jobId,
    )}/stream`;
    const es = new EventSource(url, { withCredentials: true });
    esRef.current = es;

    es.addEventListener('progress', (e: any) => setProgress(JSON.parse(e.data)));

    es.addEventListener('done', (e: any) => {
      onDone(JSON.parse(e.data).counts);
      es.close();
    });

    es.onerror = (e) => {
      showToast({ title: 'progress failed', kind: 'error' });
      throw new Error(`Event failed ${e}`);
    };

    return () => es.close();
  }, [jobId, onDone]);

  return progress;
}
