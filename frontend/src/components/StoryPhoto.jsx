import { useState } from 'react'
import { Expand } from 'lucide-react'
import { Modal } from './Shared'

export default function StoryPhoto({ file, caption, alt }) {
  const [expanded, setExpanded] = useState(false)
  const src = './Resources/Images/Stories/' + file + '.jpg'
  return (
    <>
      <button className="story-photo" aria-label={'Enlarge ' + caption}
        aria-haspopup="dialog" onClick={() => setExpanded(true)}>
        <img src={src} alt={alt} loading="lazy" />
        <Expand size={17} aria-hidden="true" />
      </button>
      {expanded && (
        <Modal label={caption} className="photo-detail" close={() => setExpanded(false)}>
          <figure>
            <img src={src} alt={alt} />
            <figcaption>{caption}</figcaption>
          </figure>
        </Modal>
      )}
    </>
  )
}
