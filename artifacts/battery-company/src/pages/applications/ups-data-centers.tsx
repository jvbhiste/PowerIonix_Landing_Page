import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/applications/ups-data-centers';

const FAQ = [
  {
    q: 'Can LiFePO4 batteries replace VRLA batteries in an existing UPS system?',
    a: 'In many cases, yes — but compatibility depends on the UPS model and its charging algorithm. Some UPS systems support a selectable lithium battery profile; others require a firmware update or an external lithium-compatible charger. The charging voltage and float voltage for LFP differ from VRLA, so these parameters must be verified and configured correctly before installation. PowerIonix reviews UPS compatibility as part of the design consultation.',
  },
  {
    q: 'What voltage LFP system do I need for a UPS?',
    a: 'The most common UPS battery voltages are 12V, 24V, and 48V strings for smaller systems, and higher-voltage strings (96V, 192V, and above) for large three-phase UPS installations. PowerIonix supplies 24V and 48V LFP systems and can configure higher-voltage strings by series-connecting modules. The correct voltage depends on your UPS input specification.',
  },
  {
    q: 'How long do LFP UPS batteries last compared to VRLA?',
    a: 'VRLA (lead-acid) batteries typically last 3–5 years in UPS applications and 300–500 cycles at 50% depth of discharge. LFP batteries typically deliver 2,000–6,000 cycles and can last 8–12 years under similar float conditions, depending on cell quality, BMS design, and operating temperature. The extended service life reduces replacement frequency, which is a significant operational advantage in data centre and critical-infrastructure environments.',
  },
  {
    q: 'What communication interfaces are available for UPS integration?',
    a: 'PowerIonix LFP systems can be configured with RS485 (Modbus RTU), CANbus, or dry-contact interfaces for integration with UPS management systems and DCIM (Data Centre Infrastructure Management) platforms. The specific interface depends on your UPS manufacturer and management software. These requirements should be specified at the design stage.',
  },
  {
    q: 'How quickly do LFP batteries recharge after a discharge event?',
    a: 'LFP batteries accept charge at higher C-rates than VRLA lead-acid. This means they can return to full state of charge significantly faster after a discharge event — an important characteristic in environments where power interruptions may occur repeatedly within a short window. The actual recharge time depends on the charger current limit, battery capacity, and depth of discharge.',
  },
  {
    q: 'Is it safe to install LFP batteries in an enclosed UPS room?',
    a: 'LiFePO₄ chemistry is one of the safest lithium chemistries for indoor installation. Its iron-phosphate cathode is thermally and chemically stable and does not readily release oxygen during failure modes, which significantly reduces thermal runaway risk compared to NMC or NCA lithium batteries. Combined with a well-designed BMS that includes temperature monitoring and protection, LFP systems are suitable for enclosed UPS and battery rooms. Ventilation requirements are less stringent than for lead-acid batteries, which off-gas hydrogen during charging.',
  },
];

export default function UPSDataCenters() {
  useSeo({
    title: 'LiFePO4 UPS Battery Systems for Data Centres & Critical Infrastructure | PowerIonix',
    description:
      'PowerIonix supplies LiFePO4 (LFP) UPS battery systems for data centres, server rooms, and critical infrastructure in India. Long cycle life, fast recharge, VRLA replacement.',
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
            { '@type': 'ListItem', position: 3, name: 'UPS & Data Centers', item: CANONICAL },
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
                <li className="font-semibold text-[#202b3f]">UPS &amp; Data Centers</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> APPLICATION / UPS &amp; DATA CENTERS
            </div>
            <h1 className="mt-7 max-w-[800px] text-balance text-[clamp(2.4rem,5vw,4.8rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 UPS Battery Systems<br />
              <span className="font-display italic text-[#3f5066]">for Data Centres &amp; Critical Infrastructure</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              UPS batteries protect the infrastructure that keeps operations running. LFP chemistry delivers longer service life, faster recharge, and safer indoor operation than VRLA lead-acid — without the maintenance overhead.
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

        {/* Why LFP for UPS */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> WHY LFP FOR UPS
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  The UPS battery<br />problem LFP solves.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  VRLA lead-acid batteries have been the default UPS battery for decades. They are inexpensive upfront but require replacement every 3–5 years, derate in heat, and cannot be discharged below 50% without damaging cycle life. In a data centre or server room operating 24/7, these limitations create recurring costs and operational risk.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LiFePO₄ changes that equation. The same energy capacity takes up less space and weighs significantly less. Cycle life is 4–10× longer. Recharge after a mains failure event is faster. And the chemistry is safe enough for enclosed, occupied environments — without the hydrogen off-gassing risk that requires ventilation systems in lead-acid battery rooms.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                {[
                  { label: 'Typical VRLA cycle life', value: '300–500 cycles at 50% DoD', note: 'lead-acid' },
                  { label: 'Typical LFP cycle life', value: '2,000–6,000+ cycles at 80–100% DoD', note: 'lithium iron phosphate' },
                  { label: 'VRLA service life (UPS float)', value: '3–5 years' },
                  { label: 'LFP service life (UPS float)', value: '8–12 years (typical)' },
                  { label: 'VRLA safe depth of discharge', value: '~50%' },
                  { label: 'LFP usable depth of discharge', value: '80–100%' },
                  { label: 'Thermal runaway risk (LFP)', value: 'Low — stable iron-phosphate chemistry' },
                  { label: 'Hydrogen off-gassing (LFP)', value: 'None — no venting required' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between gap-4 border-b border-[#202b3f]/15 pb-4 last:border-0">
                    <span className="text-sm text-[#607083]">{label}</span>
                    <span className="text-right text-sm font-semibold text-[#202b3f]">{value}</span>
                  </div>
                ))}
                <p className="text-[11px] leading-5 text-[#8a929b]">Specifications vary by cell and system design. Contact PowerIonix for application-specific guidance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Key considerations */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHAT TO GET RIGHT
            </div>
            <h2 className="mt-6 max-w-[620px] text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              UPS + LFP: the details that matter.
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'UPS charger compatibility',
                  detail: 'LFP has a different charge voltage and float profile from VRLA. The UPS charging system must be configured for lithium chemistry — via a built-in profile, firmware update, or external charger. This is the single most important compatibility check.',
                },
                {
                  title: 'Voltage matching',
                  detail: 'LFP cell nominal voltage is ~3.2V vs ~2V for lead-acid. An LFP string configured to match your UPS nominal voltage will have a different number of cells. Full charge voltage will also differ. Confirm the UPS operating voltage window before specifying the battery.',
                },
                {
                  title: 'BMS communication',
                  detail: 'For managed UPS environments, the battery BMS should communicate battery status (SoC, SoH, alarm conditions) to the UPS management system via Modbus, CANbus, or dry contact. This enables proper monitoring and load-shedding coordination.',
                },
                {
                  title: 'Backup duration sizing',
                  detail: 'LFP\'s higher usable DoD (80–100% vs 50% for VRLA) means you can achieve the same backup duration with a smaller nominal capacity — or longer runtime from the same form factor. Sizing should account for end-of-life capacity, temperature derating, and load profile.',
                },
                {
                  title: 'Temperature management',
                  detail: 'LFP performs best within its rated temperature window. In hot equipment rooms or outdoor enclosures, thermal management — passive or active cooling — extends cycle life and preserves capacity. Systems deployed in high-ambient environments should specify this upfront.',
                },
                {
                  title: 'Serviceability',
                  detail: 'LFP batteries have longer service lives, but modules still require periodic inspection and eventual replacement. The mechanical design should allow safe access to individual modules, fuses, and BMS components without de-energising the entire system.',
                },
              ].map(({ title, detail }) => (
                <div key={title} className="border border-[#f3f0e6]/15 p-6">
                  <Check size={18} className="text-[#d9f545]" />
                  <h3 className="mt-4 text-base font-semibold text-[#f3f0e6]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#aab4c2]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Applications within UPS */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHERE WE WORK
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Facilities we supply.
            </h2>
            <div className="mt-10 grid gap-0 divide-y divide-[#202b3f]/20 border-y border-[#202b3f]/20">
              {[
                { label: 'Data Centres & Colocation', detail: 'Rack-mount and modular LFP strings for N, N+1, and 2N UPS topologies. High energy density reduces floor space and structural load requirements.' },
                { label: 'Server Rooms & IT Closets', detail: '24V and 48V LFP systems for SME server rooms and enterprise IT closets where compact form factor and long service life reduce operational burden.' },
                { label: 'Hospitals & Healthcare', detail: 'Critical backup power for operating theatres, ICUs, and medical imaging equipment where reliability and safe indoor chemistry are both required.' },
                { label: 'Banking & Financial Services', detail: 'Branch and regional data-centre backup systems for BFSI infrastructure where power interruptions create regulatory and operational risk.' },
                { label: 'Telecom Exchange Buildings', detail: 'UPS protection for core network equipment in exchange buildings and PoPs, complementing dedicated telecom battery strings.' },
              ].map(({ label, detail }) => (
                <div key={label} className="grid gap-3 py-6 sm:grid-cols-[280px_1fr] sm:gap-8">
                  <span className="text-base font-semibold text-[#202b3f]">{label}</span>
                  <p className="text-sm leading-6 text-[#607083]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> COMMON QUESTIONS
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              LFP UPS battery FAQ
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
                  Specify your<br /><span className="font-display italic">UPS battery upgrade.</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Share your UPS model, current battery spec, and backup duration requirement. PowerIonix will review compatibility and propose an LFP system.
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
