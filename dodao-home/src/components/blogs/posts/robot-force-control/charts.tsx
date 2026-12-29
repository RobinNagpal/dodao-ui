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
