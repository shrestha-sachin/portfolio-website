import { ArrowUpRight, Plus } from 'lucide-react'
import { External, SectionHeading } from './Shared'
import { coverage, leadership } from '../data'
import Awards from './Awards'
import StoryPhoto from './StoryPhoto'

export default function Leadership() {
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
            <figure>
              <StoryPhoto file="hackgb-organizers" caption="Our organizing team"
                alt="Four HackGB organizers wearing their event badges" />
              <figcaption>Our organizing team</figcaption>
            </figure>
            <figure>
              <StoryPhoto file="hackgb-participants" caption="HackGB closing ceremony"
                alt="HackGB participants on stage with their prizes" />
              <figcaption>HackGB closing ceremony</figcaption>
            </figure>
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
        {leadership.filter(item => item.photo).map((item) => (
          <article className="campus-story" id={item.id} key={item.id}>
            <div>
              <p className="eyebrow">{item.role}</p>
              <h3>{item.organization}</h3>
              <span className="when">UW–Green Bay · {item.period}</span>
              <p>{item.detail}</p>
              <div className="campus-links">
                {item.links.map(([label, url]) => (
                  <External key={url} href={url} className="text-link">
                    {label} <ArrowUpRight size={16} aria-hidden="true" />
                  </External>
                ))}
              </div>
            </div>
            <StoryPhoto {...item.photo} />
          </article>
        ))}
        <div className="accordions community">
          {leadership.filter(item => !item.photo).map((item) => (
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
