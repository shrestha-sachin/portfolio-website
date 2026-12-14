import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Plus, Send } from 'lucide-react'
import { personalInfo } from '../data'
import { SectionHeading, Socials } from './Shared'

function Form({ newsletter = false }) {
  const [status, setStatus] = useState('idle')
  const pending = status === 'pending'
  async function submit(event) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('pending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: AbortSignal.timeout(15000),
      })
      const result = await response.json()
      if (!response.ok || String(result.success) !== 'true') throw new Error('Unconfirmed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <form
      className={newsletter ? 'newsletter' : 'contact-form'}
      action="https://formsubmit.co/ajax/sachinstha600@gmail.com"
      method="POST"
      onInput={() => {
        if (!pending) setStatus('idle')
      }}
      onSubmit={submit}
    >
      <input
        type="hidden"
        name="_subject"
        value={newsletter ? 'New Newsletter Subscription!' : 'New Portfolio Message!'}
      />
      <fieldset disabled={pending}>
        {!newsletter && (
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              pattern=".*\S.*"
              placeholder="Your name"
            />
          </label>
        )}
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
          />
        </label>
        {!newsletter && (
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              maxLength={4000}
              placeholder="What would you like to work on?"
              onChange={(e) =>
                e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please include a message.')
              }
            />
          </label>
        )}
        <button type="submit" className="button primary">
          {pending ? 'Sending…' : newsletter ? 'Subscribe' : 'Send message'} <Send size={16} />
        </button>
      </fieldset>
      <div role="status" className="form-status">
        {status === 'sent' && (
          <p>
            {newsletter ? 'Thanks! Subscription request sent.' : 'Thanks! Your message was submitted.'}
          </p>
        )}
        {status === 'failed' && (
          <p>
            I couldn’t confirm delivery. Your text is still here. Try again or{' '}
            <a className="inline-link" href={'mailto:' + personalInfo.email}>
              email me directly
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied('Copied')
    } catch {
      setCopied('Select the address to copy it manually.')
    }
    setTimeout(() => setCopied(''), 3500)
  }
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="split contact-grid">
          <div>
            <SectionHeading label="Contact">
              Let’s talk<span>.</span>
            </SectionHeading>
            <p>
              Have a project in mind, a question about my work or an idea for HackGB? I’d love to hear
              from you.
            </p>
            <div className="email">
              <Mail size={20} />
              <a href={'mailto:' + personalInfo.email}>{personalInfo.email}</a>
              <button
                className="icon-button"
                aria-label="Copy email address"
                title="Copy email address"
                onClick={copy}
              >
                {copied === 'Copied' ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <div className="copy-status" role="status">
              {copied}
            </div>
            <a className="text-link phone" href={'tel:' + personalInfo.phone}>
              {personalInfo.phone} <ArrowUpRight size={16} />
            </a>
            <Socials all />
            <details className="subscribe">
              <summary>
                Get occasional project updates <Plus className="plus" size={17} />
              </summary>
              <Form newsletter />
            </details>
          </div>
          <Form />
        </div>
        <footer>
          <p>© {new Date().getFullYear()} Sachin Shrestha</p>
          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </footer>
      </div>
    </section>
  )
}
