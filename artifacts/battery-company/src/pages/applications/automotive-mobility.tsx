import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications/automotive-mobility';

const FAQ = [
  {
    q: 'Is LFP suitable for e-rickshaw battery packs?',
    a: 'Yes. LiFePO₄ is well-suited to e-rickshaw applications. Its thermal stability and cycle life make it more durable than lead-acid in daily-cycling traction use, and its safety characteristics are important in a passenger vehicle. E-rickshaw packs are typically configured at 48V or 60V depending on the motor controller. PowerIonix designs packs to match specific motor and controller specifications.',
  },
  {
    q: 'What voltage ranges are available for electric vehicle battery packs?',
    a: 'PowerIonix designs LFP packs across a range of voltages depending on the application. Light mobility (e-rickshaws, e-cycles, cargo trikes) typically uses 24V, 48V, or 60V. Three-wheelers and light commercial vehicles may use 72V or 96V. Higher voltages are configured for industrial vehicles, AGVs, and specialty applications. The voltage is determined by the motor, controller, and performance requirements.',
  },
  {
    q: 'What is the role of a BMS in an EV battery pack?',
    a: 'In a traction application, the BMS monitors cell voltages, current, and temperature in real time, enforces protection limits, performs cell balancing, and estimates state of charge for the vehicle\'s battery indicator. It also manages communication with the vehicle controller and any charging equipment. For mobility applications, the BMS must also handle the additional demands of traction loads, regenerative braking current, and the vibration and temperature cycling typical of vehicle environments.',
  },
  {
    q: 'Can LFP packs handle regenerative braking current?',
    a: 'Yes, within the pack\'s rated charge current limits. LFP can accept moderate charge C-rates, and most mobility applications regenerate current well within these limits. The BMS must be configured to allow regenerative charging current and protect against overvoltage during braking. The pack design — cell selection, bus bar sizing, and BMS current rating — should account for the peak regen current of the motor controller.',
  },
  {
    q: 'How does an LFP traction pack compare to lead-acid for e-rickshaws?',
    a: 'LFP traction packs offer significantly longer cycle life (2,000+ cycles vs 300–500 for lead-acid at similar DoD), substantially lower weight for the same energy capacity, and the ability to discharge to 80–100% DoD versus ~50% for lead-acid. This means more range per charge, faster recharge, and a longer service life before replacement. The higher upfront cost of LFP is typically recovered within 1–2 years for daily-use e-rickshaw operators.',
  },
];

export default function AutomotiveMobility() {
  useSeo({
    title: 'LiFePO4 Battery Packs for Electric Vehicles & E-Rickshaws in India | PowerIonix',
    description:
      'PowerIonix designs and supplies LFP traction battery packs for electric vehicles, e-rickshaws, AGVs, and electric mobility applications. Custom voltage and form factor.',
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
            { '@type': 'ListItem', position: 3, name: 'Automotive & Mobility', item: CANONICAL },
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
                <li className="font-semibold text-[#202b3f]">Automotive &amp; Mobility</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION / AUTOMOTIVE &amp; MOBILITY
            </div>
            <h1 className="mt-7 max-w-[800px] text-balance text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Packs<br />
              <span className="font-display italic text-[#3f5066]">for Electric Vehicles &amp; Mobility</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              From e-rickshaws and cargo trikes to AGVs and specialty industrial vehicles, PowerIonix designs LFP traction packs engineered for the duty cycle and environment of each application.
            </p>
            <div className="mt-9 flex flex-wrap gap-5">
              <a href="/contact" className="flex items-center gap-3 bg-[#d9f545] px-5 py-3.5 text-xs font-bold tracking-[.1em] text-[#202b3f] transition-transform hover:-translate-y-1">
                DISCUSS YOUR APPLICATION <ArrowUpRight size={16} />
              </a>
              <a href="/applications" className="flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]">
                ALL APPLICATIONS <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> TRACTION APPLICATIONS
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Mobility that runs<br />all day, every day.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Traction battery packs for electric vehicles face a different set of demands from stationary backup batteries. They cycle daily, often multiple times. They are subject to mechanical shock, vibration, and temperature swings. They must deliver high peak currents for acceleration and accept regenerative charging current from braking.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LFP chemistry handles these demands well. Its thermal stability reduces the risk of failure modes under the stress of vehicle use. Its cycle life supports daily operation over multiple years without significant capacity loss. And its cobalt-free composition makes it more resilient to supply-chain disruptions than NMC alternatives.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  PowerIonix configures packs to specific voltage, capacity, mechanical form factor, and interface requirements — from compact e-rickshaw packs to larger AGV and industrial vehicle batteries.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> WHAT WE SUPPLY
                </div>
                <div className="mt-7 flex flex-col gap-0 divide-y divide-[#202b3f]/15">
                  {[
                    { vehicle: 'E-Rickshaws & E-Cycles', spec: '48V, 60V — custom Ah rating to match route range' },
                    { vehicle: 'Electric Cargo Vehicles', spec: '48V–96V — higher capacity for extended daily operation' },
                    { vehicle: 'AGVs & Forklifts', spec: 'Custom voltage — designed for warehouse duty cycles' },
                    { vehicle: 'Electric Buses (auxiliary)', spec: 'Auxiliary battery systems for lighting, HVAC, and electronics' },
                    { vehicle: 'Specialty & Custom Vehicles', spec: 'Engineering consultation for non-standard voltage and form factors' },
                  ].map(({ vehicle, spec }) => (
                    <div key={vehicle} className="py-5">
                      <div className="text-base font-semibold text-[#202b3f]">{vehicle}</div>
                      <div className="mt-1 font-monoish text-[11px] text-[#607083]">{spec}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BMS for mobility */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> BMS FOR MOBILITY
            </div>
            <h2 className="mt-6 max-w-[560px] text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              The BMS that keeps<br /><span className="font-display italic text-[#d9f545]">traction packs safe.</span>
            </h2>
            <p className="mt-7 max-w-[600px] text-[15px] leading-7 text-[#aab4c2]">
              Mobility BMS design goes beyond basic protection. Traction applications require the BMS to manage high peak discharge currents, accept regenerative charge current, communicate state of charge to the vehicle, and remain robust against vibration and temperature cycling over the vehicle's service life.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                'High peak discharge current handling',
                'Regenerative braking charge current acceptance',
                'State of charge (SoC) output for vehicle dashboard',
                'Vibration and shock tolerance',
                'Pre-charge circuit for motor controller inrush',
                'Short circuit and overcurrent protection',
                'Temperature monitoring and protection',
                'CAN or UART communication with vehicle controller',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-6 text-[#aab4c2]">
                  <Check size={16} className="mt-0.5 shrink-0 text-[#d9f545]" />
                  {item}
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
              EV battery FAQ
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
                  Spec your<br /><span className="font-display italic">traction pack.</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Share your vehicle type, motor voltage, daily range requirement, and any form factor constraints. PowerIonix will design the right LFP pack.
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
