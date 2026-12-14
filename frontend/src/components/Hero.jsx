import { ArrowDown, Download, MapPin, Mouse } from 'lucide-react'
import { Socials } from './Shared'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="wrap hero-content">
        <div className="hero-text">
          <p className="eyebrow">Namaste, I’m</p>
          <h1 id="intro">
            Sachin Shrestha<span>.</span>
          </h1>
          <div className="hero-details">
            <div>
              <p className="role">
                Software Engineer <span>/</span> AI &amp; Data
              </p>
              <p className="intro">
                I build data pipelines and computer vision tools, and I lead the team behind{' '}
                <a href="#hackgb">HackGB</a>.
              </p>
            </div>
            <div className="actions">
              <a href="#projects" className="button primary">
                View projects <ArrowDown size={18} />
              </a>
              <a
                href="./Resources/Resume/Resume_Sachin_SWE.pdf"
                download="Sachin_Shrestha_Resume.pdf"
                className="button secondary"
                aria-label="Download résumé (PDF)"
              >
                <Download size={18} /> Résumé
              </a>
            </div>
          </div>
        </div>
        <div className="hero-base">
          <div className="hero-links">
            <Socials />
            <span className="location">
              <MapPin size={16} />
              Green Bay, WI
            </span>
          </div>
          <a className="scroll-hint" href="#about">
            <Mouse size={18} />
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  )
}
