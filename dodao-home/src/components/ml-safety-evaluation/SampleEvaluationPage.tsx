import { Footer } from '@/components/home/DoDAOHome/components/Footer';
import LoopingVideo from '@/components/home/DoDAOHome/components/LoopingVideo';
import { PdfDownload } from '@/components/home/DoDAOHome/components/ServicePageParts';
import { ActionLink, SectionIntro } from '@/components/home/DoDAOHome/components/SiteUi';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  CpuChipIcon,
  CubeTransparentIcon,
  DocumentMagnifyingGlassIcon,
  DocumentTextIcon,
  FingerPrintIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { ML_EVAL_CONTACT_MAILTO } from './mlEvaluationContent';
import {
  Clip,
  clips,
  coverageNote,
  declaredLimits,
  designRules,
  facts,
  fairTest,
  identification,
  needsTheMachine,
  PackageResult,
  packageResults,
  questions,
  recordPoints,
  reportContents,
  SAMPLE_REPORT_PDF,
  safetyFunction,
  scopeCheck,
  technicalFileContents,
  TECHNICAL_FILE_REQUEST_MAILTO,
  testedInSimulation,
  traceRows,
  Verdict,
} from './sampleEvaluationContent';

function ReportDownload({ onViewport = false }: { onViewport?: boolean }) {
  return <PdfDownload pdf={SAMPLE_REPORT_PDF} label="Download the sample test report" onViewport={onViewport} />;
}

/** A clip in a dark frame, for the sections that show one part of the demo. */
function ClipFrame({ clip, caption }: { clip: Clip; caption: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-3xl bg-viewport ring-1 ring-border shadow-[0_24px_60px_-24px_rgb(var(--primary-rgb)/0.5)]">
        <LoopingVideo src={clip.src} poster={clip.poster} label={clip.label} className="block aspect-video w-full bg-viewport object-contain" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

const verdictTone: Record<Verdict, string> = {
  Pass: 'bg-success/15 text-success ring-success/30',
  'Gap list': 'bg-warning/15 text-warning ring-warning/30',
};

function VerdictBadge({ verdict }: { verdict: Verdict }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${verdictTone[verdict]}`}>{verdict}</span>;
}

function Hero() {
  return (
    <section className="dodao-glow relative overflow-hidden bg-bg">
      <div
        className="dodao-viewport-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_70%_at_30%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <a href="/ml-safety-evaluation" className="hover:text-heading">
            ML evaluation for notified bodies
          </a>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-accent">Sample evaluation</span>
        </nav>
        <h1 className="font-display mt-5 max-w-4xl text-balance text-4xl font-semibold leading-[1.04] text-heading sm:text-5xl lg:text-6xl">
          Our ML evaluation, run end to end on a robot cell.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-body">
          We added an ML safety function to our centrifuge-loading robot: a ceiling camera and a hand detector that slow or stop the arm when a person reaches
          in. Then we ran all three packages on it, the way a notified body would ask: the technical file review, the data and model tests, and the Annex III
          checks. The outcome is a full technical file and a test report.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ActionLink href="#results" size="lg">
            See the results
          </ActionLink>
          <ReportDownload />
        </div>

        <figure className="mt-12 lg:mt-16">
          <div className="overflow-hidden rounded-3xl bg-viewport ring-1 ring-border shadow-[0_30px_80px_-30px_rgb(var(--primary-rgb)/0.6)]">
            <LoopingVideo
              src={clips.full.src}
              poster={clips.full.poster}
              label={clips.full.label}
              controls
              className="block aspect-video w-full bg-viewport object-contain"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-heading ring-1 ring-inset ring-accent/25">Sample evaluation</span>
            <span>Our own robot cell, in physics simulation (MuJoCo), with models of the real arm, camera and sensors.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section className="border-y border-border bg-surface">
      <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-border px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
        {facts.map((fact) => (
          <div key={fact.label} className="py-7 sm:pr-6 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <dt className="text-sm font-medium text-accent">{fact.label}</dt>
            <dd className="mt-2 text-base leading-7 text-heading">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function SafetyFunction() {
  return (
    <section className="dodao-light bg-bg py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <SectionIntro
            kicker="The item under test"
            title={<span className="block text-balance">Slow down, stop, carry on</span>}
            lead="A technician shares the bench with the robot and sooner or later reaches in while the arm moves. This is the safety function the technical file describes."
          />
          <ol className="mt-10 space-y-3">
            {safetyFunction.map((row, index) => (
              <li key={row.when} className="flex gap-4 rounded-2xl bg-surface p-5 ring-1 ring-border">
                <span className="font-display text-sm font-semibold text-accent" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-semibold text-heading">{row.when}</p>
                  <p className="mt-1 text-[0.95rem] leading-6 text-body">{row.then}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7">
          <ClipFrame clip={clips.stopAndResume} caption="A hand inside the stop distance: the arm stops, then carries on once the hand has gone." />
          <ul className="mt-8 space-y-3">
            {designRules.map((rule) => (
              <li key={rule} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-link" aria-hidden="true" />
                {rule}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-3xl bg-primary/10 p-6 ring-1 ring-inset ring-primary/30">
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-heading">
              <DocumentMagnifyingGlassIcon className="h-6 w-6 text-primary" aria-hidden="true" />
              {scopeCheck.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-7 text-body">{scopeCheck.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const fairIcons = [FingerPrintIcon, LockClosedIcon, ShieldCheckIcon, CheckCircleIcon];

function FairTest() {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-28">
      <div className="dodao-viewport-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          kicker="Before the first result"
          title={<span className="block text-balance">A test nobody can say was tuned</span>}
          lead="A result only counts if nobody can say the rules changed after the results, or that the model had already seen the test pictures. So all of this was fixed first."
        />
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {fairTest.map((item, index) => {
              const Icon = fairIcons[index];
              return (
                <li key={item.title} className="rounded-3xl bg-surface/80 p-6 ring-1 ring-border backdrop-blur">
                  <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold text-heading">{item.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-6 text-body">{item.text}</p>
                </li>
              );
            })}
          </ul>
          <div className="lg:col-span-6">
            <ClipFrame clip={clips.whatTheModelSees} caption="The detector on sealed test pictures, condition by condition." />
            <p className="mt-6 rounded-2xl bg-surface p-5 text-[0.95rem] leading-7 text-body ring-1 ring-border">{coverageNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const packageIcons = [DocumentMagnifyingGlassIcon, CpuChipIcon, ShieldCheckIcon];

function ResultCard({ result }: { result: PackageResult }) {
  const Icon = packageIcons[result.number - 1];
  return (
    <article className="flex flex-col rounded-3xl bg-surface p-7 ring-1 ring-border sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium text-accent">Package {result.number}</p>
            <h3 className="text-xl font-semibold leading-tight text-heading">{result.title}</h3>
          </div>
        </div>
        <VerdictBadge verdict={result.verdict} />
      </div>
      <p className="font-display mt-7 text-5xl font-semibold text-heading">{result.headline}</p>
      <p className="mt-1 text-[0.95rem] text-muted">{result.headlineLabel}</p>
      <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
        {result.points.map((point) => (
          <li key={point} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
            <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-primary" aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Results() {
  return (
    <section id="results" className="dodao-light scroll-mt-20 bg-bg py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          kicker="The results"
          title={<span className="block text-balance">Three packages, three outputs</span>}
          lead="The same three packages we offer notified bodies, each with the output it promises: a gap list, results with their confidence, and a verdict per requirement."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {packageResults.map((result) => (
            <ResultCard key={result.number} result={result} />
          ))}
        </div>
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-heading sm:text-3xl">Breaking it on purpose</h3>
            <p className="mt-4 text-[0.95rem] leading-7 text-body">
              The law asks that a fault in the control system never leads to danger. So during real jobs, with a person reaching in, we broke the camera and the
              detector at random moments and pressed the emergency stop. Each case was judged by fixed rules: hold within 150 ms, be still within 0.35 s, no
              movement during the fault, and restart only after a full second of good pictures.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ClipFrame clip={clips.cameraFault} caption="The safety camera fails mid-job: the arm stops, and carries on once good pictures return." />
          </div>
        </div>
      </div>
    </section>
  );
}

function Traceability() {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          kicker="From clause to result"
          title={<span className="block text-balance">Every result points to a clause</span>}
          lead="An extract from the report. Each requirement, the test we ran for it, and what came out."
        />
        <div className="mt-12 overflow-x-auto rounded-3xl bg-surface ring-1 ring-border">
          <table className="w-full min-w-[52rem] text-left">
            <thead>
              <tr className="border-b border-border text-sm text-heading">
                <th scope="col" className="px-6 py-4 font-semibold">
                  Requirement
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Test
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  Result
                </th>
                <th scope="col" className="px-6 py-4 font-semibold">
                  <span className="sr-only">Verdict</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {traceRows.map((row) => (
                <tr key={row.requirement} className="border-b border-border align-top last:border-0">
                  <td className="px-6 py-4">
                    <p className="text-[0.95rem] font-medium leading-6 text-heading">{row.requirement}</p>
                    <p className="mt-1 font-mono text-xs text-accent">{row.ref}</p>
                  </td>
                  <td className="px-6 py-4 text-[0.95rem] leading-6 text-body">{row.test}</td>
                  <td className="px-6 py-4 text-[0.95rem] leading-6 text-body">{row.result}</td>
                  <td className="px-6 py-4 text-right">
                    <VerdictBadge verdict="Pass" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const recordIcons = [ClipboardDocumentCheckIcon, LockClosedIcon, FingerPrintIcon];

function OnRecord() {
  return (
    <section className="dodao-light bg-bg py-24 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-7">
          <ClipFrame clip={clips.onRecord} caption="The safety log of one stop: every decision, chained and signed." />
          <div className="mt-6 rounded-3xl bg-surface p-6 ring-1 ring-border">
            <p className="text-sm font-medium text-muted">What every result traces to</p>
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-[auto_1fr]">
              {identification.map((item) => (
                <div key={item.label} className="contents">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="font-mono text-heading">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="lg:col-span-5">
          <SectionIntro kicker="On record" title={<span className="block text-balance">Every decision can be checked</span>} />
          <ul className="mt-10 space-y-7">
            {recordPoints.map((item, index) => {
              const Icon = recordIcons[index];
              return (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-inset ring-primary/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-heading">{item.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-6 text-body">{item.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Deliverables() {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-28">
      <div className="dodao-viewport-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          kicker="What came out"
          title={<span className="block text-balance">Two documents, one from each side</span>}
          lead="The manufacturer’s technical file says what the machine is and why it is safe. The test report says what was tested, against what, and with what result."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="flex flex-col rounded-3xl bg-primary p-7 text-primary-text sm:p-9">
            <ClipboardDocumentCheckIcon className="h-8 w-8" aria-hidden="true" />
            <p className="mt-5 text-sm font-medium text-primary-text/80">The tester’s side</p>
            <h3 className="font-display mt-1 text-3xl font-semibold">Sample test report</h3>
            <ul className="mt-6 space-y-2.5">
              {reportContents.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] leading-6">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-primary-text/80" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <ReportDownload onViewport />
            </div>
          </article>
          <article className="flex flex-col rounded-3xl bg-surface p-7 ring-1 ring-border sm:p-9">
            <DocumentTextIcon className="h-8 w-8 text-accent" aria-hidden="true" />
            <p className="mt-5 text-sm font-medium text-accent">The manufacturer’s side</p>
            <h3 className="font-display mt-1 text-3xl font-semibold text-heading">Technical file</h3>
            <p className="mt-3 text-[0.95rem] leading-7 text-body">
              Written to Annex IV, with every result in it. Parts that need the real machine or the manufacturer’s data are marked as open.
            </p>
            <ul className="mt-6 space-y-2.5">
              {technicalFileContents.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-link" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <ActionLink href={TECHNICAL_FILE_REQUEST_MAILTO} variant="secondary">
                Available on request
              </ActionLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function SimulationAndMachine() {
  return (
    <section className="dodao-light bg-bg py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionIntro
          kicker="Simulation and the real machine"
          title={<span className="block text-balance">Clear about what simulation can show</span>}
          lead="On a real job, simulation does the wide search across thousands of conditions, and the trials you rely on run on the specimen. The report keeps the two apart."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-surface p-7 ring-1 ring-border">
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-heading">
              <CubeTransparentIcon className="h-6 w-6 text-primary" aria-hidden="true" />
              Tested in simulation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {testedInSimulation.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-success" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-surface p-7 ring-1 ring-border">
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-heading">
              <WrenchScrewdriverIcon className="h-6 w-6 text-primary" aria-hidden="true" />
              Needs the real machine
            </h3>
            <ul className="mt-5 space-y-2.5">
              {needsTheMachine.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
                  <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-warning" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-surface p-7 ring-1 ring-border">
            <h3 className="flex items-center gap-2.5 text-lg font-semibold text-heading">
              <DocumentMagnifyingGlassIcon className="h-6 w-6 text-primary" aria-hidden="true" />
              Declared, not hidden
            </h3>
            <ul className="mt-5 space-y-2.5">
              {declaredLimits.map((item) => (
                <li key={item} className="flex gap-2.5 text-[0.95rem] leading-6 text-body">
                  <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function OpenQuestions() {
  return (
    <section className="relative overflow-hidden bg-bg py-24 sm:py-28">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionIntro
            kicker="For the notified body"
            title={<span className="block text-balance">The questions the report hands over</span>}
            lead="No standard yet says how to test ML for safety. The report ends with the points only a notified body can settle."
          />
          <ActionLink href="/ml-safety-evaluation#packages" variant="secondary" className="mt-8">
            See the three packages
          </ActionLink>
        </div>
        <ol className="space-y-4 lg:col-span-7">
          {questions.map((question, index) => (
            <li key={question} className="flex gap-4 rounded-2xl bg-surface p-5 text-[0.95rem] leading-6 text-heading ring-1 ring-border">
              <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-text">
                {index + 1}
              </span>
              {question}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden bg-viewport">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <LoopingVideo src={clips.stopAndResume.src} poster={clips.stopAndResume.poster} label="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-viewport/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-viewport via-viewport/80 to-primary/30" />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] text-on-viewport sm:text-5xl lg:text-6xl">The same method, on your next file.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-on-viewport/80">
            Pick one upcoming Annex I Part A application. We propose a detailed test plan for the ML tasks, with methods and pass criteria, for your team to
            review.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ActionLink href={ML_EVAL_CONTACT_MAILTO} size="lg">
              Email info@dodao.com
            </ActionLink>
            <ActionLink href="/robotics/use-cases/centrifuge-loading" size="lg" variant="onColor">
              See the robot cell
            </ActionLink>
          </div>
          <div className="mt-8">
            <ReportDownload onViewport />
          </div>
          <a
            href="/ml-safety-evaluation"
            className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-on-viewport/80 underline-offset-4 hover:text-on-viewport hover:underline"
          >
            Back to ML evaluation for notified bodies
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function SampleEvaluationPage() {
  return (
    <div>
      <Hero />
      <Facts />
      <SafetyFunction />
      <FairTest />
      <Results />
      <Traceability />
      <OnRecord />
      <Deliverables />
      <SimulationAndMachine />
      <OpenQuestions />
      <Contact />
      <Footer showSiteLinks />
    </div>
  );
}
