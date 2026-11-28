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
            en="Medical vision-language models are trained to match radiologists’ reports and are scored against the same reports. Neither step requires the model to use the image: a report written without the scan earns most of the score, and attention maps do not show what the model relied on. The gap widens when several models work together, because nothing records which model produced which part."
            zh="医学视觉语言模型以放射科医生的报告为训练目标，又以同样的报告来评分。这两步都不要求模型真正使用影像：一份不看影像写出的报告就能拿到大部分分数，而注意力图也无法说明模型依据了什么。当多个模型协同工作时，这一缺口更大，因为没有任何记录能说明哪一部分出自哪个模型。"
          />
        </dd>
        <dt>
          <T en="Core idea" zh="核心思路" />
        </dt>
        <dd>
          <T
            en="Treat grounding, reliability and provenance as properties that can be measured and trained, each with a test that can fail. Interventions on the input, such as swapping the patient or perturbing the image, measure whether an output depends on the evidence. Supervised evidence tokens and verifiable rewards train for it. Sequential tests with stated error rates decide when to answer, when to deploy an update and which agent to name."
            zh="把定位、可靠性与溯源当作可以度量、可以训练的性质，并为每一种性质配上一个可能不通过的检验。对输入进行干预（例如更换患者或扰动图像），可以度量输出是否依赖于证据；受监督的证据词元与可验证的奖励用于训练这种依赖；带有明确错误率的序贯检验则决定何时作答、何时部署更新，以及指认哪个智能体。"
          />
        </dd>
        <dt>
          <T en="Vision" zh="愿景" />
        </dt>
        <dd>
          <T
            en="To make dependence on evidence a measurable property of multimodal models, reported the way accuracy is today, and to carry it from one finding in a 3D scan to systems of models that improve themselves with statistical guarantees on what they claim and on who claimed it."
            zh="让“对证据的依赖”成为多模态模型的一项可度量性质，像今天报告准确率那样被报告；并把它从三维影像中的单项发现，推广到能够自我改进的多模型系统，对它们声称了什么、由谁声称提供统计保证。"
          />
        </dd>
      </dl>

      <h2 className="sec-h">
        <T en="Research projects" zh="研究项目" />
      </h2>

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
