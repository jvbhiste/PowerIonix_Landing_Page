import { ArrowUpRight, ArrowRight, Building2, Factory, Radio, Truck, Zap } from 'lucide-react';
import { useParams } from 'wouter';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';
import NotFound from '@/pages/not-found';

interface ProductRef {
  name: string;
  spec: string;
  anchor: string;
}

interface AppData {
  slug: string;
  icon: React.ElementType;
  area: string;
  seoTitle: string;
  seoDescription: string;
  breadcrumb: string;
  tagline: string;
  intro: string;
  detail: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  relevantProducts: ProductRef[];
}

const ALL_APPS: AppData[] = [
  {
    slug: 'ups-data-centers',
    icon: Building2,
    area: 'UPS & Data Centers',
    seoTitle: 'LiFePO4 UPS Battery & Data Centre Backup Power India | PowerIonix',
    seoDescription:
      'PowerIonix LiFePO4 UPS battery systems for data centres and uninterruptible power supply applications across India. 24V, 48V, and high-voltage LFP strings with Modbus, CANbus, and RS485 BMS interfaces.',
    breadcrumb: 'UPS & Data Centers',
    tagline: 'BACKUP POWER · DATA CENTRES · UPS STRINGS',
    intro:
      'Uninterruptible power systems and data centre battery strings are among the most demanding applications for any battery technology. They sit at full charge for extended periods, must respond instantly to mains failure, and are expected to deliver full rated energy without hesitation.',
    detail: [
      'LiFePO₄ batteries are well-suited to this profile. Their low self-discharge means they remain ready at full charge with minimal maintenance. Fast acceptance of recharge current means they return to full capacity quickly after a discharge event. And their long cycle life — measured in thousands of cycles rather than hundreds — reduces the replacement frequency that creates operational disruption in live environments.',
      'PowerIonix supplies 24V, 48V, and higher-voltage LFP systems for UPS applications ranging from small rack-mount configurations to large modular string installations. Systems can be configured with communication interfaces (Modbus, CANbus, RS485) for integration with UPS management software.',
      'Compared with VRLA lead-acid batteries, LFP strings offer a significantly reduced total cost of ownership over a 10-year horizon. Higher usable capacity, better performance at elevated temperatures, and longer service life translate into fewer replacement cycles and lower maintenance burden — critical factors in data centre environments where scheduled downtime is expensive.',
    ],
    faqs: [
      {
        q: 'What voltages are available for data centre UPS battery strings?',
        a: 'PowerIonix supplies LFP UPS battery systems in 24V, 48V, and custom high-voltage configurations. Higher-voltage strings can be assembled by series-connecting battery modules with a master BMS for installations requiring 100V, 192V, or other voltages common in three-phase UPS systems.',
      },
      {
        q: 'How does LiFePO4 compare to VRLA lead-acid for UPS applications in India?',
        a: 'LFP offers three to five times longer cycle life, higher usable energy (80–90% depth of discharge versus 50% for lead-acid), better high-temperature performance, and significantly lower total cost of ownership over a 10-year period. For data centres running at 30–40°C ambient, the temperature advantage of LFP chemistry is particularly significant.',
      },
      {
        q: 'Can your UPS batteries integrate with existing UPS management software?',
        a: 'Yes. PowerIonix UPS battery systems are available with Modbus RTU, CANbus, and RS485 BMS communication interfaces. This allows integration with most major UPS management systems for remote monitoring, state-of-charge reporting, and alarm signalling.',
      },
      {
        q: 'What is the typical runtime for a LiFePO4 UPS battery at full load?',
        a: 'Runtime depends on load size and battery capacity. PowerIonix systems can be sized for any target runtime — from 5–10 minutes for bridging power to multi-hour backup for sites without generator backup. We size systems based on the actual load profile provided by the customer.',
      },
      {
        q: 'How do I replace legacy lead-acid UPS batteries with LFP?',
        a: 'The replacement process involves matching the existing voltage and capacity requirements, selecting an LFP system with the appropriate BMS interface for the installed UPS, and verifying charger compatibility. PowerIonix can advise on drop-in and near-drop-in replacement options and provide commissioning support.',
      },
    ],
    relatedSlugs: ['telecommunications', 'marine-industrial'],
    relevantProducts: [
      { name: '24V LFP System', spec: 'Rack-mount UPS strings, 8S LiFePO₄, Modbus / RS485 BMS', anchor: 'product-24v-lfp' },
      { name: '48V LFP System', spec: 'Large UPS strings, data-centre backup, CANbus / Modbus BMS', anchor: 'product-48v-lfp' },
    ],
  },
  {
    slug: 'telecommunications',
    icon: Radio,
    area: 'Telecommunications',
    seoTitle: '48V LiFePO4 Telecom Tower Battery India | PowerIonix',
    seoDescription:
      'PowerIonix 48V LFP battery systems for telecom towers, base stations, and exchange buildings across India. High-temperature tolerance, remote monitoring, and long backup hours for outdoor telecom sites.',
    breadcrumb: 'Telecommunications',
    tagline: 'TELECOM TOWERS · BASE STATIONS · 48V BACKUP',
    intro:
      'Telecommunications infrastructure — towers, base stations, exchange buildings, and data aggregation points — requires batteries that can operate at ambient temperatures in outdoor and semi-outdoor environments, tolerate extended float operation, and provide reliable backup for hours or days.',
    detail: [
      '48V LFP battery systems are the most common format for telecom backup, matching the standard supply voltage of telecom DC power plants. LFP\'s high-temperature performance advantage over NMC and lead-acid chemistries is particularly relevant for outdoor and rooftop installations in India\'s climate.',
      'PowerIonix telecom systems include remote monitoring capability and can be configured for the extended temperature ranges required in unsealed outdoor enclosures. Battery strings can be sized and paralleled to meet specific backup hour requirements for each site.',
      'For operators managing large tower portfolios, LFP batteries reduce site visit frequency. Higher usable capacity means fewer battery replacements at the same backup hour target, and remote BMS telemetry flags potential issues before they become failures — reducing truck rolls and improving network uptime.',
    ],
    faqs: [
      {
        q: 'What temperature range can your telecom batteries operate in?',
        a: 'PowerIonix LFP telecom systems are available with extended temperature configurations for operation from -10°C to +60°C. Standard LFP cells perform significantly better than lead-acid at elevated temperatures, making them suitable for rooftop and outdoor enclosure installations across India\'s climate zones.',
      },
      {
        q: 'Are your batteries compatible with standard 48V telecom DC power plants?',
        a: 'Yes. PowerIonix 48V LFP systems are designed to be compatible with standard telecom DC power plants from major manufacturers. The BMS handles charge voltage regulation and communicates system status to the power plant controller.',
      },
      {
        q: 'Can backup hours be extended without replacing the entire battery system?',
        a: 'Yes. PowerIonix telecom battery systems are designed for parallel expansion. Additional battery strings can be added to an existing installation to increase backup hours, provided the DC power plant has sufficient charge capacity.',
      },
      {
        q: 'What monitoring and remote management options are available?',
        a: 'PowerIonix telecom systems include BMS telemetry that can be integrated with SNMP, Modbus, or proprietary tower management systems. Monitored parameters include state of charge, state of health, cell voltage balance, temperature, and alarm conditions.',
      },
      {
        q: 'How do LFP batteries compare to VRLA for outdoor tower sites in India?',
        a: 'LFP batteries retain significantly more capacity at high ambient temperatures compared to VRLA lead-acid. A VRLA battery operating at 40°C loses approximately 40% of its rated capacity; LFP loses far less. This means LFP delivers the specified backup hours in real-world Indian outdoor conditions, whereas VRLA strings often fall short of their nameplate runtime.',
      },
    ],
    relatedSlugs: ['ups-data-centers', 'marine-industrial'],
    relevantProducts: [
      { name: '48V LFP System', spec: 'Telecom tower backup, high-temperature LFP, remote BMS telemetry', anchor: 'product-48v-lfp' },
    ],
  },
  {
    slug: 'solar-bess',
    icon: Zap,
    area: 'Solar & BESS',
    seoTitle: 'LFP Solar Battery & BESS India | Behind-the-Meter & Grid Scale | PowerIonix',
    seoDescription:
      'PowerIonix LiFePO4 battery energy storage systems for residential, commercial, and industrial solar storage in India. Behind-the-meter BESS and grid-scale LFP battery solutions with long cycle life.',
    breadcrumb: 'Solar & Renewable Energy Storage',
    tagline: 'SOLAR BESS · BEHIND-THE-METER · GRID STORAGE',
    intro:
      'The combination of falling solar generation costs and rising grid instability has created strong demand for Battery Energy Storage Systems (BESS) across India. LFP is the dominant chemistry for stationary storage due to its safety, long cycle life, and total cost of ownership over a 10–15 year system life.',
    detail: [
      'Behind-the-meter solar storage systems use batteries to store excess solar generation for use during evening peak demand periods or grid outage events. Grid-scale BESS installations use larger battery strings to provide frequency regulation, peak shaving, or renewable energy time-shifting services.',
      'PowerIonix supplies LFP systems for residential, commercial, and industrial solar storage applications, as well as supporting engineering teams working on larger BESS projects with battery module and BMS specifications.',
      'LFP chemistry\'s cycle life advantage is decisive in solar BESS applications. A system cycling daily for 10 years requires more than 3,600 cycles — a threshold that LFP reaches comfortably, while NMC and other chemistries may show significant degradation well before that point. This cycle life translates directly to a lower levelised cost of storage (LCOS) over the system\'s operating life.',
    ],
    faqs: [
      {
        q: 'How many cycles can a LiFePO4 BESS battery deliver for daily solar cycling?',
        a: 'PowerIonix LFP cells are rated for 3,000–6,000 cycles to 80% remaining capacity at 80% depth of discharge, depending on cell grade and operating temperature. For a daily-cycling solar BESS, this translates to 8–16 years of calendar life before capacity degrades to 80% of original nameplate.',
      },
      {
        q: 'What inverter types are compatible with your BESS batteries?',
        a: 'PowerIonix BESS batteries are compatible with hybrid inverters from major manufacturers including Victron, SMA, Growatt, Deye, and others. BMS communication via CANbus or RS485 enables active inverter integration for accurate state-of-charge-based charge/discharge control.',
      },
      {
        q: 'What depth of discharge is safe for daily solar cycling?',
        a: 'LFP can be cycled to 80–90% depth of discharge daily without significant impact on cycle life. This contrasts with lead-acid batteries, which should be limited to 50% DoD to avoid accelerated degradation. Higher usable capacity means a smaller LFP system can replace a larger lead-acid installation.',
      },
      {
        q: 'Can your LFP systems be used for C&I peak shaving and demand charge reduction?',
        a: 'Yes. Commercial and industrial peak shaving applications are well-suited to LFP BESS. PowerIonix can supply systems with the energy capacity and power delivery specifications needed to flatten demand peaks, reducing maximum demand tariff charges in C&I electricity billing.',
      },
      {
        q: 'Do you supply battery modules for grid-scale BESS projects?',
        a: 'PowerIonix works with engineering and project teams on larger BESS installations, supplying battery modules, BMS specifications, and technical documentation. For large-scale projects, contact us to discuss the specific energy and power requirements, form factor constraints, and integration requirements.',
      },
    ],
    relatedSlugs: ['ups-data-centers', 'marine-industrial'],
    relevantProducts: [
      { name: '48V LFP System', spec: 'Behind-the-meter residential & C&I solar storage, CANbus inverter integration', anchor: 'product-48v-lfp' },
      { name: 'Custom Voltage System', spec: 'Grid-scale & high-voltage BESS modules, engineered to project specification', anchor: 'product-custom-voltage' },
    ],
  },
  {
    slug: 'electric-mobility',
    icon: Truck,
    area: 'Electric Mobility',
    seoTitle: 'LFP EV Battery Pack India | E-Rickshaw, AGV & EV Traction | PowerIonix',
    seoDescription:
      'PowerIonix LiFePO4 traction battery packs for electric vehicles, e-rickshaws, AGVs, and electric forklifts in India. Custom voltage and form-factor LFP battery systems with vibration-tolerant BMS.',
    breadcrumb: 'Electric Mobility',
    tagline: 'EV PACKS · E-RICKSHAW · AGV · TRACTION BATTERIES',
    intro:
      'Electric mobility applications span a wide range of voltages, form factors, and duty cycles — from light e-rickshaws and cargo vehicles to AGVs (Automated Guided Vehicles), electric forklifts, and specialty vehicles for industrial and commercial use.',
    detail: [
      'LFP chemistry is suitable for traction applications where safety and cycle life take priority over maximum energy density. Its thermal stability reduces the risk of thermal events in vehicle environments where the battery may be exposed to mechanical stress, vibration, and temperature variation.',
      'PowerIonix designs and supplies traction packs and auxiliary battery systems with custom voltage and form-factor configurations. BMS design for mobility applications accounts for the additional requirements of traction loads, regenerative braking compatibility, and vibration tolerance.',
      'For fleet operators and OEMs, LFP\'s cycle life advantage compounds over time. A traction pack cycling once or twice daily accumulates 700–1,000 cycles per year. LFP maintains its capacity over this duty cycle far longer than alternative chemistries, reducing the total number of battery replacements required over the operating life of a vehicle or fleet.',
    ],
    faqs: [
      {
        q: 'What voltages are available for EV and e-rickshaw battery packs?',
        a: 'PowerIonix traction packs are available in 48V, 60V, 72V, and custom higher voltages. E-rickshaw packs are typically 48V or 60V; heavier duty vehicle and AGV applications often use 48V to 96V depending on motor specifications. Custom voltage configurations can be designed for OEM requirements.',
      },
      {
        q: 'Are your traction packs compatible with regenerative braking systems?',
        a: 'Yes. PowerIonix traction BMS designs support regenerative braking charge current. The BMS manages regen acceptance current within safe cell limits and can be configured to the specific regen current profile of the motor controller.',
      },
      {
        q: 'How do your battery packs handle vibration in vehicle applications?',
        a: 'PowerIonix traction packs use vibration-tolerant cell interconnection and mechanical mounting designs. BMS electronics are conformal-coated for moisture and vibration resistance. Pack enclosures are designed for the specific vehicle installation environment and can include vibration-isolating mounting hardware.',
      },
      {
        q: 'Can you supply batteries for electric three-wheelers and cargo vehicles in India?',
        a: 'Yes. PowerIonix has experience with battery systems for light electric commercial vehicles, e-rickshaws, and cargo three-wheelers operating in Indian road and climate conditions. We can design or supply 48V and 60V battery packs to match specific vehicle requirements and driving range targets.',
      },
      {
        q: 'Do you offer battery packs for AGVs and electric forklifts?',
        a: 'PowerIonix supplies LFP battery systems for industrial AGVs and electric forklifts. These applications typically require 24V or 48V systems with high discharge rates and fast opportunity charging capability. BMS configurations for opportunity charging and multi-shift operation are available.',
      },
    ],
    relatedSlugs: ['solar-bess', 'marine-industrial'],
    relevantProducts: [
      { name: 'Custom Voltage System', spec: 'EV traction packs — 48V, 60V, 72V, and custom; vibration-tolerant BMS', anchor: 'product-custom-voltage' },
    ],
  },
  {
    slug: 'marine-industrial',
    icon: Factory,
    area: 'Marine & Industrial',
    seoTitle: 'Marine LFP Battery & Industrial Backup Power India | PowerIonix',
    seoDescription:
      'PowerIonix LiFePO4 marine battery systems and industrial backup power with corrosion-resistant construction, high IP ratings, and custom enclosures for harsh environments across India.',
    breadcrumb: 'Marine & Industrial',
    tagline: 'MARINE BATTERY · INDUSTRIAL BACKUP · CUSTOM ENCLOSURES',
    intro:
      'Marine environments present specific challenges: high humidity, salt air, vibration, and the need for reliable backup power in situations where there is no easy access to replacement equipment. Industrial facilities have similar requirements — reliable backup power and automation support in environments that are often harsh and remote.',
    detail: [
      'PowerIonix marine battery systems are designed with appropriate enclosure standards and corrosion-resistant construction for marine environments. Industrial applications include backup power for control systems, automation equipment, and emergency lighting where reliable energy delivery is a safety requirement.',
      'Custom enclosure design, IP ratings, and mounting configurations can be specified to match the installation environment.',
      'For remote industrial sites — mining, oil and gas facilities, rural infrastructure — battery backup reliability is especially critical because service response is slow and failures have outsized operational impact. LFP\'s low self-discharge means batteries remain at usable charge even after extended periods without mains power, unlike lead-acid which self-discharges rapidly and sulphates if left discharged.',
    ],
    faqs: [
      {
        q: 'What IP rating is available for marine battery enclosures?',
        a: 'PowerIonix marine battery systems are available with IP54 to IP67 enclosure ratings depending on the installation environment. For fully exposed marine topside installations, IP67 enclosures with sealed connectors are available. Interior marine installations may use IP54 rated enclosures.',
      },
      {
        q: 'How do LFP batteries perform in high-humidity and salt-air environments?',
        a: 'LFP cells themselves are not directly exposed to the environment in PowerIonix systems — they are sealed within rated enclosures. BMS electronics are conformal-coated for corrosion resistance. The system design is the primary protection; cell chemistry is not a limiting factor in properly enclosed marine systems.',
      },
      {
        q: 'Can you design custom battery enclosures for specific marine or industrial installations?',
        a: 'Yes. PowerIonix designs custom enclosures for specific installation requirements. This includes form-factor constraints (space, weight, mounting), environmental ratings (IP, IK), vibration specifications, and material requirements (stainless steel, marine-grade aluminium, GRP). Contact us with your installation drawings and requirements.',
      },
      {
        q: 'What industrial backup power applications do you support?',
        a: 'Industrial backup power applications include PLC and SCADA system UPS, emergency lighting, motor starter backup, safety system backup, and remote monitoring station power. PowerIonix can supply systems sized for these applications with communication interfaces for integration with industrial control systems.',
      },
      {
        q: 'Do you supply batteries for vessels and fishing boats in India?',
        a: 'PowerIonix supplies marine battery systems for commercial vessels, fishing boats, and inland waterway craft. Applications include engine start battery replacement, service battery systems for onboard power, and hybrid propulsion support batteries. Systems are designed for the specific vessel type and operating environment.',
      },
    ],
    relatedSlugs: ['ups-data-centers', 'telecommunications'],
    relevantProducts: [
      { name: 'Custom Voltage System', spec: 'IP54–IP67 enclosures, corrosion-resistant construction, custom form factors', anchor: 'product-custom-voltage' },
      { name: '24V LFP System', spec: 'Control system & emergency backup power, low self-discharge, long standby life', anchor: 'product-24v-lfp' },
    ],
  },
];

const SLUG_MAP = new Map(ALL_APPS.map((a) => [a.slug, a]));

function ProductCard({ product }: { product: ProductRef }) {
  return (
    <a
      href={`/products#${product.anchor}`}
      className="group flex flex-col gap-4 border border-[#202b3f]/20 bg-white p-6 transition-colors hover:border-[#202b3f]/50"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="font-monoish text-[10px] font-bold tracking-[.14em] text-[#ef765b]">PRODUCT</div>
        <ArrowUpRight size={14} className="shrink-0 text-[#607083] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      <div>
        <div className="text-base font-bold tracking-[-.01em] text-[#202b3f]">{product.name}</div>
        <div className="mt-2 text-sm leading-6 text-[#607083]">{product.spec}</div>
      </div>
      <div className="mt-auto flex items-center gap-1.5 text-[11px] font-bold tracking-[.08em] text-[#ef765b]">
        VIEW SPECIFICATIONS <ArrowUpRight size={11} />
      </div>
    </a>
  );
}

function RelatedCard({ slug }: { slug: string }) {
  const app = SLUG_MAP.get(slug);
  if (!app) return null;
  const Icon = app.icon;
  return (
    <a
      href={`/applications/${app.slug}`}
      className="group flex items-start gap-5 border border-[#202b3f]/20 bg-[#f3f0e6] p-6 transition-colors hover:border-[#202b3f]/50"
    >
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-[#202b3f]/20 text-[#ef765b]">
        <Icon size={18} strokeWidth={1.4} />
      </span>
      <div>
        <div className="text-sm font-bold tracking-[-.01em] text-[#202b3f]">{app.area}</div>
        <div className="mt-1 flex items-center gap-1.5 text-[11px] font-bold tracking-[.08em] text-[#607083]">
          EXPLORE <ArrowUpRight size={12} className="text-[#ef765b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </a>
  );
}

export default function ApplicationDetailPage() {
  const params = useParams<{ slug: string }>();
  const app = SLUG_MAP.get(params.slug ?? '');

  if (!app) return <NotFound />;

  const Icon = app.icon;
  const canonical = `https://powerionix.com/applications/${app.slug}`;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: app.faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://powerionix.com/' },
      { '@type': 'ListItem', position: 2, name: 'Applications', item: 'https://powerionix.com/applications' },
      { '@type': 'ListItem', position: 3, name: app.breadcrumb, item: canonical },
    ],
  };

  useSeo({
    title: app.seoTitle,
    description: app.seoDescription,
    canonical,
  });

  return (
    <PageLayout>
      <main className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[440px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li><a href="/applications" className="hover:text-[#202b3f]">Applications</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">{app.breadcrumb}</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <Icon size={14} className="text-[#ef765b]" />
              <span>{app.tagline}</span>
            </div>
            <h1 className="mt-7 max-w-[760px] text-balance text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              {app.area}
              <span className="block font-display italic text-[#3f5066]">Battery Solutions</span>
            </h1>
            <p className="mt-8 max-w-[600px] text-[17px] leading-7 text-[#607083]">{app.intro}</p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="/contact"
                className="flex items-center gap-3 bg-[#202b3f] px-5 py-3.5 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-1"
              >
                DISCUSS THIS APPLICATION <ArrowUpRight size={15} className="text-[#d9f545]" />
              </a>
              <a
                href="/applications"
                className="flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
              >
                ALL APPLICATIONS <ArrowRight size={14} className="text-[#ef765b]" />
              </a>
            </div>
          </div>
        </section>

        {/* Detail */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-[.4fr_.6fr] lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION DETAIL
                </div>
                <h2 className="mt-6 text-3xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-4xl">
                  Why LiFePO4 works here
                </h2>
                <p className="mt-5 text-sm leading-7 text-[#607083]">
                  PowerIonix engineers systems specifically around your operating environment — not generic catalogue configurations.
                </p>
                <a
                  href="/contact"
                  className="mt-8 flex w-fit items-center gap-2 border-b border-[#202b3f] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
                >
                  TALK TO OUR TEAM <ArrowUpRight size={14} className="text-[#ef765b]" />
                </a>
              </div>
              <div className="flex flex-col gap-6">
                {app.detail.map((para) => (
                  <p key={para.slice(0, 50)} className="text-[15px] leading-7 text-[#607083]">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-12 flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> FREQUENTLY ASKED
            </div>
            <h2 className="mb-12 max-w-[540px] text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Common questions about {app.area.toLowerCase()} batteries
            </h2>
            <div className="divide-y divide-[#202b3f]/20 border-t border-[#202b3f]/20">
              {app.faqs.map(({ q, a }) => (
                <details key={q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-8 text-[15px] font-semibold leading-snug tracking-[-.01em] text-[#202b3f] [&::-webkit-details-marker]:hidden">
                    {q}
                    <span className="mt-0.5 shrink-0 text-[#ef765b]">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="mt-4 max-w-[760px] text-[15px] leading-7 text-[#607083]">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Relevant Products */}
        <section className="bg-[#202b3f] py-16 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
                <span className="h-px w-8 bg-[#ef765b]" /> RELEVANT PRODUCTS
              </div>
              <a href="/products" className="text-[11px] font-bold tracking-[.1em] text-[#aab4c2] hover:text-[#f3f0e6]">
                ALL PRODUCTS →
              </a>
            </div>
            <h2 className="mb-3 text-3xl font-medium leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-4xl">
              PowerIonix systems for this application
            </h2>
            <p className="mb-10 max-w-[560px] text-[15px] leading-7 text-[#aab4c2]">
              Each system is engineered to match the specific demands of this application — not a generic catalogue configuration.
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {app.relevantProducts.map((product) => (
                <ProductCard key={product.anchor} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Related applications */}
        <section className="bg-[#f3f0e6] py-16 sm:py-20">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                <span className="h-px w-8 bg-[#ef765b]" /> RELATED APPLICATIONS
              </div>
              <a href="/applications" className="text-[11px] font-bold tracking-[.1em] text-[#607083] hover:text-[#202b3f]">
                VIEW ALL →
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {app.relatedSlugs.map((s) => (
                <RelatedCard key={s} slug={s} />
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
                  Ready to spec a<br />
                  <span className="font-display italic">{app.area.toLowerCase()} system?</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Tell us about your application and operating environment. PowerIonix will bring the right people to the first conversation.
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
