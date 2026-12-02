import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';

type LegalType = 'privacy' | 'terms' | 'refund';

interface LegalSection {
  heading: string;
  body: string[];
}

const legalContent: Record<
  LegalType,
  {
    title: string;
    description: string;
    canonicalPath: string;
    sections: LegalSection[];
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy Policy draft for SambhashAI detailing data collection, call recordings, retention, and user rights.',
    canonicalPath: '/privacy-policy',
    sections: [
      {
        heading: '1. Overview & Entity Information',
        body: [
          'This Privacy Policy describes how SambhashAI ("we", "our", or "us") collects, uses, and protects information when businesses and visitors use sambhashai.com and related services.',
          '[Owner Review Required: Insert registered legal entity name, registered office address, and official privacy contact email before publication.]',
        ],
      },
      {
        heading: '2. Information We Collect',
        body: [
          'We may collect business contact details submitted voluntarily through enquiry forms (such as name, business email, phone number, company name, and industry), as well as workspace configuration details and operational call metadata provided by business customers.',
        ],
      },
      {
        heading: '3. Call Recordings, Transcripts & Retention',
        body: [
          'When business customers enable call logging, transcripts, or recordings on their voice workflows, such records are processed solely to deliver the configured business communication service. Retention periods and access controls are governed by workspace settings and applicable customer agreements.',
          'Business customers are responsible for providing any required caller disclosures or obtaining consent where applicable under local laws.',
        ],
      },
      {
        heading: '4. User Rights & Support',
        body: [
          'Individuals and business administrators may request access, correction, or deletion of personal contact information held by SambhashAI by reaching out through our Contact Us page.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    description: 'Terms and Conditions draft governing the use of the SambhashAI website and voice automation platform.',
    canonicalPath: '/terms-and-conditions',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        body: [
          'By accessing sambhashai.com or using SambhashAI services, you agree to these Terms and Conditions. If you are using the platform on behalf of an organization, you represent that you have authority to bind that organization.',
          '[Owner Review Required: Insert registered legal entity name, governing jurisdiction, and official legal notice address before publication.]',
        ],
      },
      {
        heading: '2. Customer Responsibilities',
        body: [
          'Customers are responsible for the accuracy of scripts, contact lists, caller consent, and compliance with applicable telecommunications, privacy, and commercial communication regulations in their operating regions.',
          'Automated outbound and bulk calling features must be used responsibly, within permitted hours, and in respect of recipient opt-out preferences.',
        ],
      },
      {
        heading: '3. Service Scope & Limitations',
        body: [
          'SambhashAI provides AI voice automation tools to assist business communication. While we strive for reliable operation, automated voice systems may occasionally require human review or escalation. Customers should maintain appropriate escalation paths for critical or emergency matters.',
        ],
      },
      {
        heading: '4. Support & Modifications',
        body: [
          'We may update these terms periodically to reflect service improvements or legal requirements. For questions, please reach out via our Contact Us page.',
        ],
      },
    ],
  },
  refund: {
    title: 'Refund and Cancellation Policy',
    description: 'Refund and Cancellation Policy draft for SambhashAI business subscriptions and services.',
    canonicalPath: '/refund-and-cancellation-policy',
    sections: [
      {
        heading: '1. Scope',
        body: [
          'This Refund and Cancellation Policy outlines the general principles for subscription cancellations and refund requests for SambhashAI business plans.',
          '[Owner Review Required: Insert finalized billing cycle terms, notice periods, and official billing support email before publication.]',
        ],
      },
      {
        heading: '2. Subscription Cancellation',
        body: [
          'Business customers may request cancellation of recurring plans prior to their next renewal cycle in accordance with their selected plan agreement. Services remain active until the end of the current paid period unless otherwise agreed.',
        ],
      },
      {
        heading: '3. Refund Eligibility',
        body: [
          'Refund eligibility for unused periods, billing discrepancies, or custom enterprise agreements is evaluated on a case-by-case basis under the terms agreed at onboarding.',
        ],
      },
      {
        heading: '4. Contacting Billing Support',
        body: [
          'To request a cancellation or billing review, please contact our team through the Contact Us page with your organization name and account details.',
        ],
      },
    ],
  },
};

export const LegalPage: React.FC<{ type: LegalType }> = ({ type }) => {
  const doc = legalContent[type];

  useSEO({
    title: `${doc.title} | SambhashAI`,
    description: doc.description,
    canonicalPath: doc.canonicalPath,
  });

  return (
    <div>
      <PageHero
        badge="Legal & Governance"
        title={doc.title}
        description="Draft legal documentation for SambhashAI. Missing business entity and jurisdiction details are marked for owner review prior to final publication."
        primaryCtaLabel=""
        secondaryCtaLabel=""
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-900">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
              <div>
                <strong className="font-semibold">Draft Notice for Owner Review:</strong> Specific legal entity details, registered office address, and governing jurisdiction are intentionally left as placeholders for owner verification before commercial publication.
              </div>
            </div>

            {doc.sections.map((section) => (
              <div key={section.heading} className="space-y-3 border-b border-slate-100 pb-6 last:border-b-0">
                <h2 className="font-display text-xl font-bold text-navy-900">{section.heading}</h2>
                {section.body.map((para, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {para}
                  </p>
                ))}
              </div>
            ))}

            <div className="pt-2">
              <Link to="/contact" className="btn-secondary">
                Contact SambhashAI Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
