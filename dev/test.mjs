import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {createRequire} from 'node:module'
const {BASE_URL: base, ADMIN_TOKEN: owner, LNBITS_CORE_PATH: core} = process.env
assert.ok(base.startsWith('http://127.0.0.1:'))
async function http(path, method = 'GET', body, token = owner, key = null) {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? {Authorization: 'Bearer ' + token} : {}),
      ...(key ? {'X-Api-Key': key} : {})
    },
    body: JSON.stringify(body)
  })
  assert.ok(res.ok, method + ' ' + path + ' ' + res.status)
  return res.json()
}
const endpoint = '/api/v1/ext/timeslots'
async function call(path, method, body, token, ok = true) {
  const res = await http(endpoint + path, method, body, token)
  assert.equal(res.ok, ok, path + ': ' + (res.error || 'invalid response'))
  return res.data
}
const password = randomUUID()
await http('/users/api/v1/user', 'POST', {
  username: 'booking_guest',
  password,
  password_repeat: password
})
const {access_token: visitor} = await http(
  '/api/v1/auth',
  'POST',
  {username: 'booking_guest', password},
  null
)
await http('/api/v1/extension/timeslots/enable', 'PUT', undefined, visitor)
const guestWallet = (await http('/api/v1/auth', 'GET', undefined, visitor))
  .wallets[0]
await http('/users/api/v1/balance', 'PUT', {id: guestWallet.id, amount: 5000})
const pay = bolt11 =>
  http(
    '/api/v1/payments',
    'POST',
    {out: true, bolt11},
    null,
    guestWallet.adminkey
  )
const options = await call('/options')
assert.ok(options.currencies.includes('USD'))
const defaults = {
  wallet: options.wallets[0].value,
  name: 'Consultations',
  start_day: 0,
  end_day: 6,
  start_time: '09:00',
  end_time: '11:00',
  amount: 150,
  currency: 'sat'
}
await call('/schedule', 'POST', defaults, visitor, false)
const schedule = (await call('/schedule', 'POST', defaults)).id
assert.deepEqual(await call('/schedule', 'GET', undefined, visitor), [])
await call('/schedule/' + schedule, 'DELETE', undefined, visitor, false)
await call('/schedule/' + schedule, 'PUT', {...defaults, amount: 200})
const info = await call('/schedule/' + schedule, 'GET', undefined, null)
assert.equal(info.amount, 200)
assert.ok(!('wallet' in info))
assert.ok(!(await fetch(base + endpoint + '/appointment')).ok)
const day = delta =>
  new Date(Date.now() + 86400000 * delta)
    .toISOString()
    .slice(0, 10)
    .replaceAll('-', '/')
const date = day(5)
const block = await call('/unavailable', 'POST', {schedule, start_time: date})
const data = {
  schedule,
  name: 'Synthetic visitor',
  email: 'visitor@example.invalid',
  info: 'Confidential meeting',
  start_time: date + ' 09:00',
  end_time: date + ' 09:30'
}
await call('/appointment', 'POST', data, null, false)
await call('/unavailable/' + schedule + '/' + block.id, 'DELETE')
const results = await Promise.all(
  [0, 1].map(() => http(endpoint + '/appointment', 'POST', data, null))
)
assert.equal(
  results.filter(r => r.ok).length,
  1,
  results.map(r => r.error).join(',')
)
const inv = results.find(r => r.ok).data
const status = () =>
  call(
    '/appointment/' + schedule + '/' + inv.payment_hash,
    'GET',
    undefined,
    null
  )
assert.deepEqual(await status(), {paid: false})
assert.deepEqual(
  await call('/appointment/' + schedule, 'GET', undefined, null),
  [{start_time: data.start_time, end_time: data.end_time}]
)
await pay(inv.payment_request)
assert.deepEqual(await status(), {paid: true})
assert.deepEqual(await status(), {paid: true})
assert.equal((await call('/appointment'))[0].email, data.email)
assert.deepEqual(await call('/appointment', 'GET', undefined, visitor), [])
assert.equal(
  (await call('/appointment/purge/' + schedule, 'GET', undefined, null)).purged,
  0
)
console.log(
  'PASS schedule isolation, dates off, double booking, FakeWallet settlement, public projections'
)

const {chromium} = createRequire(core + '/package.json')('playwright')
const browser = await chromium.launch()
const original = Boolean(process.env.LNCALENDAR_SOURCE)
const [adminWallet] = (await http('/api/v1/auth')).wallets
const example = {...defaults, amount: 200}
const legacySchedule = original
  ? await http(
      '/lncalendar/api/v1/schedule',
      'POST',
      example,
      null,
      adminWallet.adminkey
    )
  : null
await call('/schedule/' + schedule, 'DELETE')
try {
  for (const [width, height, dark] of [
    [1440, 960, false],
    [390, 844, true]
  ]) {
    const shared = await call('/schedule', 'POST', example)
    for (const legacy of original ? [true, false] : [false]) {
      const context = await browser.newContext({
        viewport: {width, height},
        timezoneId: 'UTC'
      })
      const errors = []
      const page = await context.newPage()
      page.setDefaultTimeout(12000)
      page.on('pageerror', err => errors.push(err.message))
      page.on('console', m => {
        if (m.type() === 'error' || /content security policy/i.test(m.text()))
          errors.push(m.location().url + ' ' + m.text())
      })
      await page.addInitScript(() => {
        if (window === window.top && location.protocol === 'http:')
          localStorage.setItem('lnbits.disclaimerShown', 'true')
      })
      await context.addCookies([
        {name: 'cookie_access_token', value: owner, url: base},
        {name: 'is_lnbits_user_authorized', value: 'true', url: base}
      ])
      const prefix = legacy ? '/lncalendar/' : '/ext/timeslots'
      const name = (legacy ? 'original' : 'timeslots') + '-' + width
      try {
        await page.goto(base + prefix + '?dark=' + dark)
        const ui = legacy
          ? page
          : page.frameLocator('iframe.wasm-extension-frame')
        await ui.getByText('Consultations', {exact: true}).first().waitFor()
        await ui
          .locator(dark ? 'body.body--dark' : 'body.body--light')
          .waitFor()
        await page.screenshot({path: 'dist/' + name + '-admin.png'})
        await ui
          .getByRole('button', {name: 'New schedule', exact: true})
          .click()
        await ui.getByText('Weekday start *', {exact: true}).first().waitFor()
        await page.waitForTimeout(400)
        await page.screenshot({path: 'dist/' + name + '-form.png'})
        await ui
          .getByRole('button', {name: 'Cancel', exact: true})
          .first()
          .click()
        if (!legacy) {
          await ui.getByText('edit', {exact: true}).first().click()
          const input = ui.locator('input[type="number"]').first()
          await input.fill('200')
          await ui.getByRole('button', {name: 'Update schedule'}).click()
          await ui.getByText('Schedule Updated').waitFor()
        }
        await page.goto('about:blank')
        await context.clearCookies()
        await page.goto(
          base +
            (legacy ? prefix + legacySchedule.id : prefix + '/' + shared.id) +
            '?dark=' +
            dark
        )
        await ui.getByText('Select date', {exact: true}).waitFor()
        await ui
          .locator('input[type="text"], input[type="name"]')
          .first()
          .fill('Alex')
        await ui.locator('input[type="email"]').fill('alex@example.invalid')
        await ui.locator('textarea').first().fill('Planning call')
        await page.waitForTimeout(400)
        await page.screenshot({
          path: 'dist/' + name + '-public.png',
          fullPage: true
        })
        if (!legacy) {
          for (let i = 0; i < (width === 390 ? 2 : 1); i++)
            await ui.locator('.q-date__arrow').nth(1).locator('button').click()
          await ui
            .locator('.q-date__calendar-item--in button:not([disabled])')
            .first()
            .click()
          await ui.getByRole('button', {name: /09:00/}).first().click()
          await ui.getByText('Confirm', {exact: true}).click()
          const received = page.waitForResponse(
            r =>
              r.url() === base + endpoint + '/appointment' &&
              r.request().method() === 'POST'
          )
          await ui.getByRole('button', {name: 'Submit'}).click()
          const booking = (await (await received).json()).data
          await ui.getByText('Copy invoice').waitFor()
          await ui.locator('canvas, svg').first().waitFor()
          await pay(booking.payment_request)
          await ui.getByText('Sats received, thanks!').waitFor()
          assert.deepEqual(errors, [])
        }
        console.log('PASS', name)
      } catch (e) {
        console.error(errors)
        await page.screenshot({path: 'dist/' + name + '-error.png'})
        throw e
      } finally {
        await context.close()
      }
    }
    await call('/schedule/' + shared.id, 'DELETE')
  }
  assert.equal((await call('/schedule')).length, 0)
} finally {
  await browser.close()
}
