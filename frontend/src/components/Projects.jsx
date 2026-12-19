import { useEffect, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Play,
  Expand,
  CloudSun,
  Palette,
  PanelsTopLeft,
  Braces,
  Activity,
  Cylinder,
  SquareTerminal,
} from 'lucide-react'
import { software, sketches, videos, graphics } from '../data'
import { External, Modal, SectionHeading } from './Shared'
import { Tags } from './Skills'
import Videos from './Videos'
import Research from './Research'

const categories = {
  Featured: software.slice(0, 3),
  Software: software,
  Devpost: software.filter(item => item.more?.[0] === 'Devpost'),
  Design: graphics,
  Sketches: sketches,
  Videos: videos,
}

const covers = {
  weather: [CloudSun, 'Weather'],
  paint: [Palette, 'Painter'],
  portfolio: [PanelsTopLeft, 'Portfolio'],
  pulse: [Activity, 'FedHemo'],
  tanks: [Cylinder, 'PLC'],
  terminal: [SquareTerminal, 'SecAPI'],
  autograd: [Braces, '∂L / ∂w'],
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
  if (!item.image) {
    const [Icon, label] = covers[item.style]
    return (
      <span className={'type-cover ' + item.style} aria-hidden="true">
        <Icon size={46} strokeWidth={1.5} />
        {label}
      </span>
    )
  }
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
          <h3 aria-live="polite">{item.title}</h3>
          {item.summary && <p>{item.description || item.summary}</p>}
          {item.style === 'road' && (
            <p className="image-note">Detection results from the UW–Green Bay research poster.</p>
          )}
          {item.tags && <Tags items={item.tags} />}
          <div className="actions">
            {item.repo && (
              <External href={item.repo} className="button primary">
                <Github size={17} /> Source code
              </External>
            )}
            {item.report && (
              <External href={item.report} className="button secondary">
                Final report (PDF) <ArrowUpRight size={17} />
              </External>
            )}
            {item.more && (
              <External href={item.more[1]} className="button secondary">
                {item.more[0]} <ArrowUpRight size={17} />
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
      const category = Object.keys(categories).find((name) => '#' + name.toLowerCase() === location.hash)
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
              key={item.title}
              aria-haspopup="dialog"
              onClick={() => setIndex(i)}
            >
              <Preview item={item} />
              <span className="card-caption">
                <small>{item.category}</small>
                <strong>
                  {item.title}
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
