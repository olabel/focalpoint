import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail } from 'lucide-react';
import { COMPANY_META } from '../data/siteData';
import {
  buildProjectInquiryEmail,
  copyTextToClipboard,
  PreparedInquiryEmail,
  PUBLIC_CONTACT_EMAIL,
  submitProjectInquiry,
} from '../utils/inquiryMailer';

const DISCIPLINE_OPTIONS = [
  'Building Construction & Structural Engineering',
  'Structural Steel & Industrial Facilities',
  'Civil Earthworks, Roads & Water Infrastructure',
  'Executive Fit-Out & Project Management',
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(DISCIPLINE_OPTIONS[0]);
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [preparedEmail, setPreparedEmail] = useState<PreparedInquiryEmail | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please provide a valid corporate email address.';
    }
    if (!brief.trim() || brief.trim().length < 15) {
      next.brief = 'Please summarize your project scope (at least 15 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitWarning(null);

    const prepared = buildProjectInquiryEmail({
      name,
      organization,
      email,
      discipline,
      brief,
    });

    const result = await submitProjectInquiry({
      name,
      organization,
      email,
      discipline,
      brief,
    });

    setIsSubmitting(false);
    setPreparedEmail(prepared);
    setCopiedSummary(false);

    if (result.ok && result.referenceId) {
      setReferenceId(result.referenceId);
    } else {
      setReferenceId(null);
      setSubmitWarning(
        result.error ||
          'Direct server dispatch was unavailable. Copy your summary or open your email app below.'
      );
    }
  };

  const handleCopySummary = async () => {
    if (!preparedEmail) return;
    const ok = await copyTextToClipboard(preparedEmail.plainText);
    if (ok) {
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2600);
    }
  };

  const handleReset = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setDiscipline(DISCIPLINE_OPTIONS[0]);
    setBrief('');
    setErrors({});
    setIsSubmitting(false);
    setSubmitWarning(null);
    setReferenceId(null);
    setPreparedEmail(null);
    setCopiedSummary(false);
  };

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Column: Direct Headquarters & Consultation Channels */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Project Inquiries &amp; Tenders
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.25rem)', lineHeight: 1.08 }}
              >
                Start a conversation with our engineering directors.
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Share project scope, tender documentation timelines, or site inspection requests. Our Ikeja headquarters desk responds within one business day.
              </p>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              <div className="py-5 space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">Corporate Headquarters</p>
                <p className="text-sm font-medium text-slate-950 dark:text-slate-100">
                  {COMPANY_META.headquarters}
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Direct Telephone Lines</p>
                <ul className="space-y-1">
                  {COMPANY_META.phones.map((phone) => (
                    <li key={phone}>
                      <a
                        href={`tel:+234${phone.replace(/\D+/g, '').replace(/^0/, '')}`}
                        className="text-sm font-mono-tabular font-medium text-slate-950 dark:text-slate-100 hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="py-5 space-y-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">New Commissions Desk</p>
                <a
                  href={`mailto:${COMPANY_META.email}`}
                  className="text-sm font-semibold text-slate-950 dark:text-slate-100 hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors"
                >
                  {COMPANY_META.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Sharp Hairline Brief Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800">
              {preparedEmail ? (
                <div className="py-8 space-y-6">
                  {referenceId ? (
                    <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      <span className="text-sm font-semibold">
                        Inquiry Logged · Reference {referenceId}
                      </span>
                    </div>
                  ) : (
                    <div className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                      Action Required — Use Email or Copy Below
                    </div>
                  )}

                  <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-slate-50">
                    Thank you, {name}.
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-lg">
                    {submitWarning
                      ? submitWarning
                      : `Your tender brief regarding ${discipline} has been routed securely to our engineering directors in Ikeja. You may also retain a copy of your brief or send follow-up tender files via email below.`}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedEmail.mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Email {PUBLIC_CONTACT_EMAIL}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-slate-950 dark:hover:border-white transition-colors cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-sm text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Engr. Chidi Nwosu"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                      {errors.name && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Organization (Optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        autoComplete="organization"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Five Star Logistics Ltd"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-discipline"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Primary Discipline
                      </label>
                      <select
                        id="contact-discipline"
                        value={discipline}
                        onChange={(e) => setDiscipline(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      >
                        {DISCIPLINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-brief"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Project Scope &amp; Timeline
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="Outline location, asset scale, stage (feasibility, piling, structural frame, turnkey fit-out), and target schedule..."
                      className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    />
                    {errors.brief && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">{errors.brief}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{isSubmitting ? 'Submitting Brief...' : 'Submit Project Brief'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
