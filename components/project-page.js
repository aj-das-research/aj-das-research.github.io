import NextLink from 'next/link'
import Layout from './layouts/article'
import projects from '../lib/projects'
import { T, useTr } from '../lib/i18n'

const statusLabel = {
  published: { en: 'Published', zh: '已发表' },
  accepted: { en: 'Accepted', zh: '已接收' },
  'under review': { en: 'Under review', zh: '在审' },
  'in progress': { en: 'In progress', zh: '进行中' },
  tool: { en: 'Open-source tool', zh: '开源工具' }
}

const Name = ({ item, tr }) => {
  const name = tr(item.name)
  if (!item.href) return name
  return item.href.startsWith('/') ? (
    <NextLink href={item.href} scroll={false}>
      {name}
    </NextLink>
  ) : (
    <a href={item.href} target="_blank" rel="noopener noreferrer">
      {name}
    </a>
  )
}

// One project page. All four share this layout: the question, then
// motivation, core idea and vision, the work by line of work (the lanes of
// the research map), the people, and links to the projects before and after.
const ProjectPage = ({ id }) => {
  const tr = useTr()
  const i = projects.findIndex(p => p.id === id)
  const p = projects[i]
  const prev = projects[i - 1]
  const next = projects[i + 1]

  return (
    <Layout title={tr(p.title)}>
      <div className="crumb">
        <NextLink href="/works/" scroll={false}>
          <T en="Projects" zh="研究项目" />
        </NextLink>{' '}
        ›{' '}
        <T
          en={`Project ${i + 1} of ${projects.length}`}
          zh={`第 ${i + 1} 个项目，共 ${projects.length} 个`}
        />
      </div>
      <h1 className="page-title">{tr(p.title)}</h1>
      <p className="page-lead">{tr(p.question)}</p>

      <dl className="brief">
        <dt>
          <T en="Motivation" zh="动机" />
        </dt>
        <dd>{tr(p.motivation)}</dd>
        <dt>
          <T en="Core idea" zh="核心思路" />
        </dt>
        <dd>{tr(p.idea)}</dd>
        <dt>
          <T en="Vision" zh="愿景" />
        </dt>
        <dd>{tr(p.vision)}</dd>
      </dl>

      <h2 className="sec-h" style={{ marginTop: '1.6rem' }}>
        <T en="Work so far" zh="已有工作" />
      </h2>
      {p.groups.map(g => (
        <section className="work-group" key={g.key}>
          <h3>{tr(g)}</h3>
          <ul className="work-list">
            {p.work
              .filter(item => item.group === g.key)
              .map(item => {
                const done =
                  item.status === 'published' || item.status === 'accepted'
                return (
                  <li key={tr(item.name)}>
                    <span className="nm">
                      <Name item={item} tr={tr} />
                    </span>
                    {item.venue && (
                      <span className="chip" style={{ marginLeft: '.4rem' }}>
                        {item.venue}
                      </span>
                    )}
                    {!done && (
                      <span className="status">
                        {tr(statusLabel[item.status])}
                      </span>
                    )}
                    <span className="tx">{tr(item.text)}</span>
                  </li>
                )
              })}
          </ul>
        </section>
      ))}

      {p.people && (
        <>
          <h2 className="sec-h" style={{ marginTop: '1.6rem' }}>
            <T en="With" zh="合作者" />
          </h2>
          <div className="collab">
            {p.people.map(c => (
              <div className="card" key={c.href}>
                {c.logo && <img src={c.logo.src} alt={c.logoAlt} />}
                <div className="who">
                  <a href={c.href} target="_blank" rel="noopener noreferrer">
                    {tr(c.name)}
                  </a>
                </div>
                <div>{tr(c.title)}</div>
              </div>
            ))}
          </div>
        </>
      )}

      <nav className="step-nav">
        {prev ? (
          <NextLink href={`/works/${prev.id}/`} scroll={false}>
            <small>
              ← <T en="Previous project" zh="上一个项目" />
            </small>
            {tr(prev.title)}
          </NextLink>
        ) : (
          <span />
        )}
        {next ? (
          <NextLink
            href={`/works/${next.id}/`}
            scroll={false}
            style={{ textAlign: 'right' }}
          >
            <small>
              <T en="Next project" zh="下一个项目" /> →
            </small>
            {tr(next.title)}
          </NextLink>
        ) : (
          <span />
        )}
      </nav>
    </Layout>
  )
}

export default ProjectPage
