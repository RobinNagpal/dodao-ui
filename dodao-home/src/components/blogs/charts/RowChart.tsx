import { Fragment } from 'react';
import ChartCard, { ChartCardProps, Tone, toneFill } from './ChartCard';

type Row = {
  label: string;
  value: number;
  tone: Tone;
  display: string;
  /** Heading shown above this row; it covers the rows after it until the next heading. */
  group?: string;
};

type RowChartProps = Omit<ChartCardProps, 'children' | 'table'> & {
  rows: Row[];
  /** The value a full-width bar stands for. */
  max: number;
};

/** Horizontal bars with the value at the end of each one, for ranked lists and long names. */
export default function RowChart({ rows, max, ...card }: RowChartProps) {
  return (
    <ChartCard {...card}>
      <div className="space-y-2.5">
        {rows.map((row, index) => (
          <Fragment key={`${index}-${row.label}`}>
            {row.group && <p className="pt-3 text-xs text-muted first:pt-0 sm:text-sm">{row.group}</p>}
            <div className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-xs sm:grid-cols-[12rem_1fr] sm:text-sm">
              <p className={row.tone === 'highlight' ? 'font-medium text-heading' : 'text-body'}>{row.label}</p>
              {/* The bar gives up 4.5rem for its value, so the longest one still fits in the card */}
              <div className="flex items-center gap-2.5 border-l border-border">
                <span className={`h-6 flex-none ${toneFill[row.tone]}`} style={{ width: `calc((100% - 4.5rem) * ${row.value / max})` }} aria-hidden="true" />
                <span className={`whitespace-nowrap tabular-nums ${row.tone === 'highlight' ? 'font-medium text-heading' : 'text-muted'}`}>{row.display}</span>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </ChartCard>
  );
}
