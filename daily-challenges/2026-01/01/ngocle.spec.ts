import { test, expect } from '@playwright/test'

test("expect.poll", async ({ page }) => {

  await expect.poll(
    async () => {
            await page.goto("https://material.playwrightvn.com/019-enable-form.html");
            return page.locator("//span[@id='inputDelay']").textContent();
    },
    {
            timeout: 10_000,
            intervals: [2_000]
    }
  ).toBe("7");
});
