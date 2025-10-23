import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export const toasterLayer = css`
  position: fixed;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: ${theme.z.toast};
  pointer-events: none;
`;

export const toastCard = (kind: 'success' | 'error' | 'info') => css`
  pointer-events: auto;
  padding: 10px 12px;
  border-radius: ${theme.radii.md}px;
  color: #fff;
  box-shadow: ${theme.shadows.md};
  background: ${kind === 'success'
    ? theme.colors.success
    : kind === 'error'
    ? theme.colors.danger
    : theme.colors.panel};
`;
