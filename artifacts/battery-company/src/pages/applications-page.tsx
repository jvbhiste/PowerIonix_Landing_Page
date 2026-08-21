import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';
import { ALL_APPS } from '@/data/applications';

const CANONICAL = 'https://powerionix.com/applications';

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
        {ALL_APPS.map(({ icon: Icon, slug, area, keywords, intro, detail }, idx) => (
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
                  <div className="mt-8 flex flex-wrap items-center gap-6">
                    <a
                      href={`/applications/${slug}`}
                      className="flex items-center gap-2 border-b border-[#ef765b] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]"
                    >
                      LEARN MORE <ArrowRight size={14} className="text-[#ef765b]" />
                    </a>
                    <a
                      href="/contact"
                      className="flex items-center gap-2 border-b border-[#202b3f]/40 pb-2 text-xs font-bold tracking-[.1em] text-[#607083]"
                    >
                      DISCUSS THIS APPLICATION <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col gap-5">
                  {detail.slice(0, 2).map((para) => (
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
