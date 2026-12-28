import { Finding } from '@/components/blogs/charts/ChartCard';
import CheckMatrix from '@/components/blogs/charts/CheckMatrix';
import ColumnChart from '@/components/blogs/charts/ColumnChart';
import RowChart from '@/components/blogs/charts/RowChart';

/** Charts for "What to focus on in robotics software in 2027". Values are as published by each source, read December 2026. */

const installations: [string, number][] = [
  ['2015', 254],
  ['2016', 304],
  ['2017', 400],
  ['2018', 423],
  ['2019', 387],
  ['2020', 390],
  ['2021', 526],
  ['2022', 553],
  ['2023', 541],
  ['2024', 542],
];

export function RobotInstallationsChart() {
  return (
    <ColumnChart
      title={
        <>
          Factories installed a <Finding>record 603,000 robots</Finding> in 2025.
        </>
      }
      legend={[
        { tone: 'highlight', label: '2025', description: 'New industrial robots installed worldwide, thousands' },
        { tone: 'neutral', label: 'Earlier years', description: 'Same measure' },
        { tone: 'faint', label: '2026', description: 'Forecast' },
      ]}
      columns={[
        ...installations.map(([label, value]) => ({ label, value, tone: 'neutral' as const })),
        { label: '2025', value: 603, tone: 'highlight' },
        { label: '2026', value: 655, tone: 'faint' },
      ]}
      ticks={[0, 200, 400, 600, 800]}
      format={(value) => (value === 0 ? '0' : `${value}k`)}
      measures={['Year', 'Robots installed']}
      source="Source: International Federation of Robotics, World Robotics 2026."
    />
  );
}

export function DeveloperJobsChart() {
  return (
    <ColumnChart
      title={
        <>
          Jobs for the <Finding>youngest developers</Finding> shrank. Every group over 30 grew.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Ages 22 to 25', description: 'US software developer jobs, change from November 2022 to September 2026' },
        { tone: 'neutral', label: 'Older groups', description: 'Same measure' },
      ]}
      columns={[
        { label: '22–25', value: -18.6, tone: 'highlight' },
        { label: '26–30', value: -4.2, tone: 'neutral' },
        { label: '31–34', value: 6.7, tone: 'neutral' },
        { label: '35–40', value: 12.8, tone: 'neutral' },
        { label: '41–49', value: 20.2, tone: 'neutral' },
        { label: '50+', value: 7.7, tone: 'neutral' },
      ]}
      ticks={[-30, -20, -10, 0, 10, 20, 30]}
      format={(value) => `${value > 0 ? '+' : ''}${value}%`}
      measures={['Age', 'Change in jobs']}
      source="Source: Stanford Digital Economy Lab index of ADP payroll data, October 2026 release, as reported by DataHub. Covers a fixed sample of firms, not the whole country."
    />
  );
}

const robotModels: [string, number][] = [
  ['InternVLA-A1', 7.2],
  ['GalaxeaVLA (G0)', 4.4],
  ['Xiaomi-Robotics-0', 3.9],
  ['X-VLA', 3.3],
  ['GR00T-N1.7', 1.7],
  ['π0', 1.7],
  ['StarVLA-α', 1.7],
  ['Spirit v1.5', 0.6],
  ['DM0', 0],
];

export function RobotModelSuccessChart() {
  return (
    <RowChart
      title={
        <>
          The best general robot model finished only <Finding>1 attempt in 8</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Best model', description: 'Share of 180 attempts finished, across 18 tasks on real robot arms' },
        { tone: 'neutral', label: 'Other models', description: 'Same test' },
      ]}
      rows={[
        { label: 'π0.5', value: 12.8, tone: 'highlight', display: '12.8%' },
        ...robotModels.map(([label, value]) => ({ label, value, tone: 'neutral' as const, display: `${value}%` })),
      ]}
      max={15}
      source="Source: RoboDojo benchmark, Table 2 (arXiv 2607.04434, July 2026)."
    />
  );
}

export function RobotRepairChart() {
  return (
    <RowChart
      title={
        <>
          AI got 49 of 50 faulty robot programs to pass. It <Finding>fully fixed 17</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Fully fixed', description: 'Both planted faults were removed' },
        { tone: 'neutral', label: 'Other results', description: 'On the same 50 programs, each with two faults' },
      ]}
      rows={[
        { label: 'Passed the checks', value: 49, tone: 'neutral', display: '49 of 50' },
        { label: 'Both faults removed', value: 17, tone: 'highlight', display: '17 of 50' },
        { label: 'Both causes named without seeing the code', value: 10, tone: 'neutral', display: '10 of 50' },
      ]}
      max={50}
      source="Source: RoboDx, results for Claude Opus 5.5 (arXiv 2611.23816, November 2026). Navigation software running in a robot simulator."
    />
  );
}

export function SafeFromAutomationChart() {
  return (
    <CheckMatrix
      title={
        <>
          We think safety guards and failure replay are <Finding>hardest to automate</Finding>.
        </>
      }
      legend={{ Yes: 'Clearly true of this work', Partly: 'True of some of it', No: 'Mostly not true' }}
      checks={['Needs a real robot', 'Someone must answer for it', 'Changes at every site', 'Little public data']}
      groups={[
        {
          name: 'The five jobs we would pick',
          rows: [
            { label: 'Safety guards', answers: ['Yes', 'Yes', 'Yes', 'Partly'] },
            { label: 'Failure replay', answers: ['Yes', 'Partly', 'Yes', 'Yes'] },
            { label: 'Release checks', answers: ['Yes', 'Partly', 'Partly', 'Yes'] },
            { label: 'Force control', answers: ['Yes', 'No', 'Partly', 'Yes'] },
            { label: 'Human movement data', answers: ['Yes', 'No', 'Partly', 'Partly'] },
          ],
        },
        {
          name: 'For comparison',
          rows: [
            { label: 'Standard ROS 2 code', answers: ['Partly', 'No', 'No', 'No'] },
            { label: 'Common object detection', answers: ['No', 'No', 'Partly', 'No'] },
            { label: 'Simple simulated scenes', answers: ['No', 'No', 'No', 'No'] },
          ],
        },
      ]}
      source="These answers are DoDAO's judgement, not a measurement."
    />
  );
}

const skills: [string, number][] = [
  ['Python', 49],
  ['C++', 36],
  ['Linux', 19],
  ['ROS or ROS 2', 9],
  ['Mapping and localization', 9],
  ['PyTorch, deep learning', 9],
  ['MATLAB or Simulink', 7],
  ['Robot learning', 7],
  ['Motion planning', 7],
  ['PLCs, industrial networks', 5],
  ['Embedded C, real-time', 5],
  ['GPU programming', 4],
  ['Named simulators', 3],
];

export function EmployerSkillsChart() {
  return (
    <RowChart
      title={
        <>
          Robot employers ask for <Finding>Python, C++ and Linux</Finding> first.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'Top three', description: 'Share of 2,810 US robotics engineering job ads that name the skill' },
        { tone: 'neutral', label: 'Other software skills', description: 'Same measure' },
      ]}
      rows={skills.map(([label, value], index) => ({ label, value, tone: index < 3 ? 'highlight' : 'neutral', display: `${value}%` }))}
      max={50}
      source="Source: Apollo Technical, Robotics Engineering Report 2026, December 2026 count. Found by keyword; two hardware design skills left out."
    />
  );
}
