import { bar, track, fill, statsRow, stat } from './ProgressBar.styles';

export type ProgressBarProps = {
  processed: number;
  total: number;
  percentage: number;
  showStats?: boolean;
};

export function ProgressBar({ processed, total, percentage, showStats = true }: ProgressBarProps) {
  const pct = Number.isFinite(percentage) ? Math.max(0, Math.min(100, Math.round(percentage))) : 0;

  return (
    <div
      css={bar}
      role="progressbar"
      aria-label="Job progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <div css={track}>
        <div css={fill(pct)} />
      </div>

      {showStats && (
        <div css={statsRow}>
          <span css={stat}>{pct}%</span>
          <span css={stat}>
            {processed} / {total}
          </span>
        </div>
      )}
    </div>
  );
}
