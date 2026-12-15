const { createHash } = require('node:crypto')
const express = require('express')
const nodemailer = require('nodemailer')

const mailbox = /^[a-z0-9_+-]+(?:[.][a-z0-9_+-]+)*@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:[.][a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i
const validEmail = s => typeof s === 'string' && s.length <= 254 && mailbox.test(s) && s.split('@')[0].length <= 64
const clean = (v, limit) => typeof v === 'string' && v.length <= limit ? v.trim() : ''

function gmail(env = process.env) {
  const user = env.CONTACT_GMAIL_USER
  const pass = env.CONTACT_GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!validEmail(user) || !pass) return null
  return nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: { user, pass }, connectionTimeout: 5000, greetingTimeout: 5000,
    socketTimeout: 10000, disableFileAccess: true, disableUrlAccess: true,
  })
}

function contactRouter({ user = process.env.CONTACT_GMAIL_USER, recipient = process.env.CONTACT_RECIPIENT || user, mail = gmail(), now = Date.now } = {}) {
  const router = express.Router()
  // Verify credentials without sending a message. Share concurrent checks.
  let checkedUntil = 0
  let verification
  function available() {
    if (!mail || !validEmail(user) || !validEmail(recipient)) return false
    if (now() >= checkedUntil) {
      checkedUntil = now() + 60000
      verification = Promise.resolve().then(() => mail.verify()).then(() => true, () => false)
    }
    return verification
  }
  const attempts = new Map()
  const recent = new Map()
  let total = 0
  let reset = 0
  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })
  router.get('/', async (req, res) => res.json({ ready: await available(), subject: true }))
  router.post('/', express.json({ limit: '32kb', inflate: false }), async (req, res) => {
    if (!await available()) return res.sendStatus(503)
    if (!req.is('application/json')) return res.sendStatus(415)
    const input = req.body
    if (!input || typeof input !== 'object' || Array.isArray(input) ||
        Object.keys(input).some(k => !['name','email','subject','message','website'].includes(k)) ||
        input.website || /[\r\n]/.test(typeof input.name === 'string' ? input.name : '') ||
        /[\r\n]/.test(typeof input.email === 'string' ? input.email : '')) return res.sendStatus(400)
    const subject = input.subject === undefined ? 'Portfolio contact request' : clean(input.subject, 120)
    if (!subject || /[\x00-\x1f\x7f\u2028\u2029]/.test(input.subject || '')) return res.sendStatus(400)
    const name = clean(input.name, 100)
    const email = clean(input.email, 254)
    const message = clean(input.message, 4000)
    if (!name || !message || !validEmail(email) || /[\x00-\x1f\x7f]/.test(name) || message.includes('\0'))
      return res.sendStatus(400)

    // Per-process limits bound SMTP traffic even if proxy addresses change.
    const time = now()
    if (time >= reset) {
      reset = time + 600000
      attempts.clear()
      total = 0
    }
    for (const [key, until] of recent) if (until <= time) recent.delete(key)
    const ip = req.ip
    const count = attempts.get(ip) || 0
    if (count >= 5 || total >= 50) {
      res.set('Retry-After', String(Math.ceil((reset - time) / 1000)))
      return res.sendStatus(429)
    }
    const hash = createHash('sha256').update(JSON.stringify([email, name, subject, message])).digest('hex')
    if (recent.has(hash)) return res.sendStatus(409)
    attempts.set(ip, count + 1)
    total++
    recent.set(hash, time + 120000)
    try {
      const result = await mail.sendMail({
        from: { name: 'Portfolio', address: user }, to: recipient, replyTo: email,
        subject: '[Portfolio] ' + subject,
        text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
        disableFileAccess: true, disableUrlAccess: true,
      })
      if (!result.accepted?.includes(recipient)) throw new Error('Not accepted')
      return res.json({ success: true })
    } catch {
      checkedUntil = 0
      recent.delete(hash)
      return res.sendStatus(502)
    }
  })
  router.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    res.sendStatus([400, 413, 415].includes(err.status) ? err.status : 500)
  })
  return router
}
module.exports = { contactRouter, gmail }
