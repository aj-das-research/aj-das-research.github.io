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
                  <strong>grounding, reliability and provenance</strong> in
                  medical vision-language models and multi-agent systems.
                </p>
                <p>
                  A finding should{' '}
                  <In href="/works/grounding-reasoning/">depend on the scan</In>
                  , in 2D images and in{' '}
                  <In href="/works/3d-medical-imaging/">3D CT and MR</In>. A
                  model should know when not to answer, and adapt only when the
                  update is shown to help. When{' '}
                  <In href="/works/models-that-check/">
                    several models work together
                  </In>
                  , it should be clear{' '}
                  <In href="/works/watermarking/">which one wrote what</In>. My
                  papers on these appear at <strong>EMNLP</strong>,{' '}
                  <strong>ECCV</strong> and <strong>MICCAI</strong>.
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
                  <A href={lukas}>Nils Lukas 教授</A>
                  。我研究医学视觉语言模型与多智能体系统中的
                  <strong>定位、可靠性与溯源</strong>。
                </p>
                <p>
                  模型报告的每一项发现都应当
                  <In href="/works/grounding-reasoning/">以影像为依据</In>
                  ，无论是二维图像还是
                  <In href="/works/3d-medical-imaging/">三维 CT 与 MR</In>
                  。模型应当知道何时不该作答，并且只在更新被证明有益时才进行适应。当
                  <In href="/works/models-that-check/">多个模型协同工作</In>
                  时，应当清楚
                  <In href="/works/watermarking/">哪一部分出自谁手</In>
                  。相关论文发表于 <strong>EMNLP</strong>、<strong>ECCV</strong>{' '}
                  和 <strong>MICCAI</strong>。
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
