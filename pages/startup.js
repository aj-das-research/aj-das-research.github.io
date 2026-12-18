import Layout from '../components/layouts/article'
import { T, useTr } from '../lib/i18n'
import logo from '../public/images/works/medos_eyecatch.png'

const MEDOS = 'https://medos.tech/'

// Kept short on purpose: what the company is, the two products in one line
// each, one sentence on how it relates to the research, and where mail goes.
const products = [
  {
    name: 'AI PACS',
    text: {
      en: 'drafts the radiology report from the imaging study; a radiologist reviews and signs every report.',
      zh: '根据影像检查起草放射学报告；每份报告都由放射科医生审阅并签发。'
    }
  },
  {
    name: 'ANAMORA',
    text: {
      en: 'talks with patients before the visit and keeps each person’s health record in one place.',
      zh: '在就诊前与患者交流，并把每个人的健康记录集中保存在一处。'
    }
  }
]

const Startup = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Startup', zh: '创业' })}>
      <div className="startup-head">
        <div>
          <h1 className="page-title">
            <T en="Startup" zh="创业" />
          </h1>
          <p className="page-lead linked">
            <T
              en={
                <>
                  I co-founded{' '}
                  <a href={MEDOS} target="_blank" rel="noopener noreferrer">
                    <strong>MedOS Limited</strong>
                  </a>
                  , where I am CTO. We build medical agentic AI that takes on
                  complete clinical workflows, with clinicians kept in control.
                  It is where my research on grounding and provenance meets
                  clinical practice.
                </>
              }
              zh={
                <>
                  我联合创立了{' '}
                  <a href={MEDOS} target="_blank" rel="noopener noreferrer">
                    <strong>MedOS Limited</strong>
                  </a>{' '}
                  并担任 CTO。我们构建医疗智能体
                  AI，承担完整的临床工作流程，同时让临床医生始终掌握主导权。这也是我关于定位与溯源的研究与临床实践相结合的地方。
                </>
              }
            />
          </p>
          <ul className="startup-products">
            {products.map(p => (
              <li key={p.name}>
                <strong>{p.name}</strong>: {tr(p.text)}
              </li>
            ))}
          </ul>
          <p className="startup-note linked">
            <T
              en={
                <>
                  Both products are in development and launch in January 2027.
                  Company and product inquiries go through{' '}
                  <a href={MEDOS} target="_blank" rel="noopener noreferrer">
                    medos.tech
                  </a>
                  ; academic mail goes to my university address.
                </>
              }
              zh={
                <>
                  两款产品均在开发中，将于 2027 年 1
                  月发布。公司与产品相关事宜请通过{' '}
                  <a href={MEDOS} target="_blank" rel="noopener noreferrer">
                    medos.tech
                  </a>{' '}
                  联系；学术邮件请发送至我的大学邮箱。
                </>
              }
            />
          </p>
        </div>
        <img
          src={logo.src}
          alt={tr({ en: 'MedOS Limited logo', zh: 'MedOS Limited 标志' })}
        />
      </div>
    </Layout>
  )
}

export default Startup
