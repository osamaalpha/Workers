import { css } from '@emotion/react';
import { theme } from '../../styles/theme';

export type ButtonVariant = 'primary' | 'ghost';

const base = css`
  height: 44px;
  padding: 0 14px;
  border-radius: 10px;
  border: 0;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.08s ease, background 0.2s ease, color 0.2s ease,
    border-color 0.2s ease;
  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
  &:active {
    transform: translateY(1px);
  }
`;

const primary = css`
  background: ${theme.colors.primary};
  color: #fff;
`;

const ghost = css`
  background: transparent;
  color: inherit;
  border: 1px solid currentColor;
  &:hover {
    background: rgba(255, 255, 255, 0.06);
  }
`;

const block = css`
  width: 100%;
`;

export function getButtonCss(variant: ButtonVariant, isBlock: boolean) {
  return [base, variant === 'ghost' ? ghost : primary, isBlock && block];
}
