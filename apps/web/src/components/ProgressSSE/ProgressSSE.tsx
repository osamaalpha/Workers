import { useProgressSSE } from './useProgressSSE';
import { ProgressBar } from '../../elements/ProgressBar';
import { wrap, headerRow, jobIdCss } from './ProgressSSE.styles';

type Counts = Record<string, number>;

export function ProgressSSE({
  jobId,
  onDone,
}: {
  jobId: string;
  onDone: (counts: Counts) => void;
}) {
  const progress = useProgressSSE(jobId, onDone);

  const processed = progress?.processed ?? 0;
  const total = progress?.total ?? 0;
  const percentage = progress?.percentage ?? 0;

  return (
    <div css={wrap}>
      <div css={headerRow}>
        <span css={jobIdCss}>Job: {jobId}</span>
      </div>

      <ProgressBar processed={processed} total={total} percentage={percentage} />
    </div>
  );
}
