import React from 'react';
import { inputCss } from './Input.styles';

type Props = React.InputHTMLAttributes<HTMLInputElement>;
export function Input(props: Props) {
  return <input css={inputCss} {...props} />;
}
