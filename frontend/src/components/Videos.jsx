import { External } from './Shared'
import { ArrowUpRight } from 'lucide-react'

export default function Videos({ item }) {
  return (
    <>
      <iframe
        className="video"
        title={item.title}
        src={'https://www.youtube-nocookie.com/embed/' + item.id}
        loading="lazy"
        allow="encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <External className="text-link" href={'https://www.youtube.com/watch?v=' + item.id}>
        Watch on YouTube <ArrowUpRight size={16} />
      </External>
    </>
  )
}
