import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { Socials } from './Shared'

const scenes = [
  { name: 'Sunrise', src: './Resources/Images/Stories/sunrise.jpg' },
  { name: 'Golden Gate Bridge', src: './Resources/Images/Stories/golden-gate.jpg' },
]

const highlights = [
  ['togress', 'Togress', 'Co-founder'],
  ['research', 'FedHemo', 'IEEE ICHI 2026'],
  ['hackgb', 'HackGB', 'Lead organizer'],
]

export default function Hero() {
  const [scene, setScene] = useState(0)
  return (
    <>
      <section id="home" aria-labelledby="intro">
        <div className="scenery" aria-hidden="true">
          {scenes.map(({ name, src }, i) => (
            <img key={name} src={src} alt="" className={scene === i ? 'current' : ''}
              fetchPriority={i === 0 ? 'high' : 'low'} />
          ))}
        </div>
        <div className="wrap hero-content">
          <div className="hero-text">
            <p className="eyebrow">Namaste, I’m</p>
            <h1 id="intro">Sachin Shrestha<span>.</span></h1>
            <p className="role">
              Software Developer <span>·</span> AI &amp; Data Engineer
            </p>
            <div className="actions">
              <a href="#gallery" className="button primary">
                View projects <ArrowDown size={17} />
              </a>
              <a href="./Resources/Resume/Resume_Sachin_AI.pdf"
                download="Sachin_Shrestha_Resume.pdf" className="button secondary"
                aria-label="Download résumé (PDF)">
                <Download size={17} /> Résumé
              </a>
            </div>
            <div className="hero-links">
              <Socials />
              <span className="location"><MapPin size={16} /> Green Bay, WI</span>
            </div>
          </div>
          <div className="hero-foot">
            <a className="scroll-hint" href="#about"><ArrowDown size={17} /> My story</a>
            <div className="scene-switch" role="group" aria-label="Background photograph">
              <span aria-live="polite">{scenes[scene].name}</span>
              {scenes.map(({ src, name }, i) => (
                <button key={name} aria-label={'Show ' + name} aria-pressed={scene === i}
                  onClick={() => setScene(i)}>
                  <img src={src} alt="" fetchPriority="low" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="highlights wrap" aria-label="Highlights">
        {highlights.map(([id, title, role]) => (
          <a href={'#' + id} key={id}>
            <strong>{title}</strong>
            <span>{role}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </section>
    </>
  )
}
