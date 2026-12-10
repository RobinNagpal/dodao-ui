import { BulletList, BulletListItem } from '@/components/ui/BulletList';
import LegalDocument, { LegalSection } from '@/components/ui/sections/LegalDocument';
import SiteFooter from '@/components/ui/sections/SiteFooter';
import TextLink from '@/components/ui/TextLink';
import PageWrapper from '@dodao/web-core/components/core/page/PageWrapper';
import { Metadata } from 'next';
import React from 'react';

const LAST_UPDATED = 'December 10, 2026';
const CONTACT_EMAIL = 'contact@koalagains.com';
const PAGE_URL = 'https://koalagains.com/terms-of-service';
const TITLE = 'Terms of Service | KoalaGains';
const DESCRIPTION =
  'The terms for using KoalaGains, including report credits and payments, acceptable use, and the fact that our AI-generated research is not financial advice.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, siteName: 'KoalaGains', type: 'website' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
};

const SECTIONS = [
  { id: 'acceptance', title: 'Accepting these terms' },
  { id: 'the-service', title: 'The Service' },
  { id: 'not-financial-advice', title: 'Not financial advice' },
  { id: 'accounts', title: 'Your account' },
  { id: 'credits-and-payments', title: 'Report credits and payments' },
  { id: 'refunds', title: 'Refunds and chargebacks' },
  { id: 'acceptable-use', title: 'Acceptable use' },
  { id: 'intellectual-property', title: 'Intellectual property' },
  { id: 'third-party', title: 'Third-party data and links' },
  { id: 'disclaimers', title: 'Disclaimers' },
  { id: 'limitation-of-liability', title: 'Limitation of liability' },
  { id: 'indemnity', title: 'Indemnity' },
  { id: 'termination', title: 'Suspension and termination' },
  { id: 'changes', title: 'Changes to the Service or these terms' },
  { id: 'governing-law', title: 'Governing law and disputes' },
  { id: 'general', title: 'General' },
  { id: 'contact', title: 'Contact us' },
];

function ContactLink(): React.JSX.Element {
  return (
    <TextLink href={`mailto:${CONTACT_EMAIL}`} size="base" wrap>
      {CONTACT_EMAIL}
    </TextLink>
  );
}

export default function TermsOfServicePage(): React.JSX.Element {
  return (
    <>
      <PageWrapper>
        <LegalDocument
          title="Terms of Service"
          lastUpdated={LAST_UPDATED}
          sections={SECTIONS}
          intro={
            <>
              <p>
                These Terms of Service (the &quot;Terms&quot;) are an agreement between you and KoalaGains, built by DoDAO (&quot;KoalaGains&quot;,
                &quot;we&quot;, &quot;us&quot;). They cover your use of koalagains.com and everything on it, including research pages, tools, accounts and paid
                report credits (together, the &quot;Service&quot;). Our{' '}
                <TextLink href="/privacy-policy" size="base">
                  Privacy Policy
                </TextLink>{' '}
                explains how we handle your personal information.
              </p>
              <p>
                <strong>Important:</strong> KoalaGains publishes AI-generated research for information and education only. Nothing on the Service is financial,
                investment, tax or legal advice. Please read{' '}
                <TextLink href="#not-financial-advice" size="base">
                  section 3
                </TextLink>{' '}
                carefully.
              </p>
            </>
          }
        >
          <LegalSection id="acceptance" number={1} title="Accepting these terms">
            <p>
              By using the Service you agree to these Terms. If you do not agree, do not use the Service. You must be at least 18 years old, or the age of
              majority where you live, and able to enter into a binding contract. If you use the Service on behalf of a company, you confirm that you can accept
              these Terms for it.
            </p>
          </LegalSection>

          <LegalSection id="the-service" number={2} title="The Service">
            <p>
              KoalaGains provides research and analysis on stocks, ETFs, commodities, market movers and US tariffs. Much of it is written with the help of
              artificial intelligence using public and third-party data. Most of the Service is free to read. Some features need an account, and generating or
              refreshing a report on demand uses paid report credits.
            </p>
            <p>
              We are always improving the Service, so features, coverage and report content may change, be added or be removed at any time. We do not promise
              that any particular stock, ETF or report will be available.
            </p>
          </LegalSection>

          <LegalSection id="not-financial-advice" number={3} title="Not financial advice">
            <BulletList>
              <BulletListItem>
                All content on the Service, including reports, scores, ratings, scenarios, summaries and data, is provided{' '}
                <strong>for general information and education only</strong>. It is not a recommendation or offer to buy, sell or hold any security or other
                investment.
              </BulletListItem>
              <BulletListItem>
                KoalaGains is not a registered investment adviser, broker-dealer or financial planner. The content does not consider your personal goals,
                financial situation or risk tolerance.
              </BulletListItem>
              <BulletListItem>
                Reports are generated with AI and may contain errors, omissions, outdated information or statements that sound confident but are wrong. Data
                from third parties may also be incomplete or delayed.
              </BulletListItem>
              <BulletListItem>
                Investing involves risk, including the loss of your money. Past performance does not guarantee future results. Always do your own research and
                consider speaking to a licensed financial professional before making any investment decision.
              </BulletListItem>
              <BulletListItem>
                <strong>You are solely responsible for your investment decisions</strong>, and we are not liable for any loss arising from your use of, or
                reliance on, the content.
              </BulletListItem>
            </BulletList>
          </LegalSection>

          <LegalSection id="accounts" number={4} title="Your account">
            <p>
              You can create an account by signing in with Google or with a link sent to your email. You agree to give accurate information, keep access to your
              account secure, and tell us promptly at <ContactLink /> if you believe someone else has used it. You are responsible for activity in your account.
              Each account is for one person and may not be shared, sold or transferred.
            </p>
          </LegalSection>

          <LegalSection id="credits-and-payments" number={5} title="Report credits and payments">
            <BulletList>
              <BulletListItem>
                <strong>What a credit is.</strong> One report credit lets you generate or refresh one full stock or ETF report. Credits are sold in packs at the
                prices shown at checkout (currently US$1.00 per credit). Prices are in US dollars; your bank may add currency conversion or foreign transaction
                fees.
              </BulletListItem>
              <BulletListItem>
                <strong>Payment.</strong> Payments are processed by Stripe. By buying credits you authorise us, through Stripe, to charge your chosen payment
                method for the total shown. Stripe&apos;s own terms also apply to your payment.
              </BulletListItem>
              <BulletListItem>
                <strong>Using credits.</strong> A credit is set aside when you start a report and is only used once the report has been generated. If generation
                fails, the credit is returned to your balance and you are not charged for that report. To keep the Service fair, we may limit how many reports
                you can run at once or pause on-demand generation for a report that keeps failing.
              </BulletListItem>
              <BulletListItem>
                <strong>Expiry and value.</strong> Credits do not expire while your account is open. They have no cash value, cannot be exchanged for money
                (except as described under refunds), and cannot be transferred to another account.
              </BulletListItem>
              <BulletListItem>
                <strong>Reports are shared.</strong> A report you generate is published on the Service like any other report and can be read by everyone. Buying
                a credit pays for producing an up-to-date report; it does not give you exclusive rights to it.
              </BulletListItem>
              <BulletListItem>
                <strong>Taxes.</strong> Prices may not include sales tax, VAT or similar taxes, which may be added where required by law.
              </BulletListItem>
              <BulletListItem>
                <strong>Price changes.</strong> We may change credit prices or packs at any time. Changes do not affect credits you have already bought.
              </BulletListItem>
            </BulletList>
          </LegalSection>

          <LegalSection id="refunds" number={6} title="Refunds and chargebacks">
            <p>
              Because a failed report never uses a credit, purchases of credits are generally non-refundable once made. However, if you were charged in error,
              were charged twice, or have unused credits you no longer want, email <ContactLink /> within 30 days of purchase and we will review your request in
              good faith. Nothing in these Terms limits any refund rights you have under the consumer laws where you live.
            </p>
            <p>
              If a purchase is refunded or reversed through a chargeback, the matching number of credits is removed from your balance. If you have already used
              those credits, we may suspend paid features on your account until the balance is settled. Please contact us before opening a dispute with your
              bank so we can try to fix the problem quickly.
            </p>
          </LegalSection>

          <LegalSection id="acceptable-use" number={7} title="Acceptable use">
            <p>You agree not to:</p>
            <BulletList>
              <BulletListItem>
                scrape, crawl, copy or download content from the Service in bulk using bots, scripts, headless browsers or other automated means, except search
                engines that follow our robots.txt;
              </BulletListItem>
              <BulletListItem>use the Service or its content to train, fine-tune or build AI models or datasets;</BulletListItem>
              <BulletListItem>resell, republish, redistribute or commercially exploit content from the Service without our written permission;</BulletListItem>
              <BulletListItem>
                interfere with or overload the Service, try to get around rate limits, security or payment checks, or access areas you are not allowed to;
              </BulletListItem>
              <BulletListItem>create multiple accounts or use stolen or unauthorised payment methods to obtain credits;</BulletListItem>
              <BulletListItem>use the Service for anything unlawful, fraudulent or misleading, including market manipulation;</BulletListItem>
              <BulletListItem>reverse engineer the Service, except where the law allows it.</BulletListItem>
            </BulletList>
            <p>We may block traffic, limit access or take other action we consider reasonable to protect the Service.</p>
          </LegalSection>

          <LegalSection id="intellectual-property" number={8} title="Intellectual property">
            <p>
              The Service and its content, including reports, text, scores, designs, logos and software, are owned by KoalaGains or its licensors and are
              protected by intellectual property laws. Subject to these Terms, we give you a limited, personal, non-exclusive, non-transferable licence to view
              and use the content for your own non-commercial purposes. You may share links to our pages and quote short extracts with clear credit to
              KoalaGains and a link back to the source page. All other rights are reserved.
            </p>
            <p>
              If you send us feedback or suggestions, we may use them freely without any obligation to you. If you believe content on the Service infringes your
              rights, contact us with the details and we will look into it.
            </p>
          </LegalSection>

          <LegalSection id="third-party" number={9} title="Third-party data and links">
            <p>
              The Service uses market data, filings and other information from third parties, and links to third-party websites. We do not control and are not
              responsible for third-party content, its accuracy, or the practices of third-party sites. Your use of third-party services, including Google
              sign-in and Stripe, is subject to their own terms.
            </p>
          </LegalSection>

          <LegalSection id="disclaimers" number={10} title="Disclaimers">
            <p>
              To the fullest extent the law allows, the Service and all content are provided &quot;as is&quot; and &quot;as available&quot;, without warranties
              of any kind, whether express or implied, including warranties of accuracy, completeness, timeliness, merchantability, fitness for a particular
              purpose and non-infringement. We do not promise that the Service will be uninterrupted, secure or error-free, or that any content is correct or up
              to date.
            </p>
          </LegalSection>

          <LegalSection id="limitation-of-liability" number={11} title="Limitation of liability">
            <p>
              To the fullest extent the law allows, KoalaGains, DoDAO and their team members, partners and suppliers will not be liable for any indirect,
              incidental, special, consequential or punitive damages, or for any loss of profits, investment losses, trading losses, loss of data or loss of
              goodwill, arising from or related to your use of, or inability to use, the Service or its content, even if we were told such loss was possible.
            </p>
            <p>
              Our total liability for any claim relating to the Service is limited to the greater of (a) the amount you paid us for report credits in the 12
              months before the claim arose, or (b) US$50. Some places do not allow certain limits on liability, so some of these limits may not apply to you.
            </p>
          </LegalSection>

          <LegalSection id="indemnity" number={12} title="Indemnity">
            <p>
              You agree to indemnify and hold harmless KoalaGains and DoDAO from any claims, losses and costs (including reasonable legal fees) arising from
              your breach of these Terms or your misuse of the Service.
            </p>
          </LegalSection>

          <LegalSection id="termination" number={13} title="Suspension and termination">
            <p>
              You can stop using the Service at any time and ask us to delete your account by emailing <ContactLink />. We may suspend or close your account, or
              limit your access, if you break these Terms, if we are required to by law, or to protect the Service or other users. If we close your account
              without cause, we will refund any unused credits. If we close it because you broke these Terms, unused credits may be forfeited. Sections that by
              their nature should survive termination (including those on intellectual property, disclaimers, limitation of liability and indemnity) will
              survive.
            </p>
          </LegalSection>

          <LegalSection id="changes" number={14} title="Changes to the Service or these terms">
            <p>
              We may update these Terms from time to time. When we do, we will change the &quot;Last updated&quot; date above, and for significant changes we
              will give more prominent notice, such as an email or a notice on the site. Continuing to use the Service after changes take effect means you
              accept the updated Terms.
            </p>
          </LegalSection>

          <LegalSection id="governing-law" number={15} title="Governing law and disputes">
            <p>
              These Terms are governed by the laws of the jurisdiction in which KoalaGains&apos; operator is established, without regard to conflict-of-law
              rules, except where the consumer protection laws of your country of residence give you rights that cannot be waived. Before starting any formal
              dispute, please contact us at <ContactLink /> so we can try to resolve the issue informally.
            </p>
          </LegalSection>

          <LegalSection id="general" number={16} title="General">
            <p>
              These Terms and our Privacy Policy are the entire agreement between you and us about the Service. If any part of these Terms is found to be
              unenforceable, the rest stays in effect. Our failure to enforce a right is not a waiver of it. You may not transfer your rights under these Terms
              without our consent; we may transfer ours as part of a merger, acquisition or sale of assets.
            </p>
          </LegalSection>

          <LegalSection id="contact" number={17} title="Contact us">
            <p>
              Questions about these Terms? Email us at <ContactLink />.
            </p>
          </LegalSection>
        </LegalDocument>
      </PageWrapper>
      <SiteFooter />
    </>
  );
}
