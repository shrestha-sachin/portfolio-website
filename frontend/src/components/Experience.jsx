import { ArrowUpRight, Plus, Trophy } from 'lucide-react'
import { experience } from '../data'
import { External, SectionHeading } from './Shared'
import { Tags } from './Skills'

export default function Experience() {
  return (
    <section className="section alt" id="experience">
      <div className="wrap">
        <SectionHeading label="Experience">
          Professional experience<span>.</span>
        </SectionHeading>
        <div className="accordions">
          {experience.map((job, i) => (
            <details id={job.id} className="job" key={job.company} open={i === 0}>
              <summary>
                <span className="when">{job.period}</span>
                <span className="employer">
                  <strong>{job.role}</strong>
                  <span>{job.company}</span>
                </span>
                <span className="place">{job.location}</span>
                <Plus className="plus" />
              </summary>
              <div className="job-info">
                {job.summary && <p>{job.summary}</p>}
                {job.recognition && (
                  <div className="job-award">
                    <Trophy size={18} aria-hidden="true" /> {job.recognition}
                  </div>
                )}
                {job.details && (
                  <ul className="bullets">
                    {job.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                )}
                {job.tags && <Tags items={job.tags} />}
                {job.website && (
                  <External href={job.website} className="text-link">
                    Visit Togress.com <ArrowUpRight size={16} />
                  </External>
                )}
                {job.post && (
                  <External href={job.post} className="text-link">
                    FTI internship recap on LinkedIn <ArrowUpRight size={16} />
                  </External>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
