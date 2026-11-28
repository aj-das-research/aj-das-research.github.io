import topics from '../lib/research-map'
import { T, useTr } from '../lib/i18n'

// Papers by topic (columns) and year (rows). A vertical line joins the papers
// of one topic from its newest to its oldest.
const DOT_FIRST = '1.1rem' // centre of a dot in the first item of a cell
const DOT = '.8rem' // centre of a dot in any later item

const ResearchMap = () => {
  const tr = useTr()
  const all = topics.flatMap(t => t.papers)
  const years = [...new Set(all.map(p => p.year))].sort((a, b) => b - a)

  return (
    <figure className="rmap" aria-label="Map of my papers by topic and year">
      <div className="rmap-grid" style={{ '--cols': topics.length }}>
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
          ...topics.map(t => {
            const ys = t.papers.map(p => p.year)
            const newest = Math.max(...ys)
            const oldest = Math.min(...ys)
            const here = t.papers.filter(p => p.year === year)
            const many = t.papers.length > 1
            const first = t.papers.find(p => p.year === newest)
            const last = [...t.papers].reverse().find(p => p.year === oldest)
            return (
              <ul className="rmap-cell" key={t.name.en + year}>
                {here.length === 0 && year < newest && year > oldest && (
                  <li className="gap">
                    <span className="ln" style={{ top: 0, bottom: 0 }} />
                  </li>
                )}
                {here.map((p, i) => {
                  const centre = i === 0 ? DOT_FIRST : DOT
                  return (
                    <li className={p.open ? 'dot open' : 'dot'} key={p.name}>
                      {many && (
                        <span
                          className="ln"
                          style={{
                            top: p === first ? centre : 0,
                            bottom: p === last ? `calc(100% - ${centre})` : 0
                          }}
                        />
                      )}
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
                        <a title={p.title}>{p.name}</a>
                      )}
                      <span className="what">{p.what}</span>
                    </li>
                  )
                })}
              </ul>
            )
          })
        ])}
      </div>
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
          │ <T en="Papers in one line of work" zh="同一研究方向的论文" />
        </span>
      </figcaption>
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
