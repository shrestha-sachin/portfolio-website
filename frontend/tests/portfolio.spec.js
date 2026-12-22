import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const chat = '**/api/chat'
const forms = '**/api/contact'

test.beforeEach(async ({ page }) => {
  // No outgoing messages, subscriptions or tracking in the browser suite.
  await page.route('**/*', (route) => {
    const { hostname } = new URL(route.request().url())
    return hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  await page.goto('/')
  await expect(page.locator('h1')).toBeVisible()
})

test('navigation, downloads, keyboard and theme preferences', async ({ page }) => {
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: /Download résumé/ }).click()
  const file = await download
  expect(file.suggestedFilename()).toMatch(/\.pdf$/)
  expect((await readFile(await file.path())).subarray(0, 5).toString()).toBe('%PDF-')
  await page.locator('.nav-actions button').click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.locator('.nav-actions button').click()
  expect(
    await page
      .locator('a[href^="#"]')
      .evaluateAll((links) =>
        links.filter((a) => !document.getElementById(a.hash.slice(1))).map((a) => a.href),
      ),
  ).toEqual([])
  await page.getByText('View projects').click()
  await expect(page.locator('#gallery h3')).toBeInViewport()
  await page.locator('nav a[href="#about"]').click()
  for (const id of ['education', 'skills']) {
    await page.locator('#' + id + ' summary').focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('#' + id)).toHaveAttribute('open', '')
  }
  await page.locator('nav a[href="#leadership"]').click()
  await expect(page.locator('#hackgb h3')).toBeInViewport()
  await expect(page.locator('.press a')).toHaveCount(2)
  await page.locator('.talk').click()
  await expect(page.locator('.contact-form')).toBeInViewport()
  await page.getByText('Back to top').click()
  await expect(page.locator('h1')).toBeInViewport()
  for (const detail of await page.locator('details').all()) {
    const state = await detail.evaluate((e) => e.open)
    await detail.locator('summary').click()
    expect(await detail.evaluate((e) => e.open)).toBe(!state)
  }
})

test('gallery filters, every modal, image loading and arrow keys', async ({ page }) => {
  const failures = []
  page.on('pageerror', (e) => failures.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) failures.push(r.url())
  })
  await page.route('https://www.youtube-nocookie.com/**', (r) =>
    r.fulfill({ contentType: 'text/html', body: '<p>Player</p>' }),
  )
  const modal = page.locator('dialog')
  for (const [name, count] of Object.entries({
    featured: 3,
    software: 14,
    hackathons: 5,
    design: 5,
    sketches: 5,
    videos: 3,
  })) {
    await page.locator('#' + name).click()
    await expect(page.locator('.project')).toHaveCount(count)
    await page.locator('.project').first().click()
    await expect(modal).toBeVisible()
    for (let i = 0; i < count; i++) {
      const title = await page.locator('.project strong').nth(i).innerText()
      await expect(modal.locator('h3')).toHaveText(title)
      if (await modal.locator('img').count()) {
        await modal.locator('img').evaluate((img) => img.decode())
        expect(await modal.locator('img').evaluate((img) => img.naturalWidth)).toBeGreaterThan(0)
      }
      if (name === 'videos') {
        await expect(modal.locator('iframe')).toHaveAttribute('src', /youtube-nocookie.com\/embed\/.+/)
        await expect(modal.getByText('Watch on YouTube')).toBeVisible()
      }
      expect(
        await modal
          .locator('a')
          .evaluateAll((links) =>
            links.every((a) => a.protocol === 'https:' || a.href.includes('/Resources/')),
          ),
      ).toBe(true)
      if (i === 0) await page.keyboard.press('ArrowRight')
      else await modal.getByRole('button', { name: 'Next project' }).click()
    }
    await page.keyboard.press('ArrowLeft')
    await expect(modal.locator('h3')).toHaveText(
      await page.locator('.project strong').last().innerText(),
    )
    await page.keyboard.press('Escape')
    await expect(modal).toHaveCount(0)
    await expect(page.locator('.project').first()).toBeFocused()
  }
  expect(failures).toEqual([])
})

test('mobile navigation, deep links and horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.keyboard.press('Escape')
  await expect(page.locator('nav')).toBeHidden()
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.locator('nav a[href="#projects"]').click()
  await expect(page.locator('nav')).toBeHidden()
  await expect(page.locator('#projects h2')).toBeInViewport()
  await page.goto('/#sketches')
  await expect(page.locator('#sketches')).toHaveAttribute('aria-pressed', 'true')
  await page.goto('/#awards')
  await page.reload()
  await expect(page.locator('#awards')).toHaveAttribute('open', '')
  await expect(page.locator('#awards summary')).toBeInViewport()
  await page.evaluate(() =>
    document.querySelectorAll('details').forEach((el) => {
      el.open = true
    }),
  )
  for (const width of [
    320, 360, 375, 390, 430, 599, 700, 701, 768, 820, 821, 940, 941, 1024, 1121, 1199, 1200, 1280, 1440, 1920,
  ]) {
    await page.setViewportSize({ width, height: 840 })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth), String(width)).toBe(width)
    const overlaps = await page.evaluate(() => {
      const nodes = [...document.querySelectorAll('header a,header button,.assistant')].filter(
        (el) => el.offsetWidth,
      )
      return nodes
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return nodes.some((other) => {
            const b = other.getBoundingClientRect()
            return (
              other !== el &&
              b.left < r.right - 1 &&
              b.right > r.left + 1 &&
              b.top < r.bottom &&
              b.bottom > r.top
            )
          })
        })
        .map((e) => e.outerHTML.slice(0, 50))
    })
    expect(overlaps, String(width)).toEqual([])
  }
})

test('contact is limited to the form and social profiles', async ({ page }) => {
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0)
  await expect(page.locator('#contact .socials a[aria-label="LinkedIn"]')).toBeVisible()
  await expect(page.locator('form[action*="@"]')).toHaveCount(0)
})

test('form validation, explicit delivery confirmation and errors', async ({ page }) => {

  let success = false
  let submissions = 0
  await page.route(forms, (r) => {
    if (r.request().method() === 'GET') return r.fulfill({ json: { ready: true, subject: true } })
    expect(r.request().postDataJSON()).toEqual({ name: 'Portfolio Test', email: 'reader@example.com', subject: 'Inquiry', message: 'Test message', website: '' })
    submissions++
    return r.fulfill({ json: { success } })
  })
  await page.reload()
  const form = page.locator('.contact-form')
  await expect(form.getByText('Send message')).toBeVisible()
  await form.locator('button').click()
  expect(submissions).toBe(0)
  await form.getByLabel('Name').fill('Portfolio Test')
  await form.getByLabel('Email').fill('reader@example.com')
  await form.getByLabel('Subject').fill('Inquiry')
  await form.getByLabel('Message').fill('   ')
  await form.locator('button').click()
  expect(submissions).toBe(0)
  await form.getByLabel('Message').fill('Test message')
  await form.locator('button').click()
  await expect(form.getByRole('status')).toContainText('could not be confirmed')
  await expect(form.getByLabel('Message')).toHaveValue('Test message')
  success = true
  await form.locator('button').click()
  await expect(form.getByRole('status')).toContainText('Message sent')
  await expect(form.getByLabel('Message')).toHaveValue('')
  expect(submissions).toBe(2)
})

test('the mobile launcher stays low and assistant replies render rich text safely', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  const launcher = page.getByRole('button', { name: 'Ask SacAI' })
  const button = await launcher.boundingBox()
  expect(button.y).toBeGreaterThan(590)
  expect(button.x + button.width).toBeLessThanOrEqual(375)
  await page.route(chat, route => route.fulfill({ json: {
    section: 'software',
    choices: [{ message: { content: '**Togress**\n\n- Pothole verification\n\n<script>bad()</script>' } }],
  } }))
  await launcher.click()
  const input = page.getByLabel('Question for SacAI')
  await input.fill('Show **examples**')
  await input.press('Enter')
  const reply = page.locator('.reply')
  await expect(page.locator('.chat-log .user')).toHaveText('Show **examples**')
  await expect(reply).not.toContainText('bad()')
  await expect(reply.locator('li').first()).toContainText('Pothole verification')
  await expect(reply.locator('strong').first()).toHaveText('Togress')
  await expect(reply.locator('a.inline-link')).toHaveAttribute('href', '#software')
  await expect(reply.locator('img, script')).toHaveCount(0)
  await expect(reply).not.toContainText('**')
})

test('chat replies, offline recovery, history and clear', async ({ page }) => {
  await page.route(chat, (r) =>
    r.fulfill({ json: { choices: [{ message: { content: 'Tiny Autograd' } }] } }),
  )
  const ask = page.getByRole('button', { name: 'Ask SacAI' })
  const paths = locator => locator.locator(':scope > svg path').evaluateAll(nodes => nodes.map(node => node.getAttribute('d')))
  const mark = await paths(ask)
  expect(mark).toHaveLength(3)
  expect(mark.slice(0, 2)).toEqual(await paths(page.locator('.wordmark')))
  await ask.click()
  expect(await paths(page.locator('.chat-header'))).toEqual(mark)
  await page.getByText('What did Sachin build?').click()
  await expect(page.locator('.chat-log')).toContainText('Tiny Autograd')
  await page.keyboard.press('Escape')
  await ask.click()
  await expect(page.locator('.chat-log')).toContainText('Tiny Autograd')
  await page.getByLabel('Clear chat').click()
  await expect(page.locator('.chat-log')).not.toContainText('Tiny Autograd')
  await page.route(chat, (r) => r.fulfill({ status: 503, json: {} }))
  const input = page.getByLabel('Question for SacAI')
  await input.fill('Tell me about HackGB')
  await input.press('Enter')
  await expect(page.locator('.chat-log')).toContainText('SacAI is unavailable')
})

test('SacAI directs visitors to Contact without revealing addresses', async ({ page }) => {
  let calls = 0
  await page.route(chat, route => { calls++; return route.fulfill({ json: { compose: true, choices: [{ message: { content: 'Review your email below.' } }] } }) })
  await page.getByRole('button', { name: 'Ask SacAI' }).click()
  const input = page.getByLabel('Question for SacAI')
  await input.fill('Can you email Sachin for me?')
  await input.press('Enter')
  let sent = 0
  await page.route(forms, route => {
    if (route.request().method() === 'GET') return route.fulfill({ json: { ready: true } })
    sent++
    expect(route.request().postDataJSON().message).toBe('Subject: Inquiry\n\nHello')
    return route.fulfill({ json: { success: true } })
  })
  const form = page.locator('.chat .contact-form')
  await form.getByLabel('Name').fill('Visitor')
  await form.getByLabel('Email').fill('visitor@example.com')
  await form.getByLabel('Subject').fill('Inquiry')
  await form.getByLabel('Message').fill('Hello')
  await form.getByText('Review email').click()
  expect(sent).toBe(0)
  await form.getByRole('button', { name: 'Send email' }).click()
  await expect(form.locator('.sent')).toContainText('Message sent')
  expect(sent).toBe(1)

  await expect(page.locator('.chat a[href^="mailto:"]')).toHaveCount(0)
  expect(calls).toBe(1)
})

test('automated accessibility checks in both themes, viewer and chat', async ({ page }) => {
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
  async function check() {
    const results = await page.evaluate(async () => {
      const result = await window.axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] })
      return result.violations.map((v) => [
        v.id,
        v.nodes.map((n) => [n.target, n.failureSummary]).slice(0, 3),
      ])
    })
    expect.soft(results).toEqual([])
  }
  await check()
  await page.locator('.nav-actions button').click()
  await check()
  await page.locator('.project').first().click()
  await check()
  await page.keyboard.press('Escape')
  await page.locator('.story-photo').first().click()
  await check()
  await page.keyboard.press('Escape')
  await page.locator('.assistant').click()
  await check()
})

test('mobile dialogs, résumé visibility and portrait layouts', async ({ page }) => {
  for (const [width, height] of [[320, 568], [375, 667], [393, 852], [768, 1024], [844, 390]]) {
    await page.setViewportSize({ width, height })
    await page.evaluate(() => document.fonts.ready)
    const hero = await page.locator('#home').boundingBox()
    const about = page.locator('#about .bio img')
    await expect(about).toHaveCSS('object-position', width <= 820 ? '50% 61%' : '50% 78%')
    const buttons = await page.locator('#home .actions').boundingBox()
    const links = await page.locator('.hero-links').boundingBox()
    expect(buttons.y + buttons.height).toBeLessThan(links.y)
    expect(buttons.x + buttons.width).toBeLessThanOrEqual(hero.width)
    await page.locator('.assistant').click()
    await expect(page.locator('.composer input')).toBeInViewport()
    await page.getByLabel('Close', { exact: true }).click()
    await page.locator('.project').first().click()
    await expect(page.locator('.viewer-nav')).toBeInViewport()
    await page.getByLabel('Close', { exact: true }).click()
    await page.locator('.wordmark').click()
    await expect(page.locator('h1')).toBeInViewport()
  }
})

test('the homepage blends the full marina photo at its outer edges in both themes', async ({ page }) => {
  const hero = page.locator('#home')
  for (const theme of ['dark', 'light']) {
    await expect(page.locator('html')).toHaveCSS('color-scheme', theme)
    await expect(hero.locator('h1')).toHaveText('Sachin Shrestha.')
    await expect(hero.locator('.role')).toHaveText('Software Developer · AI & Data Engineer')
    await expect(hero.locator('img')).toHaveCount(1)
    const photo = hero.locator('.scenery img')
    await expect(photo).toHaveAttribute('src', './Resources/Images/Stories/sachin-marina.webp')
    await photo.evaluate(image => image.decode())
    await expect(photo).toHaveCSS('filter', 'none')
    await expect(photo).toHaveCSS('mask-image', 'none')
    const frame = hero.locator('.scenery')
    await expect(frame).toHaveCSS('mask-image', /url\(/)
    const shading = await frame.evaluate(element => {
      const style = getComputedStyle(element, '::after')
      return { opacity: style.opacity, gradient: style.backgroundImage }
    })
    expect(shading.gradient).toContain('linear-gradient')
    expect(shading.opacity).toBe(theme === 'dark' ? '1' : '0.28')
    await expect(hero.locator('button')).toHaveCount(0)
    await page.locator('.nav-actions button').click()
  }
  expect(await page.evaluate(() => performance.getEntriesByType('resource')
    .some(entry => /annapurna|golden-gate|sunrise/.test(entry.name)))).toBe(false)
})

test('published research, citation, gallery shortcut and software link', async ({ page, context }) => {
  const url = 'https://ieeexplore.ieee.org/document/11635057'
  const doi = '10.1109/ICHI69079.2026.00248'
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('link', { name: 'Research & Projects' }).click()
  const research = page.getByRole('region', { name: 'Research publications' })
  await expect(research).toBeInViewport()
  await expect(research.locator('article')).toHaveCount(1)
  await expect(research.locator('.byline strong')).toHaveText('Sachin Shrestha')
  await expect(research.getByRole('link', { name: /IEEE Xplore/ })).toHaveAttribute('href', url)
  await expect(research.locator('.doi')).toHaveAttribute('href', 'https://doi.org/' + doi)
  const data = JSON.parse(await research.locator('script').textContent())
  expect(data.author).toHaveLength(8)
  expect(data.author[2].name).toBe('Sachin Shrestha')
  await research.getByText('Copy citation').click()
  const citation = await page.evaluate(() => navigator.clipboard.readText())
  expect(citation).toContain(data.author.map(a => a.name).join(', '))
  expect(citation).toContain('FedHemo')
  expect(citation).toContain('pp. 1539–1547')
  expect(citation).toContain(doi)
  await page.getByText('Browse projects').click()
  await expect(page.locator('#gallery')).toBeInViewport()
  await page.locator('#software').click()
  await page.locator('.project').filter({ hasText: 'FedHemo' }).click()
  await expect(page.getByRole('link', { name: 'Read the paper' })).toHaveAttribute('href', url)
})

test('mobile publication deep link and manual citation fallback', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/#research')
  await page.reload()
  await expect(page.locator('#fedhemo')).toBeInViewport()
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.getByText('Copy citation').click()
  await expect(page.locator('.manual-citation textarea')).toHaveValue(/FedHemo.*10.1109\/ICHI69079/)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toEqual(360)
})

test('home highlights reach the correct work and recognition', async ({ page }) => {
  const highlights = page.getByRole('region', { name: 'Highlights' })
  await expect(highlights.getByRole('link')).toHaveCount(3)
  await page.locator('#togress summary').click()
  await expect(page.locator('#togress')).not.toHaveAttribute('open', '')
  await highlights.getByRole('link', { name: /Togress/ }).click()
  await expect(page.locator('#togress')).toHaveAttribute('open', '')
  await expect(page.locator('#togress .job-award')).toBeInViewport()
  await expect(page.locator('#togress summary')).toContainText('Co-founder')
  await expect(page.locator('#togress a')).toHaveAttribute('href', 'https://togress.com/')
  await expect(page.locator('#togress')).toContainText('2nd place at WiSys Innovation On-Ramp')
  await page.locator('#awards summary').click()
  await expect(page.locator('#awards li').filter({ hasText: 'WiSys Innovation On-Ramp' }))
    .toContainText('2nd place · Togress')
  await highlights.getByRole('link', { name: /FedHemo/ }).click()
  await expect(page.locator('#fedhemo')).toBeInViewport()
  await highlights.getByRole('link', { name: /HackGB/ }).click()
  await expect(page.locator('#hackgb h3')).toBeInViewport()
})

test('the portrait and all three highlights fit the first screen with clear actions', async ({ page }) => {
  for (const [width, height] of [
    [320, 568], [375, 667], [390, 844], [430, 932], [768, 1024], [860, 980],
    [568, 320], [844, 390], [861, 600], [1024, 768], [1440, 900], [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height })
    await page.evaluate(() => document.fonts.ready)
    const metrics = await page.evaluate(() => {
      const name = document.querySelector('h1')
      const box = name.getBoundingClientRect()
      const photo = document.querySelector('.scenery img').getBoundingClientRect()
      const intro = document.querySelector('.hero-text').getBoundingClientRect()
      const highlights = [...document.querySelectorAll('#home .highlights a')]
        .map(link => link.getBoundingClientRect())
      // The face spans roughly the middle third of the original marina photo.
      const faceTop = photo.top + photo.height * .36
      const faceLeft = photo.left + photo.width * .36
      const assistant = document.querySelector('.assistant').getBoundingClientRect()
      const covered = [...document.querySelectorAll('header a, header button, #home a, #home button')]
        .filter((el) => {
          const rect = el.getBoundingClientRect()
          return rect.width && rect.height && rect.left < assistant.right &&
            rect.right > assistant.left && rect.top < assistant.bottom && rect.bottom > assistant.top
        }).map(el => el.textContent)
      return {
        size: parseFloat(getComputedStyle(name).fontSize),
        lines: Math.round(box.height / parseFloat(getComputedStyle(name).lineHeight)),
        faceClear: (innerHeight >= innerWidth ? photo.bottom <= intro.top + 1 : faceLeft > intro.right) &&
          faceTop > document.querySelector('header').getBoundingClientRect().bottom &&
          photo.top + photo.height * .63 < innerHeight,
        covered,
        visibleLinks: highlights.filter(rect => rect.width > 0 && rect.height >= 44 &&
          rect.left >= 0 && rect.right <= innerWidth && rect.top >= photo.bottom &&
          rect.bottom <= innerHeight).length,
      }
    })
    expect(metrics.lines, String(width)).toBe(1)
    expect(metrics.faceClear, String(width)).toBe(true)
    expect(metrics.visibleLinks, String(width)).toBe(3)
    expect(metrics.size, String(width)).toBeLessThanOrEqual(width <= 430 ? 43 : 66)
    expect(metrics.covered, String(width)).toEqual([])
  }
})

test('updated résumé, poster and final forecasting report are real, reachable PDFs', async ({ page }) => {
  const poster = 'Research/Pothole-Detection-Poster.pdf'
  const report = 'Research/Smart_Home_Electricity_Forecast_Final_Report.pdf'
  const resume = 'Resume/Resume_Sachin_AI.pdf'
  for (const [selector, path] of [
    ['#home a[download]', resume],
    ['#poster .button.secondary', poster],
    ['#poster .button.primary', 'Research/Capstone_Final_Report.pdf'],
    ['#forecasting a', report],
  ]) {
    const link = page.locator(selector)
    await expect(link).toHaveAttribute('href', './Resources/' + path)
    const pdf = await page.request.get(await link.evaluate(el => el.href))
    expect(pdf.status()).toBe(200)
    expect(pdf.headers()['content-type']).toContain('application/pdf')
    const content = await pdf.body()
    expect(content.subarray(0, 5).toString()).toBe('%PDF-')
    expect(content.equals(await readFile('../Resources/' + path))).toBe(true)
  }
  await page.goto('/#poster')
  await expect(page.locator('#poster-title')).toBeInViewport()
  await expect(page.locator('#poster .byline')).toContainText('Sachin Shrestha, Iftekhar Anam, Nafi Us Sabbir Sabith')
  await expect(page.locator('.poster-preview')).toHaveAttribute('href', './Resources/' + poster)
  await page.locator('.poster-preview img').evaluate(el => el.decode())
  await expect(page.locator('#ubifacetemp')).toContainText('simulated estimates')
  await expect(page.locator('#ubifacetemp a[href*="github.com"]')).toHaveCount(0)
  await expect(page.locator('#forecasting')).toContainText('41.48 Wh')
  await expect(page.locator('#forecasting')).toContainText('79.71 Wh')
  await expect(page.locator('#forecasting a')).toContainText('Read final report (PDF)')
  await page.locator('.project').filter({ hasText: 'Pothole verification' }).click()
  await expect(page.locator('dialog a').filter({ hasText: 'View poster' }))
    .toHaveAttribute('href', './Resources/' + poster)
})

test('mobile research links follow the service response', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.route(chat, route => route.fulfill({ status: 503, json: {} }))
  for (const [question, target, summary] of [
    ['What is Anvaya?', 'anvaya', 'co-mentored six students'],
    ['What is Togress?', 'togress', 'WiSys Innovation On-Ramp'],
    ['What is UbiFaceTemp?', 'ubifacetemp', 'simulated'],
    ['Pothole research poster', 'poster', 'pothole detections'],
    ['Tell me about the smart home research', 'forecasting', 'Ridge regression'],
  ]) {
    await page.route(chat, r => r.fulfill({ json: { section: target, choices: [{ message: { content: summary } }] } }))
    await page.locator('.assistant').click()
    const input = page.getByLabel('Question for SacAI')
    await input.fill(question)
    await input.press('Enter')
    const answer = page.locator('.chat-log .reply').last()
    await expect(answer).toContainText(summary)
    await answer.locator('a.inline-link').click()
    await expect(page).toHaveURL(new RegExp('#' + target + '$'))
    await expect(page.locator('#' + target)).toBeInViewport()
  }
})


test('each event and award photo opens from its own entry', async ({ page }) => {
  const entries = [
    ['#hackgb', 'hackgb-organizers'],
    ['#hackgb', 'hackgb-participants'],
    ['#gdg', 'google-io'],
    ['#nsa', 'dashain'],
    ['#awards li', 'aitp', 'Sherry Anklam Memorial Award'],
    ['#awards li', 'gdg-award', 'Rising New Organization of the Year'],
  ]
  await page.locator('#awards summary').click()
  await expect(page.locator('.story-photo')).toHaveCount(entries.length)
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 670 })
    for (const [selector, file, title] of entries) {
      const entry = page.locator(selector).filter({ hasText: title })
      const src = './Resources/Images/Stories/' + file + '.jpg'
      const button = entry.locator('.story-photo').filter({ has: page.locator('img[src="' + src + '"]') })
      await button.click()
      const dialog = page.getByRole('dialog')
      await expect(dialog.locator('img')).toHaveAttribute('src', src)
      await dialog.locator('img').evaluate(image => image.decode())
      await expect(dialog.getByRole('button')).toHaveCount(1)
      const close = dialog.getByLabel('Close')
      await expect(close).toBeInViewport()
      if (width === 1280) await page.keyboard.press('Escape')
      else await close.click()
      await expect(dialog).toHaveCount(0)
      await expect(button).toBeFocused()
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
})

test('original project covers and football sketch credits', async ({ page }) => {
  await page.locator('#software').click()
  await expect(page.locator('.project .type-cover')).toHaveCount(14)
  await page.locator('#hackathons').click()
  for (const name of ['Official website — HackGB 2026', 'XChange — HackPrinceton',
    'CampusCoin — HackIllinois', 'PulseForge — NexHacks', 'PRAVAH — CIQ Local AI Hackathon']) {
    await expect(page.locator('.project strong').filter({ hasText: name })).toHaveCount(1)
  }
  await page.locator('#sketches').click()
  for (const [player, file] of [['Neymar Jr.', 4], ['Lionel Messi', 5]]) {
    await page.getByRole('button', { name: new RegExp(player) }).click()
    await expect(page.locator('.viewer img')).toHaveAttribute('src', './Resources/Images/Previews/art-' + file + '.webp')
    await expect(page.getByText('Full resolution')).toHaveAttribute('href', './Resources/Images/Projects/Arts/art-' + file + '.png')
    await expect(page.locator('.viewer img')).toHaveAttribute('alt', player)
    await page.keyboard.press('Escape')
  }
})

test('homepage motion follows the device preference', async ({ page }) => {
  const title = page.locator('#intro')
  await expect(title).toHaveCSS('animation-name', 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(title).toHaveCSS('animation-name', 'enter')
  await expect(page.locator('.scenery')).toHaveCSS('animation-name', 'portrait-in')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.scenery')).toHaveCSS('animation-name', 'none')
  await expect(title).toHaveCSS('animation-name', 'none')
})

test('video thumbnails match each player and load locally before playback', async ({ page }) => {
  const ids = ['Ezjd3myC9ZA', '59qX-nbr_sg', 'Ho4NSggbu6E']
  await page.goto('/#videos')
  await expect(page.locator('.video-cover img')).toHaveCount(ids.length)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.route('https://www.youtube-nocookie.com/**', route =>
    route.fulfill({ contentType: 'text/html', body: 'Player' }))
  for (const [i, id] of ids.entries()) {
    const card = page.locator('.project').nth(i)
    const image = card.locator('img')
    await expect(image).toHaveAttribute('src', './Resources/Images/Previews/' + id + '.jpg')
    await image.scrollIntoViewIfNeeded()
    expect(await image.evaluate(async img => {
      await img.decode()
      return [img.naturalWidth, img.naturalHeight]
    })).toEqual([1280, 720])
    await card.click()
    await expect(page.locator('dialog iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/' + id)
    await page.keyboard.press('Escape')
  }
})

test('campus links open the correct organizations in new tabs', async ({ page }) => {
  for (const [section, label, url] of [
    ['gdg', 'gdg.uwgb.edu', 'https://gdg.uwgb.edu/'],
    ['gdg', 'GDG on LinkedIn', 'https://www.linkedin.com/company/gdg-uwgb/'],
    ['gdg', 'My Google I/O post', 'https://www.linkedin.com/feed/update/urn:li:activity:7464066009096761344/'],
    ['nsa', 'NSA on Instagram', 'https://www.instagram.com/nsauwgb/'],
  ]) {
    const link = page.locator('#' + section).getByRole('link', { name: label })
    await expect(link).toHaveAttribute('href', url)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})


test('Anvaya links to the marketplace from software and the Uunchai mentorship', async ({ page }) => {
  const url = 'https://anvayanepal.com/'
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/#software')
  await page.locator('.project').filter({ hasText: 'Anvaya' }).click()
  const viewer = page.getByRole('dialog')
  await expect(viewer).toContainText('co-mentored')
  const visit = viewer.getByRole('link', { name: 'Visit Anvaya' })
  await expect(visit).toHaveAttribute('href', url)
  await expect(visit).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Escape')
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/#anvaya')
  const entry = page.locator('#anvaya')
  await expect(entry).toHaveAttribute('open', '')
  await expect(entry.getByRole('link', { name: 'Visit Anvaya' })).toHaveAttribute('href', url)
  await expect(entry.getByRole('link', { name: 'About Uunchai' })).toHaveAttribute('href', 'https://uunchai.org/')
})

test('search and social metadata identify the same homepage and author', async ({ page }) => {
  const url = 'https://sachinshrestha.com/'
  const name = 'Sachin Shrestha'
  const title = 'Sachin Shrestha | Software Developer & AI Engineer'
  await expect(page).toHaveTitle(title)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', url)
  await expect(page.locator('[property="og:url"]')).toHaveAttribute('content', url)
  await expect(page.locator('[property="og:site_name"]')).toHaveAttribute('content', name)
  const description = await page.locator('meta[name="description"]').getAttribute('content')
  expect(description).toContain('Togress')
  expect(description).toContain('HackGB')
  for (const [attr, key] of [['property', 'og'], ['name', 'twitter']]) {
    await expect(page.locator(`meta[${attr}="${key}:title"]`)).toHaveAttribute('content', title)
    await expect(page.locator(`meta[${attr}="${key}:description"]`)).toHaveAttribute('content', description)
  }
  const items = await page.locator('head script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent)))
  const sites = items.filter(item => item['@type'] === 'WebSite')
  expect(sites).toHaveLength(1)
  const person = items.find(item => item['@type'] === 'Person')
  expect(person).toMatchObject({ name, url, description, '@id': url + '#person' })
  expect(sites[0]).toMatchObject({ name, url, publisher: { '@id': person['@id'] } })
})
