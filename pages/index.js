import NextLink from 'next/link'
import { useEffect, useRef } from 'react'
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
import { T, useLang, useTr } from '../lib/i18n'

// How many news items are visible before the list scrolls.
const NEWS_SHOWN = 4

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

// Newest first: [years, role (en, zh), place]. Kept to five rows; the full
// history is on the CV page.
const career = [
  ['2026–now', { en: 'PhD student', zh: '博士生' }, 'MBZUAI'],
  [
    '2026–now',
    { en: 'Co-founder and CTO', zh: '联合创始人兼 CTO' },
    'MedOS Limited'
  ],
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
  const { lang } = useLang()
  const newsList = useRef(null)
  // The news list shows the newest NEWS_SHOWN items and scrolls for the rest;
  // its height is measured because items wrap to different numbers of lines.
  useEffect(() => {
    const fit = () => {
      const el = newsList.current
      if (!el) return
      const next = el.children[NEWS_SHOWN]
      el.style.maxHeight = next
        ? `${next.offsetTop - el.children[0].offsetTop - 4}px`
        : ''
    }
    fit()
    window.addEventListener('resize', fit)
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit)
    return () => window.removeEventListener('resize', fit)
  }, [lang])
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
                🚀 <A href={medos}>MedOS Limited, UAE</A>
              </p>
            </div>
            <p className="note">
              <T
                en="Company inquiries go through the MedOS Limited website."
                zh="公司相关事宜请通过 MedOS Limited 网站联系。"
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
                  medical vision-language models and multi-agent systems, and on{' '}
                  <strong>world models</strong>.
                </p>
                <p>
                  My recent papers at <strong>ICLR</strong>,{' '}
                  <strong>EMNLP</strong>, <strong>ECCV</strong> and{' '}
                  <strong>MICCAI</strong>{' '}
                  <In href="/works/grounding-reasoning/">
                    reduce hallucination in models that read medical scans and
                    write reports
                  </In>
                  . I am now extending this work to{' '}
                  <In href="/works/grounding-reasoning/">3D CT and MR</In>, and
                  to systems in which{' '}
                  <In href="/works/multi-agent-systems/">
                    several models check one another
                  </In>{' '}
                  and{' '}
                  <In href="/works/multi-agent-systems/">
                    each contribution can be attributed to the model that made
                    it
                  </In>
                  .
                </p>
                <p>
                  I collaborate with{' '}
                  <A href={rajpurkar}>Prof. Pranav Rajpurkar</A> at Harvard
                  Medical School and <A href={zhou}>Prof. Zongwei Zhou</A> at
                  Johns Hopkins University. I also co-founded{' '}
                  <In href="/startup/">MedOS Limited</In>, a startup building AI
                  for clinical workflows. Before the PhD I spent three years
                  building clinical AI systems, most recently as an AI
                  Researcher at GE HealthCare.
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
                  <strong>定位、可靠性与溯源</strong>，以及
                  <strong>世界模型</strong>。
                </p>
                <p>
                  我近期发表于 <strong>ICLR</strong>、<strong>EMNLP</strong>、
                  <strong>ECCV</strong> 和 <strong>MICCAI</strong>{' '}
                  的论文，致力于
                  <In href="/works/grounding-reasoning/">
                    减少阅读医学影像并撰写报告的模型所产生的幻觉
                  </In>
                  。目前我正将这些工作扩展到
                  <In href="/works/grounding-reasoning/">三维 CT 与 MR</In>
                  ，以及这样的系统：其中
                  <In href="/works/multi-agent-systems/">多个模型相互核查</In>
                  ，并且
                  <In href="/works/multi-agent-systems/">
                    每一份贡献都能归因于做出它的模型
                  </In>
                  。
                </p>
                <p>
                  我与哈佛医学院的 <A href={rajpurkar}>Pranav Rajpurkar 教授</A>
                  和约翰斯·霍普金斯大学的 <A href={zhou}>Zongwei Zhou 教授</A>
                  开展合作研究。我还联合创立了{' '}
                  <In href="/startup/">MedOS Limited</In>
                  ，一家为临床工作流程构建 AI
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
          <div
            className="news-list"
            ref={newsList}
            tabIndex={0}
            role="region"
            aria-label={tr({ en: 'Latest news', zh: '最新动态' })}
          >
            {news.map(n => (
              <div className="news-item" key={n.id}>
                <span className="when">{n.when}</span>
                <span>{tr({ en: n.en, zh: n.zh })}</span>
              </div>
            ))}
          </div>
          {news.length > NEWS_SHOWN && (
            <p className="news-more">
              <T en="↓ Scroll for earlier news" zh="↓ 向下滚动查看更早的动态" />
            </p>
          )}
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
