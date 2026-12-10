import { BulletList, BulletListItem } from '@/components/ui/BulletList';
import LegalDocument, { LegalSection, LegalSubheading } from '@/components/ui/sections/LegalDocument';
import SiteFooter from '@/components/ui/sections/SiteFooter';
import TextLink from '@/components/ui/TextLink';
import PageWrapper from '@dodao/web-core/components/core/page/PageWrapper';
import { Metadata } from 'next';
import React from 'react';

const LAST_UPDATED = 'December 10, 2026';
const CONTACT_EMAIL = 'contact@koalagains.com';
const PAGE_URL = 'https://koalagains.com/privacy-policy';
const TITLE = 'Privacy Policy | KoalaGains';
const DESCRIPTION =
  'How KoalaGains collects, uses and protects your personal information, including account details, report-credit payments processed by Stripe, cookies and analytics.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: 'KoalaGains', type: 'website' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

const SECTIONS = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'information-we-collect', title: 'Information we collect' },
  { id: 'how-we-use-information', title: 'How we use your information' },
  { id: 'payments', title: 'Payments and report credits' },
  { id: 'cookies-and-analytics', title: 'Cookies, analytics and session recording' },
  { id: 'ai-generated-reports', title: 'AI-generated reports' },
  { id: 'sharing', title: 'How we share information' },
  { id: 'retention', title: 'How long we keep information' },
  { id: 'security', title: 'Security' },
  { id: 'your-rights', title: 'Your choices and rights' },
  { id: 'international-transfers', title: 'International transfers' },
  { id: 'children', title: "Children's privacy" },
  { id: 'changes', title: 'Changes to this policy' },
  { id: 'contact', title: 'Contact us' },
];

function ContactLink(): React.JSX.Element {
  return (
    <TextLink href={`mailto:${CONTACT_EMAIL}`} size="base" wrap>
      {CONTACT_EMAIL}
    </TextLink>
  );
}

export default function PrivacyPolicyPage(): React.JSX.Element {
  return (
    <>
      <PageWrapper>
        <LegalDocument
          title="Privacy Policy"
          lastUpdated={LAST_UPDATED}
          sections={SECTIONS}
          intro={
            <>
              <p>
                This Privacy Policy explains what personal information KoalaGains collects when you use koalagains.com (the &quot;Service&quot;), how we use it,
                who we share it with, and the choices you have. By using the Service you agree to the practices described here. Please also read our{' '}
                <TextLink href="/terms-of-service" size="base">
                  Terms of Service
                </TextLink>
                .
              </p>
              <p>
                <strong>The short version:</strong> we collect only what we need to run your account, process report-credit purchases and improve the site. We
                never see or store your full card details, and we do not sell your personal information.
              </p>
            </>
          }
        >
          <LegalSection id="who-we-are" number={1} title="Who we are">
            <p>
              KoalaGains is an AI-powered investment research platform built by DoDAO. It publishes research on stocks, ETFs, commodities and tariffs. In this
              policy, &quot;KoalaGains&quot;, &quot;we&quot;, &quot;us&quot; and &quot;our&quot; mean the operator of koalagains.com, which is responsible for
              your personal information. You can reach us at <ContactLink />.
            </p>
          </LegalSection>

          <LegalSection id="information-we-collect" number={2} title="Information we collect">
            <LegalSubheading>Information you give us</LegalSubheading>
            <BulletList>
              <BulletListItem>
                <strong>Account details.</strong> When you sign in with Google we receive your name, email address, profile picture and Google account ID. When
                you sign in with an email link we receive your email address.
              </BulletListItem>
              <BulletListItem>
                <strong>Messages.</strong> If you use our contact form or email us, we receive your name, email address and whatever you write.
              </BulletListItem>
              <BulletListItem>
                <strong>Account activity.</strong> Your favourite stocks and ETFs, the reports you ask us to generate, and your report-credit balance and
                history.
              </BulletListItem>
            </BulletList>

            <LegalSubheading>Information collected automatically</LegalSubheading>
            <BulletList>
              <BulletListItem>
                <strong>Usage and device data.</strong> The pages you visit, links you click, how long you stay, the referring site, your browser and operating
                system, screen size, language and device type.
              </BulletListItem>
              <BulletListItem>
                <strong>Network data.</strong> Your IP address and the approximate location (country or city) we can work out from it. We also keep server logs
                for security, troubleshooting and blocking abusive traffic.
              </BulletListItem>
              <BulletListItem>
                <strong>Cookies and local storage.</strong> See{' '}
                <TextLink href="#cookies-and-analytics" size="base">
                  section 5
                </TextLink>
                .
              </BulletListItem>
            </BulletList>

            <LegalSubheading>Information from payment partners</LegalSubheading>
            <p>
              When you buy report credits, our payment processor Stripe tells us whether the payment succeeded, the amount, the currency and a reference to your
              Stripe customer record. See{' '}
              <TextLink href="#payments" size="base">
                section 4
              </TextLink>
              .
            </p>
          </LegalSection>

          <LegalSection id="how-we-use-information" number={3} title="How we use your information">
            <BulletList>
              <BulletListItem>To create and manage your account and keep you signed in.</BulletListItem>
              <BulletListItem>To sell you report credits, generate the reports you pay for, and keep an accurate credit balance and history.</BulletListItem>
              <BulletListItem>
                To send you service emails: sign-in links, notices when a report you requested is ready (or failed), and replies to your messages.
              </BulletListItem>
              <BulletListItem>To understand how the Service is used, fix problems, and improve our research and features.</BulletListItem>
              <BulletListItem>
                To protect the Service and our users: detect fraud, prevent abuse, block automated scraping and enforce our Terms.
              </BulletListItem>
              <BulletListItem>To meet legal, tax and accounting obligations, and to respond to lawful requests.</BulletListItem>
            </BulletList>
            <p>
              Where privacy laws require a legal basis, we rely on: performing our contract with you (running your account and delivering what you buy), our
              legitimate interests (keeping the Service secure, improving it, and understanding how it is used), your consent (where we ask for it), and
              compliance with legal obligations.
            </p>
            <p>We do not send marketing emails without your permission, and you can unsubscribe from any marketing email at any time.</p>
          </LegalSection>

          <LegalSection id="payments" number={4} title="Payments and report credits">
            <p>
              Report credits are paid for through{' '}
              <TextLink href="https://stripe.com" size="base">
                Stripe
              </TextLink>
              . When you check out, you enter your card details on a page hosted by Stripe, not on KoalaGains.{' '}
              <strong>We never receive or store your full card number, expiry date or security code.</strong>
            </p>
            <p>
              To link your purchases to your account, we create a Stripe customer record using your email address and KoalaGains user ID, and we store the
              Stripe customer ID, the purchase amounts, dates and the credits added or used. Stripe processes your payment information under its own{' '}
              <TextLink href="https://stripe.com/privacy" size="base">
                privacy policy
              </TextLink>
              , and may use it to prevent fraud and meet its legal obligations.
            </p>
          </LegalSection>

          <LegalSection id="cookies-and-analytics" number={5} title="Cookies, analytics and session recording">
            <p>We and our providers use cookies and similar browser storage for these purposes:</p>
            <BulletList>
              <BulletListItem>
                <strong>Essential.</strong> Keeping you signed in, protecting forms and sign-in against forgery, and remembering settings such as light or dark
                theme. The Service does not work properly without these.
              </BulletListItem>
              <BulletListItem>
                <strong>Analytics.</strong> We use Google Analytics, and may use Umami, to count visits and see which pages and features are useful. These tools
                collect usage and device data and an approximate location.
              </BulletListItem>
              <BulletListItem>
                <strong>Session recording.</strong> We use Microsoft Clarity and LogRocket to record how visitors move through pages (clicks, scrolling and page
                changes) so we can find bugs and confusing designs. Recordings are linked to a random ID, not your name or email. Password fields are not
                recorded, and these tools never see payment details, which are entered on Stripe&apos;s pages.
              </BulletListItem>
            </BulletList>
            <p>
              You can block or delete cookies in your browser settings, and install the{' '}
              <TextLink href="https://tools.google.com/dlpage/gaoptout" size="base">
                Google Analytics opt-out add-on
              </TextLink>
              . Blocking essential cookies will stop sign-in from working. You can read how our providers handle data in the{' '}
              <TextLink href="https://policies.google.com/privacy" size="base">
                Google
              </TextLink>
              ,{' '}
              <TextLink href="https://privacy.microsoft.com/privacystatement" size="base">
                Microsoft
              </TextLink>{' '}
              and{' '}
              <TextLink href="https://logrocket.com/privacy" size="base">
                LogRocket
              </TextLink>{' '}
              privacy policies.
            </p>
          </LegalSection>

          <LegalSection id="ai-generated-reports" number={6} title="AI-generated reports">
            <p>
              Our reports are written with the help of third-party AI models (such as those from Google, OpenAI and Anthropic) using public market and company
              data. When we generate a report, we send those providers information about the company or fund, not your account details. The reports themselves
              are public research pages and do not contain information about you.
            </p>
          </LegalSection>

          <LegalSection id="sharing" number={7} title="How we share information">
            <p>
              <strong>We do not sell your personal information</strong>, and we do not share it for cross-context behavioural advertising. We share it only
              with:
            </p>
            <BulletList>
              <BulletListItem>
                <strong>Service providers</strong> who run parts of the Service for us: cloud hosting and content delivery (Amazon Web Services), databases,
                sign-in (Google), payments (Stripe), email delivery, analytics and session recording (Google Analytics, Umami, Microsoft Clarity, LogRocket),
                error logging and AI model providers. They may use your information only to provide their services to us.
              </BulletListItem>
              <BulletListItem>
                <strong>Legal and safety reasons.</strong> When the law requires it, or when it is needed to protect the rights, property or safety of
                KoalaGains, our users or others.
              </BulletListItem>
              <BulletListItem>
                <strong>Business changes.</strong> If KoalaGains is part of a merger, acquisition or sale of assets, your information may be transferred as part
                of that deal. We will tell you if this happens.
              </BulletListItem>
              <BulletListItem>
                <strong>With your consent</strong>, in any other case.
              </BulletListItem>
            </BulletList>
          </LegalSection>

          <LegalSection id="retention" number={8} title="How long we keep information">
            <p>
              We keep your account information while your account is open. If you ask us to delete your account, we delete or anonymise your personal
              information within a reasonable time. We may keep some records for longer when we need them to meet legal, tax or accounting obligations (for
              example, records of payments), to resolve disputes, or to enforce our agreements. Server logs and analytics data are kept for a limited period and
              then deleted or aggregated.
            </p>
          </LegalSection>

          <LegalSection id="security" number={9} title="Security">
            <p>
              We use reasonable technical and organisational safeguards to protect your information, including encrypted (HTTPS) connections, access controls on
              our systems, and payment handling by a PCI-compliant processor. No method of transmission or storage is completely secure, so we cannot guarantee
              absolute security. If you think your account has been compromised, contact us right away.
            </p>
          </LegalSection>

          <LegalSection id="your-rights" number={10} title="Your choices and rights">
            <p>Depending on where you live, you may have the right to:</p>
            <BulletList>
              <BulletListItem>access the personal information we hold about you and get a copy of it;</BulletListItem>
              <BulletListItem>correct information that is wrong or incomplete;</BulletListItem>
              <BulletListItem>ask us to delete your account and personal information;</BulletListItem>
              <BulletListItem>object to, or ask us to limit, certain uses of your information;</BulletListItem>
              <BulletListItem>withdraw consent you have given, without affecting earlier processing;</BulletListItem>
              <BulletListItem>complain to your local data protection authority.</BulletListItem>
            </BulletList>
            <p>
              These rights include those under the EU and UK GDPR, Canada&apos;s PIPEDA, and US state laws such as the California Consumer Privacy Act. To use
              any of them, email <ContactLink /> from the address linked to your account. We may need to verify your identity, and we will reply within the time
              the law requires. We will not treat you differently for using your privacy rights.
            </p>
          </LegalSection>

          <LegalSection id="international-transfers" number={11} title="International transfers">
            <p>
              We and our service providers may store and process your information in the United States, Canada and other countries, which may have different
              data protection laws from where you live. When we transfer information internationally, we rely on appropriate safeguards, such as our
              providers&apos; standard contractual clauses.
            </p>
          </LegalSection>

          <LegalSection id="children" number={12} title="Children's privacy">
            <p>
              The Service is meant for adults and is not directed to children. We do not knowingly collect personal information from anyone under 18. If you
              believe a child has given us personal information, contact us and we will delete it.
            </p>
          </LegalSection>

          <LegalSection id="changes" number={13} title="Changes to this policy">
            <p>
              We may update this policy from time to time. When we do, we will change the &quot;Last updated&quot; date at the top of this page, and for
              significant changes we will give more prominent notice, such as an email or a notice on the site. Continuing to use the Service after a change
              means you accept the updated policy.
            </p>
          </LegalSection>

          <LegalSection id="contact" number={14} title="Contact us">
            <p>
              If you have any questions or requests about this policy or your personal information, email us at <ContactLink />.
            </p>
          </LegalSection>
        </LegalDocument>
      </PageWrapper>
      <SiteFooter />
    </>
  );
}
