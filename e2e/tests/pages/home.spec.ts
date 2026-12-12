import { expect, testResponsivePage } from '@/ecom-base/e2e/utils/responsive-page-tests';

testResponsivePage({
  name: 'home',
  url: '/',
  checks: async (page) => {
    await expect(page.getByRole('heading', { name: 'Featured Courses' })).toBeVisible();

    // The courses are fetched in the browser: the skeletons are replaced by the cards once they arrive. The grid and the
    // horizontal list are both in the page (one of them is hidden by the viewport), so only the visible cards count.
    const courseCards = page.locator('[data-testid^="card-product-"]:visible');
    await expect(courseCards.first(), 'The featured courses should be loaded').toBeVisible({ timeout: 30 * 1000 });
    expect(await courseCards.count()).toBeGreaterThan(0);

    // The images load lazily: scroll to each card, then wait until its image is really loaded, not only in the page.
    const cardCount = await courseCards.count();
    for (let index = 0; index < cardCount; index += 1) {
      const image = courseCards.nth(index).locator('img').first();
      // eslint-disable-next-line no-await-in-loop
      await image.scrollIntoViewIfNeeded();
      // eslint-disable-next-line no-await-in-loop
      await expect(image, `The image of the featured course #${index + 1} should be visible`).toBeVisible();
      // eslint-disable-next-line no-await-in-loop
      await expect.poll(
        () => image.evaluate((img) => (img as { complete: boolean; naturalWidth: number }).complete
          && (img as { naturalWidth: number }).naturalWidth > 0),
        { message: `The image of the featured course #${index + 1} should be loaded` },
      ).toBe(true);
    }

    await page.evaluate(() => (globalThis as { scrollTo: (x: number, y: number) => void }).scrollTo(0, 0));
  },
});
