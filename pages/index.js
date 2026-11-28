import NextLink from 'next/link'
import {
  IoSchool,
  IoLogoGithub,
  IoLogoLinkedin,
  IoCube,
  IoDocumentText
} from 'react-icons/io5'
import Layout from '../components/layouts/article'
import ResearchMap, { mapSummary } from '../components/research-map'
import site from '../lib/site'
import news from '../lib/news'
import profileImage from '../public/images/profile.jpg'
import { T, useTr } from '../lib/i18n'

const razzak = 'https://scholar.google.com/citations?user=GlXI4N8AAAAJ&hl=en'
const lukas = 'https://nilslukas.github.io/'
const rajpurkar = 'https://www.pranavrajpurkar.com/'
const zhou = 'https://www.zongweiz.com/'
const mbzuai = 'https://mbzuai.ac.ae/'
const medos = 'https://medos.tech/'

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

const In = ({ href, children }) => (
  <NextLink href={href} scroll={false}>
    {children}
  </NextLink>
)

// Newest first: [years, role (en, zh), place].
const career = [
  ['2026–now', { en: 'PhD student', zh: '博士生' }, 'MBZUAI'],
  ['2026–now', { en: 'Co-founder and CTO', zh: '联合创始人兼 CTO' }, 'MedOS'],
  ['2026', { en: 'Research Engineer', zh: '研究工程师' }, 'MBZUAI'],
  ['2025–26', { en: 'AI Engineer', zh: 'AI 工程师' }, 'Innovxcare AI'],
  ['2025', { en: 'AI Researcher', zh: 'AI 研究员' }, 'GE HealthCare'],
  [
    '2023–24',
    { en: 'Research Fellow', zh: '研究员' },
    'Northwestern University'
  ],
  ['2023', { en: 'B.Tech.', zh: '工学学士' }, 'MAKAUT, India']
]

const Home = () => {
  const tr = useTr()
  const map = mapSummary()
  const pills = [
    { href: site.links.scholar, icon: <IoSchool />, label: 'Scholar' },
    { href: site.links.github, icon: <IoLogoGithub />, label: 'GitHub' },
    { href: site.links.linkedin, icon: <IoLogoLinkedin />, label: 'LinkedIn' },
    { href: site.links.huggingface, icon: <IoCube />, label: 'Hugging Face' }
  ]

  return (
    <Layout>
      <section className="about-grid">
        <aside className="profile">
          <img
            src={profileImage.src}
            alt={tr({
              en: 'Portrait of Abhijit Das',
              zh: 'Abhijit Das 的照片'
            })}
          />

          <div className="contact">
            <h2>
              <T en="Contact" zh="联系方式" />
            </h2>
            <div className="group">
              <span className="tag tag-academic">
                <T en="Academic" zh="学术" />
              </span>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                🏫 <A href={mbzuai}>MBZUAI, Abu Dhabi, UAE</A>
              </p>
            </div>
            <div className="group">
              <span className="tag tag-startup">
                <T en="Startup" zh="创业" />
              </span>
              <p>
                🚀 <A href={medos}>MedOS, UAE</A>
              </p>
            </div>
            <p className="note">
              <T
                en="Company inquiries go through the MedOS website."
                zh="公司相关事宜请通过 MedOS 网站联系。"
              />
            </p>
          </div>

          <div>
            <h2>
              <T en="Career" zh="履历" />
            </h2>
            <table className="career">
              <tbody>
                {career.map(([when, role, place]) => (
                  <tr key={when + place}>
                    <td className="when">{when}</td>
                    <td>
                      {tr(role)}
                      <br />
                      <i>{place}</i>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </aside>

        <div className="info">
          <T
            en={
              <>
                <p>
                  Hi, I&apos;m Abhijit. I&apos;m a <strong>PhD student</strong>{' '}
                  in Machine Learning at <A href={mbzuai}>MBZUAI</A> in Abu
                  Dhabi, advised by <A href={razzak}>Prof. Imran Razzak</A> and{' '}
                  <A href={lukas}>Prof. Nils Lukas</A>. I work on{' '}
                  <In href="/works/grounding-reasoning/">
                    hallucination and grounding in medical vision-language
                    models
                  </In>
                  ,{' '}
                  <In href="/works/3d-medical-imaging/">
                    3D CT and MR foundation models
                  </In>
                  ,{' '}
                  <In href="/works/models-that-check/">
                    self-improving multi-agent systems
                  </In>
                  , and{' '}
                  <In href="/works/watermarking/">
                    provenance and attribution for AI agents
                  </In>
                  .
                </p>
                <p>
                  The common thread is tracing an output back to what caused it:
                  a finding to a region of the scan, a passage to the agent that
                  wrote it, a gain to the change that produced it. My papers
                  appear at <strong>EMNLP</strong>, <strong>ECCV</strong> and{' '}
                  <strong>MICCAI</strong>, on decoding-time hallucination
                  control, test-time adaptation and out-of-distribution
                  detection, and reinforcement-learning post-training.
                </p>
                <p>
                  I collaborate with{' '}
                  <A href={rajpurkar}>Prof. Pranav Rajpurkar</A> at Harvard
                  Medical School and <A href={zhou}>Prof. Zongwei Zhou</A> at
                  Johns Hopkins University, and I co-founded{' '}
                  <In href="/startup/">MedOS</In>, a startup building medical
                  agentic AI. Before the PhD I spent three years building
                  clinical AI systems, most recently as an AI Researcher at GE
                  HealthCare.
                </p>
              </>
            }
            zh={
              <>
                <p>
                  你好，我是 Abhijit。我是阿布扎比 <A href={mbzuai}>MBZUAI</A>{' '}
                  机器学习专业的<strong>博士生</strong>，导师为{' '}
                  <A href={razzak}>Imran Razzak 教授</A>和{' '}
                  <A href={lukas}>Nils Lukas 教授</A>。我的研究方向包括
                  <In href="/works/grounding-reasoning/">
                    医学视觉语言模型中的幻觉与定位
                  </In>
                  、
                  <In href="/works/3d-medical-imaging/">
                    三维 CT 与 MR 基础模型
                  </In>
                  、
                  <In href="/works/models-that-check/">
                    自我改进的多智能体系统
                  </In>
                  ，以及
                  <In href="/works/watermarking/">AI 智能体的溯源与归因</In>。
                </p>
                <p>
                  贯穿其中的主线是把输出追溯到它的成因：一项发现对应影像中的某个区域，一段内容对应写下它的智能体，一次提升对应带来它的改动。我的论文发表于{' '}
                  <strong>EMNLP</strong>、<strong>ECCV</strong> 和{' '}
                  <strong>MICCAI</strong>
                  ，内容涉及解码阶段的幻觉抑制、测试时适应与分布外检测，以及基于强化学习的后训练。
                </p>
                <p>
                  我与哈佛医学院的 <A href={rajpurkar}>Pranav Rajpurkar 教授</A>
                  和约翰斯·霍普金斯大学的 <A href={zhou}>Zongwei Zhou 教授</A>
                  开展合作研究，并联合创立了 <In href="/startup/">MedOS</In>
                  ，一家构建医疗智能体 AI
                  的初创公司。攻读博士之前，我有三年构建临床 AI
                  系统的经验，最近一份工作是 GE 医疗的 AI 研究员。
                </p>
              </>
            }
          />

          <div className="pills">
            {pills.map(p => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.icon} {p.label}
              </a>
            ))}
            <NextLink href="/cv/" scroll={false}>
              <IoDocumentText /> <T en="CV" zh="简历" />
            </NextLink>
          </div>

          <h2 className="sec-h">
            <T en="Latest News" zh="最新动态" />
          </h2>
          <div className="news-list">
            {news.map(n => (
              <div className="news-item" key={n.id}>
                <span className="when">{n.when}</span>
                <span>{tr({ en: n.en, zh: n.zh })}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ marginTop: '2.75rem' }}>
        <h2 className="sec-h">
          <T en="Research map" zh="研究图谱" />
          <small>
            <T
              en={`${map.papers} papers and ${map.open} under review, ${map.from} to ${map.to}`}
              zh={`${map.papers} 篇已发表、${map.open} 篇在审，${map.from}–${map.to}`}
            />
          </small>
        </h2>
        <ResearchMap />
      </section>
    </Layout>
  )
}

export default Home
