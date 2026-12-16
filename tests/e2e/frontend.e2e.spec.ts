import { expect, test } from '@playwright/test'

test.describe('Frontend', () => {
  test('renders home page and navigates to articles index', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page).toHaveTitle(/iYapi/)

    const articlesLink = page.getByRole('link', { name: /View all/i })
    await articlesLink.click()

    await expect(page).toHaveURL(/\/articles$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Articles' })).toBeVisible()
  })

  test('renders not found view for unknown article slug', async ({ page }) => {
    const response = await page.goto('http://localhost:3000/articles/non-existent-article-slug')

    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { level: 1, name: 'Article not found' })).toBeVisible()
  })
})
