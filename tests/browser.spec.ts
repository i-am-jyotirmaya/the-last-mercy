import { test, expect } from '@playwright/test'
import { Game } from '../src/game'
import { capture } from '../src/snapshot'
import { verdicts } from '../src/census'

test('begin, pause, resume, return and restart', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await page.getByRole('button', { name: 'Controls' }).click()
  await expect(page.getByText('Mouse / Arrows')).toBeVisible()
  await page.getByText('Back', { exact: true }).click()
  await page.getByRole('button', { name: 'Begin descent' }).click()
  await page.locator('#skip').click()
  await expect(page.locator('#objective')).toHaveText('Clear the causeway')
  await page.keyboard.press('p')
  await expect(page.getByText('Paused')).toBeVisible()
  await page.getByText('Resume').click()
  await expect(page.locator('#hud')).toBeVisible()
  await page.keyboard.press('p')
  await page.getByText('Return to title').click()
  await page.reload()
  await page.getByRole('button', { name: 'Continue' }).click()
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
    await page.getByRole('button', { name: 'Begin descent' }).tap()
    await expect(page.locator('#caption')).toContainText('Hallow')
    await page.locator('#skip').tap()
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
  await page.getByRole('button', { name: 'Begin descent' }).click()
  await page.locator('#skip').click()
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

for (const verdict of ['keep', 'release'] as const) {
  test('resume at the altar and save the ' + verdict + ' ending', async ({ page }) => {
    const game = new Game(() => {})
    game.phase = 'choice'
    game.records = [1, 0]
    game.gateLift = 1
    game.player.set(0, 44)
    const current = capture(game)
    const key = 'the-last-mercy:census:v1'
    await page.goto('/')
    await page.evaluate(
      ({ key, current }) => {
        localStorage.setItem(
          key,
          JSON.stringify({ version: 1, updatedAt: Date.now(), current, checkpoint: current }),
        )
      },
      { key, current },
    )
    await page.reload()
    await page.getByRole('button', { name: 'Continue', exact: true }).click()
    await expect(page.locator('#release')).toBeVisible()
    await page.locator(verdict === 'keep' ? '#continue' : '#release').click()
    await expect(page.locator('#story')).toHaveText(verdicts[verdict])
    await expect(page.locator('#kicker')).toHaveText('Part One complete')
    await page.reload()
    await expect(page.locator('#start')).toHaveText('Play again')
    expect(
      await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).current.verdict, key),
    ).toBe(verdict)
  })
}

test('shattering a vat exposes the skull behind it and leaves persistent damage', async ({
  page,
}) => {
  const game = new Game(() => {})
  game.yaw = Math.atan2(3.42, 4.9)
  const current = capture(game)
  const key = 'the-last-mercy:census:v1'
  await page.goto('/')
  await page.evaluate(
    ({ key, current }) =>
      localStorage.setItem(
        key,
        JSON.stringify({ version: 1, updatedAt: 1, current, checkpoint: current }),
      ),
    { key, current },
  )
  await page.reload()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.keyboard.down('Space')
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const flash = document.querySelector<HTMLElement>('#flash')!
        let count = 0,
          bright = false
        const observer = new MutationObserver(() => {
          const fired = Number(flash.style.opacity) > 0.36
          if (fired && !bright && ++count === 3) {
            observer.disconnect()
            resolve()
          }
          bright = fired
        })
        observer.observe(flash, { attributes: true, attributeFilter: ['style'] })
      }),
  )
  await page.keyboard.up('Space')
  await page.keyboard.press('p')
  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).current, key)
  expect(saved.broken).toEqual([6, 1])
  expect(saved.cells.length).toBeGreaterThan(0)
  expect(saved.scars.map((s: { cell: number }) => s.cell)).toContain(6)
  await page.reload()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await page.keyboard.press('p')
  expect(
    await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).current.broken, key),
  ).toEqual([6, 1])
})

test('the prologue pauses, resumes and skips without advancing combat', async ({ page }) => {
  await page.goto('/')
  await page.locator('#start').click()
  await expect(page.locator('#filmLabel')).toContainText('Prologue')
  await page.keyboard.press('p')
  await expect(page.locator('#dialog h2')).toHaveText('Paused')
  await page.locator('#continue').click()
  await expect(page.locator('#film')).toBeVisible()
  await page.keyboard.press('Space')
  await expect(page.locator('#hud')).toBeVisible()
  await expect(page.locator('#health strong')).toHaveText('100')
})

test('entering reclamation plays the Custodian reveal only on first entry', async ({ page }) => {
  const game = new Game(() => {})
  game.phase = 'cross'
  game.enemies.forEach((e) => (e.health = 0))
  game.records = [0, 1]
  game.gateLift = 1
  game.player.y = 24.1
  const current = capture(game)
  await page.goto('/')
  await page.evaluate(
    (current) =>
      localStorage.setItem(
        'the-last-mercy:census:v1',
        JSON.stringify({ version: 1, updatedAt: 10, current, checkpoint: current }),
      ),
    current,
  )
  await page.reload()
  await page.locator('#start').click()
  await expect(page.locator('#filmLabel')).toContainText('Custodian')
  await page.locator('#skip').click()
  await expect(page.locator('#boss')).toBeVisible()
  await page.reload()
  await page.locator('#start').click()
  await expect(page.locator('#boss')).toBeVisible()
  await expect(page.locator('#film')).toBeHidden()
})

test('replaying the opening leaves an existing save intact', async ({ page }) => {
  await page.goto('/')
  await page.locator('#start').click()
  await page.locator('#skip').click()
  await page.keyboard.press('p')
  await page.locator('#home').click()
  const read = () => page.evaluate(() => localStorage.getItem('the-last-mercy:census:v1'))
  const before = await read()
  await page.locator('#replay').click()
  await page.keyboard.press('p')
  await page.locator('#continue').click()
  await page.locator('#skip').click()
  await expect(page.locator('#start')).toHaveText('Continue')
  expect(await read()).toEqual(before)
})
