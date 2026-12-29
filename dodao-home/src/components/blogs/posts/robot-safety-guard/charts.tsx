import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to build a safety guard around an AI robot model". Values are as published by each source, read December 2026. */

const without = { label: 'Without a guard', tone: 'neutral' as const };
const withGuard = { label: 'With a guard', tone: 'highlight' as const };

export function GuardStudyChart() {
  return (
    <RowChart
      title={
        <>
          A guard made <Finding>nearly three times as many</Finding> runs both safe and successful.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'With a guard', description: 'Share of 1,600 simulated attempts by the robot model π0.5' },
        { tone: 'neutral', label: 'Without a guard', description: 'Same model, same test' },
      ]}
      rows={[
        { ...without, group: 'No collision', value: 23.1, display: '23.1%' },
        { ...withGuard, value: 91.2, display: '91.2%' },
        { ...without, group: 'Finished the task', value: 49.1, display: '49.1%' },
        { ...withGuard, value: 55.5, display: '55.5%' },
        { ...without, group: 'Finished with no collision', value: 18.3, display: '18.3%' },
        { ...withGuard, value: 52.1, display: '52.1%' },
      ]}
      max={100}
      source="Source: VLPSA, Table II (arXiv 2609.22462, September 2026), on the SafeLIBERO test."
    />
  );
}

export function UnfinishedJobsChart() {
  return (
    <RowChart
      title={
        <>
          With a guard, more tries ended <Finding>safe but unfinished</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Safe failures', description: 'Share of simulated tries where the arm touched nothing but did not finish its task' },
      ]}
      rows={[
        { ...without, value: 1.5, display: '1.5%', tone: 'highlight' },
        { ...withGuard, value: 21.94, display: '21.9%' },
      ]}
      max={25}
      source="Source: Agarwal and Raghunathan (arXiv 2609.40007, September 2026), with obstacles that stand still. The same guard also cut collisions."
    />
  );
}

export function OldPictureChart() {
  return (
    <RowChart
      title={
        <>
          After the object moved 5 cm, a guard with an old picture <Finding>lost most of its benefit</Finding>.
        </>
      }
      legend={[
        {
          tone: 'highlight',
          label: 'Guard with an old picture',
          description: 'How much of its collision prevention is left, compared with an object that has not moved',
        },
      ]}
      rows={[
        { label: 'Object has not moved', value: 100, tone: 'highlight', display: '100%' },
        { label: 'Moved 2.5 cm', value: 82.1, tone: 'highlight', display: '82%' },
        { label: 'Moved 5 cm', value: 27.6, tone: 'highlight', display: '28%' },
      ]}
      max={100}
      source="Source: Agarwal and Raghunathan (arXiv 2609.40007, September 2026), simulated tries."
    />
  );
}
