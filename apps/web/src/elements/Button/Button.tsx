import React from 'react';
import { getButtonCss, ButtonVariant } from './Button.styles';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  block?: boolean;
};

export function Button({ variant = 'primary', block, ...rest }: Props) {
  return <button css={getButtonCss(variant, !!block)} {...rest} />;
}
