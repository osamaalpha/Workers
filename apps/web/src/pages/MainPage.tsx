import { useState, useEffect, useCallback } from 'react';
import { Global } from '@emotion/react';

import { H1, P } from '../elements/Text';
import { WordForm } from '../components/WordForm';
import { ProgressSSE } from '../components/ProgressSSE';

import { appWrap, globalStyles, headerTitle, headerSubtitle } from './MainPage.styles';
import { ResultsTable } from '../components/ResultsTable/ResultsTable';
import { useUI } from '../store/ui';

function MainAppPage() {
  const [job, setJob] = useState<{ id: string; total: number } | null>(null);
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const { showToast } = useUI.getState();

  useEffect(() => {
    const onCached = (e: Event) => {
      const ce = e as CustomEvent<Record<string, number>>;
      if (ce.detail) setCounts(ce.detail);
    };
    window.addEventListener('drac:cached', onCached as EventListener);
    return () => window.removeEventListener('drac:cached', onCached as EventListener);
  }, []);

  const onJob = useCallback((id: string, total: number) => {
    if (!id) return;
    setCounts(null);
    setJob({ id, total });
  }, []);

  return (
    <div css={appWrap}>
      <Global styles={globalStyles} />
      <header>
        <H1 css={headerTitle}>Dracula Word Count</H1>
        <P css={headerSubtitle}>
          Enter words to count across Bram Stoker’s Dracula (case-insensitive).
        </P>
      </header>

      <WordForm onJob={onJob} />

      {job?.id && (
        <ProgressSSE
          jobId={job.id}
          onDone={(c) => {
            setCounts(c);
            showToast({ title: 'Completed', kind: 'success' });
            setJob(null);
          }}
        />
      )}

      {counts && <ResultsTable counts={counts} />}
    </div>
  );
}

export default MainAppPage;
