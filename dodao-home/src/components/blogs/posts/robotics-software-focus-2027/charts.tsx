import { Finding } from '@/components/blogs/charts/ChartCard';
import ColumnChart from '@/components/blogs/charts/ColumnChart';
import RowChart from '@/components/blogs/charts/RowChart';
import ScoreMatrix from '@/components/blogs/charts/ScoreMatrix';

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

export function RobotStepsChart() {
  return (
    <RowChart
      title={
        <>
          AI does well on one-step tasks. With two or three steps, it <Finding>finishes 37% or less</Finding>.
        </>
      }
      legend={[
        { tone: 'highlight', label: 'AI, two or three steps', description: 'Share of tasks finished within four minutes on a real robot arm' },
        { tone: 'neutral', label: 'AI, one step', description: 'Same measure' },
        { tone: 'strong', label: 'Person', description: 'Driving the same arm by remote control' },
      ]}
      rows={[
        { group: 'One step, such as putting a block in a cup', label: 'Person', value: 96.8, tone: 'strong', display: '96.8%' },
        { label: 'GPT-6.2 Astra', value: 85.3, tone: 'neutral', display: '85.3%' },
        { label: 'FLUX-mimic-x', value: 71, tone: 'neutral', display: '71.0%' },
        { group: 'Two or three steps', label: 'Person', value: 76.9, tone: 'strong', display: '76.9%' },
        { label: 'GPT-6.2 Astra', value: 29.5, tone: 'highlight', display: '29.5%' },
        { label: 'FLUX-mimic-x', value: 36.6, tone: 'highlight', display: '36.6%' },
      ]}
      max={100}
      source="Source: PhAIL, Table 3 (arXiv 2612.16633, December 2026), by Positronic Robotics, which sells robot testing. The best general AI and the best robot model of the 12 tested. Only 22 tasks had two or three steps, so those figures are rough."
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

export function AreaScoresChart() {
  return (
    <ScoreMatrix
      title={
        <>
          <Finding>Testing robot AI</Finding> comes first. Fifth place is a five-way tie.
        </>
      }
      legend={{ 3: 'Strong yes', 2: 'Mostly', 1: 'A little', 0: 'No' }}
      questions={['Stays with people', 'Customers pay now', 'Room for a small team', 'Provable cheaply']}
      groups={[
        {
          name: 'The five we picked',
          rows: [
            { label: '1. Testing and failures', scores: [3, 3, 1, 3] },
            { label: '2. Safety guards', scores: [3, 1, 2, 3] },
            { label: '3. Training data', scores: [2, 3, 1, 3] },
            { label: '4. One real job', scores: [2, 3, 2, 2] },
            { label: '5. Force control', scores: [2, 1, 2, 2] },
          ],
        },
        {
          name: 'The five we left out',
          rows: [
            { label: '6. Robot security', scores: [2, 2, 2, 1] },
            { label: '7. Connecting robots to a site', scores: [2, 3, 2, 0] },
            { label: '8. Remote help', scores: [1, 2, 1, 3] },
            { label: '9. Simulated worlds', scores: [1, 3, 0, 3] },
            { label: '10. General robot models', scores: [3, 2, 0, 0] },
          ],
        },
      ]}
      source="Scores are DoDAO's judgement, based on the evidence linked in this post, December 2026. Areas with the same total are ordered by the first question, then the last."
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
