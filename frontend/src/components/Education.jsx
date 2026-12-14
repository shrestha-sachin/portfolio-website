import { ArrowUpRight, GraduationCap, Plus } from 'lucide-react'
import { education } from '../data'
import { External } from './Shared'

export default function Education() {
  return (
    <details id="education">
      <summary>
        <GraduationCap /> Education <Plus className="plus" />
      </summary>
      <ul className="schools">
        {education.map((item) => (
          <li key={item.institution}>
            <small>{item.period}</small>
            <h3>
              {item.link ? (
                <External href={item.link}>
                  {item.institution} <ArrowUpRight size={16} />
                </External>
              ) : (
                item.institution
              )}
            </h3>
            <p>{item.degree}</p>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    </details>
  )
}
