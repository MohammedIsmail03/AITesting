import { expect, Locator, Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly filtersHeading: Locator;
  readonly searchInput: Locator;
  readonly minimumPriceInput: Locator;
  readonly maximumPriceInput: Locator;
  readonly categoryCheckboxes: Locator;

  constructor(page: Page) {
    this.page = page;
    this.filtersHeading = page.getByRole('heading', { name: 'Filters', exact: true });
    this.searchInput = page.getByRole('textbox', { name: 'search' });
    this.minimumPriceInput = page.getByRole('textbox', { name: 'Min Price' });
    this.maximumPriceInput = page.getByRole('textbox', { name: 'Max Price' });
    this.categoryCheckboxes = page.getByRole('checkbox');
  }

  async expectDisplayed(): Promise<void> {
    await expect(this.filtersHeading).toBeVisible();
    await expect(this.searchInput).toBeVisible();
    await expect(this.minimumPriceInput).toBeVisible();
    await expect(this.maximumPriceInput).toBeVisible();
    await expect(this.categoryCheckboxes).toHaveCount(10);
    await expect(this.page.locator('#sidebar').getByText('Home | Search', { exact: true })).toBeVisible();
  }
}