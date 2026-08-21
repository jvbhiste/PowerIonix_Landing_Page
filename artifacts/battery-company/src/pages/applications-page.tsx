import { ArrowRight, ArrowUpRight, Building2, Factory, Radio, Truck, Zap } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications';

const apps = [
  {
    icon: Building2,
    slug: 'ups-data-centers',
    href: '/applications/ups-data-centers',
    area: 'UPS & Data Centers',
    keywords: 'LiFePO4 UPS battery · Data center backup power',
    intro:
      'Uninterruptible power systems and data centre battery strings are among the most demanding applications for any battery technology. They sit at full charge for extended periods, must respond instantly to mains failure, and are expected to deliver full rated energy without hesitation.',
    detail: [
      'LiFePO₄ batteries are well-suited to this profile. Their low self-discharge means they remain ready at full charge with minimal maintenance. Fast acceptance of recharge current means they return to full capacity quickly after a discharge event. And their long cycle life — measured in thousands of cycles rather than hundreds — reduces the replacement frequency that creates operational disruption in live environments.',
      'PowerIonix supplies 24V, 48V, and higher-voltage LFP systems for UPS applications ranging from small rack-mount configurations to large modular string installations. Systems can be configured with communication interfaces (Modbus, CANbus, RS485) for integration with UPS management software.',
    ],
  },
  {
    icon: Radio,
    slug: 'telecommunications',
    href: '/applications/telecommunications',
    area: 'Telecommunications',
    keywords: 'LiFePO4 telecom battery · 48V backup power · Tower battery',
    intro:
      'Telecommunications infrastructure — towers, base stations, exchange buildings, and data aggregation points — requires batteries that can operate at ambient temperatures in outdoor and semi-outdoor environments, tolerate extended float operation, and provide reliable backup for hours or days.',
    detail: [
      '48V LFP battery systems are the most common format for telecom backup, matching the standard supply voltage of telecom DC power plants. LFP\'s high-temperature performance advantage over NMC and lead-acid chemistries is particularly relevant for outdoor and rooftop installations in India\'s climate.',
      'PowerIonix telecom systems include remote monitoring capability and can be configured for the extended temperature ranges required in unsealed outdoor enclosures. Battery strings can be sized and paralleled to meet specific backup hour requirements for each site.',
    ],
  },
  {
    icon: Truck,
    slug: 'automotive-mobility',
    href: '/applications/automotive-mobility',
    area: 'Automotive & Electric Mobility',
    keywords: 'LFP battery pack · EV battery · e-rickshaw battery',
    intro:
      'Electric mobility applications span a wide range of voltages, form factors, and duty cycles — from light e-rickshaws and cargo vehicles to AGVs (Automated Guided Vehicles), electric forklifts, and specialty vehicles for industrial and commercial use.',
    detail: [
      'LFP chemistry is suitable for traction applications where safety and cycle life take priority over maximum energy density. Its thermal stability reduces the risk of thermal events in vehicle environments where the battery may be exposed to mechanical stress, vibration, and temperature variation.',
      'PowerIonix designs and supplies traction packs and auxiliary battery systems with custom voltage and form-factor configurations. BMS design for mobility applications accounts for the additional requirements of traction loads, regenerative braking compatibility, and vibration tolerance.',
    ],
  },
  {
    icon: Factory,
    slug: 'marine-industrial',
    href: '/applications/marine-industrial',
    area: 'Marine & Industrial',
    keywords: 'Marine battery LFP · Industrial battery pack · Backup power',
    intro:
      'Marine environments present specific challenges: high humidity, salt air, vibration, and the need for reliable backup power in situations where there is no easy access to replacement equipment. Industrial facilities have similar requirements — reliable backup power and automation support in environments that are often harsh and remote.',
    detail: [
      'PowerIonix marine battery systems are designed with appropriate enclosure standards and corrosion-resistant construction for marine environments. Industrial applications include backup power for control systems, automation equipment, and emergency lighting where reliable energy delivery is a safety requirement.',
      'Custom enclosure design, IP ratings, and mounting configurations can be specified to match the installation environment.',
    ],
  },
  {
    icon: Zap,
    slug: 'solar-bess',
    href: '/applications/solar-bess',
    area: 'Solar & Renewable Energy Storage',
    keywords: 'LFP solar battery · BESS India · Battery Energy Storage System',
    intro:
      'The combination of falling solar generation costs and rising grid instability has created strong demand for Battery Energy Storage Systems (BESS) across India. LFP is the dominant chemistry for stationary storage due to its safety, long cycle life, and total cost of ownership over a 10–15 year system life.',
    detail: [
      'Behind-the-meter solar storage systems use batteries to store excess solar generation for use during evening peak demand periods or grid outage events. Grid-scale BESS installations use larger battery strings to provide frequency regulation, peak shaving, or renewable energy time-shifting services.',
      'PowerIonix supplies LFP systems for residential, commercial, and industrial solar storage applications, as well as supporting engineering teams working on larger BESS projects with battery module and BMS specifications.',
    ],
  },
];

export default function ApplicationsPage() {
  useSeo({
    title: 'LiFePO4 Battery Applications — UPS, Telecom, Solar, BESS | PowerIonix',
    description:
      'PowerIonix LiFePO4 battery solutions for UPS and data centres, telecommunications, electric mobility, marine, industrial, and renewable energy storage applications across India.',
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
            { '@type': 'ListItem', position: 2, name: 'Applications', item: CANONICAL },
          ],
        })}} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[440px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">Applications</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHERE IT GOES TO WORK
            </div>
            <h1 className="mt-7 max-w-[700px] text-balance text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Solutions<br />
              <span className="font-display italic text-[#3f5066]">for Critical Applications</span>
            </h1>
            <p className="mt-8 max-w-[560px] text-[17px] leading-7 text-[#607083]">
              From backup power in data centres to solar storage and electric mobility, PowerIonix LFP systems are engineered for applications where reliability cannot be compromised.
            </p>
          </div>
        </section>

        {/* Application sections */}
        {apps.map(({ icon: Icon, slug, href, area, keywords, intro, detail }, idx) => (
          <section
            key={slug}
            id={slug}
            className={`py-20 sm:py-28 ${idx % 2 === 0 ? 'bg-[#f3f0e6]' : 'bg-[#e5e7df]'}`}
          >
            <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
              <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                    <Icon size={16} className="text-[#ef765b]" />
                    <span>0{idx + 1} / APPLICATION</span>
                  </div>
                  <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                    {area}
                  </h2>
                  <p className="mt-3 font-monoish text-[10px] text-[#607083]">{keywords}</p>
                  <p className="mt-7 text-[15px] leading-7 text-[#607083]">{intro}</p>
                  <div className="mt-8 flex flex-wrap gap-5">
                    <a
                      href={href}
                      className="flex w-fit items-center gap-2 border-b border-[#202b3f] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
                    >
                      FULL GUIDE <ArrowRight size={14} className="text-[#ef765b]" />
                    </a>
                    <a
                      href="/contact"
                      className="flex w-fit items-center gap-2 pb-2 text-xs font-bold tracking-[.1em] text-[#607083] hover:text-[#202b3f]"
                    >
                      DISCUSS THIS <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col gap-5">
                  {detail.map((para) => (
                    <p key={para.slice(0, 40)} className="text-[15px] leading-7 text-[#607083]">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-[#d9f545] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Have a specific<br />
                  <span className="font-display italic">application in mind?</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Tell us what you are building and where you need reliable energy. PowerIonix will bring the right people to the first conversation.
                </p>
              </div>
              <a
                href="/contact"
                className="flex w-fit items-center gap-3 bg-[#202b3f] px-6 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-1"
              >
                LET'S BUILD THE RIGHT SYSTEM <ArrowUpRight size={16} className="text-[#d9f545]" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
