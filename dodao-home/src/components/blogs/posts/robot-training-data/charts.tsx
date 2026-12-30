import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to clean training data for robots". Values are as published by each source, read December 2026. */

export function RepairChart() {
  return (
    <RowChart
      title={
        <>
          Repairing the wrong instructions helped <Finding>more than deleting</Finding> those recordings.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Success', description: 'Average over four small tasks on a real robot, for the AI model π0.5' }]}
      rows={[
        { label: 'All recordings, nothing changed', value: 73.8, tone: 'neutral', display: '73.8%' },
        { label: 'Suspicious ones deleted', value: 78.8, tone: 'highlight', display: '78.8%' },
        { label: 'Suspicious ones repaired', value: 90, tone: 'highlight', display: '90.0%' },
      ]}
      max={100}
      source="Source: Auditing Instruction-Trajectory Mismatches (arXiv 2608.07895, August 2026), first real-robot test. The team mixed up 30% of the instructions on purpose."
    />
  );
}

export function CleaningMethodsChart() {
  return (
    <RowChart
      title={
        <>
          The method that was best at finding bad recordings made <Finding>almost the worst robot</Finding>.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Success after cleaning', description: 'Share of simulated tries where the robot finished one pick-and-place job' }]}
      rows={[
        { label: 'No cleaning, 64 of 80 are bad', value: 3.3, tone: 'neutral', display: '3.3%' },
        { label: 'Cleaned by the best finder', value: 13.3, tone: 'highlight', display: '13.3%' },
        { label: 'Cleaned by a weaker finder', value: 90, tone: 'highlight', display: '90.0%' },
        { label: 'Only the 16 good ones', value: 93.3, tone: 'neutral', display: '93.3%' },
      ]}
      max={100}
      source="Source: What Demonstration Curation Metrics Do to Your Policy (arXiv 2606.10229, June 2026). Average of three trainings. The best finder is the one that scored highest when the length of a recording gave no hint."
    />
  );
}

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
