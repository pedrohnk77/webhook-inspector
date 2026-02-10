import { test, expect } from '@playwright/test';

test.describe('App Homepage', () => {
  test('should display "Testing Fixbot!" message on page load', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the page to load
    await page.waitForLoadState('networkidle');
    
    // Find the h1 heading
    const heading = page.locator('h1');
    
    // Verify it contains the correct text
    await expect(heading).toHaveText('Testing Fixbot!');
  });

  test('should not display the old "Hello" message (regression)', async ({ page }) => {
    await page.goto('/');
    
    await page.waitForLoadState('networkidle');
    
    // Verify "Hello" as standalone text is not present
    const helloText = page.locator('text=/^Hello$/');
    await expect(helloText).toHaveCount(0);
  });

  test('should have correct heading hierarchy', async ({ page }) => {
    await page.goto('/');
    
    await page.waitForLoadState('networkidle');
    
    // Verify h1 exists and is visible
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    await expect(h1).toHaveText('Testing Fixbot!');
  });

  test('should render message immediately without delay', async ({ page }) => {
    await page.goto('/');
    
    // Should see the message quickly (within 1 second)
    const heading = page.locator('h1:has-text("Testing Fixbot!")');
    await expect(heading).toBeVisible({ timeout: 1000 });
  });

  test('should maintain message on page interaction', async ({ page }) => {
    await page.goto('/');
    
    // Verify initial state
    const heading = page.locator('h1');
    await expect(heading).toHaveText('Testing Fixbot!');
    
    // Click on the page (simulate user interaction)
    await page.click('body');
    
    // Message should still be present
    await expect(heading).toHaveText('Testing Fixbot!');
  });
});
