
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    readonly expectedTitle = 'Premier Online - leading provider of online event registration for sports events';
    readonly expectedSportPlaceholder = 'Select Sport';
    readonly expectedCountryPlaceholder = 'Select Country';
    readonly expectedSearchButtonText = 'Search';

    readonly main: Locator;

    // Hero slider: the Next.js site has no slider container or UIkit classes,
    // so a slide is a level-2 heading with a link to an event.
    readonly sliderTitles: Locator;
    readonly sliderImages: Locator;
    readonly sliderDates: Locator;

    readonly sportSelect: Locator;
    readonly sportDefaultOption: Locator;
    readonly countrySelect: Locator;
    readonly countryDefaultOption: Locator;
    readonly searchButton: Locator;

    readonly upcomingEventsHeading: Locator;
    readonly eventCards: Locator;
    readonly eventCardTitles: Locator;
    readonly eventCardDates: Locator;
    readonly eventCardCountries: Locator;

    constructor(page: Page) {
        super(page);

        this.main = page.getByRole('main');

        this.sliderTitles = this.main
            .getByRole('heading', { level: 2 })
            .getByRole('link');
        this.sliderImages = this.main.getByRole('img');
        this.sliderDates = this.main.getByRole('paragraph').filter({ hasText: /^\d{2}\.\d{2}\.\d{4}$/ });

        this.sportSelect = this.main.getByRole('combobox', { name: this.expectedSportPlaceholder });
        this.sportDefaultOption = this.sportSelect.getByRole('option').first();
        this.countrySelect = this.main.getByRole('combobox', { name: this.expectedCountryPlaceholder });
        this.countryDefaultOption = this.countrySelect.getByRole('option').first();
        this.searchButton = this.main.getByRole('button', { name: this.expectedSearchButtonText, exact: true });

        this.upcomingEventsHeading = this.main.getByRole('heading', {
            name: 'Upcoming Events',
            exact: true
        });
        // An event card is a link that holds a level-3 heading with the event name.
        this.eventCards = this.main
            .getByRole('link')
            .filter({ has: page.getByRole('heading', { level: 3 }) });
        this.eventCardTitles = this.eventCards.getByRole('heading', { level: 3 });
        // The date shares its element with a calendar icon glyph, so the pattern is not anchored.
        this.eventCardDates = this.eventCards.getByText(/\d{2}\.\d{2}\.\d{4}/);
        // Location line: the innermost div of a card that holds the "Location" icon.
        this.eventCardCountries = this.eventCards
            .locator('div')
            .filter({ has: page.getByRole('img', { name: 'Location', exact: true }) })
            .filter({ hasNot: page.getByRole('heading') });
    }

    async openHomePage() {
        await this.goto('/');
    }

    async verifyTitle() {
        await this.expectTitle(this.expectedTitle);
    }

    async checkSlider() {
        await this.expectVisible(this.sliderTitles.first(), 'First slide title');
        await this.expectNotEmptyText(this.sliderTitles.first());
        await this.expectAttribute(
            this.sliderTitles.first(),
            'href',
            /\/event\/[^/]+/
        );
        await this.expectAttribute(this.sliderImages.first(), 'src', /\S/);
        await this.expectNotEmptyText(this.sliderDates.first());
    }

    async checkSearchForm() {
        await this.expectVisible(this.sportSelect);
        await this.expectVisible(this.countrySelect);
        await this.expectEnabled(this.sportSelect);
        await this.expectEnabled(this.countrySelect);
        await this.expectText(this.sportDefaultOption, this.expectedSportPlaceholder);
        await this.expectText(this.countryDefaultOption, this.expectedCountryPlaceholder);
        await this.expectVisible(this.searchButton);
        await this.expectText(this.searchButton, this.expectedSearchButtonText);
    }

    // The old ajax_requests.php endpoints are gone with the Next.js migration,
    // so these wait for the selected value instead of a specific response.
    async selectSport(value: string) {
        await this.selectOption(this.sportSelect, value);
        await this.expectValue(this.sportSelect, value);
    }

    async selectCountry(value: string) {
        await this.selectOption(this.countrySelect, value);
        await this.expectValue(this.countrySelect, value);
    }

    async submitSearch() {
        await this.click(this.searchButton);
    }

    async checkUpcomingEvents() {
        await this.expectVisible(this.upcomingEventsHeading);
        await this.expectVisible(this.eventCards.first(), 'First event card');
    }

    async checkEventCards() {
        await this.expectVisible(this.eventCards.first(), 'First event card');
        await this.expectAttribute(
            this.eventCards.first(),
            'href',
            /\/event\/[^/]+/
        );
        await this.expectNotEmptyText(this.eventCardTitles.first());
        await this.expectNotEmptyText(this.eventCardDates.first());
        await this.expectNotEmptyText(this.eventCardCountries.first());
    }

    async openEvent(index = 0) {
        await this.click(this.eventCards.nth(index));
    }

    async checkHomePageComponents() {
        await this.verifyTitle();
        await this.checkSlider();
        await this.checkSearchForm();
        await this.checkUpcomingEvents();
        await this.checkEventCards();
    }
}
