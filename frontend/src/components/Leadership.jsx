import { ArrowUpRight, Plus } from 'lucide-react'
import { External, SectionHeading } from './Shared'
import { coverage, leadership } from '../data'
import river from '../media/fox-river.jpg'
import Awards from './Awards'

export default function Leadership() {
  return (
    <section className="section alt" id="leadership">
      <div className="wrap">
        <SectionHeading label="Leadership">
          Community &amp; impact<span>.</span>
        </SectionHeading>
        <article id="hackgb">
          <div className="hack-image">
            <img
              src={river}
              loading="lazy"
              width="1024"
              height="1024"
              alt="Fox River illustration from the HackGB website"
            />
            <div>
              <strong>
                Hack<span>GB</span>
              </strong>
              <p>Oct 17–18, 2026</p>
            </div>
          </div>
          <div className="hack-story">
            <p className="eyebrow">Lead organizer</p>
            <h3>Bringing a hackathon to Green Bay</h3>
            <p>
              After traveling to hackathons across the country, I wanted students here to have that
              experience close to home. I led the team behind HackGB, UW–Green Bay’s first collegiate
              hackathon. We worked with campus clubs, mentors and sponsors to bring more than 100 people
              together.
            </p>
            <dl className="numbers">
              <div>
                <dt>Hours</dt>
                <dd>24</dd>
              </div>
              <div>
                <dt>Hackers</dt>
                <dd>58</dd>
              </div>
              <div>
                <dt>Projects</dt>
                <dd>24</dd>
              </div>
            </dl>
            <External className="text-link" href="https://hackgb.com/">
              Visit HackGB <ArrowUpRight size={17} />
            </External>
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
