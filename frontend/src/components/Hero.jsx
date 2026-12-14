import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react'
import { Socials } from './Shared'

// Each highlight links to the corresponding entry on this page.
const highlights = [
  {
    id: 'togress',
    title: 'Togress',
    role: 'Co-founder',
    detail: '2nd place at WiSys Innovation On-Ramp',
    icon: (
      <>
        <path d="m7 26 8-8 7 7L35 12" />
        <path d="M23 12h12v12" />
        <path opacity=".5" d="m8 34 7-7 7 7 7-7" />
      </>
    ),
  },
  {
    id: 'research',
    title: 'FedHemo',
    role: 'Co-author',
    detail: 'Mobile health research at IEEE ICHI 2026',
    icon: (
      <>
        <path opacity=".55" d="M7 16C9 8 17 7 22 13c6-6 14-4 15 3M11 28l11 10 11-10" />
        <path d="M4 23h10l4-7 6 13 4-9 2 3h10" />
      </>
    ),
  },
  {
    id: 'hackgb',
    title: 'HackGB',
    role: 'Lead organizer',
    detail: 'UW–Green Bay’s first collegiate hackathon',
    icon: (
      <>
        <path d="m14 14-9 8 9 8m16-16 9 8-9 8" />
        <path opacity=".65" d="m25 10-6 24" />
      </>
    ),
  },
]

function Highlights() {
  return (
    <section className="highlights" aria-labelledby="highlights-title">
      <h2 id="highlights-title">Highlights</h2>
      <ul>
        {highlights.map(({ id, title, role, detail, icon }) => (
          <li key={id}>
            <a href={'#' + id}>
              <span className="highlight-icon">
                <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeLinecap="round"
                  strokeLinejoin="round" strokeWidth="2.5" width="36" height="36" aria-hidden="true">
                  {icon}
                </svg>
              </span>
              <span className="highlight-copy">
                <span className="highlight-title">
                  <strong>{title}</strong>
                  <span>{role}</span>
                </span>
                {detail}
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="wrap hero-content">
        <div className="hero-text">
          <p className="eyebrow">Namaste, I’m</p>
          <h1 id="intro">
            Sachin Shrestha<span>.</span>
          </h1>
          <p className="role">
            Software Engineer <span>/</span> AI &amp; Data
          </p>
          <p className="intro">
            I build data pipelines and computer vision tools. I also co-founded Togress to
            help student leaders assign work and hand it off to the next group of officers.
          </p>
          <div className="actions">
            <a href="#gallery" className="button primary">
              View projects <ArrowDown size={17} />
            </a>
            <a
              href="./Resources/Resume/Resume_Sachin_AI.pdf"
              download="Sachin_Shrestha_Resume.pdf"
              className="button secondary"
              aria-label="Download résumé (PDF)"
            >
              <Download size={17} /> Résumé
            </a>
          </div>
          <div className="hero-links">
            <Socials />
            <span className="location">
              <MapPin size={16} />
              Green Bay, WI
            </span>
          </div>
        </div>
        <Highlights />
        <a className="scroll-hint" href="#about">
          <ArrowDown size={16} />
          More about me
        </a>
      </div>
    </section>
  )
}
