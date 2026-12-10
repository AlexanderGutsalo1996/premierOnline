import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export interface SignInData {
    email: string;
    password: string;
}

export class SignInPage extends BasePage {
    readonly signInForm: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly togglePassword: Locator;
    readonly forgotPasswordLink: Locator;
    readonly createAccountLink: Locator;
    readonly registerAsGuestLink: Locator;
    readonly loginErrorMessage: Locator;

    constructor(page: Page) {
        super(page);

        // The Next.js form has no login.php action or field ids: located by placeholders and roles.
        this.signInForm = page.locator('form').filter({
            has: page.getByPlaceholder('Email address', { exact: true })
        });
        this.emailInput = this.signInForm.getByPlaceholder('Email address', { exact: true });
        this.passwordInput = this.signInForm.getByPlaceholder('Password', { exact: true });
        this.signInButton = this.signInForm.getByRole('button', { name: 'Sign in', exact: true });
        this.togglePassword = this.signInForm.getByRole('button', { name: /^(Show|Hide) password$/ });
        this.forgotPasswordLink = this.signInForm.getByRole('link', { name: 'Forgot your password?', exact: true });
        this.createAccountLink = this.signInForm.getByRole('link', { name: 'Create Account', exact: true });
        this.registerAsGuestLink = this.signInForm.getByRole('link', { name: 'Register as a Guest', exact: true });
        this.loginErrorMessage = page.getByText('Sorry, you were not recognized', { exact: false });
    }

    async openSignInPage() {
        await this.goto('/action/dologin');
    }

    async checkSignInForm() {
        await this.expectVisible(this.signInForm);

        for (const field of [this.emailInput, this.passwordInput]) {
            await this.expectVisible(field);
            await this.expectEditable(field);
            await this.expectValue(field, '');
        }

        await this.expectAttribute(this.passwordInput, 'type', 'password');
        await this.expectVisible(this.signInButton);
        await this.expectEnabled(this.signInButton);
        await this.expectText(this.signInButton, 'Sign in');
        await this.expectVisible(this.togglePassword);
    }

    async fillSignInForm(data: SignInData) {
        await this.fill(this.emailInput, data.email);
        await this.fill(this.passwordInput, data.password, 'Password', { sensitive: true });
    }

    async checkSignInData(data: SignInData) {
        await this.expectValue(this.emailInput, data.email);
        await this.expectValue(this.passwordInput, data.password, 'Password', { sensitive: true });
    }

    async submitSignIn() {
        await this.click(this.signInButton);
    }

    async showPassword() {
        await this.expectAttribute(this.passwordInput, 'type', 'password');
        await this.click(this.togglePassword);
        await this.expectAttribute(this.passwordInput, 'type', 'text');
    }

    async hidePassword() {
        await this.expectAttribute(this.passwordInput, 'type', 'text');
        await this.click(this.togglePassword);
        await this.expectAttribute(this.passwordInput, 'type', 'password');
    }

    async checkSignInLinks() {
        await this.expectVisible(this.forgotPasswordLink);
        await this.expectAttribute(this.forgotPasswordLink, 'href', '/action/forgot-password');
        await this.expectVisible(this.createAccountLink);
        await this.expectAttribute(this.createAccountLink, 'href', '/action/register');
        await this.expectVisible(this.registerAsGuestLink);
        await this.expectAttribute(this.registerAsGuestLink, 'href', '/guest-add-create');
    }

    async openForgotPasswordPage() {
        await this.click(this.forgotPasswordLink);
    }

    async openRegisterPage() {
        await this.click(this.createAccountLink);
    }

    async openGuestRegistrationPage() {
        await this.click(this.registerAsGuestLink);
    }

    // Signed in: the browser left the sign-in URL (waited for first), the form is gone and there is no error.
    async expectSignedIn() {
        await this.expectUrl(/^(?!.*\/action\/dologin)/);
        await this.expectHidden(this.signInForm, 'Sign in form');
        await this.expectHidden(this.loginErrorMessage, 'Login error');
    }
}
