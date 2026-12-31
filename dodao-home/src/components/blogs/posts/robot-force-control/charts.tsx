import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to teach a robot how hard to press". Values are as published by each source, read December 2026. */

const withoutTouch = { label: 'Without touch', tone: 'neutral' as const };
const withTouch = { label: 'With touch', tone: 'highlight' as const };

export function TouchStudyChart() {
  return (
    <RowChart
      title={
        <>
          The model that could feel did better <Finding>in all five jobs</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'With touch', description: 'ForceVLA2, share of 20 tries that worked' },
        { tone: 'neutral', label: 'Without touch', description: 'π0.5, same jobs' },
      ]}
      rows={[
        { ...withoutTouch, group: 'Press a bottle', value: 45, display: '45%' },
        { ...withTouch, value: 80, display: '80%' },
        { ...withoutTouch, group: 'Clean a vase', value: 30, display: '30%' },
        { ...withTouch, value: 75, display: '75%' },
        { ...withoutTouch, group: 'Clean a board', value: 45, display: '45%' },
        { ...withTouch, value: 70, display: '70%' },
        { ...withoutTouch, group: 'Get a plate out of sand', value: 15, display: '15%' },
        { ...withTouch, value: 35, display: '35%' },
        { ...withoutTouch, group: 'Put gears together', value: 20, display: '20%' },
        { ...withTouch, value: 70, display: '70%' },
      ]}
      max={100}
      source="Source: ForceVLA2, Table 1 (arXiv 2603.15169, March 2026), tested by the makers of the model with touch."
    />
  );
}

export function CrushedChart() {
  return (
    <RowChart
      title={
        <>
          Simple touch crushed <Finding>almost as many objects</Finding> as no touch.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Crushed', description: 'Share of simulated tries in which the arm broke the object' }]}
      rows={[
        { label: 'No touch', tone: 'neutral', value: 20.7, display: '20.7%' },
        { label: 'Touch, simple program', tone: 'highlight', value: 20, display: '20.0%' },
        { label: 'Touch, learned by trying', tone: 'highlight', value: 11.7, display: '11.7%' },
      ]}
      max={25}
      source="Source: contact-rich-manipulation, a project on GitHub (mgierlach), read December 2026. The same 300 objects for each version. The last one was trained three times."
    />
  );
}

export function BoxStudyChart() {
  return (
    <RowChart
      title={
        <>
          Force numbers helped, but only special training <Finding>made the robot really use them</Finding>.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Lifted again', description: 'Share of 30 tries in which the robot lifted a new box a second time' }]}
      rows={[
        { label: 'Pictures only', tone: 'neutral', value: 13.3, display: '4 of 30' },
        { label: 'Pictures and force', tone: 'highlight', value: 53.3, display: '16 of 30' },
        { label: 'The same, with special training', tone: 'highlight', value: 90, display: '27 of 30' },
      ]}
      max={100}
      source="Source: FACTR, Table I (arXiv 2502.17432, February 2025), real robot."
    />
  );
}
