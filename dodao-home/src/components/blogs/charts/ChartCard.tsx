import { ReactNode } from 'react';

/**
 * The frame every blog chart sits in: a headline that states the finding, a legend that says
 * exactly what is measured, the plot, then the source. Colors are theme tokens; charts are drawn
 * in plain HTML so text stays readable on phones and no JavaScript is needed.
 */

export type Tone = 'highlight' | 'neutral' | 'strong' | 'faint';

export const toneFill: Record<Tone, string> = {
  highlight: 'bg-primary',
  neutral: 'bg-muted/60',
  strong: 'bg-body',
  faint: 'bg-muted/25',
};

export type LegendItem = { tone: Tone; label: string; description?: string };

export type ChartCardProps = {
  title: ReactNode;
  legend: LegendItem[];
  source: ReactNode;
  children: ReactNode;
  /** The plotted values as a table, for anyone who can't read them off the chart. */
  table?: { columns: string[]; rows: string[][] };
};

/** The words in a chart title that carry the finding. */
export function Finding({ children }: { children: ReactNode }) {
  return <span className="text-primary">{children}</span>;
}

export default function ChartCard({ title, legend, source, children, table }: ChartCardProps) {
  return (
    <figure className="my-12 bg-bg px-5 py-8 sm:px-10 sm:py-11">
      <figcaption>
        <p className="text-balance text-2xl font-medium leading-tight tracking-tight text-heading sm:text-[2rem]">{title}</p>
        <ul className="mt-5 space-y-2">
          {legend.map((item) => (
            <li key={item.label} className="flex gap-2.5 text-sm leading-5">
              <span className={`mt-1 h-3 w-3 flex-none ${toneFill[item.tone]}`} aria-hidden="true" />
              <span>
                <span className="mr-2 font-medium text-heading">{item.label}</span>
                {item.description && <span className="text-muted">{item.description}</span>}
              </span>
            </li>
          ))}
        </ul>
      </figcaption>

      <div className="mt-10">{children}</div>

      {table && (
        <details className="mt-8 text-sm">
          <summary className="cursor-pointer text-muted hover:text-heading">See the numbers</summary>
          <table className="mt-3 w-full text-left tabular-nums">
            <thead>
              <tr>
                {table.columns.map((column) => (
                  <th key={column} scope="col" className="border-b border-border py-2 pr-4 font-medium text-heading">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={index} className="border-b border-border py-2 pr-4 text-body">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </details>
      )}

      <div className="mt-8 flex items-end justify-between gap-6">
        <p className="text-xs leading-5 text-muted">{source}</p>
        <img src="/brand/dodao-logo.svg" alt="DoDAO" className="h-5 w-auto flex-none" />
      </div>
    </figure>
  );
}
