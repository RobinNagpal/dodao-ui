import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "How to clean training data for robots". Values are as published by each source, read December 2026. */

export function SomethingMovedChart() {
  return (
    <RowChart
      title={
        <>
          A new camera position <Finding>cut success in half</Finding>. A new background changed almost nothing.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Success', description: 'Share of tries where a real robot did what the instruction said' }]}
      rows={[
        { label: 'Nothing changed', value: 91.7, tone: 'neutral', display: '91.7%' },
        { label: 'New background', value: 88.9, tone: 'neutral', display: '88.9%' },
        { label: 'New light', value: 83.3, tone: 'neutral', display: '83.3%' },
        { label: 'Other objects nearby', value: 80.6, tone: 'neutral', display: '80.6%' },
        { label: 'New table surface', value: 52.8, tone: 'highlight', display: '52.8%' },
        { label: 'New camera position', value: 45.8, tone: 'highlight', display: '45.8%' },
      ]}
      max={100}
      source="Source: Decomposing the Generalization Gap in Imitation Learning (arXiv 2307.03659, July 2023). All its training examples were recorded from one camera position."
    />
  );
}

export function NewPeopleChart() {
  return (
    <RowChart
      title={
        <>
          New people made the robot worse, <Finding>until somebody showed them how</Finding>.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Success', description: 'Share of tries where a real robot arm got the egg onto the plate' }]}
      rows={[
        { label: 'One skilled person', value: 60, tone: 'neutral', display: '60%' },
        { label: 'New people added, no help', value: 30, tone: 'highlight', display: '30%' },
        { label: 'New people added, with help', value: 85, tone: 'highlight', display: '85%' },
      ]}
      max={100}
      source="Source: Eliciting Compatible Demonstrations for Multi-Human Imitation Learning (arXiv 2210.08073, October 2022). Average of four people. Each one recorded without help first, so practice may explain a part of the gain."
    />
  );
}

export function TargetedExamplesChart() {
  return (
    <RowChart
      title={
        <>
          68 examples in the right places took the robot <Finding>from 40% to 96.7%</Finding>.
        </>
      }
      legend={[{ tone: 'highlight', label: 'Success', description: 'Share of tries where a real SO-101 picked up the tube' }]}
      rows={[
        { label: '50 normal examples', value: 40, tone: 'neutral', display: '40%' },
        { label: '+ 25 where it failed', value: 60, tone: 'highlight', display: '60%' },
        { label: '+ 32 more', value: 82.5, tone: 'highlight', display: '82.5%' },
        { label: '+ 11 more', value: 96.7, tone: 'highlight', display: '96.7%' },
      ]}
      max={100}
      source="Source: Grab-the-Tube, a hobby project on GitHub (atomictan/lerobot-so101, July 2026). 20 to 40 tries for each bar. In the last test, the robot had 50 seconds instead of 40, and 5 of its 29 successes needed the extra time."
    />
  );
}

export function RepairChart() {
  return (
    <RowChart
      title={
        <>
          Repairing the wrong instructions helped <Finding>more than deleting</Finding> those recordings.
        </>
      }
      legend={[
        {
          tone: 'highlight',
          label: 'Success',
          description: 'Average over four small tasks on a real robot, for the AI model π0.5. Each bar stands for 80 tries',
        },
      ]}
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
