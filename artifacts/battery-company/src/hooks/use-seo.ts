import { useEffect } from 'react';

interface SeoMeta {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
}

const DEFAULT_TITLE = 'LiFePO4 Battery Manufacturer & Supplier in India | PowerIonix';
const DEFAULT_DESC =
  'PowerIonix provides LiFePO4 lithium battery solutions for UPS, telecom, solar, data centers, BESS and industrial energy storage applications across India.';
const DEFAULT_CANONICAL = 'https://powerionix.com/';
const DEFAULT_OG_IMAGE = 'https://powerionix.com/og-image.png';

function setMeta(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.href = href;
}

export function useSeo({ title, description, canonical, ogTitle, ogDescription, ogImage, robots }: SeoMeta) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', ogTitle ?? title);
    setMeta('meta[property="og:description"]', ogDescription ?? description);
    setMeta('meta[property="og:url"]', canonical ?? DEFAULT_CANONICAL);
    setMeta('meta[name="twitter:title"]', ogTitle ?? title);
    setMeta('meta[name="twitter:description"]', ogDescription ?? description);
    if (ogImage) {
      setMeta('meta[property="og:image"]', ogImage);
      setMeta('meta[name="twitter:image"]', ogImage);
    }
    if (robots) setMeta('meta[name="robots"]', robots);
    if (canonical) setCanonical(canonical);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', DEFAULT_DESC);
      setMeta('meta[property="og:title"]', DEFAULT_TITLE);
      setMeta('meta[property="og:description"]', DEFAULT_DESC);
      setMeta('meta[property="og:url"]', DEFAULT_CANONICAL);
      setMeta('meta[name="twitter:title"]', DEFAULT_TITLE);
      setMeta('meta[name="twitter:description"]', DEFAULT_DESC);
      if (ogImage) {
        setMeta('meta[property="og:image"]', DEFAULT_OG_IMAGE);
        setMeta('meta[name="twitter:image"]', DEFAULT_OG_IMAGE);
      }
      if (robots) setMeta('meta[name="robots"]', 'index, follow');
      setCanonical(DEFAULT_CANONICAL);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, canonical, ogTitle, ogDescription, ogImage, robots]);
}
