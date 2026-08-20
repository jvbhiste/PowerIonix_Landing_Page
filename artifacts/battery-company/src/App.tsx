import { type FormEvent, type ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Building2, Check, Factory, Menu, Radio, ShieldCheck, Thermometer, Truck, X, Zap } from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { useSubmitContactInquiry } from '@workspace/api-client-react';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import powerIonixLogo from '@assets/power-ionix/power-ionix-logo.png';
import lfpBatteryGraphic from '@assets/0_IMG_8373_1787088142990.jpeg';
import rackBatteryGraphic from '@assets/image_1787141908284.png';

const queryClient = new QueryClient();

const articles = [
  {
    id: 'lfp-battery-works',
    tag: 'Power Ionix / LinkedIn',
    date: 'LFP · ENERGY STORAGE',
    title: 'How an LFP battery works',
    excerpt: 'A clear look at charge, discharge, lithium-ion movement, and why LiFePO₄ supports safer, longer-lasting energy storage.',
    read: '6 min read',
    image: lfpBatteryGraphic,
    sourceUrl: 'https://www.linkedin.com/posts/power-ionix_lithiumironphosphate-lfp-energystorage-activity-7483978770295750657-SLQH',
    body: 'A lithium iron phosphate battery stores and releases energy through the movement of lithium ions between the anode and cathode. During discharge, lithium ions move toward the cathode to power the connected system. During charge, the process reverses and the cell stores energy for the next cycle.\n\nFor energy storage, LiFePO₄ is valued for thermal stability, long cycle life, cobalt-free chemistry, and dependable performance. Those characteristics make it a strong fit for critical power, telecom, renewable energy, and other applications where safety and service life matter.',
  },
  {
    id: 'lfp-longevity',
    tag: 'Power Ionix / LinkedIn',
    date: 'LFP · BATTERY TECHNOLOGY',
    title: 'Why LFP batteries last longer',
    excerpt: 'LiFePO₄ chemistry delivers consistent performance, less degradation, and dependable service life for energy-storage systems.',
    read: '3 min read',
    image: rackBatteryGraphic,
    sourceUrl: 'https://www.linkedin.com/posts/power-ionix_energystorage-lfpbattery-batterytechnology-activity-7495801843395248128-YAjU',
    body: 'Built with Lithium Iron Phosphate (LiFePO₄) chemistry, LFP batteries are designed for consistent, reliable performance over a long service life.\n\nLess degradation means more dependable energy storage, better efficiency, and fewer interruptions for the systems that rely on them. When durability matters, the chemistry is part of the solution.',
  },
  {
    id: 'bms-battery-safety',
    tag: 'Power Ionix / LinkedIn',
    date: 'BMS · BATTERY SAFETY',
    title: 'The BMS behind a dependable battery',
    excerpt: 'A reliable battery management system turns lithium-ion chemistry into a monitored, protected, and serviceable energy system.',
    read: '3 min',
    sourceUrl: 'https://www.linkedin.com/posts/power-ionix_lithiumionbattery-bms-batterymanagementsystem-activity-7496058877390635008-uwiy',
    body: 'A battery management system is the control layer that helps a lithium-ion battery operate safely and consistently. It monitors cell voltage, current, temperature, and state of charge so the pack can respond to real operating conditions.\n\nFor LiFePO₄ systems, BMS design is central to cell balancing and protection from overcharge, deep discharge, overcurrent, and abnormal temperatures. In critical applications, those protections work alongside thermal management, mechanical design, testing, and serviceability.\n\nThe right question is not only which cells are inside the battery, but how the entire system is monitored, protected, and supported over its working life.',
  },
];

const applications = [
  { icon: Building2, label: 'UPS & data centers', text: '24V, 48V, and high-voltage LiFePO₄ systems for backup power, fast recharge, and low maintenance.' },
  { icon: Radio, label: 'Telecommunications', text: '48V indoor and outdoor systems with high-temperature tolerance and remote monitoring capability.' },
  { icon: Truck, label: 'Automotive & mobility', text: 'Traction and auxiliary packs for EVs, e-rickshaws, AGVs, and specialty vehicles.' },
  { icon: Factory, label: 'Marine & industrial', text: 'Corrosion-resistant marine systems plus reliable backup, automation, and hybrid energy solutions.' },
];

type FormState = { name: string; email: string; company: string; interest: string; message: string };

const initialForm: FormState = { name: '', email: '', company: '', interest: '', message: '' };

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <button type="button" onClick={() => scrollToId('top')} className="group flex items-center gap-3 text-left" data-testid="button-logo">
      {inverse ? <><span className="relative grid h-9 w-9 place-items-center border border-[#d9f545] bg-[#d9f545]"><span className="h-4 w-2 border-l-2 border-r-2 border-[#202b3f]" /><span className="absolute -right-1 top-2 h-1.5 w-1.5 bg-[#202b3f]" /></span><span className="text-[15px] font-bold tracking-[.18em] text-[#f3f0e6]">POWER IONIX<span className="text-[#d9f545]">/</span></span></> : <img src={powerIonixLogo} alt="Power Ionix Batteries & Energy Storage" className="h-12 w-auto max-w-[205px] object-contain sm:h-11 sm:max-w-[190px]" />}
    </button>
  );
}

function BatteryMark() {
  return (
    <div className="relative mx-auto h-[330px] w-full max-w-[510px] sm:h-[470px]" aria-label="Abstract battery module diagram" data-testid="graphic-battery-module">
      <div className="absolute left-1/2 top-1/2 h-[76%] w-[72%] -translate-x-1/2 -translate-y-1/2 rotate-[-7deg] border-2 border-[#202b3f] bg-[#d9f545] shadow-[14px_14px_0_#202b3f] sm:h-[78%] sm:w-[59%] sm:shadow-[18px_18px_0_#202b3f]">
        <div className="absolute -right-[15px] top-[14%] h-[70%] w-3 border-y-2 border-r-2 border-[#202b3f] bg-[#ef765b]" />
        <div className="absolute inset-x-4 top-5 flex items-start justify-between border-b border-[#202b3f]/30 pb-2 sm:inset-x-6 sm:top-8 sm:pb-3">
          <span className="font-monoish text-[8px] font-bold sm:text-[10px]">PI / SYSTEM 04</span>
          <span className="h-2 w-2 rounded-full bg-[#ef765b]" />
        </div>
        <div className="absolute inset-x-4 bottom-5 sm:inset-x-6 sm:bottom-8">
          <div className="mb-2 flex flex-wrap justify-between gap-x-2 font-monoish text-[8px] sm:text-[10px]"><span>CHEMISTRY OPTIONS</span><span>LI / CUSTOM</span></div>
          <div className="h-1.5 border border-[#202b3f] p-px sm:h-2 sm:p-[2px]"><div className="h-full w-[88%] bg-[#202b3f]" /></div>
          <div className="mt-4 font-display text-[3.4rem] leading-[.86] sm:mt-5 sm:text-6xl">power<br /><i>that stays ready.</i></div>
          <div className="mt-4 max-w-[175px] border-l-2 border-[#202b3f] pl-2 font-monoish text-[8px] font-bold leading-4 tracking-[.08em] sm:mt-5 sm:max-w-[205px] sm:pl-3 sm:text-[9px]">ENGINEERED FOR SAFETY.<br />BUILT FOR LONG SERVICE LIFE.</div>
        </div>
      </div>
      <div className="absolute left-0 top-[16%] h-16 w-16 border border-[#202b3f]/50 bg-[#f3f0e6]/80 backdrop-blur-sm sm:left-[3%] sm:top-[17%] sm:h-20 sm:w-20">
         <div className="p-2 sm:p-3"><Zap size={18} strokeWidth={1.5} /><span className="mt-3 block font-monoish text-[8px] sm:mt-5 sm:text-[9px]">CONFIG<br />CUSTOM</span></div>
      </div>
      <div className="absolute bottom-[6%] right-0 border border-[#202b3f]/50 bg-[#f3f0e6]/80 px-2 py-1.5 backdrop-blur-sm sm:bottom-[14%] sm:right-[2%] sm:px-3 sm:py-2">
         <span className="font-monoish text-[8px] sm:text-[9px]">SERVICE / LIFECYCLE</span>
         <span className="mt-1 flex items-center gap-2 text-xs font-bold"><span className="h-1.5 w-1.5 rounded-full bg-[#2b866a]" /> SUPPORTED</span>
      </div>
      <svg className="absolute inset-0 -z-0 h-full w-full" viewBox="0 0 500 470" fill="none" aria-hidden="true">
        <path d="M12 120H108M391 340h95M74 427h142M358 83h100" stroke="#202b3f" strokeWidth="1" strokeDasharray="4 5" opacity=".38" />
        <circle cx="12" cy="120" r="3" fill="#ef765b" /><circle cx="486" cy="340" r="3" fill="#ef765b" />
        <path d="M85 185c40-34 50-47 73-78" stroke="#202b3f" strokeWidth="1" opacity=".4" />
      </svg>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    ['Technology', 'technology'],
    ['Applications', 'applications'],
    ['Insights', 'insights'],
    ['Company', 'company'],
  ];
  const go = (id: string) => { setOpen(false); scrollToId(id); };
  return (
    <header className="absolute left-0 right-0 top-0 z-40" data-testid="header-main">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {nav.map(([label, id]) => <button type="button" key={id} onClick={() => go(id)} className="text-[12px] font-semibold tracking-[.08em] text-[#465267] transition-colors hover:text-[#202b3f]" data-testid={`button-nav-${id}`}>{label}</button>)}
        </nav>
        <button type="button" onClick={() => go('contact')} className="hidden items-center gap-2 bg-[#202b3f] px-4 py-2.5 text-[11px] font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-0.5 md:flex" data-testid="button-header-contact">START A CONVERSATION <ArrowUpRight size={14} /></button>
        <button type="button" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center border border-[#202b3f]/20 text-[#202b3f] md:hidden" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} data-testid="button-mobile-menu">{open ? <X size={19} /> : <Menu size={19} />}</button>
      </div>
      {open && <div className="mx-4 border border-[#202b3f]/20 bg-[#f3f0e6] p-4 shadow-lg md:hidden" data-testid="menu-mobile"><div className="flex flex-col gap-1">{nav.map(([label, id]) => <button type="button" key={id} onClick={() => go(id)} className="border-b border-[#202b3f]/10 px-2 py-3 text-left text-sm font-semibold">{label}</button>)}<button type="button" onClick={() => go('contact')} className="mt-3 flex items-center justify-between bg-[#202b3f] px-3 py-3 text-left text-xs font-bold tracking-wider text-[#f3f0e6]">START A CONVERSATION <ArrowUpRight size={15} /></button></div></div>}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="grid-paper relative min-h-[720px] overflow-hidden border-b border-[#202b3f]/20 pt-28 lg:min-h-[800px] lg:pt-32" data-testid="section-hero">
      <div className="mx-auto grid max-w-[1320px] items-center gap-8 px-5 pb-16 sm:px-8 lg:grid-cols-[1.03fr_.97fr] lg:px-12 lg:pb-24">
        <div className="relative z-10 max-w-[660px]">
           <div className="reveal flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]"><span className="h-px w-8 bg-[#ef765b]" /> ADVANCED ENERGY STORAGE</div>
          <h1 className="reveal reveal-delay-1 mt-7 text-balance text-[clamp(3.5rem,8vw,7.7rem)] font-medium leading-[.87] tracking-[-.06em] text-[#202b3f]">Power that<br /><span className="font-display italic text-[#3f5066]">keeps it's</span><br /><span>promise<span className="text-[#ef765b]">.</span></span></h1>
           <p className="reveal reveal-delay-2 mt-8 max-w-[500px] text-[16px] leading-7 text-[#607083] sm:text-[18px]">Power Ionix designs, assembles, and supplies high-performance lithium-ion battery systems for critical power, mobility, communications, industry, and clean energy.</p>
          <div className="reveal reveal-delay-3 mt-9 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => scrollToId('contact')} className="group flex items-center gap-3 bg-[#d9f545] px-5 py-3.5 text-xs font-bold tracking-[.1em] text-[#202b3f] transition-transform hover:-translate-y-1" data-testid="button-hero-contact">TALK TO OUR TEAM <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
            <button type="button" onClick={() => scrollToId('technology')} className="group flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]" data-testid="button-hero-technology">SEE THE SYSTEM <ArrowDownRight size={16} className="transition-transform group-hover:translate-y-1 group-hover:translate-x-1" /></button>
          </div>
          <div className="mt-14 flex items-center gap-4 border-t border-[#202b3f]/20 pt-4 text-[10px] font-bold tracking-[.16em] text-[#607083]"><span className="h-2 w-2 rounded-full bg-[#2b866a]" /> ENGINEERED IN INDIA <span className="mx-1 h-px w-7 bg-[#202b3f]/20" /> BUILT FOR THE LONG HAUL</div>
        </div>
        <div className="relative lg:pt-3"><BatteryMark /></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex h-10 items-center overflow-hidden border-t border-[#202b3f]/15 bg-[#d9f545]"><div className="ticker-line flex min-w-max items-center gap-10 whitespace-nowrap px-5 text-[10px] font-bold tracking-[.22em] text-[#202b3f]"><span>ENERGY WITHOUT EXCUSES</span><span>+ + +</span><span>THERMAL CONTROL / BMS / SERVICEABILITY</span><span>+ + +</span><span>ENERGY WITHOUT EXCUSES</span><span>+ + +</span><span>THERMAL CONTROL / BMS / SERVICEABILITY</span></div></div>
    </section>
  );
}

function Technology() {
  const specs = [
     { icon: Thermometer, number: 'LiFePO₄', label: 'safety-first chemistry', copy: 'Thermal stability, long cycle life, enhanced safety, and responsible performance.' },
     { icon: ShieldCheck, number: 'BMS', label: 'system intelligence', copy: 'Advanced battery management, robust mechanical design, and optimized thermal control.' },
     { icon: Radio, number: 'CUSTOM', label: 'application-fit configuration', copy: 'Voltage, capacity, enclosure, and monitoring tailored to the way your system operates.' },
  ];
  return (
    <section id="technology" className="relative overflow-hidden bg-[#202b3f] py-24 text-[#f3f0e6] sm:py-32" data-testid="section-technology">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr]">
          <div><div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#d9f545]"><span className="h-px w-8 bg-[#ef765b]" /> THE POWER IONIX DIFFERENCE</div><h2 className="mt-7 max-w-[390px] text-balance text-5xl leading-[.94] tracking-[-.04em] sm:text-6xl">A battery is a <span className="font-display text-[#d9f545]">system.</span></h2><p className="mt-7 max-w-[350px] text-[15px] leading-7 text-[#aab4c2]">Cells are only the starting point. We bring chemistry, controls, and service into the same conversation so the answer works in the field.</p><button type="button" onClick={() => scrollToId('contact')} className="mt-9 flex items-center gap-2 border-b border-[#d9f545] pb-2 text-xs font-bold tracking-[.1em] text-[#d9f545]" data-testid="button-technology-contact">MEET THE ENGINEERS <ArrowRight size={15} /></button></div>
          <div className="grid gap-0 border-t border-[#f3f0e6]/20 sm:grid-cols-3 sm:border-l sm:border-t-0">
            {specs.map(({ icon: Icon, number, label, copy }, index) => <div key={label} className={`group border-b border-[#f3f0e6]/20 py-7 sm:border-b-0 sm:px-7 ${index !== 2 ? 'sm:border-r' : ''}`} data-testid={`card-spec-${index}`}><Icon size={23} strokeWidth={1.4} className="text-[#ef765b] transition-transform group-hover:-translate-y-1" /><div className="mt-12 text-4xl tracking-[-.04em] text-[#f3f0e6]">{number}</div><div className="mt-2 font-monoish text-[10px] font-bold text-[#d9f545]">{label}</div><p className="mt-4 text-sm leading-6 text-[#aab4c2]">{copy}</p></div>)}
          </div>
        </div>
           <div className="mt-24 grid gap-10 border-t border-[#f3f0e6]/20 pt-6 lg:grid-cols-[1fr_2fr]"><div className="font-monoish text-[10px] font-bold text-[#aab4c2]">01 / FROM CELL TO SERVICE</div><div><p className="max-w-[800px] text-2xl leading-snug tracking-[-.02em] text-[#f3f0e6] sm:text-4xl">We integrate chemistry, controls, mechanics, and thermal management into dependable systems for demanding operating conditions.</p><div className="mt-7 h-px w-full bg-[#f3f0e6]/15"><div className="pulse-line h-px w-1/3 bg-[#d9f545]" /></div></div></div>
      </div>
    </section>
  );
}

function Applications() {
  return (
    <section id="applications" className="bg-[#e5e7df] py-24 sm:py-32" data-testid="section-applications">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
         <div className="flex flex-col justify-between gap-6 border-b border-[#202b3f]/20 pb-8 sm:flex-row sm:items-end"><div><div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]"><span className="h-px w-8 bg-[#ef765b]" /> WHERE IT GOES TO WORK</div><h2 className="mt-6 text-5xl leading-none tracking-[-.05em] text-[#202b3f] sm:text-7xl">Built for<br /><span className="font-display italic text-[#4f6074]">critical work.</span></h2></div><p className="max-w-[300px] text-sm leading-6 text-[#607083]">From backup power to electric mobility, our systems are tailored to demanding applications and real operating conditions.</p></div>
        <div className="mt-12 divide-y divide-[#202b3f]/20 border-b border-[#202b3f]/20">
          {applications.map(({ icon: Icon, label, text }, index) => <button type="button" onClick={() => scrollToId('contact')} key={label} className="group grid w-full items-center gap-5 py-7 text-left transition-colors hover:bg-[#d9f545]/30 sm:grid-cols-[80px_1fr_1fr_40px]" data-testid={`button-application-${index}`}><span className="font-monoish text-[10px] text-[#607083]">0{index + 1}</span><span className="flex items-center gap-4 text-xl font-semibold tracking-[-.03em] text-[#202b3f] sm:text-2xl"><span className="grid h-11 w-11 place-items-center border border-[#202b3f]/20"><Icon size={20} strokeWidth={1.4} /></span>{label}</span><span className="max-w-[340px] text-sm leading-6 text-[#607083] sm:justify-self-end">{text}</span><ArrowUpRight size={20} className="text-[#ef765b] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:justify-self-end" /></button>)}
        </div>
      </div>
    </section>
  );
}

function Insights() {
  const [active, setActive] = useState<string | null>(null);
  const featured = articles[0];
  return (
    <section id="insights" className="bg-[#f3f0e6] py-24 sm:py-32" data-testid="section-insights">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-end justify-between border-b border-[#202b3f]/20 pb-7"><div><div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#607083]"><span className="h-px w-8 bg-[#ef765b]" /> FIELD NOTES</div><h2 className="mt-5 text-5xl tracking-[-.05em] text-[#202b3f] sm:text-6xl">Read the room.</h2></div><span className="hidden font-monoish text-[10px] text-[#607083] sm:block">LATEST / 02</span></div>
        <div className="mt-10 grid gap-0 lg:grid-cols-[1.1fr_.9fr]">
          <article className="group border-b border-[#202b3f]/20 pb-9 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12" data-testid="card-article-featured"><div className="relative flex h-[230px] items-end overflow-hidden bg-[#0c192a] p-0 sm:h-[310px]">{featured.image && <img src={featured.image} alt={featured.title} className="absolute inset-0 h-full w-full object-contain" />}<div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0c192a]/90 px-6 py-3"><span className="font-monoish text-[10px] font-bold text-[#f3f0e6]">LINKEDIN POST / LFP</span><span className="text-[10px] font-bold tracking-[.12em] text-[#d9f545]">POWER IONIX</span></div></div><div className="mt-7"><div className="flex items-center gap-3 font-monoish text-[10px] font-bold text-[#ef765b]"><span>{featured.tag}</span><span className="text-[#607083]">—</span><span className="text-[#607083]">{featured.date}</span></div><h3 className="mt-4 max-w-[590px] text-3xl leading-[1.02] tracking-[-.04em] text-[#202b3f] sm:text-4xl">{featured.title}</h3><p className="mt-4 max-w-[530px] text-sm leading-6 text-[#607083]">{featured.excerpt}</p><button type="button" onClick={() => setActive(featured.id)} className="mt-7 flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]" data-testid={`button-read-${featured.id}`}>READ ARTICLE <ArrowUpRight size={15} className="text-[#ef765b] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button></div></article>
          <div className="divide-y divide-[#202b3f]/20 lg:pl-12">{articles.slice(1).map((article) => <article key={article.id} className="group py-8 first:pt-0 last:pb-0 lg:first:pt-0" data-testid={`card-article-${article.id}`}><div className="flex items-center justify-between font-monoish text-[10px] font-bold text-[#607083]"><span className="text-[#ef765b]">{article.tag}</span><span>{article.date}</span></div>{article.image && <img src={article.image} alt={article.title} className="mt-5 max-h-48 w-full border border-[#202b3f]/15 bg-white object-contain" />}<h3 className="mt-4 max-w-[500px] text-2xl leading-tight tracking-[-.035em] text-[#202b3f]">{article.title}</h3><p className="mt-3 max-w-[470px] text-sm leading-6 text-[#607083]">{article.excerpt}</p><button type="button" onClick={() => setActive(article.id)} className="mt-5 flex items-center gap-2 text-xs font-bold tracking-[.1em] text-[#202b3f]" data-testid={`button-read-${article.id}`}>READ {article.read.replace(/\s+read$/i, '').toUpperCase()} <ArrowRight size={14} className="text-[#ef765b] transition-transform group-hover:translate-x-1" /></button></article>)}</div>
        </div>
      </div>
      {active && <div className="fixed inset-0 z-50 grid place-items-center bg-[#202b3f]/70 p-5" role="dialog" aria-modal="true" aria-label="Article preview" data-testid="dialog-article"><div className="relative max-h-[90vh] w-full max-w-[650px] overflow-auto bg-[#f3f0e6] p-7 sm:p-10"><button type="button" onClick={() => setActive(null)} className="absolute right-5 top-5 grid h-9 w-9 place-items-center border border-[#202b3f]/20" aria-label="Close article preview" data-testid="button-close-article"><X size={17} /></button>{(() => { const article = articles.find((item) => item.id === active) ?? articles[0]; return <><div className="font-monoish text-[10px] font-bold text-[#ef765b]">{article.tag} / {article.date}</div>{article.image && <img src={article.image} alt="" className="mt-6 w-full border border-[#202b3f]/15 bg-[#0c192a] object-contain" />}<h3 className="mt-6 max-w-[530px] text-4xl leading-none tracking-[-.04em] text-[#202b3f]">{article.title}</h3><p className="mt-7 text-base leading-7 text-[#607083]">{article.excerpt}</p><div className="mt-8 border-t border-[#202b3f]/20 pt-7 text-sm leading-7 text-[#465267]">{article.body.split('\n\n').map((paragraph) => <p key={paragraph} className="mb-4 last:mb-0">{paragraph}</p>)}</div>{article.sourceUrl && <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="mt-8 flex w-fit items-center gap-2 border-b border-[#202b3f] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]">VIEW ORIGINAL LINKEDIN POST <ArrowUpRight size={15} className="text-[#ef765b]" /></a>}</>; })()}</div></div>}
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState('');
  const contactInquiry = useSubmitContactInquiry();
  const update = (key: keyof FormState, value: string) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })); };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Tell us who we should reach.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid work email.';
    if (!form.company.trim()) next.company = 'Add your company name.';
    if (!form.interest) next.interest = 'Choose the closest fit.';
    if (!form.message.trim()) next.message = 'A little context helps us prepare.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmissionError('');
    try {
      await contactInquiry.mutateAsync({ data: form });
      setSubmitted(true);
    } catch {
      setSubmissionError('We could not send your inquiry right now. Please try again or email sales@powerionix.com directly.');
    }
  };
  return (
    <section id="contact" className="bg-[#d9f545] py-24 sm:py-32" data-testid="section-contact">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
           <div><div className="flex items-center gap-3 text-[10px] font-bold tracking-[.2em] text-[#465267]"><span className="h-px w-8 bg-[#ef765b]" /> LET'S BUILD THE RIGHT SYSTEM</div><h2 className="mt-6 max-w-[500px] text-6xl leading-[.88] tracking-[-.06em] text-[#202b3f] sm:text-8xl">Start with a question.</h2><p className="mt-7 max-w-[390px] text-[15px] leading-7 text-[#465267]">Tell us what you are building, replacing, or trying to keep moving. We will bring the right people to the first call.</p><div className="mt-12 border-t border-[#202b3f]/25 pt-5"><div className="font-monoish text-[10px] font-bold text-[#465267]">DIRECT LINE</div><a href="mailto:sales@powerionix.com" className="mt-2 inline-block text-lg font-semibold text-[#202b3f] hover:underline" data-testid="link-contact-email">sales@powerionix.com</a><a href="tel:+918806948692" className="mt-2 block text-sm font-semibold text-[#202b3f] hover:underline" data-testid="link-contact-phone">+91 88069 48692</a></div></div>
           {submitted ? <div className="flex min-h-[480px] flex-col justify-center border border-[#202b3f]/25 bg-[#f3f0e6]/50 p-7 sm:p-12" data-testid="status-form-submitted"><div className="grid h-12 w-12 place-items-center bg-[#202b3f] text-[#d9f545]"><Check size={24} /></div><div className="mt-8 font-monoish text-[10px] font-bold tracking-[.16em] text-[#ef765b]">MESSAGE RECEIVED / 001</div><h3 className="mt-4 text-4xl leading-none tracking-[-.04em] text-[#202b3f]">Good. Now the<br /><span className="font-display italic">real conversation</span> can start.</h3><p className="mt-5 max-w-[400px] text-sm leading-6 text-[#465267]">Thanks, {form.name.split(' ')[0] || 'there'}. Our team will review the details and be in touch within two business days.</p><button type="button" onClick={() => { setSubmitted(false); setSubmissionError(''); setForm(initialForm); }} className="mt-9 flex w-fit items-center gap-2 border-b border-[#202b3f] pb-2 text-xs font-bold tracking-[.1em] text-[#202b3f]" data-testid="button-send-another">SEND ANOTHER NOTE <ArrowRight size={15} /></button></div> : <form onSubmit={submit} noValidate className="border border-[#202b3f]/25 bg-[#f3f0e6]/50 p-6 sm:p-10" data-testid="form-contact"><div className="mb-8 flex items-center justify-between border-b border-[#202b3f]/20 pb-4"><span className="font-monoish text-[10px] font-bold tracking-[.14em] text-[#465267]">PROJECT INTAKE</span><span className="text-[10px] text-[#607083]">2 MINUTES</span></div><div className="grid gap-5 sm:grid-cols-2"><Field id="name" label="Your name" value={form.name} onChange={(value) => update('name', value)} error={errors.name} placeholder="Avery Chen" /><Field id="email" label="Work email" type="email" value={form.email} onChange={(value) => update('email', value)} error={errors.email} placeholder="avery@company.com" /><Field id="company" label="Company" value={form.company} onChange={(value) => update('company', value)} error={errors.company} placeholder="Northstar Mobility" /><div><label htmlFor="interest" className="mb-2 block text-xs font-bold text-[#202b3f]">What are you exploring?</label><select id="interest" value={form.interest} onChange={(event) => update('interest', event.target.value)} className={`h-11 w-full border bg-[#f3f0e6] px-3 text-sm text-[#202b3f] outline-none focus:border-[#202b3f] ${errors.interest ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`} data-testid="select-interest"><option value="">Select one</option><option value="ups">UPS & data centers</option><option value="telecom">Telecommunications</option><option value="mobility">Automotive & electric mobility</option><option value="marine-industrial">Marine & industrial applications</option><option value="renewable">Renewable energy storage</option><option value="other">Something else</option></select>{errors.interest && <p className="mt-1 text-[11px] text-[#b94735]" data-testid="error-interest">{errors.interest}</p>}</div><div className="sm:col-span-2"><label htmlFor="message" className="mb-2 block text-xs font-bold text-[#202b3f]">A little context</label><textarea id="message" rows={4} value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="We are looking to..." className={`w-full resize-none border bg-[#f3f0e6] px-3 py-3 text-sm text-[#202b3f] outline-none placeholder:text-[#89919a] focus:border-[#202b3f] ${errors.message ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`} data-testid="textarea-message" />{errors.message && <p className="mt-1 text-[11px] text-[#b94735]" data-testid="error-message">{errors.message}</p>}</div></div>{submissionError && <p className="mt-4 text-sm leading-6 text-[#b94735]" role="alert" data-testid="error-contact-submission">{submissionError}</p>}<button type="submit" disabled={contactInquiry.isPending} className="mt-7 flex w-full items-center justify-between bg-[#202b3f] px-5 py-4 text-xs font-bold tracking-[.1em] text-[#f3f0e6] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70" data-testid="button-submit-contact">{contactInquiry.isPending ? 'SENDING INQUIRY...' : 'SEND INQUIRY'} <ArrowUpRight size={17} className="text-[#d9f545]" /></button><p className="mt-4 text-center text-[10px] leading-5 text-[#607083]">No sales sequence. Just a thoughtful reply from a human.</p></form>}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, type = 'text', value, onChange, error, placeholder }: { id: keyof FormState; label: string; type?: string; value: string; onChange: (value: string) => void; error?: string; placeholder: string }) {
  return <div><label htmlFor={id} className="mb-2 block text-xs font-bold text-[#202b3f]">{label}</label><input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={`h-11 w-full border bg-[#f3f0e6] px-3 text-sm text-[#202b3f] outline-none placeholder:text-[#89919a] focus:border-[#202b3f] ${error ? 'border-[#ef765b]' : 'border-[#202b3f]/25'}`} data-testid={`input-${id}`} aria-invalid={Boolean(error)} />{error && <p className="mt-1 text-[11px] text-[#b94735]" data-testid={`error-${id}`}>{error}</p>}</div>;
}

function Footer() {
  return <footer id="company" className="bg-[#202b3f] py-12 text-[#f3f0e6]" data-testid="footer-main"><div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12"><div className="grid gap-12 border-b border-[#f3f0e6]/20 pb-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.7fr_.7fr]"><div><Logo inverse /><p className="mt-7 max-w-[250px] text-sm leading-6 text-[#aab4c2]">Safe, reliable, sustainable lithium-based energy storage for critical infrastructure and intelligent energy.</p></div><div><div className="font-monoish text-[10px] font-bold text-[#d9f545]">EXPLORE</div><div className="mt-5 flex flex-col gap-3 text-sm text-[#aab4c2]"><button type="button" onClick={() => scrollToId('technology')} className="w-fit hover:text-[#f3f0e6]" data-testid="button-footer-technology">Technology</button><button type="button" onClick={() => scrollToId('applications')} className="w-fit hover:text-[#f3f0e6]" data-testid="button-footer-applications">Applications</button><button type="button" onClick={() => scrollToId('insights')} className="w-fit hover:text-[#f3f0e6]" data-testid="button-footer-insights">Insights</button></div></div><div><div className="font-monoish text-[10px] font-bold text-[#d9f545]">CONNECT</div><div className="mt-5 flex flex-col gap-3 text-sm text-[#aab4c2]"><a href="mailto:sales@powerionix.com" className="w-fit hover:text-[#f3f0e6]" data-testid="link-footer-email">sales@powerionix.com</a><a href="tel:+917798643935" className="w-fit hover:text-[#f3f0e6]" data-testid="link-footer-phone">+91 77986 43935</a><button type="button" onClick={() => scrollToId('contact')} className="w-fit hover:text-[#f3f0e6]" data-testid="button-footer-contact">Start a project</button></div></div><div><div className="font-monoish text-[10px] font-bold text-[#d9f545]">OFFICE</div><p className="mt-5 text-sm leading-6 text-[#aab4c2]">T-54-2302, Amanora Park Town<br />Hadapsar, Pune — 411028<br />India</p></div></div><div className="flex flex-col justify-between gap-4 pt-6 text-[10px] text-[#7f8b9b] sm:flex-row"><span>© 2026 Power Ionix</span><span>BUILT FOR CRITICAL WORK <span className="mx-2 text-[#ef765b]">/</span> BUILT TO LAST</span></div></div></footer>;
}

function Home() {
  return <main className="grain min-h-[100dvh] overflow-x-hidden"><Header /><Hero /><Technology /><Applications /><Insights /><Contact /><Footer /></main>;
}

function Router() {
  return <RoutedErrorBoundary><Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch></RoutedErrorBoundary>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><Router /></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;