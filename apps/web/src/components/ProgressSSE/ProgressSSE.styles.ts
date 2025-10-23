import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const wrap = css`
  margin: 20px 0;
`;

export const headerRow = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  gap: 12px;
`;

export const jobIdCss = css`
  font-size: 14px;
  color: ${theme.colors.muted};
`;
