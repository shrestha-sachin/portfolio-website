import { useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Plus } from 'lucide-react'
import { External, Modal, SectionHeading } from './Shared'
import { coverage, leadership } from '../data'
import Awards from './Awards'

const moments = [
  ['hackgb-organizers', 'Our organizing team', 'Four HackGB organizers wearing their event badges'],
  ['hackgb-participants', 'HackGB closing ceremony', 'Participants on stage with their prizes'],
  ['google-io', 'Google I/O', 'The white canopy at Shoreline Amphitheatre in Mountain View'],
  ['dashain', 'Dashain with the Nepalese Students’ Association', 'Our group at the Mauthe Center after celebrating Dashain'],
  ['aitp', 'Sherry Anklam Memorial Award', 'Sachin holding a $1,000 award check from NEW AITP'],
  ['gdg-award', 'Rising New Organization of the Year', 'UW–Green Bay’s 2025–26 certificate for our Google Developer Group'],
].map(([file, caption, alt]) => ({ src: './Resources/Images/Stories/' + file + '.jpg', caption, alt }))

function Photo({ index, open }) {
  const { src, caption, alt } = moments[index]
  return (
    <figure className="moment">
      <button aria-label={'Enlarge ' + caption} aria-haspopup="dialog" onClick={() => open(index)}>
        <img src={src} alt={alt} loading="lazy" />
        <Expand size={17} aria-hidden="true" />
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function PhotoViewer({ index, setIndex }) {
  const { src, caption, alt } = moments[index]
  function move(by) {
    setIndex((index + by + moments.length) % moments.length)
  }
  return (
    <Modal label="Campus photos" className="album" close={() => setIndex(null)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="viewer-nav">
        <button aria-label="Previous photo" className="icon-button" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <span>{index + 1} / {moments.length}</span>
        <button aria-label="Next photo" className="icon-button" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </div>
      <figure aria-live="polite">
        <img key={src} src={src} alt={alt} />
        <figcaption>{caption}</figcaption>
      </figure>
    </Modal>
  )
}

export default function Leadership() {
  const [photo, setPhoto] = useState(null)
  return (
    <section className="section alt" id="leadership">
      <div className="wrap">
        <SectionHeading label="Leadership">
          HackGB &amp; campus life<span>.</span>
        </SectionHeading>
        <article id="hackgb">
          <div className="hack-story">
            <p className="eyebrow">Lead organizer · Oct 17–18, 2026</p>
            <h3>Why we started HackGB</h3>
            <p>
              I used to travel to compete in hackathons. I wanted my classmates to try one
              without leaving campus, so I led the team behind UW–Green Bay’s first collegiate
              hackathon. More than 100 people joined us over the weekend.
            </p>
            <External className="text-link" href="https://hackgb.com/">
              Visit HackGB <ArrowUpRight size={17} />
            </External>
          </div>
          <dl className="numbers">
            <div><dt>Hours</dt><dd>24</dd></div>
            <div><dt>Hackers</dt><dd>58</dd></div>
            <div><dt>Projects</dt><dd>24</dd></div>
          </dl>
          <div className="hack-photos">
            <Photo index={0} open={setPhoto} />
            <Photo index={1} open={setPhoto} />
          </div>
        </article>
        <div className="press">
          {coverage.map(([source, title, url]) => (
            <External href={url} key={source}>
              <div>
                <small>{source}</small>
                <h3>{title}</h3>
              </div>
              <ArrowUpRight />
            </External>
          ))}
        </div>
        <h3 className="campus-title">Beyond HackGB</h3>
        <div className="campus-photos">
          {moments.map(({ src }, index) => index >= 2 && (
            <Photo key={src} index={index} open={setPhoto} />
          ))}
        </div>
        {photo !== null && <PhotoViewer index={photo} setIndex={setPhoto} />}
        <div className="accordions community">
          {leadership.map((item) => (
            <details key={item.organization}>
              <summary>
                <span className="when">{item.period}</span>
                <span className="employer">
                  <strong>{item.organization}</strong>
                  <span>{item.role}</span>
                </span>
                <Plus className="plus" />
              </summary>
              <div className="job-info">
                <p>{item.detail}</p>
                {item.link && (
                  <External href={item.link} className="text-link">
                    Visit organization <ArrowUpRight size={16} />
                  </External>
                )}
              </div>
            </details>
          ))}
          <Awards />
        </div>
      </div>
    </section>
  )
}
