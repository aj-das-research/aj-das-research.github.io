import { useState } from 'react'
import { IoSchool } from 'react-icons/io5'
import Layout from '../components/layouts/article'
import Publication from '../components/publication'
import ResearchMap from '../components/research-map'
import publications from '../lib/publications'
import site from '../lib/site'
import { T, useTr } from '../lib/i18n'

const Publications = () => {
  const tr = useTr()
  // The venue chips filter the list; null shows every paper.
  const [venue, setVenue] = useState(null)
  // Every paper is listed: conference papers first, then journals, newest first.
  const year = p => Number((p.venue.match(/\d{4}/) || [0])[0])
  const byYear = (a, b) => year(b) - year(a)
  const conference = publications.filter(p => !p.journal).sort(byYear)
  const journal = publications.filter(p => p.journal).sort(byYear)
  // "MICCAI 2026" -> "MICCAI", counted over every paper.
  const count = list => {
    const venues = {}
    list.forEach(p => {
      const v = p.venue.replace(/\s*\d{4}.*/, '')
      venues[v] = (venues[v] || 0) + 1
    })
    return Object.entries(venues).sort((a, b) => b[1] - a[1])
  }
  // One list, newest first; within a year, conference papers come first.
  const venueOf = p => p.venue.replace(/\s*\d{4}.*/, '')
  // Journals appear in the filter under their usual short name; a journal
  // without one is left out of the filter and is found under All.
  const JOURNAL = { 'Medical Image Analysis': 'MedIA' }
  const all = [...conference, ...journal].sort(byYear)
  const shown = venue ? all.filter(p => venueOf(p) === venue) : all

  return (
    <Layout title={tr({ en: 'Publications', zh: '论文' })}>
      <h1
        style={{
          fontFamily: "'Source Serif 4', Georgia, serif",
          fontSize: '1.35rem',
          fontWeight: 500,
          color: '#131A1D',
          marginBottom: '.9rem'
        }}
      >
        <T en="Publications" zh="论文" />
      </h1>

      <ResearchMap />

      <hr
        style={{
          border: 'none',
          borderTop: '1px solid #E2E7E8',
          margin: '1.5rem 0'
        }}
      />

      <div className="venue-summary">
        <span className="label">
          <T en="Filter by venue:" zh="按会议筛选：" />
        </span>
        <button
          type="button"
          className={venue ? 'chip' : 'chip on'}
          aria-pressed={!venue}
          onClick={() => setVenue(null)}
        >
          <T en="All" zh="全部" /> ×{all.length}
        </button>
        {[
          ...count(conference),
          ...count(journal).filter(([v]) => JOURNAL[v])
        ].map(([v, n]) => (
          <button
            type="button"
            className={venue === v ? 'chip on' : 'chip'}
            aria-pressed={venue === v}
            key={v}
            onClick={() => setVenue(venue === v ? null : v)}
          >
            {JOURNAL[v] || v} ×{n}
          </button>
        ))}
      </div>
      <p
        className="linked"
        style={{ color: '#5A6468', fontSize: '.92rem', marginBottom: '1rem' }}
      >
        <T
          en={
            <>
              <strong>Bold</strong> marks me; * marks equal contribution. Also
              on{' '}
            </>
          }
          zh={
            <>
              <strong>粗体</strong>为本人；* 表示同等贡献。另见
            </>
          }
        />
        <a href={site.links.scholar} target="_blank" rel="noopener noreferrer">
          <IoSchool style={{ display: 'inline', verticalAlign: '-2px' }} />{' '}
          Google Scholar
        </a>
        .
      </p>

      {shown.map((p, i) => (
        <Publication
          key={p.title}
          p={p}
          showYear={i === 0 || year(shown[i - 1]) !== year(p)}
        />
      ))}
    </Layout>
  )
}

export default Publications
