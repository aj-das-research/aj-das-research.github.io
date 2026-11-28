import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import projects from '../lib/projects'
import { T, useTr } from '../lib/i18n'

const statusLabel = {
  'under review': { en: 'Under review', zh: '在审' },
  'in progress': { en: 'In progress', zh: '进行中' },
  tool: { en: 'Open-source tool', zh: '开源工具' }
}

const Works = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Projects', zh: '研究项目' })}>
      <h1 className="page-title">
        <T
          en="Grounding, reliability and provenance in medical AI"
          zh="医疗 AI 中的定位、可靠性与溯源"
        />
      </h1>
      <p className="page-lead">
        <T
          en="I work on grounding, reliability and provenance in medical vision-language models and multi-agent systems."
          zh="我研究医学视觉语言模型与多智能体系统中的定位、可靠性与溯源。"
        />
      </p>

      <dl className="brief">
        <dt>
          <T en="Motivation" zh="动机" />
        </dt>
        <dd>
          <T
            en="Medical AI became fluent before it became checkable. A model sounds just as sure whether or not it looked at the image, and when several models work together, nobody can say which one wrote what."
            zh="医疗 AI 先变得流畅，却还没有变得可核查。无论是否真的看了影像，模型听起来都同样笃定；而当多个模型协同工作时，没有人说得清哪一部分出自谁手。"
          />
        </dd>
        <dt>
          <T en="Core idea" zh="核心思路" />
        </dt>
        <dd>
          <T
            en="Three properties, built in order. Grounding: each finding depends on the scan. Reliability: a model knows when not to answer, and adapts only when the update is shown to help. Provenance: every contribution can be traced to the agent that made it."
            zh="按顺序建立三种性质。定位：每一项发现都以影像为依据。可靠性：模型知道何时不该作答，并且只在更新被证明有益时才进行适应。溯源：每一份贡献都能追溯到做出它的智能体。"
          />
        </dd>
        <dt>
          <T en="Vision" zh="愿景" />
        </dt>
        <dd>
          <T
            en="A clinical assistant made of several models that a radiologist can check, finding by finding."
            zh="一个由多个模型组成的临床助手，放射科医生可以逐项核查它的每一个发现。"
          />
        </dd>
      </dl>

      <h2 className="sec-h">
        <T en="Four projects, one line" zh="四个项目，一条主线" />
      </h2>
      <p className="page-lead" style={{ marginBottom: '1.2rem' }}>
        <T
          en="Follow the line down: each numbered project grows out of the one before it, and each branch is a line of work with its papers."
          zh="沿着主线向下看：每个编号项目都由前一个生长而来，每条分支是一个研究方向及其论文。"
        />
      </p>

      <ol className="tree">
        {projects.map((p, i) => (
          <li key={p.id}>
            <span className="num">{i + 1}</span>
            <NextLink className="head" href={`/works/${p.id}/`} scroll={false}>
              <h2>{tr(p.title)}</h2>
              <p>{tr(p.question)}</p>
            </NextLink>

            <ul className="twigs">
              {p.groups.map(g => (
                <li key={g.key}>
                  <span className="grp">{tr(g)}</span>
                  <ul className="leaves">
                    {p.work
                      .filter(x => x.group === g.key)
                      .map(x => {
                        const done =
                          x.status === 'published' || x.status === 'accepted'
                        return (
                          <li
                            key={tr(x.name)}
                            className={done ? 'done' : undefined}
                          >
                            <span className="nm">{tr(x.name)}</span>
                            {x.venue && <span className="chip">{x.venue}</span>}
                            {!done && (
                              <span className="status">
                                {tr(statusLabel[x.status])}
                              </span>
                            )}
                            <span className="tx">{tr(x.text)}</span>
                          </li>
                        )
                      })}
                  </ul>
                </li>
              ))}
            </ul>

            {p.leads && <div className="leads">↓ {tr(p.leads)}</div>}
          </li>
        ))}
      </ol>

      <p className="tree-key">
        <span className="k done" />{' '}
        <T en="Published or accepted" zh="已发表或已接收" />
        <span className="k" />{' '}
        <T en="Under review or in progress" zh="在审或进行中" />
      </p>

      <h2 className="sec-h" style={{ marginTop: '1.2rem' }}>
        <T en="In practice" zh="落地" />
      </h2>
      <p className="linked" style={{ fontSize: '.94rem' }}>
        <T
          en={
            <>
              The research meets clinical work at{' '}
              <NextLink href="/startup/" scroll={false}>
                MedOS
              </NextLink>
              , the startup I co-founded, and the code we release is on the{' '}
              <NextLink href="/tools/" scroll={false}>
                Tools
              </NextLink>{' '}
              page.
            </>
          }
          zh={
            <>
              这些研究在我联合创立的初创公司{' '}
              <NextLink href="/startup/" scroll={false}>
                MedOS
              </NextLink>{' '}
              与临床工作相结合；我们发布的代码见
              <NextLink href="/tools/" scroll={false}>
                工具
              </NextLink>
              页面。
            </>
          }
        />
      </p>
    </Layout>
  )
}

export default Works
