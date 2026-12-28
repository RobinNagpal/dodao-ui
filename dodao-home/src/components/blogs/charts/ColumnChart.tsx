import ChartCard, { ChartCardProps, Tone, toneFill } from './ChartCard';

type Column = { label: string; value: number; tone: Tone };

type ColumnChartProps = Omit<ChartCardProps, 'children' | 'table'> & {
  columns: Column[];
  /** Axis values, lowest first. The first and last set the range of the plot. */
  ticks: number[];
  format: (value: number) => string;
  /** What the columns are, and what is measured: the headings of the numbers table. */
  measures: [string, string];
};

/** Vertical bars, above and below zero. The highlighted column is labelled; hover shows the rest. */
export default function ColumnChart({ columns, ticks, format, measures, ...card }: ColumnChartProps) {
  const min = ticks[0];
  const max = ticks[ticks.length - 1];
  const position = (value: number) => ((value - min) / (max - min)) * 100;

  return (
    <ChartCard {...card} table={{ columns: measures, rows: columns.map((column) => [column.label, format(column.value)]) }}>
      <div aria-hidden="true" className="pl-11 sm:pl-14">
        <div className="relative h-64 sm:h-80">
          {ticks.map((tick) => (
            <div key={tick} className="absolute inset-x-0 border-t border-border" style={{ bottom: `${position(tick)}%` }}>
              <span className="absolute right-full -translate-y-1/2 whitespace-nowrap pr-3 text-xs text-muted">{format(tick)}</span>
            </div>
          ))}
          <div className="absolute inset-0 flex">
            {columns.map((column) => {
              const negative = column.value < 0;
              const labelPosition = negative ? { top: `calc(${100 - position(column.value)}% + 4px)` } : { bottom: `calc(${position(column.value)}% + 4px)` };
              return (
                <div key={column.label} className="group relative flex-1">
                  {/* Solid backing so gridlines don't show through the see-through tones */}
                  <div
                    className="absolute inset-x-[14%] bg-bg sm:inset-x-[20%]"
                    style={{ bottom: `${position(Math.min(column.value, 0))}%`, height: `${Math.abs(position(column.value) - position(0))}%` }}
                  >
                    <div className={`h-full ${toneFill[column.tone]}`} />
                  </div>
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap bg-bg px-1 text-xs font-medium text-heading ${
                      column.tone === 'highlight' ? '' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={labelPosition}
                  >
                    {format(column.value)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-3 flex">
          {columns.map((column) => (
            <span key={column.label} className="flex-1 text-center text-[0.65rem] text-muted sm:text-xs">
              {column.label}
            </span>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}
