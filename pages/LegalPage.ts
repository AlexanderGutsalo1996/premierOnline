
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { siteUrl, siteRootPattern } from '../config/env';

export class LegalPage extends BasePage {
    readonly wrapper: Locator;
    readonly logo: Locator;
    readonly logoImage: Locator;
    readonly languageForm: Locator;
    readonly languageButton: Locator;
    readonly pageHeading: Locator;

    // The Next.js site redirects the old trailing-slash URLs (308) to these.
    readonly privacyUrl = siteUrl('/legal/privacy');
    readonly cookiesUrl = siteUrl('/legal/cookies');
    readonly termsUrl = siteUrl('/legal/terms-participant');

    constructor(page: Page) {
        super(page);

        // No #wrapper / #switch-language-form after the Next.js migration: located by ARIA roles.
        this.wrapper = page.getByRole('main');
        this.logo = this.wrapper.getByRole('link', { name: 'Premier Online Logo', exact: true });
        this.logoImage = this.logo.getByRole('img');
        this.languageButton = this.wrapper.getByRole('button', { name: /^(عربی|English)$/ });
        this.languageForm = this.languageButton;
        this.pageHeading = this.wrapper.getByRole('heading', { level: 1 });
    }

    // Open legal pages
    async openPrivacyPage() {
        await this.goto(this.privacyUrl);
    }

    async openCookiesPage() {
        await this.goto(this.cookiesUrl);
    }

    async openTermsPage() {
        await this.goto(this.termsUrl);
    }

    // Check shared elements
    async checkCommonElements() {
        await this.expectVisible(this.wrapper, 'Legal page wrapper');
        await this.expectVisible(this.logo, 'Premier Online logo');
        await this.expectVisible(this.logoImage, 'Logo image');
        await this.expectVisible(this.languageButton, 'Language button');
        await this.expectVisible(this.pageHeading, 'Page heading');

        await this.expectAttribute(this.logo, 'href', '/', 'Logo link');
    }

    // Check page-specific titles and headings
    async checkPrivacyPage() {
        await this.expectTitle('Privacy Policy');
        await this.expectText(this.pageHeading, 'Privacy Policy');
    }

    async checkCookiesPage() {
        await this.expectTitle('Cookie Policy');
        await this.expectText(this.pageHeading, 'Cookie Policy');
    }

    async checkTermsPage() {
        await this.expectTitle('Terms of Service (Participants)');
        await this.expectNotEmptyText(this.pageHeading, 'Terms heading');
    }

    // Switch language
    async switchLanguage() {
        await this.click(this.languageButton, 'Language switch');
    }
    // Check language switch button
    async checkArabicButton() {
        await this.expectText(this.languageButton, 'عربی');
    }

    async checkEnglishButton() {
        await this.expectText(this.languageButton, 'English');
    }
    // Navigate to home page
    async clickLogo() {
        await this.click(this.logo, 'Premier Online logo');
        await this.expectUrl(siteRootPattern());
    }
}
