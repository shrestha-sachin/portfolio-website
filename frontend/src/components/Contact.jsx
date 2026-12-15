import { ArrowUp } from 'lucide-react'
import { personalInfo } from '../data'
import { SectionHeading, Socials } from './Shared'
import ContactForm from './ContactForm'

const linkedIn = 'https://' + personalInfo.linkedin

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="split contact-grid">
          <div>
            <SectionHeading label="Contact">
              Get in touch<span>.</span>
            </SectionHeading>
            <p>
              For professional inquiries or research collaborations, use the form or connect with me on{' '}
              <a href={linkedIn} className="inline-link" target="_blank" rel="noreferrer">LinkedIn</a>.
            </p>
            <Socials all />
          </div>
          <ContactForm />
        </div>
        <footer>
          <p>© {new Date().getFullYear()} Sachin Shrestha</p>
          <a href="#home">Back to top <ArrowUp size={16} /></a>
        </footer>
      </div>
    </section>
  )
}
