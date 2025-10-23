import React from 'react';
import { table, thCss, tdCss } from './Table.styles';

export function Table({ children }: { children: React.ReactNode }) {
  return <table css={table}>{children}</table>;
}
export const TH = (p: React.HTMLAttributes<HTMLTableCellElement>) => <th css={thCss} {...p} />;
export const TD = (p: React.HTMLAttributes<HTMLTableCellElement>) => <td css={tdCss} {...p} />;
export const TR = (p: React.HTMLAttributes<HTMLTableRowElement>) => <tr {...p} />;
export const THead = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <thead {...p} />;
export const TBody = (p: React.HTMLAttributes<HTMLTableSectionElement>) => <tbody {...p} />;
