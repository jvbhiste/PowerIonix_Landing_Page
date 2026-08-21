import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useParams } from 'wouter';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';
import NotFound from '@/pages/not-found';
import { ALL_APPS, type ProductRef } from '@/data/applications';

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
    ogImage: app.ogImage,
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
