import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications/marine-industrial';

const FAQ = [
  {
    q: 'What IP rating is recommended for marine battery enclosures?',
    a: 'The appropriate IP rating depends on the installation location. Below-deck and engine room installations typically require IP54 or higher (dust-protected and splash-resistant). Exposed topside installations may require IP65 or IP67 (dustproof and water-resistant to jet washing or temporary immersion). The specific rating should be specified based on the vessel type, installation location, and classification society requirements if applicable. PowerIonix specifies enclosures to match the installation environment.',
  },
  {
    q: 'Can LFP batteries be safely installed in enclosed marine spaces?',
    a: 'Yes. LiFePO₄ is one of the safer lithium chemistries for enclosed marine spaces. Unlike lead-acid batteries, LFP does not off-gas hydrogen during charging, which eliminates the ventilation and explosion-risk concerns associated with lead-acid in enclosed compartments. The thermal stability of LFP also reduces thermal runaway risk. Marine battery installations should still follow good installation practice — appropriate enclosure, fusing, and BMS protection.',
  },
  {
    q: 'How does salt air affect lithium battery systems?',
    a: 'Salt air can corrode metal components including terminals, busbars, connectors, and enclosure hardware. LFP cells themselves are sealed and not directly affected by salt air if properly encased. The key is enclosure design — appropriate IP-rated enclosures with corrosion-resistant materials, sealed connectors, and periodic inspection of external hardware. PowerIonix marine systems are designed with corrosion-resistant construction for salt-air environments.',
  },
  {
    q: 'What industrial applications use LFP backup batteries?',
    a: 'LFP backup batteries are used in industrial control systems (PLCs, SCADA), emergency lighting and egress systems, industrial UPS for sensitive equipment, hybrid power systems combining grid and generator power, renewable energy storage at remote industrial sites, and automation and robotics auxiliary power. The common requirement is reliable energy delivery in environments that may be dusty, hot, or subject to vibration.',
  },
  {
    q: 'How long do industrial LFP battery systems last?',
    a: 'In stationary industrial backup applications where the battery primarily floats at full charge and discharges occasionally, LFP batteries typically last 8–12 years before reaching end-of-life capacity thresholds. In applications with more frequent cycling (daily use, industrial UPS with regular discharge events), the cycle life specification (2,000–6,000 cycles) becomes the relevant metric. Both are significantly better than VRLA lead-acid in equivalent applications.',
  },
];

export default function MarineIndustrial() {
  useSeo({
    title: 'LiFePO4 Battery Systems for Marine & Industrial Applications | PowerIonix',
    description:
      'PowerIonix supplies LFP battery systems for marine vessels, industrial backup power, control systems, and automation applications. Corrosion-resistant enclosures for demanding environments.',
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
            { '@type': 'ListItem', position: 3, name: 'Marine & Industrial', item: CANONICAL },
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
                <li className="font-semibold text-[#202b3f]">Marine &amp; Industrial</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION / MARINE &amp; INDUSTRIAL
            </div>
            <h1 className="mt-7 max-w-[800px] text-balance text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Systems<br />
              <span className="font-display italic text-[#3f5066]">for Marine &amp; Industrial Applications</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              Marine and industrial environments demand batteries that can handle humidity, vibration, temperature extremes, and long service intervals. LFP handles these conditions where lead-acid falls short.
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

        {/* Marine */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> MARINE
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Built for<br />salt water and time.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Marine battery installations face a specific set of challenges that do not exist in land-based applications: constant exposure to salt air, vibration from engines and hull movement, wide temperature swings, and the reality that replacement is expensive and inconvenient when the vessel is at sea or far from port.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LFP batteries address these challenges in several ways. Their sealed cell construction protects against ingress. Their long cycle life and service life reduce the frequency of replacement. Their thermal stability and absence of hydrogen off-gassing make them safer in enclosed below-deck spaces. And their lower weight compared to equivalent lead-acid capacity improves vessel stability and fuel efficiency.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  PowerIonix marine systems are designed with corrosion-resistant enclosures, sealed connectors, and mechanical mounting suited to the vibration profile of the installation.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> MARINE USE CASES
                </div>
                <div className="mt-7 flex flex-col gap-0 divide-y divide-[#202b3f]/15">
                  {[
                    { label: 'House battery banks', detail: 'Auxiliary power for navigation, lighting, communications, and accommodation loads.' },
                    { label: 'Engine start batteries', detail: 'Reliable high-current battery for diesel engine starting in commercial and recreational vessels.' },
                    { label: 'Propulsion (electric & hybrid)', detail: 'LFP propulsion packs for electric and hybrid marine propulsion systems.' },
                    { label: 'Emergency power', detail: 'Dedicated emergency battery for safety systems — bilge pumps, distress signals, navigation lights.' },
                  ].map(({ label, detail }) => (
                    <div key={label} className="py-5">
                      <div className="text-base font-semibold text-[#202b3f]">{label}</div>
                      <p className="mt-2 text-sm leading-6 text-[#607083]">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Industrial */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> INDUSTRIAL
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              Backup power for<br /><span className="font-display italic text-[#d9f545]">industrial environments.</span>
            </h2>
            <p className="mt-7 max-w-[600px] text-[15px] leading-7 text-[#aab4c2]">
              Industrial facilities depend on reliable backup power for control systems, automation, emergency lighting, and safety-critical equipment. LFP batteries are suited to these applications — they can tolerate the temperature and vibration profiles of industrial environments and deliver long service life with minimal maintenance.
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'PLC & SCADA Backup', detail: 'Reliable backup for industrial control systems where a power interruption causes process disruption or data loss.' },
                { label: 'Emergency Lighting', detail: 'LFP battery banks for emergency lighting and egress systems in industrial facilities and warehouses.' },
                { label: 'Industrial UPS', detail: 'UPS protection for sensitive manufacturing and processing equipment, including CNC machines, industrial servers, and instrumentation.' },
                { label: 'Hybrid Power Systems', detail: 'LFP storage in hybrid generator + battery systems for remote industrial sites, reducing generator run hours and fuel consumption.' },
                { label: 'Remote Site Power', detail: 'Solar + LFP storage for remote monitoring stations, pumping stations, and off-grid industrial sites.' },
                { label: 'Automation & Robotics', detail: 'Auxiliary battery systems for industrial robots and automated equipment requiring uninterrupted power.' },
              ].map(({ label, detail }) => (
                <div key={label} className="border border-[#f3f0e6]/15 p-6">
                  <h3 className="text-base font-semibold text-[#f3f0e6]">{label}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#aab4c2]">{detail}</p>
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
              Marine &amp; Industrial FAQ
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
                  Spec your marine<br /><span className="font-display italic">or industrial system.</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Tell us the application, environment, and power requirements. PowerIonix will propose a system matched to the conditions.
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
