import { useEffect, useState } from 'react'
import Head from 'next/head'
import {
  IoBulbOutline,
  IoSchoolOutline,
  IoDocumentTextOutline,
  IoNewspaperOutline,
  IoBriefcaseOutline,
  IoConstructOutline,
  IoCodeSlashOutline,
  IoMailOutline,
  IoGlobeOutline,
  IoDownloadOutline
} from 'react-icons/io5'
import Layout from '../components/layouts/article'
import cv from '../lib/cv'
import zh from '../lib/cv-zh'
import site from '../lib/site'
import { useLang } from '../lib/i18n'

// The CV sheet: a white A4 page in LaTeX type on a grey gutter, with the
// section name in a left column. Layout and type follow the CV page of
// Nils Lukas (nilslukas.github.io/cv.html). The sheet stays white in dark mode.
const FONT =
  'https://cdn.jsdelivr.net/gh/dreampulse/computer-modern-web-font@master/font/Serif'

const css = `
@font-face{font-family:'Computer Modern Serif';font-weight:normal;font-style:normal;src:url('${FONT}/cmunrm.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:bold;font-style:normal;src:url('${FONT}/cmunbx.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:normal;font-style:italic;src:url('${FONT}/cmunti.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:bold;font-style:italic;src:url('${FONT}/cmunbi.woff') format('woff');font-display:swap;}

.cvp{--link:#2a4b8d;--ink:#1a1a1a;--muted:#5a5a5a;
  --cm:'Computer Modern Serif','Latin Modern Roman',Georgia,'Times New Roman',serif;
  --ui:'Inter','Helvetica Neue',Arial,sans-serif;
  --label-w:92pt;--label-gap:12pt;--tag-w:70pt;--tag-gap:10pt;}
.cvp *{box-sizing:border-box;}

/* Tools row: Full / 1 page switch and the PDF button */
.cv-tools{display:flex;justify-content:flex-end;align-items:center;gap:.5rem;
  width:210mm;max-width:100%;margin:0 auto 14px;font-family:var(--ui);}
.cv-switch{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;
  background:#E9EEEF;border-radius:999px;padding:3px;font-size:.8rem;font-weight:600;
  box-shadow:inset 0 0 0 1px rgba(19,26,29,.06);}
.cv-switch button{position:relative;z-index:1;border:0;background:none;cursor:pointer;
  font:inherit;color:#485256;padding:.3rem .8rem;border-radius:999px;transition:color .2s;white-space:nowrap;}
.cv-switch button[aria-pressed="true"]{color:#FAFAF8;}
.cv-switch .knob{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);
  background:#0B559F;border-radius:999px;transition:transform .25s cubic-bezier(.3,.7,.3,1);}
.cv-switch[data-view="short"] .knob{transform:translateX(100%);}
.cv-btn{display:inline-flex;align-items:center;gap:.45rem;background:#0B559F;color:#FAFAF8 !important;
  border-radius:999px;padding:.42rem .95rem;font-size:.82rem;font-weight:600;text-decoration:none !important;
  transition:background .15s,transform .05s;}
.cv-btn:hover{background:#0A4480;}
.cv-btn:active{transform:translateY(1px);}

/* The sheet */
.cv{font-family:var(--cm);font-size:10pt;line-height:1.32;color:var(--ink);
  width:210mm;max-width:100%;margin:0 auto 40px;padding:18mm 20mm;background:#fff;
  box-shadow:0 4px 24px rgba(20,30,45,.13);border-radius:2px;text-align:left;}
.cv a{color:var(--link);text-decoration:none;}
.cv a:hover{text-decoration:underline;}
.cv strong,.cv b{font-weight:700;}

.cv-head{text-align:center;margin-bottom:13pt;}
.cv-head .name{font-size:21pt;font-weight:400;line-height:1.05;margin:0 0 2pt;}
.cv-head .subtitle{font-size:10pt;margin:0;}
.cv-head .contact{font-size:9.5pt;margin-top:1pt;}
.cv-head .contact .ci{display:inline-block;vertical-align:-1.5px;margin-right:.18rem;color:#5a5a5a;}
.cv-head .updated{font-size:8pt;color:var(--muted);margin-top:1pt;}

.sec{position:relative;padding-left:calc(var(--label-w) + var(--label-gap));margin-bottom:9pt;scroll-margin-top:80px;}
.sec-label{position:absolute;left:0;top:0;width:var(--label-w);font-weight:700;line-height:1.28;}
.sec-ic{display:inline-block;margin-right:.34rem;vertical-align:-1.5px;color:#7a869a;}
.sec-body{text-wrap:pretty;}
.sec-note{font-size:7.5pt;color:var(--muted);line-height:1.3;margin-bottom:5pt;}

.line{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;}
.line .dt{white-space:nowrap;font-variant-numeric:tabular-nums;}
.hd{font-weight:700;}
.sub{margin:.05rem 0 .45rem;}
.cv ol.ol{margin:.1rem 0 0;padding-left:1.15rem;list-style:decimal;}
.cv ol.ol li{margin:.06rem 0;}
.cv ul.ul{list-style:none;margin:.08rem 0 .45rem;padding:0;}
.cv ul.ul > li{position:relative;padding-left:.95rem;margin:.08rem 0;}
.cv ul.ul > li::before{content:'\\25AA';position:absolute;left:0;top:-.04em;font-size:.62em;color:#333;line-height:1.9;}

.pub{display:grid;grid-template-columns:var(--tag-w) 1fr;column-gap:var(--tag-gap);
  border-radius:4px;transition:background .12s;margin:0 -8px 6pt;padding:2px 8px;}
.pub:hover{background:#f5f7f9;}
.pub-num{font-family:var(--ui);font-size:7pt;color:#aab2bd;font-weight:600;letter-spacing:.02em;margin-bottom:1.5pt;}
.pub-tag{display:inline-block;font-weight:700;font-size:7.5pt;line-height:1.35;padding:.05rem .3rem;
  border-radius:.28rem;white-space:nowrap;background:#eceff3;color:#33415a;letter-spacing:.01em;}
.pub-tag.v-eacl{background:rgba(168,85,247,.16);color:#6b21a8;}
.pub-tag.v-emnlp{background:rgba(20,184,166,.16);color:#0f766e;}
.pub-tag.v-eccv{background:rgba(37,99,235,.16);color:#1d4ed8;}
.pub-tag.v-miccai{background:rgba(34,197,94,.16);color:#15803d;}
.pub-tag.v-icassp{background:rgba(255,138,76,.18);color:#b85200;}
.pub-tag.v-icpr{background:rgba(168,85,247,.16);color:#6b21a8;}
.pub-tag.v-embc{background:rgba(234,179,8,.18);color:#854d0e;}
.pub-ar{font-size:7.5pt;color:var(--muted);line-height:1.25;margin-top:.5pt;}
.pub-note{font-size:7.5pt;font-weight:700;color:#7a4b00;line-height:1.2;margin-top:1.5pt;}
.pub-order{color:var(--muted);font-size:.92em;}
.pub-title{color:var(--link);hyphens:manual;}
.pub-links{margin-top:2.5pt;font-family:var(--ui);font-size:7.5pt;display:flex;flex-wrap:wrap;gap:.3rem;}
.pub-links a{display:inline-flex;align-items:center;text-decoration:none;color:var(--link);
  border:1px solid #cdd6e0;border-radius:.28rem;padding:.02rem .34rem;line-height:1.5;transition:background .12s,color .12s;}
.pub-links a:hover{background:var(--link);color:#fff;border-color:var(--link);text-decoration:none;}

/* One-page view: the same sheet, cut to fit a single A4 page */
.cv.cv-one{height:297mm;overflow:hidden;padding:11mm 17mm;font-size:8.8pt;line-height:1.24;--tag-w:58pt;--label-w:80pt;}
.cv.cv-one .cv-head{margin-bottom:8pt;}
.cv.cv-one .sec{margin-bottom:6pt;}
.cv.cv-one .pub{margin-bottom:3.5pt;}
.cv.cv-one ul.ul{margin-bottom:.25rem;}
@media screen and (max-width:900px){.cv.cv-one{height:auto;overflow:visible;}}
/* (legacy image view) */
.cv-short{width:210mm;max-width:100%;margin:0 auto;}
.cv-short .sheet{display:block;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.12),0 8px 24px rgba(0,0,0,.06);}
.cv-short .sheet img{display:block;width:100%;height:auto;}
.cv-short .note{text-align:center;font:500 .8rem/1.4 var(--ui);color:#6b7478;margin:14px 0 40px;}

/* Section rail in the right gutter on wide screens */
.cv-toc{position:fixed;top:0;bottom:0;right:16px;z-index:1;display:flex;flex-direction:column;
  justify-content:center;gap:.1rem;font-family:var(--ui);max-width:160px;pointer-events:none;}
.cv-toc a{pointer-events:auto;font-size:.7rem;color:#9aa3af;text-decoration:none;line-height:1.3;
  padding:.1rem .5rem;border-left:2px solid transparent;transition:color .12s,border-color .12s;white-space:nowrap;}
.cv-toc a:hover{color:#425466;}
.cv-toc a.active{color:#2b3a47;border-left-color:#FFD66B;font-weight:600;}
.chakra-ui-dark .cv-toc a.active{color:#e2e8f0;}
@media (max-width:1180px){.cv-toc{display:none;}}

@media screen and (max-width:640px){
  .cvp{--label-w:0pt;--label-gap:0pt;--tag-w:0pt;--tag-gap:0pt;}
  .cv{padding:18px 16px;border-radius:0;}
  .sec{padding-left:0;}
  .sec-label{position:static;width:auto;font-size:1.05rem;border-bottom:.5px solid #e2e2e2;padding-bottom:.12rem;margin-bottom:.3rem;}
  .pub{grid-template-columns:1fr;}
  .pub-meta{display:flex;flex-wrap:wrap;gap:.5rem;align-items:baseline;margin-bottom:.1rem;}
  .pub-ar{margin-top:0;}
}
@media print{
  html,body,main{background:#fff !important;}
  main article{opacity:1 !important;transform:none !important;}
  .site-nav,.site-footer,.net-bg,.cv-tools,.cv-toc,.pub-links,.sec-ic{display:none !important;}
  main{min-height:0 !important;padding:0 !important;}
  main > .chakra-container{padding:0 !important;margin:0 !important;max-width:none !important;width:100% !important;}
  .cv{width:auto;max-width:none;margin:0;padding:0;box-shadow:none;border-radius:0;}
  .cv.cv-one{width:210mm;height:auto;overflow:visible;padding:11mm 17mm;}
  .pub{margin:0 0 6pt;padding:0;}
  .pub,.line{break-inside:avoid;}
  .sec-label{break-after:avoid;}
  .cv a{color:var(--link);}
}
`

const Sec = ({ id, icon, label, children }) => (
  <section className="sec" id={id}>
    <div className="sec-label">
      <span className="sec-ic">{icon}</span>
      {label}
    </div>
    <div className="sec-body">{children}</div>
  </section>
)

const Ext = ({ href, children, ...rest }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
    {children}
  </a>
)

const Authors = ({ authors }) =>
  authors.split(', ').map((name, i) => (
    <span key={name + i}>
      {i > 0 && ', '}
      {name.replace('*', '') === site.name ? <strong>{name}</strong> : name}
    </span>
  ))

const venueClass = tag => 'v-' + tag.toLowerCase().replace(/[^a-z].*$/, '')

const Pubs = ({ items, numbered, links: showLinks, L }) =>
  items.map((p, i) => {
    const links = p.links || {}
    const main = links.paper || links.arXiv || links.code
    return (
      <div className="pub" key={p.title}>
        <div className="pub-meta">
          {numbered && <div className="pub-num">{items.length - i}</div>}
          <div className={`pub-tag ${venueClass(p.tag)}`}>[{p.tag}]</div>
          {p.note && <div className="pub-ar">{L(p.note)}</div>}
          {p.authors.includes(site.name + '*') && (
            <div className="pub-note">{L('Co-first author')}</div>
          )}
        </div>
        <div>
          {main ? (
            <Ext className="pub-title" href={main}>
              {p.title}
            </Ext>
          ) : (
            <span className="pub-title">{p.title}</span>
          )}
          <div>
            <Authors authors={p.authors} />. {p.venue}.
            {p.order && <span className="pub-order"> {L(p.order)}.</span>}
          </div>
          {showLinks && p.links && (
            <div className="pub-links">
              {Object.entries(links).map(([label, href]) => (
                <Ext key={label} href={href}>
                  {label}
                </Ext>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  })

const Entries = ({ items, first, L }) =>
  items.map(e => (
    <div key={e.title + e.place}>
      <div className="line">
        <span>
          <span className="hd">{L(e.title)}</span>,{' '}
          {e.href ? <Ext href={e.href}>{L(e.place)}</Ext> : L(e.place)}
        </span>
        <span className="dt">{L(e.date)}</span>
      </div>
      {e.notes && (
        <ul className="ul">
          {(first ? e.notes.slice(0, 1) : e.notes).map(n => (
            <li key={n}>{L(n)}</li>
          ))}
        </ul>
      )}
    </div>
  ))

const sections = [
  ['research-interests', 'Research'],
  ['education', 'Education'],
  ['conference-publications', 'Conference'],
  ['journal-publications', 'Journal'],
  ['experience', 'Experience'],
  ['tools', 'Tools'],
  ['skills', 'Skills']
]

const CV = () => {
  const [view, setView] = useState('full')
  const [active, setActive] = useState(sections[0][0])
  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get('view')
    if (v === 'short' || v === 'full') setView(v)
  }, [])
  const full = view === 'full'
  const { lang } = useLang()
  // Chinese when the site is in Chinese; anything without a translation,
  // and all paper titles, authors and venues, stay in English.
  const L = s =>
    lang === 'zh' && typeof s === 'string'
      ? zh[s] || s.replace('Present', '至今')
      : s
  const keep = items => (full ? items : items.filter(x => x.short))

  // Highlight the section in view in the side rail.
  useEffect(() => {
    if (!full) return
    const onScroll = () => {
      let current = sections[0][0]
      for (const [id] of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < 140) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [full])

  return (
    <Layout title="CV">
      <Head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
      </Head>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <style
        dangerouslySetInnerHTML={{
          __html: full
            ? '@page{size:A4;margin:15mm 18mm;}'
            : '@page{size:A4;margin:0;}'
        }}
      />
      <div className="cvp">
        <div className="cv-tools">
          <div className="cv-switch" data-view={view} role="group">
            <span className="knob" aria-hidden="true" />
            <button
              type="button"
              aria-pressed={full}
              onClick={() => setView('full')}
            >
              {L('Full')}
            </button>
            <button
              type="button"
              aria-pressed={!full}
              onClick={() => setView('short')}
            >
              {L('1 page')}
            </button>
          </div>
          <a
            className="cv-btn"
            href={(cv.pdf[lang] || cv.pdf.en)[full ? 'full' : 'short']}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoDownloadOutline /> {L('Download PDF')}
          </a>
        </div>

        {full && (
          <nav className="cv-toc" aria-label="CV sections">
            {sections.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? 'active' : undefined}
              >
                {L(label)}
              </a>
            ))}
          </nav>
        )}

        <div className={full ? 'cv' : 'cv cv-one'}>
          <header className="cv-head">
            <div className="name">{site.name}</div>
            <div className="subtitle">
              {cv.headline[lang] || cv.headline.en}
            </div>
            <div className="contact">
              <span className="ci">
                <IoMailOutline size={11} />
              </span>
              <a href={`mailto:${site.email}`}>{site.email}</a> •{' '}
              <span className="ci">
                <IoGlobeOutline size={11} />
              </span>
              <a href={site.url}>{site.url.replace('https://', '')}</a> •{' '}
              <span className="ci">
                <IoSchoolOutline size={11} />
              </span>
              <Ext href={site.links.scholar}>Google Scholar</Ext>
            </div>
            {full && (
              <div className="updated">
                {L('Updated on')} {cv.updated[lang] || cv.updated.en}
              </div>
            )}
          </header>

          <Sec
            id="research-interests"
            icon={<IoBulbOutline size={12} />}
            label={L('Research Interests')}
          >
            {full && <div>{L(cv.interests.lead)}</div>}
            {full ? (
              <ol className="ol">
                {cv.interests.items.map(it => (
                  <li key={it.name}>
                    <strong>{L(it.name)}</strong>: {L(it.text)}
                  </li>
                ))}
              </ol>
            ) : (
              <div>{L(cv.interests.lead)}</div>
            )}
          </Sec>

          <Sec
            id="education"
            icon={<IoSchoolOutline size={12} />}
            label={L('Education')}
          >
            <Entries items={cv.education} L={L} />
          </Sec>

          <Sec
            id="conference-publications"
            icon={<IoDocumentTextOutline size={12} />}
            label={L(
              full ? 'Conference Publications' : 'Selected Publications'
            )}
          >
            <div className="sec-note">
              {L('* denotes equal contribution.')}
              {!full && ` ${L(cv.counts)}`}
            </div>
            <Pubs
              items={keep(cv.conference)}
              numbered={full}
              links={full}
              L={L}
            />
          </Sec>

          {full && (
            <Sec
              id="journal-publications"
              icon={<IoNewspaperOutline size={12} />}
              label={L('Journal Publications')}
            >
              <Pubs items={cv.journal} numbered links L={L} />
            </Sec>
          )}

          <Sec
            id="experience"
            icon={<IoBriefcaseOutline size={12} />}
            label={L('Work Experience')}
          >
            <Entries items={keep(cv.experience)} first={!full} L={L} />
            {full && (
              <>
                <div className="hd">{L('Research collaborations')}</div>
                <ul className="ul">
                  {cv.collaborations.map(c => (
                    <li key={c}>{L(c)}</li>
                  ))}
                </ul>
              </>
            )}
          </Sec>

          <Sec
            id="tools"
            icon={<IoConstructOutline size={12} />}
            label={L('Open-Source Tools')}
          >
            {keep(cv.tools).map(t => (
              <div className={full ? 'sub' : undefined} key={t.name}>
                <Ext href={t.href} className="hd">
                  {t.name}
                </Ext>
                : {L(full ? t.text : t.brief)}
              </div>
            ))}
          </Sec>

          <Sec
            id="skills"
            icon={<IoCodeSlashOutline size={12} />}
            label={L('Skills')}
          >
            {(full ? cv.skills : cv.skills.slice(0, 2)).map(s => (
              <div key={s.name}>
                <span className="hd">{L(s.name)}:</span> {L(s.text)}
              </div>
            ))}
          </Sec>
        </div>
      </div>
    </Layout>
  )
}

export default CV
