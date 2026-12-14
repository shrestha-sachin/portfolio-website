import { useLayoutEffect, useRef } from 'react'
import { Github, Linkedin, Mail, Instagram, Youtube, Facebook, X } from 'lucide-react'
import { personalInfo } from '../data'

export function Socials({ all = false }) {
  const links = [
    ['GitHub', Github, 'https://' + personalInfo.github],
    ['LinkedIn', Linkedin, 'https://' + personalInfo.linkedin],
    ['Email', Mail, 'mailto:' + personalInfo.email],
  ]
  if (all)
    links.push(
      ['Instagram', Instagram, 'https://' + personalInfo.instagram],
      ['YouTube', Youtube, 'https://www.youtube.com/' + personalInfo.youtube],
      ['Facebook', Facebook, 'https://' + personalInfo.facebook],
    )
  return (
    <div className="socials">
      {links.map(([name, Icon, href]) => (
        <a
          key={name}
          aria-label={name}
          title={name}
          href={href}
          target={name === 'Email' ? undefined : '_blank'}
          rel="noreferrer"
        >
          <Icon size={21} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}

export function External({ children, ...props }) {
  return (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

export function Modal({ label, className, close, children, onKeyDown }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      aria-label={label}
      ref={ref}
      className={className}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div className="dialog-body">
        <button className="icon-button close" aria-label="Close" onClick={close}>
          <X size={19} />
        </button>
        {children}
      </div>
    </dialog>
  )
}

export function SectionHeading({ label, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
    </div>
  )
}
