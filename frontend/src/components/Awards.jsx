import { awards } from '../data'
import { Plus, Trophy } from 'lucide-react'

export default function Awards() {
  return (
    <details className="recognition" id="awards">
      <summary>
        <Trophy size={21} /> Awards &amp; scholarships <Plus className="plus" />
      </summary>
      <ul>
        {awards.map(([year, title, detail]) => (
          <li key={title}>
            <span className="when">{year}</span>
            <strong>{title}</strong>
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </details>
  )
}
