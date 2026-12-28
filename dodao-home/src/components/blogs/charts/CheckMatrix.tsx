import { Fragment } from 'react';
import ChartCard, { ChartCardProps, toneFill } from './ChartCard';

export type Check = 'Yes' | 'Partly' | 'No';

type CheckMatrixProps = Omit<ChartCardProps, 'children' | 'table' | 'legend'> & {
  /** What each answer means. */
  legend: Record<Check, string>;
  checks: string[];
  groups: { name: string; rows: { label: string; answers: Check[] }[] }[];
};

const checkTone = { Yes: 'highlight', Partly: 'strong', No: 'faint' } as const;
const checkText = { Yes: 'text-primary-text', Partly: 'text-surface', No: 'text-heading' };

/** A grid of yes / partly / no answers, one colored block per answer. */
export default function CheckMatrix({ legend, checks, groups, ...card }: CheckMatrixProps) {
  const legendItems = (Object.keys(legend) as Check[]).map((check) => ({ tone: checkTone[check], label: check, description: legend[check] }));

  return (
    <ChartCard {...card} legend={legendItems}>
      <table className="w-full table-fixed border-separate border-spacing-1 text-xs sm:text-sm">
        <thead>
          <tr>
            <td className="w-[32%]" />
            {checks.map((check) => (
              <th key={check} scope="col" className="pb-2 align-bottom text-[0.65rem] font-medium leading-tight text-heading sm:text-xs">
                {check}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <Fragment key={group.name}>
              <tr>
                <th scope="colgroup" colSpan={checks.length + 1} className="pb-1 pt-4 text-left text-xs font-normal text-muted">
                  {group.name}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="pr-2 text-left font-medium leading-tight text-heading">
                    {row.label}
                  </th>
                  {row.answers.map((answer, index) => (
                    <td key={checks[index]} className={`h-11 text-center text-xs ${toneFill[checkTone[answer]]} ${checkText[answer]}`}>
                      {answer}
                    </td>
                  ))}
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </ChartCard>
  );
}
