import Video from './video'
import site from '../lib/site'
import { T, useTr } from '../lib/i18n'

const linkLabels = {
  paper: '论文',
  code: '代码',
  'project page': '项目主页',
  video: '视频'
}

// One paper: year on the left, then serif title with bracketed links,
// authors and venue.
const Publication = ({ p }) => {
  const tr = useTr()
  const year = (p.venue.match(/\d{4}/) || [''])[0]
  const links = Object.entries(p.links || {}).filter(([, href]) => href)
  return (
    <div className="pub-row">
      <div className="year">{year}</div>
      <div>
        <span className="title">{p.title}</span>
        {links.length > 0 && (
          <span className="links">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                [{tr({ en: label, zh: linkLabels[label] || label })}]
              </a>
            ))}
          </span>
        )}
        <div className="authors">
          {p.authors.split(', ').map((name, i) => (
            <span key={name}>
              {i > 0 && ', '}
              {name === site.name ? <strong>{name}</strong> : name}
              {(p.equal || []).includes(name) && '*'}
            </span>
          ))}
          {p.equal && (
            <span style={{ opacity: 0.7 }}>
              {' '}
              {p.publishedOrder ? (
                <T
                  en={`(*equal contribution; published order: ${p.publishedOrder})`}
                  zh={`（*同等贡献；发表时的作者顺序：${p.publishedOrder}）`}
                />
              ) : (
                <T en="(*equal contribution)" zh="（*同等贡献）" />
              )}
            </span>
          )}
        </div>
        <div className="venue">
          {p.venue}
          {p.status && ` · ${p.status}`}
        </div>
        {p.video && <Video video={p.video} title={p.title} />}
      </div>
    </div>
  )
}

export default Publication
