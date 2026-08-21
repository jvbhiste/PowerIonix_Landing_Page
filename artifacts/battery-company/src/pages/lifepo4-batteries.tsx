import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/lifepo4-batteries';

const FAQ = [
  {
    q: 'What is a LiFePO4 battery?',
    a: 'A LiFePO4 battery uses lithium iron phosphate (LiFePO₄) as its cathode material. It is a type of lithium-ion battery known for thermal stability, long cycle life, and inherent safety. The iron-phosphate bond is chemically more stable than the oxide bonds found in NMC or NCA chemistries, which makes LFP batteries less prone to thermal runaway.',
  },
  {
    q: 'What is the typical cycle life of a LiFePO4 battery?',
    a: 'LFP batteries typically deliver 2,000 to 6,000 charge-discharge cycles depending on depth of discharge, temperature, and charging conditions. This compares favourably with VRLA lead-acid batteries, which often last 300–500 cycles, and makes LFP economically attractive over the full system lifetime.',
  },
  {
    q: 'Is LiFePO4 safe for indoor and critical applications?',
    a: 'Yes. LiFePO₄ is one of the safest lithium chemistries for indoor and critical applications. The iron-phosphate cathode material is thermally and chemically stable. LFP batteries do not release oxygen during failure modes, which significantly reduces the risk of thermal runaway compared to other lithium chemistries. Combined with a well-designed BMS, LFP systems are suitable for data centres, UPS rooms, and enclosed telecom shelters.',
  },
  {
    q: 'Can LiFePO4 replace VRLA lead-acid batteries?',
    a: 'In most UPS and backup power applications, yes. LFP batteries offer a much higher energy density, longer cycle life, faster recharge capability, and lower total cost of ownership over the battery\'s working life. A key requirement is ensuring the UPS or charging system is compatible with the LFP voltage and charge profile, which differs from VRLA. PowerIonix can advise on compatibility during the design phase.',
  },
  {
    q: 'What is depth of discharge (DoD) for LFP batteries?',
    a: 'LFP batteries can typically be discharged to 80–100% depth of discharge without significantly degrading cycle life. Lead-acid batteries are usually limited to 50% DoD to preserve service life. This means an LFP battery can deliver more usable energy from the same nominal capacity, allowing more compact and cost-effective system design.',
  },
  {
    q: 'What is a Battery Management System (BMS)?',
    a: 'A BMS is the electronic control system that monitors and manages a lithium battery pack. It measures individual cell voltages, pack current, temperature, and state of charge. The BMS enforces protection limits against overcharge, over-discharge, overcurrent, and thermal extremes, and performs cell balancing to maximise cycle life and capacity utilisation.',
  },
];

export default function LiFePO4Batteries() {
  useSeo({
    title: 'LiFePO4 Battery Solutions for Critical Power & Energy Storage | PowerIonix',
    description:
      'PowerIonix LiFePO4 (LFP) lithium battery systems for UPS, telecom, solar, data centres, BESS and industrial applications. Long cycle life, thermal stability, engineered in India.',
    canonical: CANONICAL,
  });

  return (
    <PageLayout>
      <main className="overflow-x-hidden">
        {/* Breadcrumb + structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://powerionix.com/' },
            { '@type': 'ListItem', position: 2, name: 'LiFePO4 Batteries', item: CANONICAL },
          ],
        })}} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[500px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">LiFePO4 Batteries</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> LIFEPO4 BATTERY TECHNOLOGY
            </div>
            <h1 className="mt-7 max-w-[760px] text-balance text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[.92] tracking-[-.05em] text-[#202b3f]">
              LiFePO4 Battery Solutions<br />
              <span className="font-display italic text-[#3f5066]">for Critical Power & Energy Storage</span>
            </h1>
            <p className="mt-8 max-w-[580px] text-[17px] leading-7 text-[#607083]">
              Lithium iron phosphate (LiFePO₄ or LFP) is the chemistry of choice for demanding applications where safety, longevity, and dependable performance are non-negotiable. PowerIonix supplies LFP battery systems engineered for Indian operating conditions.
            </p>
            <div className="mt-9 flex flex-wrap gap-5">
              <a
                href="/contact"
                className="group flex items-center gap-3 bg-[#d9f545] px-5 py-3.5 text-xs font-bold tracking-[.1em] text-[#202b3f] transition-transform hover:-translate-y-1"
              >
                REQUEST A QUOTE <ArrowUpRight size={16} />
              </a>
              <a
                href="/applications"
                className="group flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
              >
                SEE APPLICATIONS <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* What is LiFePO4 */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> THE CHEMISTRY
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  What is a LiFePO4 battery?
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Lithium iron phosphate (chemical formula LiFePO₄, often abbreviated as LFP) is a cathode material used in lithium-ion rechargeable batteries. The iron-phosphate bond in the crystal lattice is more chemically and thermally stable than the oxide bonds used in NMC (lithium nickel manganese cobalt) or NCA (lithium nickel cobalt aluminium) chemistries.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  This structural stability is the reason LFP batteries do not easily release oxygen under stress conditions — the primary driver of thermal runaway in other lithium chemistries. For critical applications, that difference in failure behaviour is significant.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  LFP operates at a nominal cell voltage of approximately 3.2V, compared with 3.6–3.7V for NMC cells. This means LFP battery packs require more cells in series for the same nominal voltage, but the trade-off is justified by the chemistry's safety, longevity, and cobalt-free composition.
                </p>
              </div>
              <div className="flex flex-col gap-5">
                {[
                  { label: 'Nominal cell voltage', value: '~3.2 V' },
                  { label: 'Typical cycle life', value: '2,000 – 6,000+ cycles' },
                  { label: 'Usable depth of discharge', value: '80 – 100%' },
                  { label: 'Operating temperature', value: '-20°C to +60°C (typical)' },
                  { label: 'Cobalt content', value: 'None' },
                  { label: 'Thermal runaway tendency', value: 'Low — iron-phosphate bond is stable' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start justify-between gap-4 border-b border-[#202b3f]/15 pb-5 last:border-0">
                    <span className="text-sm text-[#607083]">{label}</span>
                    <span className="text-right text-sm font-semibold text-[#202b3f]">{value}</span>
                  </div>
                ))}
                <p className="text-[11px] leading-5 text-[#8a929b]">
                  Specifications vary by cell manufacturer and system design. Contact PowerIonix for application-specific guidance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHY LFP
            </div>
            <h2 className="mt-6 max-w-[620px] text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
              Key benefits of LiFePO4 chemistry
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Thermal stability',
                  detail:
                    'The iron-phosphate cathode does not decompose or release oxygen at high temperatures. This significantly reduces the risk of thermal runaway and makes LFP suitable for indoor and occupied environments.',
                },
                {
                  title: 'Long cycle life',
                  detail:
                    'LFP cells maintain usable capacity for thousands of cycles. In backup power and stationary storage applications, this translates directly into reduced replacement costs and lower total cost of ownership over the system\'s working life.',
                },
                {
                  title: 'High depth of discharge',
                  detail:
                    'LFP can be discharged to 80–100% depth of discharge without the cycle-life penalty that limits lead-acid to 50% DoD. This means more usable energy is available from the same nominal capacity.',
                },
                {
                  title: 'Cobalt-free chemistry',
                  detail:
                    'LFP contains no cobalt — a material with significant supply-chain and ethical sourcing concerns. This makes LFP a more sustainable choice for large-scale energy storage.',
                },
                {
                  title: 'Flat discharge curve',
                  detail:
                    'LFP cells maintain a relatively flat voltage profile during discharge, which simplifies power conditioning design and helps connected equipment operate within its voltage window throughout the discharge cycle.',
                },
                {
                  title: 'Lower self-discharge',
                  detail:
                    'LFP batteries have a low monthly self-discharge rate, which is important for standby and backup power applications where batteries may sit at full charge for extended periods.',
                },
              ].map(({ title, detail }) => (
                <div key={title} className="border border-[#f3f0e6]/15 p-6">
                  <Check size={18} className="text-[#d9f545]" />
                  <h3 className="mt-4 text-lg font-semibold text-[#f3f0e6]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#aab4c2]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHERE LFP IS USED
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Applications for LiFePO4 batteries
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  area: 'UPS & Data Centers',
                  slug: '/applications',
                  detail: 'LFP batteries provide high energy density, fast recharge, and long service life for UPS systems protecting servers, network equipment, and critical loads in data centres and enterprise facilities.',
                },
                {
                  area: 'Telecommunications',
                  slug: '/applications',
                  detail: '48V LFP systems are widely used in telecom towers and exchange buildings, offering high-temperature tolerance and remote monitoring capability for extended backup coverage.',
                },
                {
                  area: 'Solar & BESS',
                  slug: '/applications',
                  detail: 'LFP\'s long cycle life and high DoD make it the preferred chemistry for behind-the-meter solar storage and grid-scale Battery Energy Storage Systems (BESS) in India.',
                },
                {
                  area: 'Industrial & Marine',
                  slug: '/applications',
                  detail: 'Corrosion-resistant LFP systems for marine applications, and reliable backup and automation battery solutions for industrial facilities requiring dependable power.',
                },
                {
                  area: 'Electric Mobility',
                  slug: '/applications',
                  detail: 'LFP traction and auxiliary packs for electric vehicles, e-rickshaws, AGVs, and specialty mobility equipment requiring custom voltage and form factors.',
                },
                {
                  area: 'Custom Battery Packs',
                  slug: '/products',
                  detail: 'PowerIonix designs and supplies custom LFP battery packs configured for specific voltage, capacity, enclosure, communication, and environmental requirements.',
                },
              ].map(({ area, slug, detail }) => (
                <a
                  key={area}
                  href={slug}
                  className="group block border border-[#202b3f]/15 bg-[#f3f0e6] p-6 transition-colors hover:border-[#202b3f]/40"
                >
                  <h3 className="text-base font-semibold text-[#202b3f] group-hover:underline">{area}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#607083]">{detail}</p>
                  <span className="mt-5 flex items-center gap-1.5 text-xs font-bold tracking-[.08em] text-[#ef765b]">
                    LEARN MORE <ArrowRight size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* BMS section */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> BATTERY MANAGEMENT
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  The BMS is not optional.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  A lithium iron phosphate cell has excellent chemistry. But cells alone are not a battery system. The Battery Management System (BMS) is the electronic layer that monitors every cell's voltage, temperature, and state of charge — and enforces the protection limits that keep the pack operating safely within its design envelope.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  For critical applications, the BMS also handles cell balancing (equalising charge across cells to maximise usable capacity and extend service life) and communicates system status to external equipment via interfaces such as CANbus, RS485, or Modbus.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  PowerIonix designs and integrates BMS solutions alongside the cells, mechanical housing, and thermal management — as part of the complete system, not as an afterthought.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> BMS FUNCTIONS
                </div>
                <ul className="mt-7 flex flex-col gap-4">
                  {[
                    'Cell voltage monitoring and over/under-voltage protection',
                    'Pack current monitoring and overcurrent protection',
                    'Temperature sensing and thermal protection',
                    'State of charge (SoC) and state of health (SoH) estimation',
                    'Passive and active cell balancing',
                    'Short circuit protection',
                    'Communication interfaces: CANbus, RS485, Modbus',
                    'Fault logging and diagnostics',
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

        {/* FAQ */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> COMMON QUESTIONS
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              LiFePO4 battery FAQ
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
            <div className="mt-12 grid gap-0 divide-y divide-[#202b3f]/20 border-t border-[#202b3f]/20">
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
                  Ready to spec<br />
                  <span className="font-display italic">your system?</span>
                </h2>
                <p className="mt-5 max-w-[440px] text-[15px] leading-7 text-[#465267]">
                  Tell us your voltage, capacity, and application. PowerIonix will bring the right LFP system to the conversation.
                </p>
              </div>
              <a
                href="/contact"
                className="flex w-fit items-center gap-3 bg-[#202b3f] px-6 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-1"
              >
                REQUEST A QUOTE <ArrowUpRight size={16} className="text-[#d9f545]" />
              </a>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
