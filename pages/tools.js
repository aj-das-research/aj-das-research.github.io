import Layout from '../components/layouts/article'
import tools from '../lib/tools'
import { T, useTr } from '../lib/i18n'

const linkLabels = { code: '代码', docs: '文档' }

const Tools = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Tools', zh: '工具' })}>
      <h1 className="page-title">
        <T en="Tools" zh="工具" />
      </h1>
      <p className="page-lead">
        <T
          en="Open-source software from the research, built to be installed and used."
          zh="源自研究的开源软件，可直接安装使用。"
        />
      </p>

      {tools.map(t => (
        <section className="tool" key={t.id}>
          <h2>{t.name}</h2>
          <div className="chips">
            <span className="chip">{tr(t.tagline)}</span>
            {(t.meta || []).map(m => (
              <span className="status" style={{ marginLeft: 0 }} key={m}>
                {m}
              </span>
            ))}
          </div>
          <p>{tr({ en: t.en, zh: t.zh })}</p>
          <dl>
            <dt>
              <T en="When to use" zh="适用场景" />
            </dt>
            <dd>{tr(t.use)}</dd>
            <dt>
              <T en="Who it's for" zh="适用人群" />
            </dt>
            <dd>{tr(t.who)}</dd>
            {t.with && (
              <>
                <dt>
                  <T en="Co-developed with" zh="合作开发" />
                </dt>
                <dd>{tr(t.with)}</dd>
              </>
            )}
          </dl>
          <div className="lk">
            {Object.entries(t.links || {})
              .filter(([, href]) => href)
              .map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  [{tr({ en: label, zh: linkLabels[label] || label })}]
                </a>
              ))}
          </div>
        </section>
      ))}
    </Layout>
  )
}

export default Tools
