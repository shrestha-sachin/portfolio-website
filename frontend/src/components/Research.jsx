import { Fragment, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react'
import { External } from './Shared'
import { personalInfo, publications } from '../data'

function Publication({ paper }) {
  const [status, setStatus] = useState('')
  const citation = `${paper.authors.join(', ')}, “${paper.title},” ${paper.venue}, pp. ${paper.pages}, doi: ${paper.doi}.`

  async function copyCitation() {
    try {
      await navigator.clipboard.writeText(citation)
      setStatus('copied')
      setTimeout(() => setStatus(''), 3000)
    } catch {
      setStatus('manual')
    }
  }

  return (
    <article className="paper" aria-labelledby={paper.id}>
      <div className="paper-info">
        <span>
          <FileText size={17} aria-hidden="true" /> Conference paper
        </span>
        <strong>{paper.conference}</strong>
        <span>Pages {paper.pages}</span>
      </div>
      <div className="paper-body">
        <h3 id={paper.id}>
          <External href={paper.url}>{paper.title}</External>
        </h3>
        <p className="byline">
          {paper.authors.map((name, i) => (
            <Fragment key={name}>
              <span>
              {name === personalInfo.name ? <strong>{name}</strong> : name}</span>
              {i < paper.authors.length - 1 && ', '}
            </Fragment>
          ))}
        </p>
        <p className="paper-summary">{paper.summary}</p>
        <div className="paper-actions">
          <External className="button primary" href={paper.url}>
            Read on IEEE Xplore <ArrowUpRight size={17} />
          </External>
          <button type="button" onClick={copyCitation}>
            {status === 'copied' ? <Check size={16} /> : <Copy size={16} />}
            <span aria-live="polite">{status === 'copied' ? 'Citation copied' : 'Copy citation'}</span>
          </button>
          <External className="doi" href={'https://doi.org/' + paper.doi}>
            DOI {paper.doi}
          </External>
        </div>
        {status === 'manual' && (
          <label className="manual-citation">
            Select and copy the citation
            <textarea readOnly rows={5} value={citation} onFocus={(e) => e.target.select()} />
          </label>
        )}
      </div>
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'ScholarlyArticle',
          headline: paper.title,
          url: paper.url,
          sameAs: 'https://doi.org/' + paper.doi,
          author: paper.authors.map((name) => ({ '@type': 'Person', name })),
          isPartOf: { '@type': 'CreativeWork', name: paper.venue },
          publisher: { '@type': 'Organization', name: 'IEEE' },
          pagination: paper.pages,
          datePublished: paper.year,
        })}
      </script>
    </article>
  )
}

export default function Research() {
  return (
    <section id="research" aria-label="Research publications">
      {publications.map((paper) => (
        <Publication key={paper.doi} paper={paper} />
      ))}
    </section>
  )
}
