import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react';
import { useSEO } from '../utils/seo';
import { PageHero } from '../components/PageHero';

interface FormState {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  industry: string;
  enquiryType: string;
  message: string;
}

const initialForm: FormState = {
  fullName: '',
  businessEmail: '',
  phoneNumber: '',
  companyName: '',
  industry: 'Technology / SaaS',
  enquiryType: 'Product demonstration',
  message: '',
};

const enquiryTypes = [
  'General enquiry',
  'Product demonstration',
  'Enterprise solutions',
  'Partnership',
  'Technical support',
];

const industries = [
  'Education',
  'Healthcare',
  'Real Estate',
  'Retail',
  'Financial Services',
  'Customer Support',
  'Travel and Hospitality',
  'Technology / SaaS',
  'Other',
];

export const ContactPage: React.FC = () => {
  useSEO({
    title: 'Contact Us — Request a Demo or Support | SambhashAI',
    description:
      'Get in touch with the SambhashAI team for product demonstrations, enterprise solutions, partnerships, or technical support.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (searchParams.get('type') === 'demo') {
      setForm((prev) => ({ ...prev, enquiryType: 'Product demonstration' }));
    }
  }, [searchParams]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!form.businessEmail.trim()) {
      nextErrors.businessEmail = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid email address.';
    }
    if (!form.phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Please enter a phone number.';
    } else if (form.phoneNumber.replace(/\D/g, '').length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }
    if (!form.companyName.trim()) nextErrors.companyName = 'Please enter your company name.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formatted = [
      `Enquiry Type: ${form.enquiryType}`,
      `Full Name: ${form.fullName.trim()}`,
      `Business Email: ${form.businessEmail.trim()}`,
      `Phone Number: ${form.phoneNumber.trim()}`,
      `Company Name: ${form.companyName.trim()}`,
      `Industry: ${form.industry}`,
      `Message:\n${form.message.trim()}`,
    ].join('\n');

    setPreparedEnquiry(formatted);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div>
      <PageHero
        badge="Contact Us"
        title="Connect with the SambhashAI Team"
        description="Have questions about AI voice automation, pricing, or a tailored demonstration for your business? Share your details below."
        primaryCtaLabel=""
        secondaryCtaLabel=""
      />

      <section className="section-padding bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <form onSubmit={handleSubmit} noValidate className="card-surface p-6 sm:p-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-navy-900">
                    Full name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="businessEmail" className="block text-sm font-medium text-navy-900">
                    Business email <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="businessEmail"
                    type="email"
                    value={form.businessEmail}
                    onChange={(e) => updateField('businessEmail', e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  {errors.businessEmail && <p className="mt-1 text-xs text-rose-600">{errors.businessEmail}</p>}
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-navy-900">
                    Phone number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={(e) => updateField('phoneNumber', e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  {errors.phoneNumber && <p className="mt-1 text-xs text-rose-600">{errors.phoneNumber}</p>}
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-navy-900">
                    Company name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => updateField('companyName', e.target.value)}
                    placeholder="Organization name"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                  {errors.companyName && <p className="mt-1 text-xs text-rose-600">{errors.companyName}</p>}
                </div>

                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-navy-900">
                    Industry
                  </label>
                  <select
                    id="industry"
                    value={form.industry}
                    onChange={(e) => updateField('industry', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    {industries.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiryType" className="block text-sm font-medium text-navy-900">
                    Enquiry type
                  </label>
                  <select
                    id="enquiryType"
                    value={form.enquiryType}
                    onChange={(e) => updateField('enquiryType', e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-navy-900">
                  Message <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Tell us about your business calling workflow or enquiry..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button type="submit" className="btn-primary w-full sm:w-auto px-6 py-3">
                  <Send className="h-4 w-4" />
                  Prepare Enquiry
                </button>
              </div>

              {preparedEnquiry && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                    <div className="text-xs leading-relaxed text-amber-900">
                      <span className="font-semibold">Live form backend not yet connected:</span> Your enquiry has been validated and formatted below. Please copy it or open your email client to send it to the SambhashAI team once the official contact email is configured.
                    </div>
                  </div>
                  <pre className="overflow-x-auto rounded-lg border border-amber-200/80 bg-white p-3 text-xs text-slate-700 whitespace-pre-wrap">
                    {preparedEnquiry}
                  </pre>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={handleCopy} className="btn-secondary py-2 px-4 text-xs">
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? 'Copied' : 'Copy Enquiry'}
                    </button>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(`SambhashAI Enquiry: ${form.enquiryType}`)}&body=${encodeURIComponent(preparedEnquiry)}`}
                      className="btn-primary py-2 px-4 text-xs"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open in Email Client
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
