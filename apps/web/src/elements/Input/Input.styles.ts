import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const inputCss = css`
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid ${theme.colors.border};
  background: ${theme.colors.inputBg ?? '#0f0f13'};
  color: ${theme.colors.text};
  outline: none;
  transition: border 0.12s ease, box-shadow 0.12s ease;
  &::placeholder {
    color: ${theme.colors.muted};
  }
  &:focus {
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
  }
`;
