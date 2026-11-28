import { useEffect, useRef, useState } from 'react'
import topics from '../lib/research-map'
import projects from '../lib/projects'
import { T, useLang, useTr } from '../lib/i18n'

// Papers by topic (columns) and year (rows). Inside a topic every line of
// work has its own lane; a lane can branch out of another. The lanes, the
// branch curves and the dots are drawn in one SVG laid over the grid, from
// the measured position of each label.
const LANE = 13 // distance between two lanes, px
const LEFT = 6 // x of lane 0 inside a topic column, px
const INK = '#131A1D'
const LINE = '#B4BEC2'

const ACCENT = '#1D5C6E'
const BRIGHT = '#3B8595'

// Text for the card: the paper's own note, or its entry on the project pages.
const workText = {}
projects.forEach(pr =>
  pr.work.forEach(x => {
    workText[typeof x.name === 'string' ? x.name : x.name.en] = x.text
  })
)
const noteOf = p => p.note || workText[p.ref || p.name]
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
      setGeo({ w: g.scrollWidth, h: box.height, points })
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
  const links = []
  if (geo && hover) {
    const from = geo.points.find(p => p.k === hover)
    geo.points
      .filter(p => near.has(p.k))
      .forEach(to => {
        const mid = (from.x + to.x) / 2
        links.push(
          <path
            key={to.k}
            d={
              from.t === to.t
                ? `M ${from.x} ${from.y} C ${from.x - 26} ${from.y}, ${to.x - 26} ${to.y}, ${to.x} ${to.y}`
                : `M ${from.x} ${from.y} C ${mid} ${from.y}, ${mid} ${to.y}, ${to.x} ${to.y}`
            }
          />
        )
      })
  }
  const shown = hover && all.find(p => p.name === hover)
  const shownTopic = shown && topics.find(t => t.papers.includes(shown))

  return (
    <figure
      className={hover ? 'rmap has-hover' : 'rmap'}
      aria-label="Map of my papers by topic and year"
      onMouseLeave={() => setHover(null)}
    >
      <div className="rmap-grid" ref={grid} style={{ '--cols': topics.length }}>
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
            <g
              fill="none"
              stroke={BRIGHT}
              strokeWidth="1.4"
              strokeDasharray="2 4"
              strokeLinecap="round"
              className="rmap-links"
            >
              {links}
            </g>
            {geo.points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={p.k === hover ? 4.6 : p.open ? 3.7 : 3.5}
                fill={p.open ? '#FAFAF8' : p.k === hover ? ACCENT : INK}
                stroke={p.open ? (p.k === hover ? ACCENT : INK) : 'none'}
                strokeWidth="1.5"
                opacity={isOn(p.k) ? 1 : 0.25}
              />
            ))}
          </svg>
        )}

        <div />
        {topics.map(t => (
          <div className="rmap-topic" key={t.name.en}>
            <h3>
              {tr(t.name)}
              <span>{t.papers.length}</span>
            </h3>
            <p>{tr(t.desc)}</p>
          </div>
        ))}

        {years.map(year => [
          <div className="rmap-year" key={year}>
            {year}
          </div>,
          ...topics.map((t, ti) => (
            <ul
              className="rmap-cell"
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
      <div className="rmap-foot">
        <figcaption className="rmap-legend">
          <span>
            ●{' '}
            <T
              en="One paper, in its topic and year"
              zh="一篇论文，按主题与年份排列"
            />
          </span>
          <span>
            ○ <T en="Under review" zh="在审" />
          </span>
          <span>
            ⎯ <T en="Papers in one line of work" zh="同一研究方向的论文" />
          </span>
          <span>
            ┄{' '}
            <T
              en="Related work elsewhere, shown when you point at a paper"
              zh="其他方向的相关工作，指向论文时显示"
            />
          </span>
        </figcaption>
        <div
          className={shown ? 'rmap-card on' : 'rmap-card'}
          aria-live="polite"
        >
          {shown ? (
            <>
              <div className="ttl">{splitTitle(shown)[0]}</div>
              <div className="meta">
                <span className="chip">
                  {shown.open
                    ? tr({ en: 'Under review', zh: '在审' })
                    : splitTitle(shown)[1]}
                </span>
                <span>
                  {tr(shownTopic.name)} · {tr(shownTopic.lines[shown.lane])}
                </span>
              </div>
              {noteOf(shown) && <p>{tr(noteOf(shown))}</p>}
            </>
          ) : (
            <p className="hint">
              <T
                en="Point at a paper to see what it is and how it connects to the others."
                zh="将鼠标指向一篇论文，查看它的内容以及与其他工作的联系。"
              />
            </p>
          )}
        </div>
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
