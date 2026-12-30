import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to test robot AI and find out why it failed". Values are as published by each source, read December 2026. */

export function SmallChangeChart() {
  return (
    <RowChart
      title={
        <>
          The AI stayed the same. Moving a camera by 2 cm cut its success <Finding>from 100% to 40%</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'After one small change', description: 'Share of 15 tries at folding a towel with a real SO-101 arm' },
        { tone: 'neutral', label: 'Normal setup', description: 'Same AI, same job' },
      ]}
      rows={[
        { group: 'AI model π0.5', label: 'Normal setup', value: 100, tone: 'neutral', display: '100%' },
        { label: 'Wrist camera moved 2 cm', value: 40, tone: 'highlight', display: '40%' },
        { label: 'Box light switched off', value: 73, tone: 'highlight', display: '73%' },
        { group: 'AI model ACT', label: 'Normal setup', value: 60, tone: 'neutral', display: '60%' },
        { label: 'Wrist camera moved 2 cm', value: 40, tone: 'highlight', display: '40%' },
        { label: 'Box light switched off', value: 7, tone: 'highlight', display: '7%' },
      ]}
      max={100}
      source="Source: VLA-REPLICA, Table 7 (arXiv 2605.20774, 2026). Only 15 tries for each bar, so read them as a rough guide."
    />
  );
}
