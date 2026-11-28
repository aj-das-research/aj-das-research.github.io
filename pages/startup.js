import Layout from '../components/layouts/article'
import { T, useTr } from '../lib/i18n'
import logo from '../public/images/works/medos_eyecatch.png'

const MEDOS = 'https://medos.tech/'

// Same furniture as the other pages: page title and lead, section headings,
// body text at the site's normal size.
const products = [
  {
    name: 'AI PACS',
    tag: { en: 'Radiology reporting', zh: '放射学报告' },
    text: {
      en: 'An AI-native picture archiving and communication system that reads imaging studies and drafts the radiology report end to end. A radiologist reviews, corrects and signs off every report before it reaches the care team.',
      zh: '一款 AI 原生的影像归档与通信系统（PACS），可读取影像检查并端到端起草放射学报告。每份报告在送达医疗团队之前，都由放射科医生审阅、修改并签发。'
    }
  },
  {
    name: 'ANAMORA',
    tag: { en: 'Digital identity of human health', zh: '人类健康的数字身份' },
    text: {
      en: 'A conversational AI that talks with patients before their visit and collects and analyses their history, so the doctor starts the consultation informed. It keeps each person’s health record in one place, from device readings to prescriptions, and links records across a family.',
      zh: '一款对话式 AI，在患者就诊前与其交流，收集并分析病史，让医生在问诊开始时就已掌握情况。它将每个人的健康记录（从设备读数到处方）集中保存在一处，并关联家庭成员之间的记录。'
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
          <p className="page-lead" style={{ marginBottom: '.9rem' }}>
            <T
              en={
                <>
                  I co-founded <strong>MedOS Limited</strong>, where I am CTO.
                  We build medical agentic AI that takes on complete clinical
                  workflows, with clinicians kept in control.
                </>
              }
              zh={
                <>
                  我联合创立了 <strong>MedOS Limited</strong> 并担任
                  CTO。我们构建医疗智能体
                  AI，承担完整的临床工作流程，同时让临床医生始终掌握主导权。
                </>
              }
            />
          </p>
          <div className="pills" style={{ margin: 0 }}>
            <a href={MEDOS} target="_blank" rel="noopener noreferrer">
              medos.tech ↗
            </a>
          </div>
          <p className="startup-note">
            <T
              en="Company and product inquiries go through the MedOS Limited website. Academic mail goes to my university address."
              zh="公司与产品相关事宜请通过 MedOS Limited 网站联系；学术邮件请发送至我的大学邮箱。"
            />
          </p>
        </div>
        <img
          src={logo.src}
          alt={tr({ en: 'MedOS Limited logo', zh: 'MedOS Limited 标志' })}
        />
      </div>

      <h2 className="sec-h">
        <T en="Products" zh="产品" />
        <small>
          <T
            en="in development, launching January 2027"
            zh="开发中，将于 2027 年 1 月发布"
          />
        </small>
      </h2>
      <ul className="work-list">
        {products.map(p => (
          <li key={p.name}>
            <span className="nm">{p.name}</span>
            <span className="chip" style={{ marginLeft: '.4rem' }}>
              {tr(p.tag)}
            </span>
            <span className="tx">{tr(p.text)}</span>
          </li>
        ))}
      </ul>

      <h2 className="sec-h" style={{ marginTop: '1.6rem' }}>
        <T en="How it connects to my research" zh="与我的研究的关系" />
      </h2>
      <div className="prose">
        <p>
          <T
            en="MedOS Limited is where the research meets clinical practice. A report drafted by a model is useful only if a radiologist can check each finding against the image, which is the grounding problem I study. A record assembled by several AI agents is trustworthy only if every entry can be traced to its source, which is the provenance problem."
            zh="MedOS Limited 是我的研究与临床实践相结合的地方。模型起草的报告，只有当放射科医生能够对照影像核查每一项发现时才有用，这正是我研究的定位问题；由多个 AI 智能体汇集而成的健康记录，只有当每一条内容都能追溯到来源时才值得信任，这正是溯源问题。"
          />
        </p>
      </div>
    </Layout>
  )
}

export default Startup
