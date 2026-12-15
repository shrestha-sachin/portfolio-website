const test = require('node:test')
const assert = require('node:assert/strict')
const { once } = require('node:events')
const express = require('express')
const { contactRouter, gmail } = require('./contact')
const user = 'owner@example.org'
const valid = { name: 'Test Visitor', email: 'test+work@example.net', subject: 'Collaboration', message: 'Question about research', website: '' }

async function start(t, sendMail, now, verify = async () => true, recipient = user) {
  const app = express()
  app.use('/api/contact', contactRouter({ user, recipient, mail: sendMail ? { sendMail, verify } : null, now }))
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  const url = 'http://127.0.0.1:' + server.address().port + '/api/contact'
  return (body, type = 'application/json') => fetch(url, body === undefined ? {} : {
    method: 'POST', headers: { 'Content-Type': type },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('missing credentials disable delivery without disclosing the mailbox', async t => {
  assert.equal(gmail({}), null)
  const request = await start(t)
  assert.deepEqual(await (await request()).json(), { ready: false, subject: true })
  assert.equal((await request(valid)).status, 503)
})

test('only server controls sender and recipient, accepted mail returns no private data', async t => {
  let mail
  const request = await start(t, async payload => {
    mail = payload
    return { accepted: [user], response: user }
  })
  assert.deepEqual(await (await request()).json(), { ready: true, subject: true })
  assert.deepEqual(await (await request(valid)).json(), { success: true })
  assert.equal(mail.subject, valid.subject)
  assert.deepEqual(mail.from, { name: valid.name + ' via Portfolio', address: user })
  assert.equal(mail.to, user)
  assert.deepEqual(mail.replyTo, { name: valid.name, address: valid.email })
  assert.equal(mail.text, valid.message)
  assert.equal(mail.html, undefined)
  assert.equal((await request(valid)).status, 409)
})

test('invalid requests and recipient overrides never reach mail transport', async t => {
  let calls = 0
  const request = await start(t, () => calls++)
  for (const fields of [{ subject: ' ' }, { subject: 'x\r\nBcc: test@example.org' }, { subject: 'x'.repeat(121) }, { name: ' ' }, { name: 'x\r\nBcc: a' }, { email: 'bad' }, { email: 'a@b.co\ncc: c@d.co' },
    { email: ['test@example.com'] }, { message: '' }, { message: 'a'.repeat(4001) },
    { website: 'bot' }, { to: 'test@example.org' }, { attachments: [] }]) {
    assert.equal((await request({ ...valid, ...fields })).status, 400)
  }
  assert.equal((await request('{')).status, 400)
  assert.equal((await request(valid, 'text/plain')).status, 415)
  assert.equal((await request({ message: 'z'.repeat(40000) })).status, 413)
  assert.equal(calls, 0)
})

test('mail failures remain private and allow retry', async t => {
  let count = 0
  const request = await start(t, () => {
    if (++count === 1) throw Error(user)
    return { accepted: count === 2 ? [] : [user] }
  })
  for (let i = 0; i < 2; i++) {
    const result = await request(valid)
    assert.equal(result.status, 502)
    assert.ok(!(await result.text()).includes(user))
  }
  assert.equal((await request(valid)).status, 200)
})

test('rate limit resets after ten minutes', async t => {
  let time = 0
  const request = await start(t, () => ({ accepted: [user] }), () => time)
  for (let i = 0; i < 5; i++) assert.equal((await request({ ...valid, message: String(i) })).status, 200)
  assert.equal((await request(valid)).status, 429)
  time = 600001
  assert.equal((await request(valid)).status, 200)
})

test('failed SMTP authentication keeps the fallback active and retries after cache expiry', async t => {
  let time = 0
  let checks = 0
  const request = await start(t, () => ({ accepted: [user] }), () => time, async () => {
    if (++checks === 1) throw new Error(user)
  })
  assert.deepEqual(await (await request()).json(), { ready: false, subject: true })
  assert.equal((await request(valid)).status, 503)
  assert.equal(checks, 1)
  time = 60001
  assert.deepEqual(await (await request()).json(), { ready: true, subject: true })
})

test('Visitor display name is preserved for a separate private inbox and replies go to the visitor', async t => {
  const inbox = 'inbox@example.org'
  let mail
  const request = await start(t, payload => {
    mail = payload
    return { accepted: [inbox] }
  }, undefined, undefined, inbox)
  assert.equal((await request(valid)).status, 200)
  assert.deepEqual(mail.from, { name: valid.name + ' via Portfolio', address: user })
  assert.equal(mail.to, inbox)
  assert.deepEqual(mail.replyTo, { name: valid.name, address: valid.email })
})
