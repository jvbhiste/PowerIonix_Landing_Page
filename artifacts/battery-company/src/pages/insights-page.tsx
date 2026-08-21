import { ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';
import { articles } from '@/data/articles';

const CANONICAL = 'https://powerionix.com/insights';

const FAQ = [
  {
    q: 'What is the difference between LFP and NMC lithium batteries?',
    a: 'LFP (LiFePO₄) and NMC (lithium nickel manganese cobalt) are two cathode chemistries used in lithium-ion batteries. LFP offers superior thermal stability, longer cycle life, and cobalt-free chemistry — making it preferable for stationary storage, UPS, and telecom applications. NMC has higher energy density, making it common in applications where weight and volume are critical, such as consumer electronics and some EV applications.',
  },
  {
    q: 'How does a lithium battery compare to a VRLA lead-acid battery?',
    a: 'Lithium iron phosphate batteries typically offer a 3–5x longer cycle life, higher usable depth of discharge (80–100% vs 50% for VRLA), faster recharge capability, and significantly lower weight for the same energy capacity. The upfront cost of LFP is higher, but the total cost of ownership over the battery\'s service life is generally lower once replacement frequency and maintenance are accounted for.',
  },
  {
    q: 'What does C-rate mean for a battery?',
    a: 'C-rate describes the rate of charge or discharge relative to the battery\'s capacity. A 1C rate means the battery is charged or discharged at a current that would fully charge or discharge it in one hour. A 0.5C rate would take two hours; a 2C rate would take 30 minutes. C-rate affects battery performance, heat generation, and cycle life. LFP batteries can typically accept moderate C-rates for both charging and discharging.',
  },
  {
    q: 'How do I calculate the battery capacity I need for a UPS?',
    a: 'The basic formula is: Required capacity (Ah) = Load power (W) × Backup time (hours) / (System voltage (V) × Efficiency factor). For example, a 5,000W load requiring 4 hours of backup at 48V with a 0.9 efficiency factor would need approximately 463Ah at 48V. In practice, you should also factor in the depth of discharge limit, temperature derating, and end-of-life capacity reduction. PowerIonix can assist with sizing calculations for specific applications.',
  },
  {
    q: 'Can lithium batteries be used with existing UPS systems?',
    a: 'In many cases, yes — but compatibility depends on the UPS model and its charging algorithm. Some UPS systems support selectable battery profiles for lithium, while others require a firmware update or an external lithium-compatible charger. It is important to verify compatibility before replacing VRLA batteries with LFP in an existing UPS installation. PowerIonix can advise on compatibility during the design consultation.',
  },
];

export default function InsightsPage() {
  useSeo({
    title: 'Insights — LiFePO4 Battery Knowledge & Industry Perspectives | PowerIonix',
    description:
      'Technical insights on LiFePO4 battery technology, BMS design, energy storage applications, and industry perspectives from the PowerIonix team.',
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
            { '@type': 'ListItem', position: 2, name: 'Insights', item: CANONICAL },
          ],
        })}} />

        {/* Hero */}
        <section className="grid-paper relative min-h-[380px] border-b border-[#202b3f]/20 pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-2 text-[11px] text-[#607083]">
                <li><a href="/" className="hover:text-[#202b3f]">Home</a></li>
                <li aria-hidden="true" className="text-[#202b3f]/30">/</li>
                <li className="font-semibold text-[#202b3f]">Insights</li>
              </ol>
            </nav>
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> FIELD NOTES
            </div>
            <h1 className="mt-7 text-[clamp(2.8rem,6vw,5.5rem)] font-medium leading-[.9] tracking-[-.05em] text-[#202b3f]">
              Real Insights.<br />
              <span className="font-display italic text-[#3f5066]">No filler.</span>
            </h1>
            <p className="mt-7 max-w-[500px] text-[17px] leading-7 text-[#607083]">
              Technical perspectives on LiFePO₄ battery technology, BMS design, energy storage applications, and the engineering decisions behind dependable systems.
            </p>
          </div>
        </section>

        {/* Articles */}
        <section className="bg-[#f3f0e6] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> LINKEDIN POSTS
            </div>
            <h2 className="mt-5 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f]">
              From the team
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <article key={article.id} className="group flex flex-col border border-[#202b3f]/15 bg-white">
                  {article.image && (
                    <div className="relative flex h-[200px] items-center overflow-hidden bg-[#0c192a]">
                      <img
                        src={article.image}
                        alt={`${article.title} — PowerIonix LiFePO4 battery insight`}
                        className="absolute inset-0 h-full w-full object-contain"
                        loading="lazy"
                        decoding="async"
                        width="400"
                        height="200"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 font-monoish text-[10px] font-bold">
                      <span className="text-[#ef765b]">{article.date}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-.03em] text-[#202b3f]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#607083]">{article.excerpt}</p>
                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f] hover:text-[#ef765b]"
                      aria-label={`Read: ${article.title} on LinkedIn`}
                    >
                      VIEW ON LINKEDIN <ArrowUpRight size={14} className="text-[#ef765b]" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-[#e5e7df] py-20 sm:py-28">
          <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> FREQUENTLY ASKED
            </div>
            <h2 className="mt-5 text-4xl leading-[1.0] tracking-[-.04em] text-[#202b3f]">
              Battery technology FAQ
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
      </main>
    </PageLayout>
  );
}
