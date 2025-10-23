import { useMemo } from 'react';
import { Table, TBody, THead, TH, TR, TD } from '../../elements/Table';
import { wrap } from './ResultsTable.styles';

export function ResultsTable({ counts }: { counts: Record<string, number> }) {
  const rows = useMemo(() => Object.entries(counts).sort((a, b) => b[1] - a[1]), [counts]);

  return (
    <div css={wrap}>
      <Table>
        <THead>
          <TR>
            <TH>Word</TH>
            <TH>Count</TH>
          </TR>
        </THead>
        <TBody>
          {rows.map(([w, c]) => (
            <TR key={w}>
              <TD>{w}</TD>
              <TD>{c}</TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
