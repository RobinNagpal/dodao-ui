import { Finding } from '@/components/blogs/charts/ChartCard';
import RowChart from '@/components/blogs/charts/RowChart';

/**
 * Charts for "How to replay a robot failure from its logs". The simulation numbers are the
 * output of public/blogs/code/failure_replay.py; run it again if you change that file.
 */

export function SimulatorHelpsChart() {
  return (
    <RowChart
      title={
        <>
          AI found the fault in <Finding>almost every case</Finding> once it could compare with a simulator.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'With simulator results', description: 'Faults named correctly, out of 94' },
        { tone: 'neutral', label: 'Measurements only', description: 'Same faults, same four AI models' },
      ]}
      rows={[
        { group: 'Measurements only', label: 'Weakest of four models', value: 27, tone: 'neutral', display: '27 of 94' },
        { label: 'Best of four models', value: 38, tone: 'neutral', display: '38 of 94' },
        { group: 'With what the simulator shows for each possible fault', label: 'Weakest of four models', value: 89, tone: 'highlight', display: '89 of 94' },
        { label: 'Best of four models', value: 94, tone: 'highlight', display: '94 of 94' },
      ]}
      max={94}
      source="Source: RoboDx (arXiv 2611.23816, November 2026). Faults planted in simulated navigation software."
    />
  );
}

export function ReplayStepsChart() {
  return (
    <RowChart
      title={
        <>
          The recorded commands alone repeated <Finding>4 of 200</Finding> crashes.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Commands only', description: 'Crashes that happened again within 10 cm of the real spot' },
        { tone: 'neutral', label: 'With more from the log', description: 'Same 200 crashes, each step adds to the one above' },
      ]}
      rows={[
        { label: 'Commands only', value: 4, tone: 'highlight', display: '4 of 200' },
        { label: '+ exact start position', value: 40, tone: 'neutral', display: '40 of 200' },
        { label: '+ missed control beats', value: 63, tone: 'neutral', display: '63 of 200' },
        { label: '+ software run again with the fault', value: 177, tone: 'neutral', display: '177 of 200' },
      ]}
      max={200}
      source="Source: DoDAO, our own 2D simulation of a wheeled robot driving through a doorway."
    />
  );
}

export function QuickFixChart() {
  return (
    <RowChart
      title={
        <>
          Driving slower looked like a fix, but <Finding>not for the late camera</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Late camera', description: 'Saved crashes that no longer happen when the robot drives 40% slower' },
        { tone: 'neutral', label: 'Other faults', description: 'Same measure' },
      ]}
      rows={[
        { label: 'Slipping wheel', value: 100, tone: 'neutral', display: '67 of 67' },
        { label: 'Slow motors', value: 100, tone: 'neutral', display: '66 of 66' },
        { label: 'Late camera', value: (24 / 67) * 100, tone: 'highlight', display: '24 of 67' },
      ]}
      max={100}
      source="Source: DoDAO, same simulation. Ten of the slow-motor crashes did not repeat in the replay even without a fix."
    />
  );
}
