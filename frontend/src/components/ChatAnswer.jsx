import { memo } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const plugins = [remarkGfm]

function AnswerHeading({ children }) {
  return <h4>{children}</h4>
}

const components = {
  h1: AnswerHeading,
  h2: AnswerHeading,
  h3: AnswerHeading,
  h5: AnswerHeading,
  h6: AnswerHeading,
  img: ({ alt }) => alt || null,
  table: ({ children }) => <div className="answer-table"><table>{children}</table></div>,
  a({ href, children }) {
    if (!href || !/^(https?:\/\/|mailto:)/i.test(href)) return <>{children}</>
    return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
  },
}

// Render assistant text only. Never load remote images or interpret HTML in a reply.
export default memo(function ChatAnswer({ content }) {
  return (
    <Markdown skipHtml remarkPlugins={plugins} components={components}>
      {content}
    </Markdown>
  )
})
