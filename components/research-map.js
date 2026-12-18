import { useEffect, useRef, useState } from 'react'
import topics from '../lib/research-map'
import projects from '../lib/projects'
import { T, useLang, useTr } from '../lib/i18n'

// Papers by topic (columns) and year (rows). Inside a topic every line of
// work has its own lane; a lane can branch out of another. The lanes, the
// branch curves and the dots are drawn in one SVG laid over the grid, from
// the measured position of each label. Pointing at a paper dims the rest and
// keeps the papers it relates to lit.
const LANE = 13 // distance between two lanes, px
const LEFT = 6 // x of lane 0 inside a topic column, px
const INK = '#131A1D'
const LINE = '#B4BEC2'

const ACCENT = '#0B559F'
const BRIGHT = '#1A6BB8'

// Text for the card: the paper's entry on the project pages.
const workText = {}
projects.forEach(pr =>
  pr.work.forEach(x => {
    workText[typeof x.name === 'string' ? x.name : x.name.en] = x.text
  })
)
const noteOf = p => p.brief || p.note || workText[p.ref || p.name]
// "ICLR 2027" -> "ICLR’27", "Medical Image Analysis, 2026" -> "MedIA’26"
const JOURNAL = {
  'Medical Image Analysis': 'MedIA',
  'Frontiers in Medicine': 'Front. Med.',
  'Computer Methods and Programs in Biomedicine': 'CMPB',
  'Gastrointestinal Endoscopy': 'GIE'
}
const shortVenue = v => {
  if (!v) return null
  const year = (v.match(/\d{2}(\d{2})/) || [])[1]
  const name = v
    .replace(/^Findings of /, '')
    .replace(/,?\s*\d{4}.*$/, '')
    .trim()
  return (JOURNAL[name] || name) + (year ? `’${year}` : '')
}
// The map and the Projects page must tell the same story: topic i is project
// i, lane j is its group j, and every paper has an entry in that group.
topics.forEach((t, i) => {
  const pr = projects[i]
  const fail = why => {
    throw new Error(`research map and projects differ: ${why}`)
  }
  if (!pr || pr.title.en !== t.name.en) fail(`topic "${t.name.en}"`)
  t.lines.forEach((l, j) => {
    if (!pr.groups[j] || pr.groups[j].en !== l.en) fail(`lane "${l.en}"`)
  })
  t.papers.forEach(p => {
    const w = pr.work.find(
      x =>
        (typeof x.name === 'string' ? x.name : x.name.en) === (p.ref || p.name)
    )
    if (!w) fail(`"${p.name}" is not in project "${pr.title.en}"`)
    else if (w.group !== pr.groups[p.lane].key)
      fail(`"${p.name}" is in another group`)
  })
})
// "Title (Venue)" -> ["Title", "Venue"]
const splitTitle = p => {
  const m = (p.title || p.name).match(/^(.*) \(([^()]*)\)$/)
  return m ? [m[1], m[2]] : [p.title || p.name, null]
}
// Links work both ways.
const linked = {}
topics.forEach(t =>
  t.papers.forEach(p =>
    (p.related || []).forEach(r => {
      ;(linked[p.name] = linked[p.name] || new Set()).add(r)
      ;(linked[r] = linked[r] || new Set()).add(p.name)
    })
  )
)

const lanesOf = t => Math.max(...t.papers.map(p => p.lane)) + 1
const padOf = t => LEFT + (lanesOf(t) - 1) * LANE + 15

const ResearchMap = () => {
  const tr = useTr()
  const { lang } = useLang()
  const grid = useRef(null)
  const [geo, setGeo] = useState(null)
  const [hover, setHover] = useState(null)
  const all = topics.flatMap(t => t.papers)
  const years = [...new Set(all.map(p => p.year))].sort((a, b) => b - a)

  useEffect(() => {
    const measure = () => {
      const g = grid.current
      if (!g) return
      const box = g.getBoundingClientRect()
      const points = [...g.querySelectorAll('li[data-t]')].map(li => {
        const mark = li.querySelector('.at').getBoundingClientRect()
        const cell = li.parentElement.getBoundingClientRect()
        const lane = Number(li.dataset.lane)
        return {
          t: Number(li.dataset.t),
          lane,
          k: li.dataset.k,
          open: li.dataset.open === '1',
          x: cell.left - box.left + LEFT + lane * LANE,
          y: mark.top - box.top + mark.height / 2
        }
      })
      const cols = topics.map((_, ti) => {
        const cell = g
          .querySelector(`ul[data-col="${ti}"]`)
          .getBoundingClientRect()
        return { left: cell.left - box.left, width: cell.width }
      })
      setGeo({ w: g.scrollWidth, h: box.height, points, cols })
    }
    measure()
    window.addEventListener('resize', measure)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure)
    }
    return () => window.removeEventListener('resize', measure)
  }, [lang])

  // One vertical line per lane, plus a curve where a lane branches out.
  const paths = []
  if (geo) {
    topics.forEach((t, ti) => {
      const mine = geo.points.filter(p => p.t === ti)
      for (let lane = 0; lane < lanesOf(t); lane++) {
        const pts = mine.filter(p => p.lane === lane).sort((a, b) => a.y - b.y)
        if (!pts.length) continue
        const top = pts[0]
        const bottom = pts[pts.length - 1]
        let d = `M ${top.x} ${top.y} L ${bottom.x} ${bottom.y}`
        const parentLane = (t.join || {})[lane]
        if (parentLane !== undefined) {
          const parent = mine
            .filter(p => p.lane === parentLane && p.y > bottom.y)
            .sort((a, b) => a.y - b.y)[0]
          if (parent) {
            d +=
              ` L ${bottom.x} ${parent.y - 17}` +
              ` C ${bottom.x} ${parent.y - 7}, ${parent.x} ${parent.y - 11}, ${parent.x} ${parent.y}`
          }
        }
        if (pts.length > 1 || parentLane !== undefined) {
          const on = hover && pts.some(p => p.k === hover)
          paths.push(
            <path
              key={`${ti}-${lane}`}
              d={d}
              stroke={on ? ACCENT : undefined}
              opacity={hover && !on ? 0.3 : 1}
            />
          )
        }
      }
    })
  }

  const near = hover ? linked[hover] || new Set() : new Set()
  const isOn = k => !hover || k === hover || near.has(k)
  const shown = hover && all.find(p => p.name === hover)
  const shownTopic = shown && topics.find(t => t.papers.includes(shown))
  // The card goes into another column, the one with most empty space below
  // its papers, so it covers nothing.
  let spot = null
  if (geo && shown) {
    const own = topics.indexOf(shownTopic)
    topics.forEach((_, ti) => {
      if (ti === own) return
      const lowest = Math.max(
        ...geo.points.filter(p => p.t === ti).map(p => p.y)
      )
      const free = geo.h - lowest - 22
      if (!spot || free > spot.free) spot = { ti, free }
    })
  }

  return (
    <figure
      className={hover ? 'rmap has-hover' : 'rmap'}
      aria-label="Map of my papers by topic and year"
      onMouseLeave={() => setHover(null)}
    >
      <div className="rmap-scroll">
        <div
          className="rmap-grid"
          ref={grid}
          style={{ '--cols': topics.length }}
        >
          {geo && (
            <svg
              className="rmap-lines"
              width={geo.w}
              height={geo.h}
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke={LINE}
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                {paths}
              </g>
              {geo.points.map((p, i) => (
                <circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r={
                    p.k === hover
                      ? 4.8
                      : hover && near.has(p.k)
                        ? 4.2
                        : p.open
                          ? 3.7
                          : 3.5
                  }
                  fill={
                    p.open
                      ? '#FAFAF8'
                      : p.k === hover
                        ? ACCENT
                        : hover && near.has(p.k)
                          ? BRIGHT
                          : INK
                  }
                  stroke={
                    p.open
                      ? hover && (p.k === hover || near.has(p.k))
                        ? ACCENT
                        : INK
                      : 'none'
                  }
                  strokeWidth={p.open && hover && near.has(p.k) ? 2 : 1.5}
                  opacity={isOn(p.k) ? 1 : 0.25}
                />
              ))}
            </svg>
          )}

          {shown && spot && (
            <div
              className="rmap-card"
              role="status"
              style={{
                left: geo.cols[spot.ti].left,
                width: Math.max(geo.cols[spot.ti].width - 10, 190)
              }}
            >
              <div className="ttl">
                <span className="chip">
                  {shown.open
                    ? tr({ en: 'Under review', zh: '在审' })
                    : shortVenue(splitTitle(shown)[1])}
                </span>
                {shown.name}
              </div>
              {noteOf(shown) && <p>{tr(noteOf(shown))}</p>}
            </div>
          )}

          <div />
          {topics.map(t => (
            <div className="rmap-topic" key={t.name.en}>
              <h3>
                {tr(t.name)}
                <span>{t.papers.length}</span>
              </h3>
            </div>
          ))}

          {years.map(year => [
            <div className="rmap-year" key={year}>
              {year}
            </div>,
            ...topics.map((t, ti) => (
              <ul
                className="rmap-cell"
                data-col={ti}
                key={t.name.en + year}
                style={{ '--pad': `${padOf(t)}px` }}
              >
                {t.papers
                  .filter(p => p.year === year)
                  .map(p => (
                    <li
                      key={p.name}
                      data-t={ti}
                      data-k={p.name}
                      className={
                        hover === p.name
                          ? 'is-on is-self'
                          : isOn(p.name)
                            ? 'is-on'
                            : undefined
                      }
                      tabIndex={0}
                      onMouseEnter={() => setHover(p.name)}
                      onFocus={() => setHover(p.name)}
                      onBlur={() => setHover(null)}
                      onClick={() => setHover(p.name)}
                      data-lane={p.lane}
                      data-open={p.open ? '1' : '0'}
                    >
                      <i className="at" />
                      {p.href ? (
                        <a
                          href={p.href}
                          title={p.title}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {p.name}
                        </a>
                      ) : (
                        <span className="nm" title={p.title}>
                          {p.name}
                        </span>
                      )}
                      {p.what && <span className="what">{p.what}</span>}
                    </li>
                  ))}
              </ul>
            ))
          ])}
        </div>
      </div>
      <div className="rmap-foot">
        <figcaption className="rmap-legend">
          <span>
            ●{' '}
            <T
              en="One paper, in its topic and year"
              zh="一篇论文，按主题与年份排列"
            />
          </span>
          {topics.some(t => t.papers.some(p => p.open)) && (
            <span>
              ○ <T en="Under review" zh="在审" />
            </span>
          )}
        </figcaption>
      </div>
    </figure>
  )
}

export const mapSummary = () => {
  const all = topics.flatMap(t => t.papers)
  const ys = all.map(p => p.year)
  return {
    papers: all.filter(p => !p.open).length,
    open: all.filter(p => p.open).length,
    topics: topics.length,
    from: Math.min(...ys),
    to: Math.max(...ys)
  }
}

export default ResearchMap
