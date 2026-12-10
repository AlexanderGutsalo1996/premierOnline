import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import type { RegistrationData } from '../Data/registration';

export class RegisterPage extends BasePage {
    readonly expectedEmailType = 'email';
    readonly expectedPasswordType = 'password';
    readonly expectedButtonType = 'submit';
    readonly expectedButtonText = 'Continue';

    readonly registrationForm: Locator;
    readonly emailInput: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatPasswordInput: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);

        // The Next.js form has no create_profile.php action or field ids: located by placeholders.
        this.registrationForm = page.locator('form').filter({
            has: page.getByRole('button', { name: this.expectedButtonText, exact: true })
        });

        this.emailInput = this.registrationForm.getByPlaceholder('Email: we send your confirmations and receipts here.');
        this.firstNameInput = this.registrationForm.getByPlaceholder('First Name', { exact: true });
        this.lastNameInput = this.registrationForm.getByPlaceholder('Last Name', { exact: true });
        this.passwordInput = this.registrationForm.getByPlaceholder('Password (8 characters alphanumeric)');
        this.repeatPasswordInput = this.registrationForm.getByPlaceholder('Repeat Password', { exact: true });

        this.continueButton = this.registrationForm.getByRole('button', {
            name: this.expectedButtonText,
            exact: true
        });
    }

    async openRegisterPage() {
        await this.goto('/action/register');
    }

    async checkRegistrationForm() {
        await this.expectVisible(this.registrationForm);

        const fields = [
            this.emailInput,
            this.firstNameInput,
            this.lastNameInput,
            this.passwordInput,
            this.repeatPasswordInput
        ];

        for (const field of fields) {
            await this.expectVisible(field);
            await this.expectEditable(field);
            await this.expectValue(field, '');
        }

        await this.expectAttribute(
            this.emailInput,
            'type',
            this.expectedEmailType
        );

        await this.expectAttribute(
            this.passwordInput,
            'type',
            this.expectedPasswordType
        );

        await this.expectAttribute(
            this.repeatPasswordInput,
            'type',
            this.expectedPasswordType
        );

        await this.expectVisible(this.continueButton);
        await this.expectEnabled(this.continueButton);

        await this.expectAttribute(
            this.continueButton,
            'type',
            this.expectedButtonType
        );
    }

    async fillRegistrationForm(data: RegistrationData) {
        await this.fill(this.emailInput, data.email);
        await this.fill(this.firstNameInput, data.firstName);
        await this.fill(this.lastNameInput, data.lastName);
        await this.fill(this.passwordInput, data.password, 'Password', { sensitive: true });
        await this.fill(this.repeatPasswordInput, data.repeatPassword, 'Repeat password', { sensitive: true });
    }

    async checkRegistrationData(data: RegistrationData) {
        await this.expectValue(this.emailInput, data.email);
        await this.expectValue(this.firstNameInput, data.firstName);
        await this.expectValue(this.lastNameInput, data.lastName);
        await this.expectValue(this.passwordInput, data.password, 'Password', { sensitive: true });
        await this.expectValue(this.repeatPasswordInput, data.repeatPassword, 'Repeat password', { sensitive: true });
    }

    async submitRegistration() {
        await this.click(this.continueButton);
    }
}
