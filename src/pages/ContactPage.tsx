import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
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

const WEB3FORMS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '88d1c242-6ed3-47f3-9bf6-f597c4691e2d';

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(false);
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `SambhashAI Enquiry: ${form.enquiryType} — ${form.companyName.trim()}`,
          from_name: 'SambhashAI Website',
          name: form.fullName.trim(),
          email: form.businessEmail.trim(),
          phone: form.phoneNumber.trim(),
          company: form.companyName.trim(),
          industry: form.industry,
          enquiry_type: form.enquiryType,
          message: form.message.trim(),
          botcheck: false,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your enquiry right now. Please try again.');
      }

      setSubmitSuccess(true);
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while sending your enquiry. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitSuccess) setSubmitSuccess(false);
    if (submitError) setSubmitError(null);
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                    disabled={isSubmitting}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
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
                  disabled={isSubmitting}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 disabled:bg-slate-50"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full sm:w-auto px-6 py-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Enquiry
                    </>
                  )}
                </button>
              </div>

              {submitSuccess && (
                <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <div className="font-semibold">Enquiry received</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-emerald-800">
                      Thank you for contacting SambhashAI. Our team has received your details and will get back to you shortly.
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
                  <div>
                    <div className="font-semibold">Submission failed</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-rose-800">{submitError}</p>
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
