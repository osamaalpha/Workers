import { css } from '@emotion/react';
import { theme } from '../styles/theme';

export const globalStyles = css`
  * {
    box-sizing: border-box;
  }
  html,
  body,
  #root {
    height: 100%;
  }
  body {
    margin: 0;
    font-family: ${theme.fonts.body};
    color: ${theme.colors.text};
    background: ${theme.colors.bg};
  }
`;

export const appWrap = css`
  min-height: 100vh;
  padding: 24px 32px 48px;
  max-width: 960px;
  margin: 0 auto;
`;

export const headerTitle = css`
  margin: 0 0 8px;
`;

export const headerSubtitle = css`
  color: ${theme.colors.muted};
  margin: 0 0 24px;
`;
