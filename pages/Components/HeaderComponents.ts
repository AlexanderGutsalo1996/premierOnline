import { Page, Locator, expect } from "@playwright/test"

// The site moved to Next.js on 2026-12-09: no UIkit classes or ids any more,
// so the header is located by ARIA roles and accessible names.
export class HeaderComponents {
    readonly page: Page;
    readonly header: Locator;
    readonly logolink: Locator;
    readonly logoimg: Locator;
    readonly searchinput: Locator;
    readonly navmenu: Locator;
    readonly events: Locator;
    readonly ratings: Locator;
    readonly help: Locator;
    readonly arabic: Locator;
    readonly english: Locator;
    readonly signIn: Locator;
    readonly createAccount: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = this.page.getByRole('banner');
        this.logolink = this.header.getByRole('link', { name: 'Premier Online', exact: true });
        this.logoimg = this.logolink.getByRole('img');
        this.searchinput = this.header.getByPlaceholder('Search by Event Name or Organiser');
        this.navmenu = this.header.getByRole('navigation').getByRole('list').first();
        this.events = this.navmenu.getByRole('link', { name: 'Events', exact: true });
        this.ratings = this.navmenu.getByRole('link', { name: 'Ratings', exact: true });
        // Help and the language switch are clickable list items now, not links.
        this.help = this.navmenu.getByRole('listitem').filter({ hasText: /^Help$/ });
        this.arabic = this.navmenu.getByRole('listitem').filter({ hasText: /^عربى$/ });
        this.english = this.navmenu.getByRole('listitem').filter({ hasText: /^English$/ });
        this.signIn = this.header.getByRole('link', { name: 'Sign in', exact: true });
        this.createAccount = this.header.getByRole('link', { name: 'Create Account', exact: true });
    }

    async checkLogoLink() {
        await expect(this.logolink).toBeVisible();
        await expect(this.logolink).toHaveAttribute('href', '/');
    }

    async checkLogoImg() {
        await expect(this.logoimg).toBeVisible();
        await expect(this.logoimg).toHaveAttribute('src', /logo\.svg/);
    }

    async checkSearchInput() {
        await expect(this.searchinput).toBeVisible();
        await expect(this.searchinput).toBeEditable();
    }

    async checkNavMenu() {
        await expect(this.navmenu).toBeVisible();
        await expect(this.events).toBeVisible();
        await expect(this.events).toHaveAttribute('href', '/calendar');
        await expect(this.ratings).toBeVisible();
        await expect(this.ratings).toHaveAttribute('href', '/event-ratings');
        await expect(this.help).toBeVisible();
        await expect(this.arabic).toBeVisible();
    }

    async checkSignInButton() {
        await expect(this.signIn).toBeVisible();
        await expect(this.signIn).toHaveText('Sign in');
        await expect(this.signIn).toHaveAttribute('href', '/action/dologin');
    }

    async checkCreateAccountButton() {
        await expect(this.createAccount).toBeVisible();
        await expect(this.createAccount).toHaveText('Create Account');
        await expect(this.createAccount).toHaveAttribute('href', '/action/register');
    }

    async checkHeaderComponents() {
        await this.checkLogoLink();
        await this.checkSearchInput();
        await this.checkNavMenu();
        await this.checkSignInButton();
        await this.checkCreateAccountButton();
    }
}
