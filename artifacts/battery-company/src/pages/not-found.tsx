import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageLayout } from '@/components/site-layout';
import { useSeo } from '@/hooks/use-seo';

export default function NotFound() {
  useSeo({
    title: '404 — Page Not Found | PowerIonix',
    description: 'The page you are looking for could not be found. Explore LiFePO4 battery solutions for UPS, telecom, solar and industrial applications.',
    robots: 'noindex, follow',
  });

  return (
    <PageLayout>
      <main className="flex min-h-[80vh] items-center bg-[#f3f0e6] py-32">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-[620px]">
            <div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]">
              <span className="h-px w-8 bg-[#ef765b]" /> 404
            </div>
            <h1 className="mt-7 text-[clamp(3rem,8vw,6rem)] font-medium leading-[.9] tracking-[-.05em] text-[#202b3f]">
              Page not<br />
              <span className="font-display italic text-[#3f5066]">found.</span>
            </h1>
            <p className="mt-7 max-w-[440px] text-[16px] leading-7 text-[#607083]">
              The page you are looking for does not exist or may have moved. Start from one of the links below.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'Homepage', href: '/' },
                { label: 'LiFePO4 Batteries', href: '/lifepo4-batteries' },
                { label: 'Applications', href: '/applications' },
                { label: 'Products', href: '/products' },
                { label: 'Insights', href: '/insights' },
                { label: 'Contact', href: '/contact' },
              ].map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="group flex items-center justify-between border border-[#202b3f]/20 px-4 py-3 text-sm font-semibold text-[#202b3f] transition-colors hover:border-[#202b3f] hover:bg-[#202b3f] hover:text-[#f3f0e6]"
                >
                  {label}
                  <ArrowRight size={15} className="text-[#ef765b] transition-transform group-hover:translate-x-1" />
                </a>
              ))}
            </div>

            <div className="mt-10 border-t border-[#202b3f]/20 pt-6">
              <a
                href="mailto:sales@powerionix.com"
                className="group flex w-fit items-center gap-2 text-sm font-semibold text-[#202b3f] hover:underline"
              >
                Or email us at sales@powerionix.com
                <ArrowUpRight size={15} className="text-[#ef765b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </PageLayout>
  );
}
