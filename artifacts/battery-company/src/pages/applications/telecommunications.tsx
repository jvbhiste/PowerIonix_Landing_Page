import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications/telecommunications';

const FAQ = [
  {
    q: 'What is the standard battery voltage for telecom towers in India?',
    a: '48V DC is the standard operating voltage for telecom base stations and tower sites in India and globally. Battery strings are configured to match this voltage and are charged by the site\'s DC power plant (rectifier). PowerIonix supplies 48V LFP battery systems designed to integrate directly with standard telecom DC power plants.',
  },
  {
    q: 'Can LFP batteries operate in outdoor telecom enclosures in India\'s climate?',
    a: 'Yes, with appropriate thermal management and enclosure design. LFP has a wider operating temperature range than VRLA lead-acid and performs better at elevated ambient temperatures. For outdoor and rooftop installations where temperatures can exceed 45°C, the system should include passive or active thermal management, and cell selection should account for the expected temperature profile. PowerIonix specifies systems for Indian operating conditions.',
  },
  {
    q: 'How does LFP compare to VRLA for telecom tower battery backup?',
    a: 'LFP offers significantly longer cycle life (2,000–6,000+ cycles vs 300–500 for VRLA at similar discharge depths), higher usable depth of discharge (80–100% vs ~50% for VRLA), and lower maintenance requirements over the system\'s working life. VRLA batteries in telecom applications typically require replacement every 3–5 years; LFP systems can operate for 8–10 years or longer, reducing total cost of ownership and site visits.',
  },
  {
    q: 'What backup duration is achievable with a 48V LFP telecom battery?',
    a: 'Backup duration depends on the site load (in watts or amperes) and the battery capacity (in Ah). For example, a 200Ah 48V LFP battery at 80% usable DoD provides 160Ah of usable capacity. At a 20A site load, that is 8 hours of backup. Strings can be paralleled to extend backup duration. PowerIonix sizes battery systems to specific backup requirements based on site load data.',
  },
  {
    q: 'Can LFP battery strings be paralleled for longer backup time?',
    a: 'Yes. Multiple LFP battery strings can be paralleled at the 48V DC bus to increase total capacity and extend backup duration. Parallel strings should have matched BMS protection and appropriate fusing or circuit breakers at each string. The DC power plant must be configured for the combined string capacity. PowerIonix designs parallel string configurations as part of the overall system specification.',
  },
  {
    q: 'Does LFP support remote monitoring for telecom sites?',
    a: 'Yes. PowerIonix LFP systems for telecom applications can be configured with RS485 (Modbus RTU) or CANbus interfaces for integration with site management systems (SMS) or network management systems (NMS). Battery status parameters — state of charge, state of health, cell voltages, temperature, and alarm conditions — can be communicated to the site controller for remote monitoring and alerting.',
  },
];

export default function Telecommunications() {
  useSeo({
    title: 'LiFePO4 Battery for Telecom Towers & Base Stations in India | PowerIonix',
    description:
      'PowerIonix supplies 48V LiFePO4 battery systems for telecom towers, base stations, and exchange buildings in India. High-temperature tolerance, remote monitoring, long service life.',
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
            { '@type': 'ListItem', position: 3, name: 'Telecommunications', item: CANONICAL },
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
                <li className="font-semibold text-[#202b3f]">Telecommunications</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION / TELECOMMUNICATIONS
            </div>
            <h1 className="mt-7 max-w-[800px] text-balance text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Solutions<br />
              <span className="font-display italic text-[#3f5066]">for Telecom Towers &amp; Base Stations</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              Telecom infrastructure depends on batteries that can handle heat, extended float operation, and years of standby duty. LFP delivers where lead-acid reaches its limits.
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

        {/* Why LFP for telecom */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> THE TELECOM CHALLENGE
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Towers need batteries<br />that survive the heat.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Indian telecom towers — especially rooftop and ground-based sites in Tier 2 and Tier 3 cities — operate in ambient temperatures that regularly exceed 40°C. Lead-acid battery performance degrades significantly above 25°C, and service life can halve for every 10°C increase in average operating temperature.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LiFePO₄ batteries maintain a wider operating temperature range and degrade less per degree of ambient temperature increase. Combined with longer intrinsic cycle life and lower maintenance frequency, LFP reduces both capex replacement cycles and the opex associated with site visits.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  PowerIonix supplies 48V LFP battery systems designed to integrate with standard telecom DC power plants from major vendors. Systems are configured for the backup hour requirement of each site class.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> SYSTEM FEATURES
                </div>
                <ul className="mt-7 flex flex-col gap-5">
                  {[
                    '48V DC — matches standard telecom power plant voltage',
                    'High-temperature cell selection for outdoor and rooftop sites',
                    'RS485 / Modbus RTU interface for site management system (SMS) integration',
                    'Parallel string capability for extended backup duration',
                    'Passive or active thermal management options',
                    'Fused string protection and isolation for safe maintenance',
                    'Compact form factor — lower weight than equivalent VRLA capacity',
                    'Cell balancing and full BMS protection suite',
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

        {/* Site types */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> SITE TYPES
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              Where our telecom<br /><span className="font-display italic text-[#d9f545]">batteries are deployed.</span>
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                { site: 'Ground-based tower sites', detail: 'Outdoor or semi-outdoor shelter installations with extended backup requirements and high ambient temperatures.' },
                { site: 'Rooftop base stations', detail: 'Urban rooftop sites where weight reduction versus VRLA is operationally valuable and temperatures are extreme in summer.' },
                { site: 'Telecom exchange buildings', detail: 'Indoor installations requiring high-density energy storage for central switching and aggregation equipment.' },
                { site: 'Small cells & edge nodes', detail: 'Compact LFP systems for distributed antenna systems and edge computing nodes where cabinet space is limited.' },
              ].map(({ site, detail }) => (
                <div key={site} className="border border-[#f3f0e6]/15 p-6">
                  <h3 className="text-base font-semibold text-[#f3f0e6]">{site}</h3>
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
              Telecom battery FAQ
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
                  Spec your telecom<br /><span className="font-display italic">battery system.</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Share the site class, DC power plant model, and backup hour requirement. PowerIonix will propose a 48V LFP system configuration.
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
