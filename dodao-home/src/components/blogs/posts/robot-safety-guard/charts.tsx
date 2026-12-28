import { Finding } from '@/components/blogs/charts/ChartCard';
import ColumnChart from '@/components/blogs/charts/ColumnChart';
import RowChart from '@/components/blogs/charts/RowChart';

/**
 * Charts for "How to build a safety guard around an AI robot model". The simulation numbers are
 * the output of public/blogs/code/safety_guard.py; run it again if you change that file.
 */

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

export function StopOrSteerChart() {
  const safe = { label: 'No collision', tone: 'neutral' as const };
  const done = { label: 'Reached the goal', tone: 'highlight' as const };
  return (
    <RowChart
      title={
        <>
          A guard that can only stop was safe, but <Finding>finished 17%</Finding> of its jobs.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Reached the goal', description: 'Share of 2,000 simulated attempts, within 10 seconds' },
        { tone: 'neutral', label: 'No collision', description: 'Same attempts' },
      ]}
      rows={[
        { ...safe, group: 'No guard', value: 19.1, display: '19.1%' },
        { ...done, value: 100, display: '100%' },
        { ...safe, group: 'Stopping guard', value: 100, display: '100%' },
        { ...done, value: 16.9, display: '16.9%' },
        { ...safe, group: 'Steering guard', value: 100, display: '100%' },
        { ...done, value: 100, display: '100%' },
      ]}
      max={100}
      source="Source: DoDAO, our own 2D simulation. The guard knows exactly where the obstacle is, which a real one never does."
    />
  );
}

export function GuardDelayChart() {
  return (
    <ColumnChart
      title={
        <>
          When the guard saw 300 ms late, the robot <Finding>finished only 68%</Finding> of its jobs.
        </>
      }
      legend={[
        { tone: 'highlight', label: '300 ms late', description: 'Share of attempts that reached the goal, with collisions kept under 1%' },
        { tone: 'neutral', label: 'Other delays', description: 'Same measure' },
      ]}
      columns={[
        { label: '0 ms', value: 100, tone: 'neutral' },
        { label: '100 ms', value: 99.2, tone: 'neutral' },
        { label: '200 ms', value: 95.4, tone: 'neutral' },
        { label: '300 ms', value: 67.7, tone: 'highlight' },
        { label: '400 ms', value: 41.9, tone: 'neutral' },
        { label: '500 ms', value: 15.7, tone: 'neutral' },
      ]}
      ticks={[0, 25, 50, 75, 100]}
      format={(value) => `${value}%`}
      measures={['Delay', 'Reached the goal']}
      source="Source: DoDAO, our own 2D simulation, 2,000 attempts for each delay, with an obstacle sliding into the path at half a metre per second."
    />
  );
}
