import ChartCard, { ChartCardProps, Tone, toneFill } from './ChartCard';

type Row = { label: string; value: number; tone: Tone; display: string };

type RowChartProps = Omit<ChartCardProps, 'children' | 'table'> & {
  rows: Row[];
  /** The value a full-width bar stands for. */
  max: number;
};

/** Horizontal bars with the value at the end of each one, for ranked lists and long names. */
export default function RowChart({ rows, max, ...card }: RowChartProps) {
  return (
    <ChartCard {...card}>
      <dl className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[7.5rem_1fr] items-center gap-3 text-xs sm:grid-cols-[12rem_1fr] sm:text-sm">
            <dt className={row.tone === 'highlight' ? 'font-medium text-heading' : 'text-body'}>{row.label}</dt>
            {/* The bar gives up 4.5rem for its value, so the longest one still fits in the card */}
            <dd className="flex items-center gap-2.5 border-l border-border">
              <span className={`h-6 flex-none ${toneFill[row.tone]}`} style={{ width: `calc((100% - 4.5rem) * ${row.value / max})` }} aria-hidden="true" />
              <span className={`whitespace-nowrap tabular-nums ${row.tone === 'highlight' ? 'font-medium text-heading' : 'text-muted'}`}>{row.display}</span>
            </dd>
          </div>
        ))}
      </dl>
    </ChartCard>
  );
}
