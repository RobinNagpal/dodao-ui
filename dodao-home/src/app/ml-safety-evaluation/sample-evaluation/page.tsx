import SampleEvaluationPage from '@/components/ml-safety-evaluation/SampleEvaluationPage';
import { SAMPLE_PAGE_PATH } from '@/components/ml-safety-evaluation/sampleEvaluationContent';
import { SITE_URL } from '@/utils/siteConfig';
import { Metadata } from 'next';

const title = 'Sample ML safety evaluation: a lab robot cell | DoDAO';
const description =
  'Our ML evaluation for notified bodies, run end to end on a robot cell: an ML hand detector that stops a robot arm, with a technical file review, data and model tests, Annex III checks and a sample test report.';
const url = `${SITE_URL}${SAMPLE_PAGE_PATH}`;
const image = `${SITE_URL}${SAMPLE_PAGE_PATH}/clip-1-stop-and-resume.jpg`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'article', siteName: 'DoDAO', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image], site: '@dodao_io' },
};

export default function SampleEvaluationRoute() {
  return <SampleEvaluationPage />;
}
