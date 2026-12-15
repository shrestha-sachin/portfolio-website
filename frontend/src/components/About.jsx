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
            Professional background<span>.</span>
          </SectionHeading>
          <p>
            I am a senior at the University of Wisconsin–Green Bay pursuing a B.S. in
            Computer Science with an emphasis in Artificial Intelligence. Originally from
            Damauli, Nepal, I began my undergraduate studies at The College of Idaho
            and expect to graduate from UW–Green Bay in May 2027.
          </p>
          <p>
            My work focuses on software development, data engineering, and applied machine
            learning. At <a className="inline-link" href="#fti">Faith Technologies Incorporated</a>,
            I developed BigQuery data validation pipelines and used clustering models to support cost estimation.
            My <a className="inline-link" href="#research">research</a> includes privacy-preserving
            hemoglobin prediction and computer vision for road infrastructure assessment.
          </p>
          <p>
            As founder and president of the <a className="inline-link" href="#gdg">Google Developer Groups chapter</a>,
            I led <a className="inline-link" href="#hackgb">HackGB</a>, UW–Green Bay’s first collegiate
            hackathon. I also serve as president of the{' '}
            <a className="inline-link" href="#nsa">Nepalese Students’ Association</a> and
            co-founded <a className="inline-link" href="#togress">Togress</a> with Sumit.
          </p>
          <p>
            Other interests include hiking and <a className="inline-link" href="#sketches">pencil portraiture</a>.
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
