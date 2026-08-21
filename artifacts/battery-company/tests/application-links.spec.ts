/**
 * Confirms that every application tile on the homepage carries the correct
 * href and that navigating to that href actually loads the right detail page.
 *
 * Source of truth for slugs/areas: artifacts/battery-company/src/data/applications.ts (ALL_APPS)
 * Tiles are rendered in ALL_APPS order, so index == ALL_APPS index.
 */
import { test, expect } from '@playwright/test';

const APP_TILES = [
  { index: 0, label: 'UPS & data centers',    slug: 'ups-data-centers',  area: 'UPS & Data Centers'  },
  { index: 1, label: 'Telecommunications',    slug: 'telecommunications', area: 'Telecommunications'  },
  { index: 2, label: 'Solar & BESS',          slug: 'solar-bess',         area: 'Solar & BESS'        },
  { index: 3, label: 'Automotive & mobility', slug: 'electric-mobility',  area: 'Electric Mobility'   },
  { index: 4, label: 'Marine & industrial',   slug: 'marine-industrial',  area: 'Marine & Industrial' },
] as const;

// ---------------------------------------------------------------------------
// 1. Href attribute checks — fast, no navigation required
// ---------------------------------------------------------------------------
test.describe('Application tile href attributes', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  for (const { index, label, slug } of APP_TILES) {
    test(`tile ${index} "${label}" has href="/applications/${slug}"`, async ({ page }) => {
      const tile = page.getByTestId(`button-application-${index}`);
      await expect(tile).toBeVisible();
      await expect(tile).toHaveAttribute('href', `/applications/${slug}`);
    });
  }

  test('"VIEW ALL APPLICATIONS" has href="/applications"', async ({ page }) => {
    const link = page
      .getByTestId('section-applications')
      .getByRole('link', { name: /view all applications/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/applications');
  });
});

// ---------------------------------------------------------------------------
// 2. Navigation checks — confirm pages load the expected application content
// ---------------------------------------------------------------------------
test.describe('Application tile navigation', () => {
  for (const { index, label, slug, area } of APP_TILES) {
    test(`clicking tile ${index} "${label}" loads the ${area} page`, async ({ page }) => {
      await page.goto('/');
      const tile = page.getByTestId(`button-application-${index}`);
      await tile.click();
      // URL must resolve to the correct slug
      await expect(page).toHaveURL(new RegExp(`/applications/${slug}$`));
      // The detail page h1 contains the application area name (app.area)
      await expect(page.locator('h1')).toContainText(area);
    });
  }

  test('clicking "VIEW ALL APPLICATIONS" loads the applications listing', async ({ page }) => {
    await page.goto('/');
    const link = page
      .getByTestId('section-applications')
      .getByRole('link', { name: /view all applications/i });
    await link.click();
    await expect(page).toHaveURL(new RegExp('/applications$'));
    await expect(page.locator('h1')).toBeVisible();
  });
});
