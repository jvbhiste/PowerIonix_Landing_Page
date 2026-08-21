import { ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

const CANONICAL = 'https://powerionix.com/about';

export default function About() {
  useSeo({
    title: 'About PowerIonix | LiFePO4 Battery Manufacturer in Pune, India',
    description:
      'PowerIonix is a Pune-based team designing and supplying LiFePO4 battery systems for critical power, telecom, solar, and industrial applications across India.',
    canonical: CANONICAL,
  });

  return (
    <PageLayout>
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="grid-paper relative min-h-[480px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> ABOUT POWERIONIX
            </div>
            <h1 className="mt-7 max-w-[720px] text-balance text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[.9] tracking-[-.05em] text-[#202b3f]">
              Engineered in India.<br />
              <span className="font-display italic text-[#3f5066]">Built for the long haul.</span>
            </h1>
            <p className="mt-8 max-w-[540px] text-[17px] leading-7 text-[#607083]">
              PowerIonix designs, assembles, and supplies high-performance lithium-ion battery systems from Pune, Maharashtra — for the infrastructure and equipment that cannot afford uncertainty.
            </p>
          </div>
        </section>

        {/* Who we are */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> WHO WE ARE
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  A battery is more<br />than a cell.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  PowerIonix brings together engineering, chemistry, and systems integration to deliver dependable lithium-based energy storage for critical applications. Our work spans UPS and data center backup, telecommunications, electric mobility, marine, industrial, and renewable energy storage.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  We focus on LiFePO₄ (lithium iron phosphate) chemistry — chosen for its thermal stability, long cycle life, and inherent safety advantages. Every system we supply is designed to perform in real operating conditions, not just test-bench benchmarks.
                </p>
              </div>
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
                  <span className="h-px w-8 bg-[#ef765b]" /> OUR APPROACH
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
                  Cell to service,<br />in one conversation.
                </h2>
                <p className="mt-7 text-[15px] leading-7 text-[#607083]">
                  Most battery problems start after installation — with cells that weren't matched to the application, BMS configurations that weren't validated, or enclosures that weren't designed for the operating environment.
                </p>
                <p className="mt-5 text-[15px] leading-7 text-[#607083]">
                  We bring chemistry selection, battery management system design, mechanical and thermal engineering, and service considerations into the same scope from the beginning. That is what "built for critical work" means in practice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> WHAT WE DO
            </div>
            <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f] sm:text-5xl">
              Systems for demanding applications.
            </h2>
            <div className="mt-12 grid gap-0 divide-y divide-[#202b3f]/20 border-y border-[#202b3f]/20">
              {[
                {
                  area: 'UPS & Data Centers',
                  detail:
                    '24V, 48V, and high-voltage LiFePO₄ systems for backup power, fast recharge, and low-maintenance operation in critical infrastructure environments.',
                },
                {
                  area: 'Telecommunications',
                  detail:
                    '48V indoor and outdoor battery systems with high-temperature tolerance, remote monitoring capability, and extended service intervals for telecom infrastructure.',
                },
                {
                  area: 'Automotive & Electric Mobility',
                  detail:
                    'Traction and auxiliary battery packs for electric vehicles, e-rickshaws, AGVs, and specialty mobility applications with custom voltage and form-factor requirements.',
                },
                {
                  area: 'Marine & Industrial',
                  detail:
                    'Corrosion-resistant marine battery systems, plus reliable backup, automation, and hybrid energy solutions for industrial facilities.',
                },
                {
                  area: 'Renewable Energy & BESS',
                  detail:
                    'Stationary storage systems for solar integration, behind-the-meter energy management, and grid-scale Battery Energy Storage System (BESS) applications.',
                },
              ].map(({ area, detail }, i) => (
                <div key={area} className="grid gap-2 py-7 sm:grid-cols-[240px_1fr]">
                  <div className="flex items-baseline gap-4">
                    <span className="font-monoish text-[10px] text-[#607083]">0{i + 1}</span>
                    <span className="text-base font-semibold text-[#202b3f]">{area}</span>
                  </div>
                  <p className="text-sm leading-6 text-[#607083]">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="bg-[#202b3f] py-20 sm:py-28 text-[#f3f0e6]">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-24">
              <div>
                <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]">
                  <span className="h-px w-8 bg-[#ef765b]" /> LOCATION
                </div>
                <h2 className="mt-6 text-4xl leading-[1.0] tracking-[-.04em] text-[#f3f0e6] sm:text-5xl">
                  Based in Pune,<br />
                  <span className="font-display italic text-[#d9f545]">serving India.</span>
                </h2>
                <address className="mt-7 text-[15px] leading-8 text-[#aab4c2] not-italic">
                  T-54-2302, Amanora Park Town<br />
                  Hadapsar, Pune — 411028<br />
                  Maharashtra, India
                </address>
                <div className="mt-7 flex flex-col gap-2">
                  <a href="mailto:sales@powerionix.com" className="w-fit text-[#d9f545] hover:underline text-sm font-semibold">
                    sales@powerionix.com
                  </a>
                  <a href="tel:+917798643935" className="w-fit text-[#aab4c2] hover:text-[#f3f0e6] text-sm">
                    +91 77986 43935
                  </a>
                  <a href="tel:+918806948692" className="w-fit text-[#aab4c2] hover:text-[#f3f0e6] text-sm">
                    +91 88069 48692
                  </a>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                <p className="max-w-[420px] text-[15px] leading-7 text-[#aab4c2]">
                  Our primary market is India, with initial focus on Maharashtra and Pune — and growing B2B reach across the country. We work with system integrators, OEMs, infrastructure teams, and procurement groups who need a partner, not just a product.
                </p>
                <a
                  href="/contact"
                  className="mt-8 flex w-fit items-center gap-2 border-b border-[#d9f545] pb-2 text-xs font-bold tracking-[.1em] text-[#d9f545]"
                >
                  START A CONVERSATION <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
