import { FormEvent, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  HardHat,
  Loader2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  CAREER_SAFETY_CULTURE,
  CAREER_VACANCIES,
  COMPANY_META,
  INTERNSHIP_TRACKS,
  PageRoute,
} from '../data/siteData';
import {
  buildCareerApplicationEmail,
  copyTextToClipboard,
  PreparedInquiryEmail,
  PUBLIC_CONTACT_EMAIL,
  submitCareerApplication,
} from '../utils/inquiryMailer';

interface CareersPageProps {
  onNavigate: (route: PageRoute) => void;
}

const DISCIPLINES = [
  'All Roles',
  ...Array.from(new Set(CAREER_VACANCIES.map((role) => role.discipline))),
] as const;

const DEFAULT_ROLE_OPTION = `${CAREER_VACANCIES[0].code} · ${CAREER_VACANCIES[0].title}`;

export function CareersPage({ onNavigate }: CareersPageProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<string>('All Roles');
  const [selectedRoleTitle, setSelectedRoleTitle] = useState<string>(DEFAULT_ROLE_OPTION);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [credential, setCredential] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitWarning, setSubmitWarning] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [preparedApplication, setPreparedApplication] = useState<PreparedInquiryEmail | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const formRef = useRef<HTMLElement | null>(null);
  const internshipsRef = useRef<HTMLElement | null>(null);

  const allRoleOptions = [
    ...CAREER_VACANCIES.map((v) => `${v.code} · ${v.title}`),
    ...INTERNSHIP_TRACKS.map((t) => `INTERN · ${t.title}`),
  ];

  const filteredVacancies =
    activeDiscipline === 'All Roles'
      ? CAREER_VACANCIES
      : CAREER_VACANCIES.filter((role) => role.discipline === activeDiscipline);

  const handleSelectForApplication = (roleLabel: string) => {
    setSelectedRoleTitle(roleLabel);
    setPreparedApplication(null);
    setReferenceId(null);
    setSubmitWarning(null);
    setCopiedSummary(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid contact phone number (at least 10 digits).';
    }
    if (!coverNote.trim() || coverNote.trim().length < 20) {
      next.coverNote =
        'Please summarize your site experience, academic level, or core technical competencies (min. 20 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitWarning(null);

    const prepared = buildCareerApplicationEmail({
      roleTitle: selectedRoleTitle,
      fullName,
      email,
      phone,
      credential,
      coverNote,
    });

    const result = await submitCareerApplication({
      roleTitle: selectedRoleTitle,
      fullName,
      email,
      phone,
      credential,
      coverNote,
    });

    setIsSubmitting(false);
    setPreparedApplication(prepared);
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
    if (!preparedApplication) return;
    const ok = await copyTextToClipboard(preparedApplication.plainText);
    if (ok) {
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2600);
    }
  };

  const handleReset = () => {
    setSelectedRoleTitle(DEFAULT_ROLE_OPTION);
    setFullName('');
    setEmail('');
    setPhone('');
    setCredential('');
    setCoverNote('');
    setErrors({});
    setIsSubmitting(false);
    setSubmitWarning(null);
    setReferenceId(null);
    setPreparedApplication(null);
    setCopiedSummary(false);
  };

  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* 1. Editorial Header & HSE Field Photography Split */}
      <section className="pb-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                  <HardHat className="w-4 h-4" aria-hidden="true" />
                  <span>Careers &amp; Talent Development · {COMPANY_META.rcNumber}</span>
                </div>
                <h1
                  className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
                >
                  Build durable infrastructure alongside engineers who take safety seriously.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  {COMPANY_META.positioningStatement} We recruit site engineers, structural steel specialists, HSE officers, and SIWES engineering interns across Lagos, Ogun, and Abuja.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
                >
                  <span>Apply for a Role</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => internshipsRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <span>Internships &amp; SIWES Track</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18]">
              <div className="relative aspect-[16/10] lg:flex-1 overflow-hidden bg-slate-900">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.48_AM_bec061d7.jpeg"
                  alt="Focal Point HSE officer in hard hat, reflective vest, and boots inspecting posted safety gate rules"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs text-slate-200 leading-snug">
                  Mandatory hard hats, hi-vis vests, and boots enforced across every active perimeter
                </p>
              </div>
              <div className="p-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-600 dark:text-slate-400">Active Workplace Standard</span>
                <span className="font-mono-tabular font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  0 LTI · ISO 45001 HSE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Cobalt Rigorous Safety Culture & Field Mentorship Charter */}
      <section className="py-24 lg:py-28 bg-[#091836] dark:bg-[#060E20] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Our Rigorous Safety Culture</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Every team member goes home safely—backed by real Stop-Work authority.
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm leading-relaxed text-slate-300">
              Engineers do their finest work on disciplined, well-equipped sites. From full PPE provisioning on day one to daily hazard briefings and zero-retaliation safety reporting, safety precedes schedule on every Focal Point contract.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {CAREER_SAFETY_CULTURE.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <span className="font-mono-tabular text-xs text-sky-300">{pillar.number}</span>
                  <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/15 font-mono-tabular text-sm font-semibold text-sky-200">
                  {pillar.benchmark}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <figure className="border border-white/15 bg-white/[0.03]">
              <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.31.48_AM_cf5ac0a7.jpeg"
                  alt="Steel-fixing crew wearing hi-vis vests, work gloves, and safety helmet assembling spiral pile cages"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-xs text-slate-300 border-t border-white/15">
                Site steel-fixing teams equipped in full hi-vis PPE and protective gloves during bored-pile cage fabrication.
              </figcaption>
            </figure>

            <figure className="border border-white/15 bg-white/[0.03]">
              <div className="aspect-[16/9] overflow-hidden bg-slate-900">
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-09_at_11.32.08_AM_5bdf0edb.jpeg"
                  alt="Focal Point branded survey team in white hard hat and reflective vests operating optical level"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-xs text-slate-300 border-t border-white/15">
                Branded Focal Point survey engineers running optical level elevation checks across foundation footprints.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Open Engineering Vacancies */}
      <section className="py-24 lg:py-28 bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Open Engineering Positions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                Current vacancies across civil, structural steel, and HSE teams.
              </h2>
            </div>
            <p className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              {filteredVacancies.length} Active {filteredVacancies.length === 1 ? 'Position' : 'Positions'}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter vacancies by engineering discipline"
            className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
          >
            {DISCIPLINES.map((discipline) => {
              const active = discipline === activeDiscipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDiscipline(discipline)}
                  className={`relative min-h-[44px] pb-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'text-[#14367D] dark:text-[#60A5FA] font-semibold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
                  }`}
                >
                  {discipline}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-px h-[2px] bg-[#14367D] dark:bg-[#60A5FA] transition-transform duration-150 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-b border-slate-200 dark:border-slate-800">
            {filteredVacancies.map((role) => (
              <article key={role.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-[#14367D] dark:text-[#60A5FA]">
                    <span>{role.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{role.experience}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {role.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {role.location} · {role.qualification}
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => handleSelectForApplication(`${role.code} · ${role.title}`)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#14367D] dark:border-[#60A5FA] text-[#14367D] dark:text-[#60A5FA] hover:bg-[#14367D] hover:text-white dark:hover:bg-[#2D82C9] dark:hover:text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      <span>Apply for Role</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {role.summary}
                    </p>
                    <h4 className="text-xs font-semibold text-slate-950 dark:text-slate-100 pt-2">
                      Core Responsibilities
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {role.responsibilities.map((item) => (
                        <li key={item} className="leading-snug">
                          — {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3 md:border-l md:border-slate-200 dark:md:border-slate-800 md:pl-6">
                    <h4 className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                      Minimum Qualifications
                    </h4>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {role.requirements.map((req) => (
                        <li key={req} className="leading-snug">
                          — {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineering Internships & Graduate / NYSC Fellowship */}
      <section
        ref={internshipsRef}
        className="py-24 lg:py-28 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Early-Career &amp; Academic Tracks
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
              SIWES industrial training &amp; structured graduate engineering mentorship.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Prospective interns gain direct experience on piling spreads, structural cores, and road corridors under COREN supervision—equipped with certified PPE from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {INTERNSHIP_TRACKS.map((track) => (
              <div
                key={track.id}
                className="bg-white dark:bg-[#050810] border border-slate-200 dark:border-slate-800 p-7 sm:p-9 flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[#14367D] dark:text-[#60A5FA]">
                    <span>{track.number} · {track.intakeWindow}</span>
                    <span>{track.duration}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {track.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Eligibility: {track.audience}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {track.overview}
                  </p>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                    <h4 className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                      Field Rotations &amp; Training Scope
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                      {track.rotations.map((rot) => (
                        <li key={rot}>— {rot}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-950 dark:text-white">Support Package:</span>{' '}
                    {track.provision}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectForApplication(`INTERN · ${track.title}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
                  >
                    <span>Apply for Internship Track</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Career & Internship Application Form */}
      <section ref={formRef} className="py-24 lg:py-28 bg-white dark:bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Submit Application
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
              Direct engineering recruitment desk in Agidingbi, Ikeja.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              All vacancies and internship applications are reviewed directly by practice principals—never filtered solely by automated screeners. We uphold equal opportunity hiring grounded in Ethics &amp; Integrity standards.
            </p>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs text-slate-500 dark:text-slate-400">
              <p>
                Recruitment Desk:{' '}
                <a
                  href={`mailto:${COMPANY_META.careersEmail}`}
                  className="font-semibold text-slate-900 dark:text-slate-200 hover:text-[#14367D] dark:hover:text-[#60A5FA]"
                >
                  {COMPANY_META.careersEmail}
                </a>
              </p>
              <p>Headquarters: {COMPANY_META.headquarters}</p>
              <button
                type="button"
                onClick={() => onNavigate('ethics')}
                className="inline-flex items-center gap-1.5 font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Inspect Equal Opportunity &amp; Ethics Charter</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800">
              {preparedApplication ? (
                <div className="py-8 space-y-6">
                  {referenceId ? (
                    <div className="inline-flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                      <span className="text-sm font-semibold">
                        Application Logged · Reference {referenceId}
                      </span>
                    </div>
                  ) : (
                    <div className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                      Action Required — Use Email or Copy Below
                    </div>
                  )}

                  <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-slate-50">
                    Thank you, {fullName}.
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-lg">
                    {submitWarning
                      ? submitWarning
                      : `Your application for ${selectedRoleTitle} has been delivered to our Ikeja practice recruitment desk. Shortlisted candidates are contacted for technical review.`}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={preparedApplication.mailtoHref}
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
                          <span>Application Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Application</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-sm text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      New Application
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-role"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Position or Internship Track
                    </label>
                    <select
                      id="career-role"
                      value={selectedRoleTitle}
                      onChange={(e) => setSelectedRoleTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    >
                      {allRoleOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="career-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Full Name
                      </label>
                      <input
                        id="career-name"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Engr. Tunde Adebayo"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="career-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="applicant@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                      {errors.email && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="career-phone"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Telephone Number
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="080X XXX XXXX"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                      {errors.phone && (
                        <p className="text-xs text-rose-600 dark:text-rose-400">{errors.phone}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="career-credential"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        COREN / NSE / Institution Status (Optional)
                      </label>
                      <input
                        id="career-credential"
                        type="text"
                        value={credential}
                        onChange={(e) => setCredential(e.target.value)}
                        placeholder="COREN R.XXXX / UNILAG 400L Civil"
                        className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="career-note"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Site Experience, Technical Tools &amp; Motivation
                    </label>
                    <textarea
                      id="career-note"
                      rows={4}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Summarize completed construction projects, engineering software or surveying tools used, and your commitment to safe field operations..."
                      className="w-full px-3.5 py-2.5 rounded-sm bg-white dark:bg-[#050810] border border-slate-300 dark:border-slate-700 text-base sm:text-sm text-slate-950 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-[#14367D] dark:focus:border-[#60A5FA]"
                    />
                    {errors.coverNote && (
                      <p className="text-xs text-rose-600 dark:text-rose-400">{errors.coverNote}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    <span>{isSubmitting ? 'Submitting Application...' : 'Submit Application'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
