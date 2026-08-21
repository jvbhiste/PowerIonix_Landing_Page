import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import powerIonixLogo from '@assets/power-ionix/power-ionix-logo.png';

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a href="/" className="group flex items-center gap-3 text-left" aria-label="PowerIonix — home">
      {inverse ? (
        <>
          <span className="relative grid h-9 w-9 place-items-center border border-[#d9f545] bg-[#d9f545]">
            <span className="h-4 w-2 border-l-2 border-r-2 border-[#202b3f]" />
            <span className="absolute -right-1 top-2 h-1.5 w-1.5 bg-[#202b3f]" />
          </span>
          <span className="text-[15px] font-bold tracking-[.18em] text-[#f3f0e6]">
            POWER IONIX<span className="text-[#d9f545]">/</span>
          </span>
        </>
      ) : (
        <img
          src={powerIonixLogo}
          alt="PowerIonix — LiFePO4 Battery Manufacturer India"
          className="h-12 w-auto max-w-[205px] object-contain sm:h-11 sm:max-w-[190px]"
          width="205"
          height="48"
        />
      )}
    </a>
  );
}

const NAV_ITEMS = [
  { label: 'Technology', href: '/#technology' },
  { label: 'Applications', href: '/applications' },
  { label: 'Products', href: '/products' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute left-0 right-0 top-0 z-40" data-testid="header-main">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="text-[12px] font-semibold tracking-[.08em] text-[#465267] transition-colors hover:text-[#202b3f]"
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          href="/contact"
          className="hidden items-center gap-2 bg-[#202b3f] px-4 py-2.5 text-[11px] font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-0.5 md:flex"
          data-testid="button-header-contact"
        >
          START A CONVERSATION <ArrowUpRight size={14} />
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center border border-[#202b3f]/20 text-[#202b3f] md:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          data-testid="button-mobile-menu"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>
      {open && (
        <div
          className="mx-4 border border-[#202b3f]/20 bg-[#f3f0e6] p-4 shadow-lg md:hidden"
          data-testid="menu-mobile"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="border-b border-[#202b3f]/10 px-2 py-3 text-left text-sm font-semibold text-[#202b3f]"
              >
                {label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 flex items-center justify-between bg-[#202b3f] px-3 py-3 text-left text-xs font-bold tracking-wider text-[#f3f0e6]"
            >
              START A CONVERSATION <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="company" className="bg-[#202b3f] py-12 text-[#f3f0e6]" data-testid="footer-main">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 border-b border-[#f3f0e6]/20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.7fr_.7fr]">
          <div>
            <Logo inverse />
            <p className="mt-7 max-w-[250px] text-sm leading-6 text-[#aab4c2]">
              Safe, reliable, sustainable lithium-based energy storage for critical infrastructure and intelligent energy.
            </p>
          </div>
          <div>
            <div className="font-monoish text-[10px] font-bold text-[#d9f545]">EXPLORE</div>
            <nav className="mt-5 flex flex-col gap-3 text-sm text-[#aab4c2]" aria-label="Footer navigation">
              <a href="/#technology" className="w-fit hover:text-[#f3f0e6]">Technology</a>
              <a href="/applications" className="w-fit hover:text-[#f3f0e6]">Applications</a>
              <a href="/products" className="w-fit hover:text-[#f3f0e6]">Products</a>
              <a href="/lifepo4-batteries" className="w-fit hover:text-[#f3f0e6]">LiFePO4 Batteries</a>
              <a href="/insights" className="w-fit hover:text-[#f3f0e6]">Insights</a>
              <a href="/about" className="w-fit hover:text-[#f3f0e6]">About</a>
            </nav>
          </div>
          <div>
            <div className="font-monoish text-[10px] font-bold text-[#d9f545]">CONNECT</div>
            <div className="mt-5 flex flex-col gap-3 text-sm text-[#aab4c2]">
              <a href="mailto:sales@powerionix.com" className="w-fit hover:text-[#f3f0e6]" data-testid="link-footer-email">
                sales@powerionix.com
              </a>
              <a href="tel:+917798643935" className="w-fit hover:text-[#f3f0e6]" data-testid="link-footer-phone">
                +91 77986 43935
              </a>
              <a href="tel:+918806948692" className="w-fit hover:text-[#f3f0e6]">
                +91 88069 48692
              </a>
              <a href="/contact" className="w-fit hover:text-[#f3f0e6]">Start a project</a>
            </div>
          </div>
          <div>
            <div className="font-monoish text-[10px] font-bold text-[#d9f545]">OFFICE</div>
            <address className="mt-5 text-sm leading-6 text-[#aab4c2] not-italic">
              T-54-2302, Amanora Park Town<br />
              Hadapsar, Pune — 411028<br />
              Maharashtra, India
            </address>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-[#7f8b9b] sm:flex-row">
          <span>© 2026 Power Ionix</span>
          <span>BUILT FOR CRITICAL WORK <span className="mx-2 text-[#ef765b]">/</span> BUILT TO LAST</span>
        </div>
      </div>
    </footer>
  );
}

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grain min-h-[100dvh] overflow-x-hidden">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
