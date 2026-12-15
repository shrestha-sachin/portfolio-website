import { SectionHeading } from './Shared'
import Education from './Education'
import Skills from './Skills'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap split bio">
        <figure>
          <img
            alt="Sachin Shrestha outdoors by the water with the Chicago skyline behind him"
            loading="lazy"
            src="./Resources/Images/Stories/sachin.jpg"
            width="1152"
            height="1536"
          />
          <figcaption>
            Damauli, Nepal <span aria-hidden="true">→</span> Green Bay, WI
          </figcaption>
        </figure>
        <div>
          <SectionHeading label="About me">
            From Nepal to Wisconsin<span>.</span>
          </SectionHeading>
          <p>
            I grew up in Damauli, Nepal, and spent my first year of college in Idaho.
            I’m now a senior at UW–Green Bay, studying computer science with an emphasis
            in AI. I expect to graduate in May 2027.
          </p>
          <p>
            In summer 2026, I split my time between a data engineering internship at{' '}
            <a className="inline-link" href="#fti">FTI</a>, mentoring six students in Nepal
            through <a className="inline-link" href="#anvaya">Uunchai</a> and planning{' '}
            <a className="inline-link" href="#hackgb">HackGB</a>.
          </p>
          <p>
            On campus, I lead our <a className="inline-link" href="#gdg">Google Developer Groups chapter</a>
            {' '}and the <a className="inline-link" href="#nsa">Nepalese Students’ Association</a>. One challenge both clubs share is passing work on to new officers.
            That’s what Sumit and I set out to solve when we co-founded{' '}
            <a className="inline-link" href="#togress">Togress</a>.
          </p>
          <p>
            Away from my laptop, I enjoy hiking and drawing{' '}
            <a className="inline-link" href="#sketches">
              portraits in pencil
            </a>
            .
          </p>
          <div className="accordions">
            <Education />
            <Skills />
          </div>
        </div>
      </div>
    </section>
  )
}
