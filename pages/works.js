import NextLink from 'next/link'
import Layout from '../components/layouts/article'
import projects from '../lib/projects'
import { T, useTr } from '../lib/i18n'

const Works = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Projects', zh: '研究项目' })}>
      <h1 className="page-title">
        <T
          en="Traceable medical AI, from one model to many"
          zh="可追溯的医疗 AI：从单个模型到多个模型"
        />
      </h1>
      <p className="page-lead">
        <T
          en="One question runs through my work: what caused this output? The four projects below answer it at growing size, from a single finding in a single scan to a system of models that improves itself."
          zh="我的研究贯穿着同一个问题：这个输出是由什么造成的？下面四个项目在逐步扩大的范围内回答它：从单张影像中的一项发现，到一个能够自我改进的多模型系统。"
        />
      </p>

      <ol className="steps">
        {projects.map((p, i) => {
          const done = p.work.filter(
            x => x.status === 'published' || x.status === 'accepted'
          ).length
          const open = p.work.filter(
            x => x.status === 'under review' || x.status === 'in progress'
          ).length
          return (
            <li key={p.id}>
              <span className="num">{i + 1}</span>
              <NextLink
                className="card"
                href={`/works/${p.id}/`}
                scroll={false}
              >
                <h2>{tr(p.title)}</h2>
                <p>{tr(p.question)}</p>
                <div className="meta">
                  <T
                    en={`${done} published · ${open} under review or in progress`}
                    zh={`已发表 ${done} 项 · 在审或进行中 ${open} 项`}
                  />
                </div>
              </NextLink>
            </li>
          )
        })}
      </ol>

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
