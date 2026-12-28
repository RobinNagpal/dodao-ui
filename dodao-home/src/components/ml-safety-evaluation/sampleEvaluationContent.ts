/**
 * Content for /ml-safety-evaluation/sample-evaluation: the three packages of /ml-safety-evaluation
 * run end to end on one ML safety function, in our centrifuge-loading cell.
 *
 * Audience: notified bodies. Facts come from robotics-lab-project/v3-safety-demo (docs/3-testing and
 * technical-file/), read December 2026. On purpose, the page gives no test dates, and the downloadable
 * report is the curated sample (source: reports/service-overview-source/sample-test-report.html). The
 * technical file itself is shared on request only.
 */

const MEDIA = '/ml-safety-evaluation/sample-evaluation';

export const SAMPLE_PAGE_PATH = '/ml-safety-evaluation/sample-evaluation';

export const SAMPLE_REPORT_PDF = {
  href: `${MEDIA}/dodao-sample-ml-test-report.pdf`,
  fileName: 'DoDAO - Sample ML safety test report.pdf',
  details: 'PDF · 5 pages · 418 KB',
};

export const TECHNICAL_FILE_REQUEST_MAILTO = 'mailto:info@dodao.com?subject=Sample%20evaluation%3A%20technical%20file%20request';

export type Clip = { src: string; poster: string; label: string };

function clip(name: string, label: string): Clip {
  return { src: `${MEDIA}/${name}.mp4`, poster: `${MEDIA}/${name}.jpg`, label };
}

export const clips = {
  full: {
    src: `${MEDIA}/demo.mp4`,
    poster: `${MEDIA}/demo-poster.jpg`,
    label:
      'A robot arm loads a centrifuge while a ceiling camera watches. A hand reaches in, the arm stops and then carries on; the detector is shown on test pictures, a camera fault stops the arm, and the safety log records every decision',
  },
  stopAndResume: clip('clip-1-stop-and-resume', 'A hand reaches inside the stop distance, the arm stops, and it carries on once the hand has gone'),
  whatTheModelSees: clip(
    'clip-2-what-the-model-sees',
    'The hand detector on test pictures it was never trained on, across gloves, skin, light and partly hidden hands'
  ),
  cameraFault: clip('clip-3-camera-fault', 'The safety camera fails during a job, the arm stops, and it carries on once good pictures return'),
  onRecord: clip('clip-4-on-record', 'The signed safety log of a stop: one chained entry per decision'),
};

export const facts = [
  { label: 'Item under test', value: 'A YOLO hand detector and the safety layer around it' },
  { label: 'Machine', value: 'A UR5e that loads a centrifuge, on a lab bench shared with a technician' },
  { label: 'Regulation', value: '(EU) 2023/1230: Annex I Part A, Annex III 1.1.9 and 1.2.1, Annex IV' },
  { label: 'Evidence', value: 'Technical file, test report, raw data, scripts and fingerprints' },
];

/** The safety function, as the file states it. */
export const safetyFunction = [
  { when: 'Someone steps up to the bench', then: 'A floor scanner sees them and the arm drops to 25% speed.' },
  { when: 'A hand comes within the stop distance', then: 'The camera’s ML model finds the hand, depth gives its distance, and the arm stops gently.' },
  { when: 'No hand is too close for 1 second', then: 'The arm carries on from where it stopped.' },
  { when: 'The camera or the model fails', then: 'The arm stops. When in doubt, stopping is always the choice.' },
];

export const designRules = [
  'Only the hand-finding is ML. Everything after “here is a hand” is fixed code anyone can read and check.',
  'The ML cannot switch off the other checks. Speed limits, the emergency stop and the floor scanner work whatever the model does.',
  'Only approved, signed model versions can run, with the settings they were tested with.',
];

/** The scope question the cell raises: two ML models, one safety function. */
export const scopeCheck = {
  title: 'Two ML models in the cell, one in scope',
  text: 'The cell also uses SAM 3 to find the tubes in the racks. That model does a task, not a safety function, so it is outside Annex I, Part A. Only the hand detector is. The report says so, and why.',
};

/** What made the test fair, all set before the first result. */
export const fairTest = [
  {
    title: 'A fingerprint for every picture',
    text: 'Every training and test picture has a SHA-256 fingerprint. We can prove which pictures trained the model, and that no test picture was used in training.',
  },
  {
    title: 'The procedure signed first',
    text: 'Scripts, model, settings, pass marks and commands were fingerprinted and signed before testing. If anything changes, the test scripts refuse to run.',
  },
  {
    title: 'A sealed test set, used once',
    text: '7,650 new pictures from 12 robot jobs the model never saw, kept locked and opened once, for the final test.',
  },
  {
    title: 'Labels checked by eye',
    text: '200 labels checked by hand with no errors, and rule checks on all 14,250 pictures.',
  },
];

export const coverageNote =
  'Each claimed condition (glove colour, skin tone, light level, hand size and more) has at least 299 hands close to the robot. Zero misses in 299 shows a miss rate below 1% at 95% confidence. Conditions with fewer examples are reported, not claimed.';

export type Verdict = 'Pass' | 'Gap list';

export type PackageResult = {
  number: number;
  title: string;
  headline: string;
  headlineLabel: string;
  verdict: Verdict;
  points: string[];
};

/** Results per package, matching the package numbers on /ml-safety-evaluation. */
export const packageResults: PackageResult[] = [
  {
    number: 1,
    title: 'Technical file review',
    headline: '45',
    headlineLabel: 'gaps found and rated, each with what closes it',
    verdict: 'Gap list',
    points: [
      'Scope settled: one ML function ensures safety, the hand detector',
      'The “frozen model” claim confirmed in the code: nothing trains or changes the model while the robot runs',
      '20 gaps closable in simulation, 19 needing the manufacturer or the real machine, 6 declared limits',
      'The 3 blocking gaps (risk estimation, performance level, real images) all need the manufacturer or the real machine',
    ],
  },
  {
    number: 2,
    title: 'Data, performance and robustness',
    headline: '≤ 0.75%',
    headlineLabel: 'of hands close to the robot missed, at 95% confidence',
    verdict: 'Pass',
    points: [
      '16 of 3,252 hands close to the robot missed on the sealed test set',
      'No false alarm in 7,272 pictures of an empty bench',
      'Data traced by fingerprint, test set kept apart from training, labels checked',
      'Every claimed condition under 1% missed',
    ],
  },
  {
    number: 3,
    title: 'Annex III safety requirements',
    headline: '450 of 450',
    headlineLabel: 'faults and emergency stops handled safely',
    verdict: 'Pass',
    points: [
      'Late, frozen, repeated and missing pictures, a dead camera, a crashed, wrong or slow detector: 50 of each, injected during real jobs',
      '50 emergency-stop presses, including while the arm was slowed or held',
      'A detector answering at random never made the arm faster or moved it outside its area',
      'Every stop finished in the time allowed (longest 0.333 s of 0.35 s)',
    ],
  },
];

/** Requirement to test to result, as in the report. */
export const traceRows = [
  {
    requirement: 'Stay within the task and movement space',
    ref: 'Annex III 1.2.1',
    test: 'A detector that answers at random, in real jobs',
    result: 'Speeds within limits, arm inside its area, 3 of 3 jobs',
  },
  {
    requirement: 'Allow correction at all times',
    ref: 'Annex III 1.2.1',
    test: 'Emergency stops during jobs, also while slowed or held',
    result: '50 of 50 latched; still within 0.023 s; reset alone moves nothing',
  },
  {
    requirement: 'Faults must not lead to hazards',
    ref: 'Annex III 1.2.1',
    test: '400 camera and detector faults, at random moments, with a person reaching in',
    result: '400 of 400 held safely; longest fault to hold 0.1 s',
  },
  {
    requirement: 'Record safety decisions',
    ref: 'Annex III 1.2.1',
    test: 'Rebuild every decision from the log; edit entries without the key',
    result: 'Every decision replayed; every edit detected',
  },
  {
    requirement: 'Protect safety software and data',
    ref: 'Annex III 1.1.9',
    test: 'Hand-edit the model list, swap model bytes, load a revoked version',
    result: 'All refused and logged',
  },
  {
    requirement: 'Test results for the ML safety function',
    ref: 'Annex IV (g)',
    test: 'Sealed test set, per glove, skin, light and hand size',
    result: '≤ 0.75% missed close hands; 0 false alarms in 7,272',
  },
];

/** What every result traces to. Values are from the report's identification table. */
export const identification = [
  { label: 'Model', value: 'YOLO11n, version v5' },
  { label: 'Model SHA-256', value: '9f3e9941…22bbc6' },
  { label: 'Settings, signed with it', value: 'threshold 0.1 · 640 px' },
  { label: 'Training data', value: '0ee019bb…fcd6120' },
  { label: 'Stop distance', value: '1.92 m full speed · 0.82 m reduced' },
];

export const recordPoints = [
  {
    title: 'A signed safety log',
    text: 'One entry per decision, each chained to the one before by a keyed hash. No entry can be changed or removed without it showing.',
  },
  {
    title: 'A signed model list',
    text: 'Approved model versions with their fingerprints, settings and stop distances. A model that is not on it, or has changed, does not load.',
  },
  {
    title: 'Code traced in every result',
    text: 'Each result file records the code version and the fingerprints of the files that made it, so every number can be rerun.',
  },
];

export const reportContents = [
  'Item under test, with model, data and settings fingerprints',
  'The basis: clauses and the standards used as guidance',
  'How each test was run, and its pass mark',
  'Results per requirement, with the confidence in each number',
  'The technical file gap list',
  'What was not tested, and questions for the notified body',
];

export const technicalFileContents = [
  'Description, intended use and operating conditions in numbers',
  'Risk list and the safety functions',
  'Data, development and validation of the model',
  'Test results, logging design and the update process',
];

export const testedInSimulation = [
  'Model performance on 7,650 sealed pictures',
  'Hundreds of reaches by a simulated person, with varied gloves, skin, light and hand size',
  '450 injected faults and emergency stops in real jobs',
  'The log, the model list and tampering',
  'Stop distance and stop timing',
];

export const needsTheMachine = [
  'Real camera images and real lighting',
  'The real arm’s stopping time and distance',
  'A real floor scanner',
  'Contact forces (ISO/TS 15066)',
  'Timing on the target computer, and the security of the camera link',
];

export const declaredLimits = [
  'Partly hidden hands had too few examples to claim a rate, so they are reported, not claimed',
  'The robot’s own task program can trigger a safe stop, or give up after many stops: no hazard, but the job ends',
  'Robustness tests such as glare, a moved camera and missing depth are planned, not yet run',
];

export const questions = [
  'Is a frozen, version-controlled model “self-evolving” under Annex I, Part A?',
  'Must the required performance level be reached without crediting the ML?',
  'Are the pass marks acceptable: at most 1% of close hands missed at 95% confidence, and no failure in at least 299 reaches?',
  'Is “reported, not claimed” acceptable for conditions with too few examples?',
  'How much of the evidence may come from simulation?',
];
