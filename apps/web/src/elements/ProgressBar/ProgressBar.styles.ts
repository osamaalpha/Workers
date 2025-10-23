import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const bar = css`
  display: grid;
  gap: 10px;
`;

export const track = css`
  height: 10px;
  border-radius: 999px;
  background: ${theme.colors.border};
  overflow: hidden;
`;

export const fill = (pct: number) => css`
  height: 100%;
  width: ${pct}%;
  background: ${theme.colors.primary};
  transition: width 180ms ease;
`;

export const statsRow = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
`;

export const stat = css`
  color: ${theme.colors.muted};
`;
