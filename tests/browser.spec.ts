import { test, expect } from '@playwright/test'

test('begin, pause, resume, return and restart', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Story Mode' })).toHaveAttribute(
    'href',
    'https://i-am-jyotirmaya.github.io/the-last-mercy/part-one/',
  )
  await page.getByRole('button', { name: 'Controls' }).click()
  await expect(page.getByText('Mouse / Arrows')).toBeVisible()
  await page.getByText('Back', { exact: true }).click()
  await page.getByRole('button', { name: 'Play Demo' }).click()
  await expect(page.locator('#objective')).toHaveText('Clear the causeway')
  await page.keyboard.press('p')
  await expect(page.getByText('Paused')).toBeVisible()
  await page.getByText('Resume').click()
  await expect(page.locator('#hud')).toBeVisible()
  await page.keyboard.press('p')
  await page.getByText('Return to title').click()
  await page.getByRole('button', { name: 'Play Demo' }).click()
  await expect(page.locator('#health strong')).toHaveText('100')
  expect(errors).toEqual([])
})

test.describe('touch', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  test('rotate, move and turn while holding fire', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/')
    await expect(page.locator('#rotate')).toBeVisible()
    await page.setViewportSize({ width: 844, height: 390 })
    await expect(page.locator('#rotate')).toBeHidden()
    if (await page.locator('input').isVisible()) await page.locator('input').uncheck()
    await page.getByRole('button', { name: 'Play Demo' }).tap()
    await expect(page.locator('#reticle')).toHaveClass(/target/)
    const session = await page.context().newCDPSession(page)
    const points = await Promise.all(
      ['stick', 'fire'].map(async (id, index) => {
        const rect = (await page.locator('#' + id).boundingBox())!
        return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, id: index + 1 }
      }),
    )
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
    points[0].y -= 32
    points[1].x -= 170
    await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: points })
    await expect(page.locator('#reticle')).not.toHaveClass(/target/)
    await expect(page.locator('#stick span')).not.toHaveCSS('transform', 'none')
    await expect(page.locator('#flash')).not.toHaveCSS('opacity', '0')
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(page.locator('#stick span')).toHaveCSS('transform', 'none')
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(page.getByText('Paused')).toBeVisible()
    expect(errors).toEqual([])
  })
})

test('music advances, mutes and pauses, and fullscreen toggles', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Play Demo' }).click()
  const track = page.locator('audio')
  await expect
    .poll(() => track.evaluate((a) => (a as HTMLAudioElement).currentTime))
    .toBeGreaterThan(0.15)
  await page.keyboard.press('m')
  await expect(track).toHaveJSProperty('muted', true)
  await page.keyboard.press('p')
  await expect(track).toHaveJSProperty('paused', true)
  await page.locator('#fullscreen').click()
  await expect(page.locator('#fullscreen')).toHaveAttribute('aria-pressed', 'false')
  await page.locator('#fullscreen').click()
  await expect(page.locator('#fullscreen')).toHaveAttribute('aria-pressed', 'true')
  await page.getByText('Resume').click()
  await expect(track).toHaveJSProperty('paused', false)
})
