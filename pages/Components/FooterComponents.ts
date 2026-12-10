import { Page, Locator, expect } from '@playwright/test';

// Located by ARIA roles: the Next.js site has no UIkit classes or ids in the footer.
export class FooterComponents {
    readonly page: Page;
    readonly footer: Locator;
    readonly navmenu: Locator;
    readonly privacyPolicy: Locator;
    readonly cookies: Locator;
    readonly termsConditions: Locator;
    readonly termsOfUse: Locator;
    readonly createEvent: Locator;
    readonly contactUs: Locator;
    readonly copyright: Locator;

    constructor(page: Page) {
        this.page = page;

        this.footer = this.page.getByRole('contentinfo');
        this.navmenu = this.footer.getByRole('list').first();

        this.privacyPolicy = this.navmenu.getByRole('link', { name: 'Privacy Policy', exact: true });
        this.cookies = this.navmenu.getByRole('link', { name: 'Cookies', exact: true });
        this.termsConditions = this.navmenu.getByRole('link', { name: 'Terms & Conditions', exact: true });
        this.termsOfUse = this.navmenu.getByRole('link', { name: 'Terms of Use', exact: true });
        this.createEvent = this.navmenu.getByRole('link', { name: 'Create Event', exact: true });
        // Contact Us is a button now (opens the help chat), not a link to /help.
        this.contactUs = this.navmenu.getByRole('button', { name: 'Contact Us', exact: true });

        this.copyright = this.footer.getByText(/Copyright © Premier Online/);
    }

    async checkFooter() {
        await expect(this.footer).toBeVisible();
        await expect(this.navmenu).toBeVisible();
    }

    async checkPrivacyPolicy() {
        await expect(this.privacyPolicy).toBeVisible();
        await expect(this.privacyPolicy).toHaveAttribute('href', '/legal/privacy');
    }

    async checkCookies() {
        await expect(this.cookies).toBeVisible();
        await expect(this.cookies).toHaveAttribute('href', '/legal/cookies');
    }

    async checkTermsConditions() {
        await expect(this.termsConditions).toBeVisible();
        await expect(this.termsConditions).toHaveAttribute('href', '/legal/terms-participant');
    }

    async checkTermsOfUse() {
        await expect(this.termsOfUse).toBeVisible();
        await expect(this.termsOfUse).toHaveAttribute('href', '/legal/terms-of-service');
    }

    async checkCreateEvent() {
        await expect(this.createEvent).toBeVisible();
        await expect(this.createEvent).toHaveAttribute('href', 'https://dash.premieronline.com/');
    }

    async checkContactUs() {
        await expect(this.contactUs).toBeVisible();
        await expect(this.contactUs).toBeEnabled();
    }

    async checkCopyright() {
        await expect(this.copyright).toBeVisible();
    }

    async checkFooterComponents() {
        await this.checkFooter();
        await this.checkPrivacyPolicy();
        await this.checkCookies();
        await this.checkTermsConditions();
        await this.checkTermsOfUse();
        await this.checkCreateEvent();
        await this.checkContactUs();
        await this.checkCopyright();
    }
}
