import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const chip = css`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 999px;
  background: ${theme.colors.panel};
  color: ${theme.colors.text};
  border: 1px solid ${theme.colors.border};
  font-size: 13px;
`;

export const chipRemove = css`
  border: 0;
  background: transparent;
  color: ${theme.colors.muted};
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  &:hover {
    color: ${theme.colors.text};
  }
`;
