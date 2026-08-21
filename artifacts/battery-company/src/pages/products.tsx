import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/products';

export default function Products() {
  useSeo({
    title: 'LiFePO4 Battery Systems & Custom Packs | PowerIonix',
    description:
      'PowerIonix supplies 24V, 48V and custom-voltage LiFePO4 battery systems for UPS, telecom, solar, BESS and industrial applications. Contact us for specifications and quotation.',
    canonical: CANONICAL,
  });

  return (
    <PageLayout>
      <main className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://powerionix.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: CANONICAL },
          ],
        })}} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[440px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">Products</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> BATTERY SYSTEMS
            </div>
            <h1 className="mt-7 max-w-[700px] text-balance text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Systems<br />
              <span className="font-display italic text-[#3f5066]">engineered for the application.</span>
            </h1>
            <p className="mt-8 max-w-[560px] text-[17px] leading-7 text-[#607083]">
              PowerIonix supplies LFP battery systems across standard voltage platforms and custom configurations. Specifications are engineered to match the application — contact us to discuss your requirements.
            </p>
          </div>
        </section>

        {/* System categories */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> SYSTEM CATEGORIES
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Voltage platforms
            </h2>
            <p className="mt-5 max-w-[600px] text-[15px] leading-7 text-[#607083]">
              PowerIonix works across standard telecom and UPS voltage platforms as well as high-voltage and custom configurations for BESS, EV, and industrial applications.
            </p>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  id: 'product-24v-lfp',
                  voltage: '24V LFP',
                  desc: 'Suitable for smaller UPS systems, DC power supplies, and light-duty backup applications. Configured as 8S LiFePO₄ cell strings.',
                  apps: ['Small UPS', 'DC backup', 'Light industrial'],
                  appLinks: [
                    { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
                    { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
                  ],
                },
                {
                  id: 'product-48v-lfp',
                  voltage: '48V LFP',
                  desc: 'The standard voltage platform for telecom, large UPS, and stationary storage. Compatible with standard telecom DC power plants and most commercial UPS systems.',
                  apps: ['Telecom', 'Data center UPS', 'Solar storage', 'BESS'],
                  appLinks: [
                    { label: 'Telecommunications', href: '/applications/telecommunications' },
                    { label: 'UPS & Data Centers', href: '/applications/ups-data-centers' },
                    { label: 'Solar & BESS', href: '/applications/solar-bess' },
                  ],
                },
                {
                  id: 'product-custom-voltage',
                  voltage: 'Custom Voltage',
                  desc: 'High-voltage packs for BESS, EV traction, and industrial applications. Configured to specific voltage, capacity, and form-factor requirements.',
                  apps: ['Electric vehicles', 'BESS', 'Industrial', 'Marine'],
                  appLinks: [
                    { label: 'Electric Mobility', href: '/applications/electric-mobility' },
                    { label: 'Solar & BESS', href: '/applications/solar-bess' },
                    { label: 'Marine & Industrial', href: '/applications/marine-industrial' },
                  ],
                },
              ].map(({ id, voltage, desc, apps, appLinks }) => (
                <div key={voltage} id={id} className="border border-[#202b3f]/15 bg-white p-6 scroll-mt-24">
                  <div className="font-monoish text-[10px] font-bold tracking-[.14em] text-[#ef765b]">SYSTEM</div>
                  <h3 className="mt-3 text-3xl font-medium tracking-[-.04em] text-[#202b3f]">{voltage}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#607083]">{desc}</p>
                  <div className="mt-5 border-t border-[#202b3f]/10 pt-5">
                    <div className="font-monoish text-[10px] font-bold text-[#607083]">TYPICAL APPLICATIONS</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {apps.map((a) => (
                        <span key={a} className="border border-[#202b3f]/15 px-2.5 py-1 text-xs text-[#465267]">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 border-t border-[#202b3f]/10 pt-5">
                    <div className="font-monoish text-[10px] font-bold text-[#607083]">USED IN</div>
                    <div className="mt-3 flex flex-col gap-1.5">
                      {appLinks.map(({ label, href }) => (
                        <a key={href} href={href} className="flex items-center gap-1.5 text-xs text-[#ef765b] hover:underline">
                          <ArrowRight size={11} /> {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What goes into a system */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
                  <span className="h-px w-8 bg-[#ef765b]" /> SYSTEM DESIGN
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
                  What goes into<br />
                  <span className="font-display italic text-[#d9f545]">a PowerIonix system.</span>
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#aab4c2]">
                  Every battery system we supply integrates four disciplines: chemistry selection, battery management system design, mechanical engineering, and thermal management. We treat these as a single scope — not as separate components assembled at the last step.
                </p>
                <a
                  href="/lifepo4-batteries"
                  className="mt-8 flex w-fit items-center gap-2 border-b border-[#d9f545] pb-2 text-xs font-bold tracking-[.1em] text-[#d9f545]"
                >
                  READ: LIFEPO4 TECHNOLOGY <ArrowRight size={15} />
                </a>
              </div>
              <div className="flex flex-col gap-0 divide-y divide-[#f3f0e6]/15">
                {[
                  {
                    label: 'LiFePO₄ cells',
                    text: 'Lithium iron phosphate cells selected for cycle life, temperature range, and application duty cycle.',
                  },
                  {
                    label: 'Battery Management System',
                    text: 'BMS with cell balancing, protection functions, SoC/SoH estimation, and external communication interfaces.',
                  },
                  {
                    label: 'Mechanical design',
                    text: 'Enclosure, busbars, connectors, and mounting designed for the installation environment.',
                  },
                  {
                    label: 'Thermal management',
                    text: 'Passive or active thermal management to keep cells within their optimal temperature window.',
                  },
                  {
                    label: 'Serviceability',
                    text: 'Design for in-field maintenance, replacement, and long-term support throughout the system\'s working life.',
                  },
                ].map(({ label, text }) => (
                  <div key={label} className="py-6">
                    <div className="text-sm font-semibold text-[#f3f0e6]">{label}</div>
                    <p className="mt-2 text-sm leading-6 text-[#aab4c2]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How to order */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> HOW TO GET STARTED
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Request a specification<br />
              <span className="font-display italic text-[#4f6074]">or quotation.</span>
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[
                { step: '01', label: 'Describe your application', detail: 'Tell us the voltage, capacity, backup duration, environment, and any specific standards or interfaces required.' },
                { step: '02', label: 'We review and spec', detail: 'PowerIonix reviews your requirements and proposes a system configuration with technical details.' },
                { step: '03', label: 'Quotation and delivery', detail: 'We provide a formal quotation. Once confirmed, we proceed to assembly and delivery.' },
              ].map(({ step, label, detail }) => (
                <div key={step} className="border border-[#202b3f]/15 bg-[#f3f0e6] p-6">
                  <div className="font-monoish text-[10px] font-bold tracking-[.14em] text-[#ef765b]">{step}</div>
                  <h3 className="mt-3 text-lg font-semibold text-[#202b3f]">{label}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#607083]">{detail}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <a
                href="/contact"
                className="group flex w-fit items-center gap-3 bg-[#202b3f] px-6 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-1"
              >
                START A PROJECT ENQUIRY <ArrowUpRight size={16} className="text-[#d9f545]" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
