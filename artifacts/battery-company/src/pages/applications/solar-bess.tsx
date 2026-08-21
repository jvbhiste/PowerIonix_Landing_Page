import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications/solar-bess';

const FAQ = [
  {
    q: 'What is a Battery Energy Storage System (BESS)?',
    a: 'A Battery Energy Storage System (BESS) is a rechargeable battery installation that stores electrical energy for later use. BESS can be charged from the grid, from solar or other renewable generation, or from a combination. They are used for peak shaving (reducing demand charges), time-of-use arbitrage, backup power, frequency regulation, and renewable energy integration.',
  },
  {
    q: 'Why is LFP the preferred chemistry for solar storage and BESS?',
    a: 'LiFePO₄ is preferred for stationary storage applications because of its long cycle life (2,000–6,000+ cycles), high usable depth of discharge (80–100%), thermal stability, cobalt-free chemistry, and competitive total cost of ownership over a 10–15 year system life. For daily-cycling solar storage applications, the cycle life advantage of LFP over NMC is particularly significant.',
  },
  {
    q: 'What is the difference between AC-coupled and DC-coupled solar storage?',
    a: 'In a DC-coupled system, the solar panels, battery, and inverter are all connected on the DC side. Solar energy charges the battery directly without an AC conversion step, which is slightly more efficient. In an AC-coupled system, the battery and its inverter/charger are connected on the AC side of the main inverter. AC-coupling is common in retrofit installations where solar is already installed. The choice affects the battery system voltage and BMS interface requirements.',
  },
  {
    q: 'What capacity BESS do I need for my solar installation?',
    a: 'The required BESS capacity depends on your solar generation profile, load profile, desired backup duration, and system objectives (self-consumption, peak shaving, backup, or a combination). As a rough guide, residential systems are typically sized at 5–20 kWh; commercial behind-the-meter systems at 50–500 kWh; and industrial or grid-scale BESS from 1 MWh upward. PowerIonix can assist with sizing calculations based on your load and generation data.',
  },
  {
    q: 'Can a BESS provide backup power during a grid outage?',
    a: 'Yes, when configured with an appropriate inverter/charger with islanding capability. In a grid outage, the system disconnects from the grid and the BESS powers the connected loads. The backup duration depends on the battery capacity and the load being served. Systems intended for backup power should be sized and configured specifically for that use case, as the battery chemistry, inverter specification, and transfer time all affect backup behaviour.',
  },
];

export default function SolarBess() {
  useSeo({
    title: 'LiFePO4 Battery for Solar Storage & BESS in India | PowerIonix',
    description:
      'PowerIonix supplies LiFePO4 battery systems for solar energy storage, behind-the-meter BESS, and grid-scale Battery Energy Storage Systems (BESS) in India.',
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
            { '@type': 'ListItem', position: 2, name: 'Applications', item: 'https://powerionix.com/applications' },
            { '@type': 'ListItem', position: 3, name: 'Solar & BESS', item: CANONICAL },
          ],
        })}} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[500px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li><a href="/applications" className="hover:text-[#202b3f]">Applications</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">Solar &amp; BESS</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION / SOLAR &amp; BESS
            </div>
            <h1 className="mt-7 max-w-[800px] text-balance text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Storage<br />
              <span className="font-display italic text-[#3f5066]">for Solar, BESS &amp; Renewable Energy</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              LFP chemistry's cycle life and depth of discharge make it the right choice for daily-cycling solar storage and grid-scale BESS. PowerIonix supplies systems from behind-the-meter to utility scale.
            </p>
            <div className="mt-9 flex flex-wrap gap-5">
              <a href="/contact" className="flex items-center gap-3 bg-[#d9f545] px-5 py-3.5 text-xs font-bold tracking-[.1em] text-[#202b3f] transition-transform hover:-translate-y-1">
                REQUEST A QUOTE <ArrowUpRight size={16} />
              </a>
              <a href="/applications" className="flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]">
                ALL APPLICATIONS <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Why LFP for BESS */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> WHY LFP FOR STORAGE
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Cycle life is<br />the whole game.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Solar storage and BESS applications cycle batteries daily — often once or twice per day for 10–15 years. At 365 cycles per year over 10 years, that is 3,650 cycles. VRLA lead-acid at 50% DoD delivers 300–500 cycles before significant capacity loss. NMC lithium delivers 1,000–2,000 cycles depending on depth of discharge and temperature.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LFP delivers 2,000–6,000 cycles at 80–100% DoD. For a daily-cycling storage application, this means one battery replacement versus three or four for VRLA over the same system life. The higher upfront cost of LFP is typically recovered within 2–3 years through avoided replacement costs, and the total cost of ownership over 10–15 years is substantially lower.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LFP's cobalt-free chemistry also aligns with sustainability commitments — an increasingly important consideration for renewable energy projects.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> LFP ADVANTAGES FOR BESS
                </div>
                <ul className="mt-7 flex flex-col gap-5">
                  {[
                    '2,000–6,000+ cycles at 80–100% DoD — designed for daily cycling',
                    'Flat discharge curve — stable output voltage through most of the discharge',
                    'Cobalt-free chemistry — aligns with ESG and sustainability objectives',
                    'Thermal stability — reduced thermal management burden in outdoor enclosures',
                    'Wide operating temperature range for Indian climate conditions',
                    'BMS with energy management and communication interfaces',
                    'Scalable from residential (kWh) to industrial and grid-scale (MWh)',
                    'Lower total cost of ownership vs VRLA and NMC over 10–15 year system life',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[#607083]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#2b866a]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> USE CASES
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              From rooftop to<br /><span className="font-display italic text-[#d9f545]">grid scale.</span>
            </h2>
            <div className="mt-12 grid gap-0 divide-y divide-[#f3f0e6]/15">
              {[
                {
                  label: 'Residential solar storage',
                  detail: 'Compact LFP systems for households with rooftop solar, providing backup during outages and time-of-use cost optimisation.',
                },
                {
                  label: 'Commercial behind-the-meter (BTM)',
                  detail: 'Industrial and commercial facilities with high demand charges use LFP BESS to shave peak demand, reduce electricity costs, and provide backup for critical loads.',
                },
                {
                  label: 'Solar + storage for off-grid & remote sites',
                  detail: 'Remote sites — telecom towers, agricultural pumps, rural clinics — can achieve reliable power independence with solar + LFP storage, replacing diesel generators.',
                },
                {
                  label: 'Grid-scale BESS',
                  detail: 'Large-scale battery storage installations for frequency regulation, renewable energy time-shifting, and grid stabilisation at utility or state-level projects.',
                },
              ].map(({ label, detail }) => (
                <div key={label} className="grid gap-3 py-7 sm:grid-cols-[280px_1fr] sm:gap-12">
                  <h3 className="text-base font-semibold text-[#f3f0e6]">{label}</h3>
                  <p className="text-sm leading-6 text-[#aab4c2]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> COMMON QUESTIONS
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Solar &amp; BESS FAQ
            </h2>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: FAQ.map(({ q, a }) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              })),
            })}} />
            <div className="mt-10 grid gap-0 divide-y divide-[#202b3f]/20 border-t border-[#202b3f]/20">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="py-8 sm:grid sm:grid-cols-[2fr_3fr] sm:gap-12">
                  <h3 className="text-base font-semibold text-[#202b3f]">{q}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#607083] sm:mt-0">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#d9f545] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Size your solar<br /><span className="font-display italic">storage system.</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Share your solar capacity, load profile, and storage objectives. PowerIonix will help size and specify the right LFP BESS configuration.
                </p>
              </div>
              <a href="/contact" className="flex w-fit items-center gap-3 bg-[#202b3f] px-6 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-1">
                START THE CONVERSATION <ArrowUpRight size={16} className="text-[#d9f545]" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
