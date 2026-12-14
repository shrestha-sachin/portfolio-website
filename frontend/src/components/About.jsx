import portrait from '../media/sachin.webp'
import { SectionHeading } from './Shared'
import Education from './Education'
import Skills from './Skills'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap split bio">
        <figure>
          <img
            alt="Sachin Shrestha outdoors on campus"
            loading="lazy"
            src={portrait}
            width="900"
            height="900"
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
            I grew up in Damauli, studied in Idaho and now call Green Bay home. I’m a computer science
            senior at UW–Green Bay with an emphasis in artificial intelligence. I graduate in May 2027.
          </p>
          <p>
            At FTI, I worked on catching errors before they reached a report. My capstone asks a similar
            question about road video. Can a model tell the difference between a pothole and a shadow?
          </p>
          <p>
            Outside class, I lead two student organizations. On quieter days, you’ll find me hiking or
            working on a{' '}
            <a className="inline-link" href="#sketches">
              pencil portrait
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
