import { Fragment } from 'react';
import ChartCard, { ChartCardProps, toneFill } from './ChartCard';

export type Score = 0 | 1 | 2 | 3;

type ScoreMatrixProps = Omit<ChartCardProps, 'children' | 'table' | 'legend'> & {
  /** What each score means, highest first. */
  legend: Record<Score, string>;
  questions: string[];
  groups: { name: string; rows: { label: string; scores: Score[] }[] }[];
};

const scoreTone = { 3: 'highlight', 2: 'strong', 1: 'neutral', 0: 'faint' } as const;
const scoreText = { 3: 'text-primary-text', 2: 'text-surface', 1: 'text-heading', 0: 'text-heading' } as const;

/** A grid of 0 to 3 scores, one colored block per score, with the total at the end of each row. */
export default function ScoreMatrix({ legend, questions, groups, ...card }: ScoreMatrixProps) {
  const legendItems = ([3, 2, 1, 0] as Score[]).map((score) => ({ tone: scoreTone[score], label: String(score), description: legend[score] }));

  return (
    <ChartCard {...card} legend={legendItems}>
      <table className="w-full table-fixed border-separate border-spacing-1 text-xs sm:text-sm">
        <thead>
          <tr>
            <td className="w-[30%]" />
            {[...questions, 'Total'].map((question) => (
              <th key={question} scope="col" className="pb-2 align-bottom text-[0.6rem] font-medium leading-tight text-heading sm:text-xs">
                {question}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <Fragment key={group.name}>
              <tr>
                <th scope="colgroup" colSpan={questions.length + 2} className="pb-1 pt-4 text-left text-xs font-normal text-muted">
                  {group.name}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="pr-2 text-left font-medium leading-tight text-heading">
                    {row.label}
                  </th>
                  {row.scores.map((score, index) => (
                    <td key={questions[index]} className={`h-11 text-center tabular-nums ${toneFill[scoreTone[score]]} ${scoreText[score]}`}>
                      {score}
                    </td>
                  ))}
                  <td className="text-center text-base font-semibold tabular-nums text-heading">{row.scores.reduce<number>((sum, score) => sum + score, 0)}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </ChartCard>
  );
}
