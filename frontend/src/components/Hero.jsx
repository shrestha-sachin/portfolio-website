import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { Socials } from './Shared'

const portrait = './Resources/Images/Stories/sachin-marina.webp'

const highlights = [
  ['togress', 'Togress', 'Co-founder'],
  ['research', 'FedHemo', 'IEEE ICHI 2026'],
  ['hackgb', 'HackGB', 'Lead organizer'],
]

export default function Hero() {
  return (
    <section id="home" aria-labelledby="intro">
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
        <div className="portrait-slot">
          <div className="scenery" style={{ '--portrait': `url("${new URL(portrait, document.baseURI)}")` }}>
            <svg width="0" height="0" aria-hidden="true" focusable="false">
              <defs>
                {/* Expand the silhouette into a smooth white rim behind the original photo. */}
                <filter id="sticker-rim" colorInterpolationFilters="sRGB">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
                  <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 16 -1" result="rim" />
                  <feMerge>
                    <feMergeNode in="rim" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
            </svg>
            <div className="sticker">
              <img src={portrait} width="1151" height="1536" fetchPriority="high"
                alt="Sachin Shrestha smiling in sunglasses and a blue polo at the marina" />
            </div>
          </div>
        </div>
        <a className="scroll-hint" href="#about"><ArrowDown size={17} /> My story</a>
      </div>
      <section className="highlights wrap" aria-label="Highlights">
        {highlights.map(([id, title, role]) => (
          <a href={'#' + id} key={id}>
            <strong>{title}</strong>
            <span>{role}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </section>
    </section>
  )
}
