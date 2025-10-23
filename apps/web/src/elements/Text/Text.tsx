import React from 'react';
import { h1Css, pCss, mutedCss } from './Text.styles';

export const H1: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ children, ...rest }) => (
  <h1 css={h1Css} {...rest}>
    {children}
  </h1>
);

export const P: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ children, ...rest }) => (
  <p css={pCss} {...rest}>
    {children}
  </p>
);

export const Muted: React.FC<React.HTMLAttributes<HTMLSpanElement>> = ({ children, ...rest }) => (
  <span css={mutedCss} {...rest}>
    {children}
  </span>
);
