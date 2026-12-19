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
  PanelsTopLeft, Map, Waves, CodeXml, GraduationCap, Coins, ChartCandlestick,
  MessageCircle, ChartNoAxesCombined, ScanLine, Stethoscope, CalendarDays,
  Sprout, Store, LockKeyhole, Network, Sun, Brush, Gauge, GitBranch, Sigma,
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
  Hackathons: software.filter(item => item.event),
  Design: graphics,
  Sketches: sketches,
  Videos: videos,
}

const covers = {
  exchange: [ChartCandlestick, MessageCircle],
  campus: [GraduationCap, Coins],
  forge: [ChartNoAxesCombined, ScanLine],
  nepal: [Stethoscope, CalendarDays],
  anvaya: [Store, Sprout],
  weather: [CloudSun, Sun],
  paint: [Palette, Brush],
  hackgb: [PanelsTopLeft, CodeXml],
  pravah: [Map, Waves],
  pulse: [Activity, Network],
  tanks: [Cylinder, Gauge],
  terminal: [SquareTerminal, LockKeyhole],
  autograd: [GitBranch, Sigma],
}

function projectTitle(item) {
  return item.event ? item.event + ' — ' + item.title : item.title
}

function ProjectCover({ style }) {
  const [Icon, Badge] = covers[style] || []
  return (
    <span className="type-cover" aria-hidden="true">
      <svg viewBox="0 0 300 180" fill="none" stroke="currentColor" strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round">
        {style === 'road' ? (
          <>
            <path d="M64 151L134 29M236 151L166 29M150 30v10m0 10v15m0 15v23m0 20v27" />
            <g stroke="var(--orange)">
              <path d="M89 104V94h11m24 0h11v10m0 17v10h-11m-24 0H89v-10" />
              <path d="M98 116l8-9 11-2 10 7-7 7-15 1z" fill="var(--orange)" fillOpacity=".3" />
            </g>
          </>
        ) : (
          <>
            <Icon x="91" y="35" width="105" height="105" strokeWidth="1.15" />
            <circle cx="190" cy="124" r="30" fill="#10263b" stroke="none" />
            <Badge x="169" y="103" width="42" height="42" stroke="var(--orange)" strokeWidth="1.8" />
          </>
        )}
      </svg>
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
