import { Fragment, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, Presentation, ScanFace, ChartLine } from 'lucide-react'
import { External } from './Shared'
import { forecastingReport, personalInfo, poster, publications } from '../data'

function Byline({ authors }) {
  return (
    <p className="byline">
      {authors.map((name, i) => (
        <Fragment key={name}>
          <span>{name === personalInfo.name ? <strong>{name}</strong> : name}</span>
          {i < authors.length - 1 && ', '}
        </Fragment>
      ))}
    </p>
  )
}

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
        <Byline authors={paper.authors} />
        <p className="paper-summary">{paper.summary}</p>
        <div className="paper-actions">
          <External className="button primary" href={paper.url}>
            <span><span className="pdf-label">Read on </span>IEEE Xplore</span> <ArrowUpRight size={17} />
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

function ResearchPoster() {
  return (
    <article id="poster" className="paper poster" aria-labelledby="poster-title">
      <div className="paper-info">
        <span>
          <Presentation size={18} aria-hidden="true" /> Research poster
        </span>
        <External className="poster-preview" href={poster.pdf}>
          <img src={poster.preview} alt="Open the full pothole detection poster (PDF)"
            loading="lazy" width="1100" height="900" />
        </External>
      </div>
      <div className="paper-body">
        <h3 id="poster-title">{poster.reportTitle}</h3>
        <p>Research poster · <em>{poster.title}</em></p>
        <Byline authors={poster.authors} />
        <p className="paper-summary">
          The poster describes how we combined YOLO11 object detection with BoT-SORT tracking to identify
          individual potholes across consecutive video frames and prevent duplicate counts.
        </p>
        <p className="paper-summary">
          For my individual capstone, I extended this work by testing MobileNetV3-Small and
          a Vision Transformer to distinguish potholes from shadows and pavement repairs.
          On 113 held-out images, the transformer removed 10.2% of false positives while
          retaining 96.43% of correct detections.
        </p>
        <div className="paper-actions">
          <External className="button primary" href={poster.report}>
            <span>Final report<span className="pdf-label"> (PDF)</span></span> <ArrowUpRight size={17} />
          </External>
          <External className="button secondary" href={poster.pdf}>
            <span>View poster<span className="pdf-label"> (PDF)</span></span> <ArrowUpRight size={17} />
          </External>
        </div>
      </div>
    </article>
  )
}

function Studies() {
  return (
    <div className="studies">
      <article id="ubifacetemp" aria-labelledby="ubifacetemp-title">
        <p className="study-kind">
          <ScanFace size={18} aria-hidden="true" /> Research prototype
        </p>
        <h3 id="ubifacetemp-title">UbiFaceTemp</h3>
        <p>
          Developed iOS and Android research prototypes to collect paired facial video
          recordings and thermometer readings for non-contact body temperature estimation.
          The prototypes display simulated estimates.
        </p>
      </article>
      <article id="forecasting" aria-labelledby="forecasting-title">
        <p className="study-kind">
          <ChartLine size={18} aria-hidden="true" /> Course final report
        </p>
        <h3 id="forecasting-title">Smart Home Electricity Consumption Forecasting Using Machine Learning</h3>
        <p>
          Compared four methods to predict appliance electricity use one hour ahead.
          Ridge Regression using only historical readings achieved the lowest test MAE (41.48 Wh),
          while tuned Ridge Regression achieved the lowest test RMSE (79.71 Wh), both under
          normal sensor conditions. Built two
          interactive dashboards and evaluated model performance under simulated sensor failure.
        </p>
        <External className="text-link" href={forecastingReport}>
          Read final report (PDF) <ArrowUpRight size={16} />
        </External>
      </article>
    </div>
  )
}

export default function Research() {
  return (
    <div id="research">
      <section aria-label="Research publications">
        {publications.map((paper) => (
          <Publication key={paper.doi} paper={paper} />
        ))}
      </section>
      <section aria-label="Research poster and studies">
        <ResearchPoster />
        <Studies />
      </section>
    </div>
  )
}
