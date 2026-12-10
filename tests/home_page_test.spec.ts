import { test, expect } from '../fixtures/evidence';
 
test.describe('Test Home Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });
 
  test('should have the correct title', async ({ page }) => {
    await expect(page).toHaveURL('/');
    await expect(page).toHaveTitle(
      /Premier Online - leading provider of online event registration for sports events/
    );
  });
 
  // The site moved to Next.js on 2026-12-09: header elements are located by ARIA roles,
  // and links carry relative hrefs.
  test('check the header', async ({ page }) => {
    const header = page.getByRole('banner').getByRole('link', { name: 'Premier Online', exact: true });
    await expect(header).toBeVisible();
    await expect(header).toHaveAttribute('href', '/');

    const logo = header.getByRole('img');
    await expect(logo).toHaveAttribute('src', /logo\.svg/);
    await expect(logo).toHaveAttribute('alt', 'Premier Online');
  });

  test('check the search functionality', async ({ page }) => {
    const searchInput = page.getByRole('banner').getByPlaceholder('Search by Event Name or Organiser');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toBeEditable();
  });

  test('check the Sign Up button', async ({ page }) => {
    const signUpButton = page.getByRole('banner').getByRole('link', { name: 'Sign in', exact: true });
    await expect(signUpButton).toBeVisible();
    await expect(signUpButton).toBeEnabled();
    await expect(signUpButton).toHaveAttribute('href', '/action/dologin');
    await expect(signUpButton).toHaveText(/Sign in|Sign up/);
  });

  test('check the Create Account button', async ({ page }) => {
    const createAccountButton = page.getByRole('banner').getByRole('link', { name: 'Create Account', exact: true });
    await expect(createAccountButton).toBeVisible();
    await expect(createAccountButton).toHaveAttribute('href', '/action/register');
  });

  test('check the Top Navigation and language selector', async ({ page }) => {
    // Locators are lazy, so one helper works before and after the language switch
    const menu = () => {
      const topMenu = page.getByRole('banner').getByRole('navigation').getByRole('list').first();
      const items = topMenu.getByRole('listitem');
      return {
        topMenu,
        events: topMenu.locator('a[href*="/calendar"]'),
        ratings: topMenu.locator('a[href*="/event-ratings"]'),
        // Help and the language switch are clickable list items now, not links.
        help: items.nth(2),
        arabic: items.filter({ hasText: /^عربى$/ }),
        english: items.filter({ hasText: /^English$/ }),
      };
    };
 
    await test.step('English top menu', async () => {
      const m = menu();
      await expect(m.topMenu).toBeVisible();
      await expect(m.events).toHaveText('Events');
      await expect(m.ratings).toHaveText('Ratings');
      await expect(m.help).toHaveText('Help');
      await expect(m.arabic).toHaveText('عربى');
      await m.arabic.click();
    });
 
    await test.step('Arabic top menu', async () => {
      const m = menu();
      await expect(m.english).toBeVisible(); 
      await expect(m.events).toHaveText('الفعاليات');
      await expect(m.ratings).toHaveText('التقييمات');
      await expect(m.help).toHaveText('مساعدة');
      await expect(m.english).toHaveText('English');
    });
  });
});
