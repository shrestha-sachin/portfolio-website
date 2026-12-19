import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Play,
  Expand,
  CloudSun, Palette, Map, ScanLine, Activity, Cylinder, SquareTerminal, GitBranch,
} from 'lucide-react'
import { software, sketches, videos, graphics } from '../data'
import { External, Modal, SectionHeading } from './Shared'
import { Tags } from './Skills'
import Videos from './Videos'
import Research from './Research'

const categories = {
  Featured: software.slice(0, 3),
  Software: software,
  Hackathons: software.filter(item => item.event),
  Design: graphics,
  Sketches: sketches,
  Videos: videos,
}

const icons = {
  road: ScanLine, weather: CloudSun, paint: Palette, pravah: Map,
  pulse: Activity, tanks: Cylinder, terminal: SquareTerminal, autograd: GitBranch,
}

const marks = {
  campus: 'campuscoin.svg',
  forge: 'pulseforge.svg',
  hackgb: 'hackgb-mark.png',
  nepal: 'connect-well.png',
  anvaya: 'anvaya.png',
}

function projectTitle(item) {
  return item.event ? item.title + ' — ' + item.event : item.title
}

function ProjectCover({ style }) {
  const Icon = icons[style]
  return (
    <span className={'type-cover mark-' + style} aria-hidden="true">
      <span className="project-mark">
        {style === 'exchange' ? (
          <span className="exchange-wordmark">
            <svg viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" />
            </svg>
            Change
          </span>
        ) : marks[style] ? (
          <img src={'./Resources/Images/Stories/' + marks[style]} alt="" loading="lazy" />
        ) : (
          <Icon strokeWidth={1.65} />
        )}
      </span>
    </span>
  )
}

function Preview({ item, detail = false }) {
  if (item.id)
    return detail ? (
      <Videos item={item} />
    ) : (
      <span className="video-cover" aria-hidden="true">
        <img src={'./Resources/Images/Previews/' + item.id + '.jpg'}
          width="1280" height="720" loading="lazy" alt="" />
        <Play size={40} fill="currentColor" />
      </span>
    )
  if (item.style && (!detail || !item.image)) return <ProjectCover style={item.style} />
  return (
    <span className={'preview ' + (item.style || '')}>
      <img src={item.preview || item.image}
        alt={detail ? item.alt || item.title : ''} loading="lazy" />
    </span>
  )
}

function Viewer({ items, index, setIndex }) {
  const item = items[index]
  const body = useRef(null)
  function move(by) {
    setIndex((index + by + items.length) % items.length)
    body.current.scrollTop = 0
  }
  return (
    <Modal
      label="Project viewer"
      className="viewer"
      close={() => setIndex(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}
    >
      <div className="viewer-nav">
        <button aria-label="Previous project" className="icon-button" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / {items.length}
        </span>
        <button aria-label="Next project" className="icon-button" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <div className="viewer-content" ref={body}>
        <Preview item={item} detail />
        <div className="details-copy">
          <small>{item.category}</small>
          <h3 aria-live="polite">{projectTitle(item)}</h3>
          {item.summary && <p>{item.description || item.summary}</p>}
          {item.style === 'road' && (
            <p className="image-note">Detection results from the UW–Green Bay research poster.</p>
          )}
          {item.tags && <Tags items={item.tags} />}
          <div className={item.report ? "actions report-actions" : "actions"}>
            {item.repo && (
              <External href={item.repo} className="button primary">
                <Github size={17} /> Source code
              </External>
            )}
            {item.report && (
              <External href={item.report} className="button secondary">
                <span>Final report<span className="pdf-label"> (PDF)</span></span> <ArrowUpRight size={17} />
              </External>
            )}
            {item.more && (
              <External href={item.more[1]} className="button secondary">
                {item.report ? <span>View poster<span className="pdf-label"> (PDF)</span></span> : item.more[0]} <ArrowUpRight size={17} />
              </External>
            )}
            {item.image && !item.tags && (
              <External href={item.image} className="text-link">
                Full resolution <Expand size={16} />
              </External>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('Featured')
  const [index, setIndex] = useState(null)
  const items = categories[filter]
  useEffect(() => {
    function fromHash() {
      const hash = location.hash === '#devpost' ? '#hackathons' : location.hash
      const category = Object.keys(categories).find((name) => '#' + name.toLowerCase() === hash)
      if (category || location.hash === '#projects') {
        setIndex(null)
        setFilter(category || 'Featured')
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])
  function choose(name) {
    setFilter(name)
    // Keep links to individual galleries shareable without adding a history entry per filter.
    history.replaceState(null, '', name === 'Featured' ? '#projects' : '#' + name.toLowerCase())
  }
  return (
    <section className="section" id="projects">
      <div className="wrap">
        <div className="work-heading">
          <SectionHeading label="Selected work">
            Research &amp; projects<span>.</span>
          </SectionHeading>
          <a className="text-link" href="#gallery">
            Browse projects <ArrowDown size={16} />
          </a>
        </div>
        <Research />
        <div id="devpost" />
        <div id="gallery" className="gallery-heading">
          <h3>Project gallery</h3>
          <div className="filters" role="group" aria-label="Filter projects">
            {Object.keys(categories).map((name) => (
              <button
                key={name}
                id={name.toLowerCase()}
                aria-pressed={filter === name}
                onClick={() => choose(name)}
              >
                {name}
                {name === 'Software' && ' (' + software.length + ')'}
              </button>
            ))}
          </div>
        </div>
        <div key={filter} className={'project-grid ' + filter.toLowerCase()}>
          {items.map((item, i) => (
            <button
              className="project"
              key={projectTitle(item)}
              aria-haspopup="dialog"
              onClick={() => setIndex(i)}
            >
              <Preview item={item} />
              <span className="card-caption">
                <small>{item.category}</small>
                <strong>
                  {projectTitle(item)}
                  <ArrowUpRight size={21} />
                </strong>
                {item.summary && <span>{item.summary}</span>}
              </span>
            </button>
          ))}
        </div>
        {index !== null && <Viewer items={items} index={index} setIndex={setIndex} />}
      </div>
    </section>
  )
}
