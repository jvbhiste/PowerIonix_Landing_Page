import { test, expect } from '@playwright/test';
import { APPLICATION_SOCIAL_CARDS } from '../src/data/application-social-cards';

for (const [slug, card] of Object.entries(APPLICATION_SOCIAL_CARDS)) {
  test(`the ${slug} URL exposes its social card before JavaScript runs`, async ({ request }) => {
    const response = await request.get(`/applications/${slug}`);
    const html = await response.text();
    const canonical = `https://powerionix.com/applications/${slug}`;

    expect(response.ok()).toBeTruthy();
    expect(html).toContain(`<meta property="og:image" content="${card.image}" />`);
    expect(html).toContain(`<meta name="twitter:image" content="${card.image}" />`);
    expect(html).toContain(`<meta property="og:url" content="${canonical}" />`);
    expect(html).toContain(`<link rel="canonical" href="${canonical}" />`);
    expect(html).toContain(`<title>${card.title}</title>`);
  });
}