import { Layers, Plus } from 'lucide-react'
import { skills } from '../data'

export function Tags({ items }) {
  return (
    <ul className="tags">
      {items.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

export default function Skills() {
  return (
    <details id="skills">
      <summary>
        <Layers /> Skills &amp; tools <Plus className="plus" />
      </summary>
      {Object.entries(skills).map(([label, items]) => (
        <div className="skill-group" key={label}>
          <h3>{label}</h3>
          <Tags items={items} />
        </div>
      ))}
    </details>
  )
}
