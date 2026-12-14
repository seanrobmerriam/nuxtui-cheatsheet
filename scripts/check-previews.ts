import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import catalog from '../app/data/catalog.json' with { type: 'json' }

const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1340, height: 950 } })
  page.setDefaultTimeout(8000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(page.url() + ' ' + error.message))
  const url = process.env.PREVIEW_URL || 'http://localhost:3000/'
  page.on('response', (response) => {
    if (response.status() >= 400 && new URL(response.url()).origin === new URL(url).origin) {
      errors.push(response.status() + ' ' + response.url())
    }
  })
  await page.goto(url, { waitUntil: 'networkidle' })
  const preview = page.locator('#example')
  const click = (name: string) => page.getByRole('button', { name, exact: true }).first().click()
  async function select(label: string, name: string) {
    await page.locator('[aria-label="' + label + '"]:visible').first().click()
    await page.getByRole('option', { name, exact: true }).click()
  }

  async function checkSlot(slot: string, title: string) {
    const marker = preview.locator(`[data-example-slot="${slot}"]`).first()
    const label = marker.getByText(title, { exact: true })
    const syntax = marker.locator('code')
    assert.equal(await syntax.textContent(), `<template #${slot}>`)
    assert.ok((await label.boundingBox())!.y < (await syntax.boundingBox())!.y)
  }
  await checkSlot('top', 'Top Slot')
  const hero = await preview.locator(':scope > [data-orientation=vertical]').elementHandle()
  await select('orientation', 'horizontal')
  await preview.locator(':scope > [data-orientation=horizontal]').waitFor()
  assert.equal(await hero.evaluate(el => el.isConnected), false)
  await select('reverse', 'true')
  await select('Slots', 'Top Slot')
  await page.keyboard.press('Escape')
  await preview.locator('[data-example-slot=top]').waitFor({ state: 'detached' })
  await click('Reset')
  await preview.locator(':scope > [data-orientation=vertical] [data-example-slot=top]').waitFor()
  await click('Page')
  await checkSlot('left', 'Left Slot')
  await checkSlot('default', 'Default Slot')
  await checkSlot('right', 'Right Slot')
  await click('Section')
  await select('orientation', 'horizontal')
  await click('CTA')
  await select('variant', 'soft')
  const search = page.getByLabel('Find a component')
  await search.fill('Button')
  await click('Button')
  await select('color', 'error')
  await select('variant', 'outline')
  await preview.locator('button.text-error').waitFor()
  await search.fill('Modal')
  await click('Modal')
  await click('Open Modal')
  await page.getByRole('dialog').waitFor()
  await page.keyboard.press('Escape')
  await search.clear()

  // Skip menu transitions during the full catalog pass.
  await page.addStyleTag({ content: '[role="listbox"] { animation: none !important }' })
  for (const { slug, name, slots } of catalog) {
    await page.evaluate((hash) => {
      location.hash = hash
    }, slug)
    await page.getByRole('link', { name: 'U' + name, exact: true }).waitFor()
    await preview.locator(':scope > *').first().waitFor({ state: 'attached' })
    assert.doesNotMatch(await preview.innerText(), /could not render|^#[-\w]+$/m, name)
    for (const marker of await preview.locator('[data-example-slot]').all()) {
      const slot = await marker.getAttribute('data-example-slot')
      assert.equal(await marker.locator('code').textContent(), `<template #${slot}>`, name)
      assert.match(await marker.innerText(), / Slot\s*<template #/, name)
    }
    if (slots.length) {
      const picker = page.locator('[aria-label="Slots"][role="combobox"]')
      await picker.click()
      const options = page.locator('#' + await picker.getAttribute('aria-controls')).getByRole('option')
      await options.first().waitFor()
      const labels = await options.evaluateAll(items => items.map(item => [
        item.querySelector('[data-slot=itemLabel]')?.textContent,
        item.querySelector('code')?.textContent
      ]))
      assert.deepEqual(labels, slots.map((slot) => {
        const words = slot.split(/-|(?=[A-Z])/).map(word => word[0]!.toUpperCase() + word.slice(1))
        return [words.join(' ') + ' Slot', `<template #${slot}>`]
      }), name)
      await page.keyboard.press('Escape')
      await options.first().waitFor({ state: 'hidden' })
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await select('Component', 'Hero')
  await preview.locator('[data-example-slot=top]').waitFor()
  assert.ok(await page.evaluate(() => document.body.scrollWidth <= innerWidth))
  assert.deepEqual(errors, [])
  console.log('Checked ' + catalog.length + ' previews and desktop and mobile controls.')
} finally {
  await browser.close()
}
