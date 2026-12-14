import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'

const sections = ['Home', 'About', 'Experience', 'Projects', 'Leadership', 'Contact']

export default function Navbar({ light, changeTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [pinned, setPinned] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const targets = sections.map((s) => document.getElementById(s.toLowerCase()))
    const track = () => {
      setPinned(window.scrollY > 24)
      const index = targets.findLastIndex(
        (el) => el.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.3, 190),
      )
      setActive(
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3
          ? 'Contact'
          : sections[Math.max(0, index)],
      )
    }
    track()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', track)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', track)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function outside(e) {
      if (!e.target.closest('header')) setOpen(false)
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header className={pinned || open ? 'pinned' : ''}>
      <div className="wrap nav-wrap">
        <a
          className="wordmark"
          href="#home"
          aria-label="Sachin Shrestha, home"
          onClick={() => setOpen(false)}
        >
          <svg width="52" height="42" viewBox="0 0 52 42" aria-hidden="true">
            <path fill="currentColor" d="M47 3H19L3 23h27l5-7H17l5-6h19z" />
            <path fill="var(--orange)" d="M5 39h28l16-20H22l-5 7h18l-5 6H11z" />
          </svg>
        </a>
        <button
          ref={toggle}
          className="icon-button menu"
          aria-controls="primary"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="primary" className={open ? 'open' : ''}>
          {sections.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={active === label ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label === 'Projects' ? 'Research & Projects' : label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button"
            onClick={changeTheme}
            aria-label={light ? 'Use dark theme' : 'Use light theme'}
          >
            {light ? <Moon size={20} /> : <Sun size={21} />}
          </button>
          <a href="#contact" className="button talk" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  )
}
