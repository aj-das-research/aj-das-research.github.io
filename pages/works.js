import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import projects from '../lib/projects'
import { T, useTr } from '../lib/i18n'

const done = x => x.status === 'published' || x.status === 'accepted'
// 'ICLR 2027' -> "ICLR’27"; journals carry their own short `tag`.
const tagOf = (x, tr) => {
  if (x.status === 'tool') return tr({ en: 'tool', zh: '工具' })
  if (!done(x)) return null
  return x.tag || x.venue.replace(/ \d\d(\d\d)$/, '’$1')
}

// The four projects are the four threads of the research map. Each card
// shows the question and the papers by line of work; the text about each
// paper is on the project's own page.
const Works = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Projects', zh: '研究项目' })}>
      <h1 className="page-title">
        <T en="Projects" zh="研究项目" />
      </h1>
      <p className="page-lead">
        <T
          en="I work on grounding, reliability and provenance in medical vision-language models and multi-agent systems, and on world models. Each project gives a property a test that can fail."
          zh="我研究医学视觉语言模型与多智能体系统中的定位、可靠性与溯源，以及世界模型。每个项目都为一种性质配上一个可能不通过的检验。"
        />
      </p>

      <ol className="proj-grid">
        {projects.map((p, i) => (
          <li key={p.id}>
            <NextLink className="head" href={`/works/${p.id}/`} scroll={false}>
              <span className="num">{i + 1}</span>
              <h2>{tr(p.title)}</h2>
              <span className="go">
                {p.work.length} <span aria-hidden="true">→</span>
              </span>
              <p>{tr(p.question)}</p>
            </NextLink>

            {p.groups.map(g => (
              <div className="line" key={g.key}>
                <h3>{tr(g)}</h3>
                <ul>
                  {p.work
                    .filter(x => x.group === g.key)
                    .map(x => {
                      const tag = tagOf(x, tr)
                      return (
                        <li
                          key={tr(x.name)}
                          className={done(x) ? 'done' : undefined}
                        >
                          {tr(x.short || x.name)}
                          {tag && <small>{tag}</small>}
                        </li>
                      )
                    })}
                </ul>
              </div>
            ))}
          </li>
        ))}
      </ol>

      <p className="proj-key">
        <span className="k done" />
        <T en="Published or accepted" zh="已发表或已接收" />
        <span className="k" />
        <T en="Under review or in progress" zh="在审或进行中" />
        <span className="sep">·</span>
        <T
          en={
            <>
              The same four threads by year:{' '}
              <NextLink href="/publications/" scroll={false}>
                research map
              </NextLink>
            </>
          }
          zh={
            <>
              按年份查看这四条主线：
              <NextLink href="/publications/" scroll={false}>
                研究地图
              </NextLink>
            </>
          }
        />
        <span className="sep">·</span>
        <T
          en={
            <>
              In practice:{' '}
              <NextLink href="/startup/" scroll={false}>
                MedOS Limited
              </NextLink>
            </>
          }
          zh={
            <>
              落地：
              <NextLink href="/startup/" scroll={false}>
                MedOS Limited
              </NextLink>
            </>
          }
        />
      </p>
    </Layout>
  )
}

export default Works
