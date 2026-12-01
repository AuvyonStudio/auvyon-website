import { useState, type FormEvent } from 'react';
import { Check, AlertCircle, Send } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const PROJECT_TYPES = [
  'Website Design',
  'Website Development',
  'AI & Automation',
  'Digital Experience',
  'Other',
];

const BUDGETS = [
  'Under ₹10,000',
  '₹10,000–₹25,000',
  '₹25,000–₹50,000',
  '₹50,000+',
  'Not sure yet',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  details: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    details: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.projectType) e.projectType = 'Please select a project type.';
    if (!form.details.trim()) e.details = 'Please tell us about your project.';
    return e;
  };

 const handleSubmit = async (ev: FormEvent) => {
  ev.preventDefault();

  const e = validate();
  setErrors(e);

  if (Object.keys(e).length > 0) return;

  setSubmitting(true);
  setSubmitError(null);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "1790afd0-f60b-4117-9486-46978c19dc31",
        name: form.name,
        email: form.email,
        company: form.company,
        project_type: form.projectType,
        budget: form.budget,
        message: form.details,
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Submission failed");
    }

    setSubmitted(true);
  } catch (error) {
    setSubmitError(
      error instanceof Error && error.message
        ? `Something went wrong: ${error.message}. Please try again.`
        : "Something went wrong. Please try again."
    );
  } finally {
    setSubmitting(false);
  }
};

  const update = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  return (
    <section id="contact" className="relative border-t border-white/[0.05] bg-obsidian py-16 sm:py-32 lg:py-40">
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[40vh] w-[40vh] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #262a32, transparent 70%)' }}
      />

      <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12`}>
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-steel-500/50" />
              <span className="font-mono text-[11px] uppercase tracking-ultra text-steel-400">
                Let's Build Something
              </span>
            </div>
            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-tighter text-silver sm:text-4xl md:text-5xl">
              Your Next Big Idea Starts Here.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-steel-300 sm:text-lg">
              Have a project in mind? Let's create a digital experience that
              moves your business forward.
            </p>

            <div className="mt-8 space-y-4 sm:mt-12 sm:space-y-6">
              <ContactInfo label="Email" value="hello@auvyon.com" href="mailto:hello@auvyon.com" />
              <ContactInfo label="Website" value="auvyon.com" href="https://auvyon.com" />
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            <div className="border border-white/[0.06] bg-graphite-900/60 p-5 sm:p-8 lg:p-10">
              {submitted ? (
                <SuccessState onReset={() => { setSubmitted(false); setForm({ name: '', email: '', company: '', projectType: '', budget: '', details: '' }); }} />
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <Field label="Name" error={errors.name} required>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        className={inputCls(errors.name)}
                        placeholder="Your name"
                        autoComplete="name"
                      />
                    </Field>
                    <Field label="Email" error={errors.email} required>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        className={inputCls(errors.email)}
                        placeholder="you@company.com"
                        autoComplete="email"
                      />
                    </Field>
                  </div>

                  <Field label="Business / Company">
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                      className={inputCls()}
                      placeholder="Company name (optional)"
                      autoComplete="organization"
                    />
                  </Field>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                    <Field label="Project Type" error={errors.projectType} required>
                      <select
                        value={form.projectType}
                        onChange={(e) => update('projectType', e.target.value)}
                        className={inputCls(errors.projectType)}
                      >
                        <option value="">Select a type…</option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Budget Range" hint="optional">
                      <select
                        value={form.budget}
                        onChange={(e) => update('budget', e.target.value)}
                        className={inputCls()}
                      >
                        <option value="">Select a range…</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Project Details" error={errors.details} required>
                    <textarea
                      value={form.details}
                      onChange={(e) => update('details', e.target.value)}
                      rows={5}
                      className={inputCls(errors.details) + ' resize-none'}
                      placeholder="Tell us about your project, goals, and timeline…"
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex w-full items-center justify-center gap-2 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-obsidian transition-all duration-300 hover:shadow-[0_0_30px_-6px_rgba(229,231,235,0.45)] disabled:opacity-60 sm:w-auto"
                    style={{ background: '#e5e7eb' }}
                  >
                    {submitting ? 'Sending…' : 'Send Project Enquiry'}
                    <Send size={13} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>

                  {submitError && (
                    <div className="flex items-start gap-2 border border-red-500/40 bg-red-500/[0.04] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-red-400">
                      <AlertCircle size={13} className="mt-px shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-steel-600">
                 Project enquiries — tell us about your next project.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function inputCls(error?: string) {
  return `w-full border bg-obsidian/60 px-4 py-3 font-sans text-sm text-silver placeholder:text-steel-600 transition-colors focus:outline-none ${
    error ? 'border-red-500/60 focus:border-red-400' : 'border-white/10 focus:border-white/25'
  }`;
}

function Field({ label, error, hint, required, children }: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-steel-400">
        {label}
        {required && <span className="text-steel-300">*</span>}
        {hint && <span className="text-steel-600">/ {hint}</span>}
      </span>
      {children}
      {error && (
        <span className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-red-400">
          <AlertCircle size={11} /> {error}
        </span>
      )}
    </label>
  );
}

function ContactInfo({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <a href={href} className="group block border border-white/[0.06] bg-graphite-900/40 p-5 transition-colors hover:border-white/15">
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-500">{label}</div>
      <div className="mt-1.5 font-display text-base font-medium text-silver transition-colors group-hover:text-white">
        {value}
      </div>
    </a>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center border border-white/15 bg-white/[0.04]">
        <Check size={22} className="text-silver" strokeWidth={1.5} />
      </div>
      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-silver">
        Thank You for Reaching Out
      </h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel-300">
       Your enquiry has been successfully submitted. We've received your project details and will review them shortly. Our team will get back to you as soon as possible.
      </p>
      <button
        onClick={onReset}
        className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-steel-300 transition-colors hover:text-silver"
      >
        ← Send another enquiry
      </button>
    </div>
  );
}
