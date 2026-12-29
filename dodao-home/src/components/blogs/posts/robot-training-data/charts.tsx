import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to clean training data for robots". Values are as published by each source, read December 2026. */

export function HandVideoChart() {
  return (
    <RowChart
      title={
        <>
          Copying a hand from video worked on a tidy table and <Finding>almost never in shops</Finding>.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Successful tries', description: 'Share of tries where the SO-101 repeated the movement correctly' }]}
      rows={[
        { label: 'Tidy test table', value: 86.7, tone: 'highlight', display: '86.7%' },
        { label: 'Grocery store, pharmacy', value: 9.3, tone: 'highlight', display: '9.3%' },
      ]}
      max={100}
      source="Source: Offline hand-shadowing pipeline for the SO-ARM101 (arXiv 2603.11383, March 2026)."
    />
  );
}
