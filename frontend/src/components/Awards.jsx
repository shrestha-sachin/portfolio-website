import StoryPhoto from './StoryPhoto'
import { awards } from '../data'
import { Plus, Trophy } from 'lucide-react'

export default function Awards() {
  return (
    <details className="recognition" id="awards">
      <summary>
        <Trophy size={21} /> Awards &amp; scholarships <Plus className="plus" />
      </summary>
      <ul>
        {awards.map(([year, title, detail, photo]) => (
          <li key={title}>
            <span className="when">{year}</span>
            <strong>{title}</strong>
            <span className="award-detail">{detail}</span>
            {photo && <StoryPhoto {...photo} caption={title} />}
          </li>
        ))}
      </ul>
    </details>
  )
}
