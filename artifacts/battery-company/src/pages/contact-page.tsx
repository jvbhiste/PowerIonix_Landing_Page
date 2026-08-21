import { type FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';
import { useSubmitContactInquiry } from '@workspace/api-client-react';

const CANONICAL = 'https://powerionix.com/contact';

type FormState = { name: string; email: string; company: string; interest: string; message: string };
const initialForm: FormState = { name: '', email: '', company: '', interest: '', message: '' };

function Field({
  id, label, type = 'text', value, onChange, error, placeholder,
}: {
  id: keyof FormState; label: string; type?: string; value: string;
  onChange: (v: string) => void; error?: string; placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold text-[#202b3f]">{label}</label>
      <input
        id={id} type={type} value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`h-11 w-full border bg-[#f3f0e6] px-3 text-sm text-[#202b3f] outline-none placeholder:text-[#89919a] focus:border-[#202b3f] ${error ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`}
        aria-invalid={Boolean(error)}
      />
      {error && <p className="mt-1 text-[11px] text-[#b94735]">{error}</p>}
    </div>
  );
}

export default function ContactPage() {
  useSeo({
    title: 'Contact PowerIonix | LiFePO4 Battery Enquiries — Pune, India',
    description:
      'Get in touch with PowerIonix for LiFePO4 battery system enquiries, quotations, and technical consultations. Based in Pune, Maharashtra. Sales: sales@powerionix.com',
    canonical: CANONICAL,
  });

  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const contactInquiry = useSubmitContactInquiry();

  const update = (key: keyof FormState, value: string) => {
    setForm((c) => ({ ...c, [key]: value }));
    setErrors((c) => ({ ...c, [key]: '' }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Tell us who we should reach.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid work email.';
    if (!form.company.trim()) next.company = 'Add your company name.';
    if (!form.interest) next.interest = 'Choose the closest fit.';
    if (!form.message.trim()) next.message = 'A little context helps us prepare.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmissionError('');
    try {
      await contactInquiry.mutateAsync({ data: form });
      setSubmitted(true);
    } catch {
      setSubmissionError('We could not send your inquiry right now. Please try again or email sales@powerionix.com directly.');
    }
  };

  return (
    <PageLayout>
      <main className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://powerionix.com/' },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: CANONICAL },
          ],
        })}} />

        {/* Page header */}
        <section className="grid-paper relative min-h-[300px] border-b border-[#202b3f]/20 pt-32 pb-12 lg:pt-40">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> LET'S BUILD THE RIGHT SYSTEM
            </div>
            <h1 className="mt-6 text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[.9] tracking-[-.05em] text-[#202b3f]">
              Start with a question.
            </h1>
          </div>
        </section>

        {/* Contact section */}
        <section className="bg-[#d9f545] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
              {/* Left: contact details */}
              <div>
                <p className="max-w-[390px] text-[15px] leading-7 text-[#465267]">
                  Tell us what you are building, replacing, or trying to keep moving. We will bring the right people to the first call.
                </p>
                <div className="mt-10 border-t border-[#202b3f]/25 pt-5">
                  <div className="font-monoish text-[10px] font-bold text-[#465267]">DIRECT LINE</div>
                  <a href="mailto:sales@powerionix.com" className="mt-2 inline-block text-lg font-semibold text-[#202b3f] hover:underline">
                    sales@powerionix.com
                  </a>
                  <div className="mt-4 flex flex-col gap-2">
                    <a href="tel:+917798643935" className="text-sm font-semibold text-[#202b3f] hover:underline">+91 77986 43935</a>
                    <a href="tel:+918806948692" className="text-sm font-semibold text-[#202b3f] hover:underline">+91 88069 48692</a>
                  </div>
                  <address className="mt-7 text-sm leading-6 text-[#465267] not-italic">
                    T-54-2302, Amanora Park Town<br />
                    Hadapsar, Pune — 411028<br />
                    Maharashtra, India
                  </address>
                </div>
                <div className="mt-10 border-t border-[#202b3f]/25 pt-5">
                  <div className="font-monoish text-[10px] font-bold text-[#465267]">LOOKING FOR SOMETHING SPECIFIC?</div>
                  <div className="mt-4 flex flex-col gap-2">
                    {[
                      { label: 'LiFePO4 battery technology', href: '/lifepo4-batteries' },
                      { label: 'Application areas', href: '/applications' },
                      { label: 'Product systems', href: '/products' },
                    ].map(({ label, href }) => (
                      <a key={href} href={href} className="flex items-center gap-1.5 text-sm font-semibold text-[#202b3f] hover:underline">
                        <ArrowRight size={13} className="text-[#ef765b]" /> {label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: form or success */}
              {submitted ? (
                <div className="flex min-h-[480px] flex-col justify-center border border-[#202b3f]/25 bg-[#f3f0e6]/50 p-7 sm:p-12">
                  <div className="grid h-12 w-12 place-items-center bg-[#202b3f] text-[#d9f545]">
                    <Check size={24} />
                  </div>
                  <div className="mt-8 font-monoish text-[10px] font-bold tracking-[.16em] text-[#ef765b]">MESSAGE RECEIVED / 001</div>
                  <h2 className="mt-4 text-4xl leading-none tracking-[-.04em] text-[#202b3f]">
                    Good. Now the<br /><span className="font-display italic">real conversation</span> can start.
                  </h2>
                  <p className="mt-5 max-w-[400px] text-sm leading-6 text-[#465267]">
                    Thanks, {form.name.split(' ')[0] || 'there'}. Our team will review the details and be in touch within two business days.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setSubmitted(false); setSubmissionError(''); setForm(initialForm); }}
                    className="mt-9 flex w-fit items-center gap-2 border-b border-[#202b3f] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
                  >
                    SEND ANOTHER NOTE <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="border border-[#202b3f]/25 bg-[#f3f0e6]/50 p-6 sm:p-10">
                  <div className="mb-8 flex items-center justify-between border-b border-[#202b3f]/20 pb-4">
                    <span className="font-monoish text-[10px] font-bold tracking-[.14em] text-[#465267]">PROJECT INTAKE</span>
                    <span className="text-[10px] text-[#607083]">2 MINUTES</span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Your name" value={form.name} onChange={(v) => update('name', v)} error={errors.name} placeholder="Avery Chen" />
                    <Field id="email" label="Work email" type="email" value={form.email} onChange={(v) => update('email', v)} error={errors.email} placeholder="avery@company.com" />
                    <Field id="company" label="Company" value={form.company} onChange={(v) => update('company', v)} error={errors.company} placeholder="Northstar Mobility" />
                    <div>
                      <label htmlFor="interest" className="mb-2 block text-xs font-bold text-[#202b3f]">What are you exploring?</label>
                      <select
                        id="interest"
                        value={form.interest}
                        onChange={(e) => update('interest', e.target.value)}
                        className={`h-11 w-full border bg-[#f3f0e6] px-3 text-sm text-[#202b3f] outline-none focus:border-[#202b3f] ${errors.interest ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`}
                      >
                        <option value="">Select one</option>
                        <option value="ups">UPS &amp; data centers</option>
                        <option value="telecom">Telecommunications</option>
                        <option value="mobility">Automotive &amp; electric mobility</option>
                        <option value="marine-industrial">Marine &amp; industrial applications</option>
                        <option value="renewable">Renewable energy storage</option>
                        <option value="other">Something else</option>
                      </select>
                      {errors.interest && <p className="mt-1 text-[11px] text-[#b94735]">{errors.interest}</p>}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-2 block text-xs font-bold text-[#202b3f]">A little context</label>
                      <textarea
                        id="message" rows={4} value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder="We are looking to..."
                        className={`w-full resize-none border bg-[#f3f0e6] px-3 py-3 text-sm text-[#202b3f] outline-none placeholder:text-[#89919a] focus:border-[#202b3f] ${errors.message ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`}
                      />
                      {errors.message && <p className="mt-1 text-[11px] text-[#b94735]">{errors.message}</p>}
                    </div>
                  </div>
                  {submissionError && <p className="mt-4 text-sm leading-6 text-[#b94735]" role="alert">{submissionError}</p>}
                  <button
                    type="submit"
                    disabled={contactInquiry.isPending}
                    className="mt-7 flex w-full items-center justify-between bg-[#202b3f] px-5 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {contactInquiry.isPending ? 'SENDING INQUIRY...' : 'SEND INQUIRY'}
                    <ArrowUpRight size={17} className="text-[#d9f545]" />
                  </button>
                  <p className="mt-4 text-center text-[10px] leading-5 text-[#607083]">No sales sequence. Just a thoughtful reply from a human.</p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
