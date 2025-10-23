import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const table = css`
  width: 100%;
  border-collapse: collapse;
  border: 1px solid ${theme.colors.border};
  border-radius: 12px;
  overflow: hidden;
  & thead {
    background: ${theme.colors.panel};
  }
  & tbody tr:nth-of-type(even) {
    background: rgba(255, 255, 255, 0.03);
  }
`;
export const thCss = css`
  text-align: left;
  padding: 10px 12px;
  font-weight: 600;
  color: ${theme.colors.muted};
  border-bottom: 1px solid ${theme.colors.border};
`;
export const tdCss = css`
  padding: 10px 12px;
  border-bottom: 1px solid ${theme.colors.border};
`;
