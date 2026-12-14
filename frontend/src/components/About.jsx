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
            I grew up in Damauli, Nepal, and started college in Idaho. Now I’m a computer science
            senior at UW–Green Bay. I’m studying AI and expect to graduate in May 2027.
          </p>
          <p>
            On campus, I lead our <a className="inline-link" href="#gdg">Google Developer Groups chapter</a>
            {' '}and the <a className="inline-link" href="#nsa">Nepalese Students’ Association</a>. I co-founded{' '}
            <a className="inline-link" href="#togress">Togress</a> to make it easier for new
            officers to pick up where the last team left off.
          </p>
          <p>
            I also like hiking and drawing{' '}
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
