import React from 'react';
import { chip, chipRemove } from './Chip.styles';

export function Chip({ label, onRemove }: { label: string; onRemove?: () => void }) {
  return (
    <span css={chip}>
      {label}
      {onRemove && (
        <button type="button" aria-label={`Remove ${label}`} onClick={onRemove} css={chipRemove}>
          ×
        </button>
      )}
    </span>
  );
}
