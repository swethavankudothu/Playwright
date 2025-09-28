import { expect, Page } from '@playwright/test';

export class TestAssertions {
  /**
   * Assert page title contains expected text
   */
  static async assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
    await expect(page).toHaveTitle(new RegExp(expectedTitle, 'i'));
  }

  /**
   * Assert URL contains expected path
   */
  static async assertUrlContains(page: Page, expectedPath: string): Promise<void> {
    await expect(page).toHaveURL(new RegExp(expectedPath));
  }

  /**
   * Assert element is visible
   */
  static async assertElementVisible(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeVisible();
  }

  /**
   * Assert element is hidden
   */
  static async assertElementHidden(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeHidden();
  }

  /**
   * Assert element text contains expected text
   */
  static async assertElementTextContains(page: Page, selector: string, expectedText: string): Promise<void> {
    await expect(page.locator(selector)).toContainText(expectedText);
  }

  /**
   * Assert element text equals expected text
   */
  static async assertElementTextEquals(page: Page, selector: string, expectedText: string): Promise<void> {
    await expect(page.locator(selector)).toHaveText(expectedText);
  }

  /**
   * Assert element has attribute with value
   */
  static async assertElementHasAttribute(page: Page, selector: string, attribute: string, value: string): Promise<void> {
    await expect(page.locator(selector)).toHaveAttribute(attribute, value);
  }

  /**
   * Assert element is enabled
   */
  static async assertElementEnabled(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeEnabled();
  }

  /**
   * Assert element is disabled
   */
  static async assertElementDisabled(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeDisabled();
  }

  /**
   * Assert element is checked
   */
  static async assertElementChecked(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeChecked();
  }

  /**
   * Assert element is not checked
   */
  static async assertElementNotChecked(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).not.toBeChecked();
  }

  /**
   * Assert input field has value
   */
  static async assertInputValue(page: Page, selector: string, expectedValue: string): Promise<void> {
    await expect(page.locator(selector)).toHaveValue(expectedValue);
  }

  /**
   * Assert input field is empty
   */
  static async assertInputEmpty(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toHaveValue('');
  }

  /**
   * Assert number of elements
   */
  static async assertElementCount(page: Page, selector: string, expectedCount: number): Promise<void> {
    await expect(page.locator(selector)).toHaveCount(expectedCount);
  }

  /**
   * Assert element count is greater than
   */
  static async assertElementCountGreaterThan(page: Page, selector: string, minCount: number): Promise<void> {
    const count = await page.locator(selector).count();
    expect(count).toBeGreaterThan(minCount);
  }

  /**
   * Assert element count is less than
   */
  static async assertElementCountLessThan(page: Page, selector: string, maxCount: number): Promise<void> {
    const count = await page.locator(selector).count();
    expect(count).toBeLessThan(maxCount);
  }

  /**
   * Assert page has no console errors
   */
  static async assertNoConsoleErrors(page: Page): Promise<void> {
    const errors: string[] = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    // Wait a bit to catch any console errors
    await page.waitForTimeout(1000);
    
    expect(errors).toHaveLength(0);
  }

  /**
   * Assert page has no network errors
   */
  static async assertNoNetworkErrors(page: Page): Promise<void> {
    const errors: string[] = [];
    
    page.on('response', response => {
      if (response.status() >= 400) {
        errors.push(`${response.url()} - ${response.status()}`);
      }
    });

    // Wait a bit to catch any network errors
    await page.waitForTimeout(1000);
    
    expect(errors).toHaveLength(0);
  }

  /**
   * Assert element is focused
   */
  static async assertElementFocused(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeFocused();
  }

  /**
   * Assert element is in viewport
   */
  static async assertElementInViewport(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeInViewport();
  }

  /**
   * Assert element is not in viewport
   */
  static async assertElementNotInViewport(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).not.toBeInViewport();
  }

  /**
   * Assert page loads within timeout
   */
  static async assertPageLoadsWithinTimeout(page: Page, timeout: number = 10000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Assert custom condition
   */
  static async assertCustomCondition(condition: () => Promise<boolean>, errorMessage: string): Promise<void> {
    const result = await condition();
    expect(result, errorMessage).toBe(true);
  }

  /**
   * Assert array contains item
   */
  static assertArrayContains<T>(array: T[], item: T): void {
    expect(array).toContain(item);
  }

  /**
   * Assert array does not contain item
   */
  static assertArrayNotContains<T>(array: T[], item: T): void {
    expect(array).not.toContain(item);
  }

  /**
   * Assert array length
   */
  static assertArrayLength<T>(array: T[], expectedLength: number): void {
    expect(array).toHaveLength(expectedLength);
  }

  /**
   * Assert string contains substring
   */
  static assertStringContains(str: string, substring: string): void {
    expect(str).toContain(substring);
  }

  /**
   * Assert string equals
   */
  static assertStringEquals(str: string, expected: string): void {
    expect(str).toBe(expected);
  }

  /**
   * Assert number is greater than
   */
  static assertNumberGreaterThan(num: number, min: number): void {
    expect(num).toBeGreaterThan(min);
  }

  /**
   * Assert number is less than
   */
  static assertNumberLessThan(num: number, max: number): void {
    expect(num).toBeLessThan(max);
  }

  /**
   * Assert number equals
   */
  static assertNumberEquals(num: number, expected: number): void {
    expect(num).toBe(expected);
  }

  /**
   * Assert boolean is true
   */
  static assertTrue(condition: boolean, errorMessage?: string): void {
    expect(condition, errorMessage).toBe(true);
  }

  /**
   * Assert boolean is false
   */
  static assertFalse(condition: boolean, errorMessage?: string): void {
    expect(condition, errorMessage).toBe(false);
  }
}
