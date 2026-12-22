import { useEffect, useState } from 'react'
import Head from 'next/head'
import {
  IoBulbOutline,
  IoSchoolOutline,
  IoDocumentTextOutline,
  IoNewspaperOutline,
  IoBriefcaseOutline,
  IoCodeSlashOutline,
  IoMailOutline,
  IoGlobeOutline,
  IoDownloadOutline
} from 'react-icons/io5'
import Layout from '../components/layouts/article'
import cv from '../lib/cv'
import topics from '../lib/research-map'
import { heads } from '../components/research-map'
import projects from '../lib/projects'
import zh from '../lib/cv-zh'
import site from '../lib/site'
import { useLang } from '../lib/i18n'

// The CV sheet: a white A4 page in LaTeX type on a grey gutter. Sections run
// the full width under a ruled heading, so no column is left empty; papers
// keep a narrow venue chip on the left. The sheet stays white in dark mode.
const FONT =
  'https://cdn.jsdelivr.net/gh/dreampulse/computer-modern-web-font@master/font/Serif'

const css = `
@font-face{font-family:'Computer Modern Serif';font-weight:normal;font-style:normal;src:url('${FONT}/cmunrm.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:bold;font-style:normal;src:url('${FONT}/cmunbx.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:normal;font-style:italic;src:url('${FONT}/cmunti.woff') format('woff');font-display:swap;}
@font-face{font-family:'Computer Modern Serif';font-weight:bold;font-style:italic;src:url('${FONT}/cmunbi.woff') format('woff');font-display:swap;}

.cvp{--link:#2a4b8d;--ink:#1a1a1a;--muted:#5a5a5a;--rule:#c9d1dc;
  --cm:'Computer Modern Serif','Latin Modern Roman',Georgia,'Times New Roman',serif;
  --ui:'Inter','Helvetica Neue',Arial,sans-serif;
  --tag-w:54pt;--tag-gap:8pt;}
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
.cv{font-family:var(--cm);font-size:9.15pt;line-height:1.24;color:var(--ink);
  width:210mm;max-width:100%;margin:0 auto 40px;padding:14mm 15mm;background:#fff;
  box-shadow:0 4px 24px rgba(20,30,45,.13);border-radius:2px;text-align:left;}
.cv a{color:var(--link);text-decoration:none;}
.cv a:hover{text-decoration:underline;}
.cv strong,.cv b{font-weight:700;}

.cv-head{display:flex;justify-content:space-between;align-items:flex-end;gap:1.5rem;
  border-bottom:1.1pt solid var(--ink);padding-bottom:5pt;margin-bottom:8pt;}
.cv-head .name{font-size:22pt;font-weight:400;line-height:1.05;margin:0 0 2pt;}
.cv-head .subtitle{font-size:1em;margin:0;}
.cv-head .contact{font-size:.94em;line-height:1.36;text-align:right;white-space:nowrap;}
.cv-head .contact .ci{display:inline-block;vertical-align:-1.5px;margin-right:.22rem;color:#5a5a5a;}
.cv-head .updated{font-size:.8em;color:var(--muted);}

.sec{margin-bottom:7pt;scroll-margin-top:80px;}
.sec-label{display:flex;align-items:center;gap:.45rem;margin:0 0 3pt;font-family:var(--cm);font-size:.88em;
  font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--link);line-height:1.3;}
.sec-label::after{content:'';flex:1;height:.6pt;background:var(--rule);}
.sec-ic{display:inline-flex;color:#7a869a;}
.sec-body{text-wrap:pretty;}
.sec-note{font-size:.8em;color:var(--muted);line-height:1.3;margin-bottom:3pt;}

.line{display:flex;justify-content:space-between;align-items:baseline;gap:1rem;}
.line .dt{white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--muted);}
.hd{font-weight:700;}
.sub{margin:0 0 .1rem;}
.inline{color:#333;margin:0 0 .25rem;}
.cv ul.ul{list-style:none;margin:.02rem 0 .28rem;padding:0;}
.cv ul.ul > li{position:relative;padding-left:.9rem;margin:.02rem 0;}
.cv ul.ul > li::before{content:'\\25AA';position:absolute;left:.1rem;top:-.04em;font-size:.62em;color:#555;line-height:1.9;}
.cv ul.ul.two{columns:2;column-gap:1.4rem;}

/* Research map: threads across, venue years down */
.cvmap{display:grid;column-gap:10pt;margin:4pt 0 1pt;
  font-size:.9em;line-height:1.28;}
.cvmap .th{font-weight:700;white-space:nowrap;border-bottom:.9pt solid var(--link);padding-bottom:1.5pt;}
.cvmap .th span{font-weight:400;color:var(--muted);margin-left:.3rem;font-size:.9em;}
.cvmap .yr{color:var(--muted);font-variant-numeric:tabular-nums;padding:1.8pt 0;border-bottom:.5pt solid #e3e7ec;}
.cvmap .cell{padding:1.8pt 0;border-bottom:.5pt solid #e3e7ec;}
.cvmap .last{border-bottom:0;}
.cvmap .dot{color:#9aa3af;margin:0 .28em;}
.cvmap-note{font-size:.8em;color:var(--muted);margin-top:2.5pt;}

.pub{display:grid;grid-template-columns:var(--tag-w) 1fr;column-gap:var(--tag-gap);
  border-radius:4px;transition:background .12s;margin:0 -6px 2.6pt;padding:1px 6px;}
.pub:hover{background:#f5f7f9;}
.pub-meta{padding-top:.6pt;}
.pub-tag{display:inline-block;font-weight:700;font-size:7.5pt;line-height:1.35;padding:.05rem .3rem;
  border-radius:.28rem;white-space:nowrap;background:#eceff3;color:#33415a;letter-spacing:.01em;}
.pub-tag.v-iclr{background:rgba(220,38,38,.13);color:#b91c1c;}
.pub-tag.v-media,.pub-tag.v-front,.pub-tag.v-cmpb,.pub-tag.v-gie{background:#eceff3;color:#33415a;}
.pub-tag.v-aamas{background:rgba(236,72,153,.15);color:#9d174d;}
.pub-tag.v-eacl{background:rgba(168,85,247,.16);color:#6b21a8;}
.pub-tag.v-emnlp{background:rgba(20,184,166,.16);color:#0f766e;}
.pub-tag.v-eccv{background:rgba(37,99,235,.16);color:#1d4ed8;}
.pub-tag.v-miccai{background:rgba(34,197,94,.16);color:#15803d;}
.pub-tag.v-icassp{background:rgba(255,138,76,.18);color:#b85200;}
.pub-tag.v-icpr{background:rgba(168,85,247,.16);color:#6b21a8;}
.pub-tag.v-embc{background:rgba(234,179,8,.18);color:#854d0e;}
.pub-venue{color:#59626d;}
.pub-note{font-weight:700;color:#7a4b00;white-space:nowrap;}
.pub-order{color:var(--muted);font-size:.92em;}
.pub-title{color:var(--link);hyphens:manual;}
.pub-links{margin:1.5pt 0 1pt;font-family:var(--ui);font-size:7.5pt;display:flex;flex-wrap:wrap;gap:.3rem;}
.pub-links a{display:inline-flex;align-items:center;text-decoration:none;color:var(--link);
  border:1px solid #cdd6e0;border-radius:.28rem;padding:.02rem .34rem;line-height:1.5;transition:background .12s,color .12s;}
.pub-links a:hover{background:var(--link);color:#fff;border-color:var(--link);text-decoration:none;}

/* One-page view: the same sheet, cut to fit a single A4 page */
.cv.cv-one{height:297mm;overflow:hidden;padding:7.5mm 14mm;font-size:8.55pt;line-height:1.2;}
.cv.cv-one .sec{margin-bottom:4pt;}
.cv.cv-one .cv-head{margin-bottom:6pt;}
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
  .cvp{--tag-w:0pt;--tag-gap:0pt;}
  .cv{padding:18px 16px;border-radius:0;}
  .cv-head{display:block;}
  .cv-head .contact{text-align:left;white-space:normal;margin-top:4pt;}
  .pub{grid-template-columns:1fr;}
  .cv ul.ul.two{columns:1;}
  .cvmap{display:block;}
  .cvmap .yr{display:none;}
  .cvmap .th{margin-top:5pt;}
  .cvmap .cell{border:0;padding:1pt 0;}
  .cvmap .cell:empty{display:none;}
  }
@media print{
  html,body,main{background:#fff !important;}
  main article{opacity:1 !important;transform:none !important;}
  .site-nav,.site-footer,.net-bg,.cv-tools,.cv-toc,.pub-links,.sec-ic{display:none !important;}
  main{min-height:0 !important;padding:0 !important;}
  main > .chakra-container{padding:0 !important;margin:0 !important;max-width:none !important;width:100% !important;}
  .cv{width:auto;max-width:none;margin:0;padding:0;box-shadow:none;border-radius:0;}
  .cv.cv-one{width:210mm;height:auto;overflow:visible;padding:7.5mm 14mm;}
  .pub{margin:0 0 2.6pt;padding:0;}
  .pub,.line{break-inside:avoid;}
  .sec-label{break-after:avoid;}
  .cv a{color:var(--link);}
}
`

const Sec = ({ id, icon, label, children }) => (
  <section className="sec" id={id}>
    <h2 className="sec-label">
      <span className="sec-ic">{icon}</span>
      {label}
    </h2>
    <div className="sec-body">{children}</div>
  </section>
)

// The research map of the website in compact form: one column per thread,
// one row per venue year, read from the same data (lib/research-map.js).
const TOP = /^(ICLR|NeurIPS|ICML|CVPR|ICCV|ECCV|ACL|EMNLP|AAMAS)\b/
const venueOf = {}
projects.forEach(pr =>
  pr.work.forEach(x => {
    venueOf[typeof x.name === 'string' ? x.name : x.name.en] = x.venue || ''
  })
)
const mapYears = [
  ...new Set(topics.flatMap(t => t.papers.map(p => p.year)))
].sort((a, b) => b - a)

const CvMap = ({ lang, L }) => (
  <>
    <div
      className="cvmap"
      style={{
        gridTemplateColumns: `auto ${topics.map(t => `minmax(0,${t.w || 1}fr)`).join(' ')}`
      }}
    >
      <div className="th" />
      {heads.map(h => (
        <div
          className="th"
          key={h.name.en}
          style={{ gridColumn: `span ${h.span}` }}
        >
          {h.name[lang] || h.name.en}
          <span>{h.count}</span>
        </div>
      ))}
      {mapYears.map((y, yi) => {
        const last = yi === mapYears.length - 1 ? ' last' : ''
        return [
          <div className={'yr' + last} key={y}>
            {y}
          </div>,
          ...topics.map(t => (
            <div className={'cell' + last} key={t.name.en + y}>
              {t.papers
                .filter(p => p.year === y)
                .map((p, i) => (
                  <span key={p.name}>
                    {i > 0 && <span className="dot">·</span>}
                    {TOP.test(venueOf[p.ref || p.name]) ? (
                      <strong>{p.name}</strong>
                    ) : (
                      p.name
                    )}
                  </span>
                ))}
            </div>
          ))
        ]
      })}
    </div>
    <div className="cvmap-note">
      {L(
        'Research map: published and accepted papers by thread and venue year. Bold: CORE A* conference.'
      )}
    </div>
  </>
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

const Pubs = ({ items, links: showLinks, L }) =>
  items.map(p => {
    const links = p.links || {}
    const main = links.paper || links.arXiv || links.code
    return (
      <div className="pub" key={p.title}>
        <div className="pub-meta">
          <div className={`pub-tag ${venueClass(p.tag)}`}>[{p.tag}]</div>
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
            <Authors authors={p.authors} />.{' '}
            <span className="pub-venue">
              {p.venue}
              {p.note && (
                <>
                  {'\u00A0· '}
                  {L(p.note)}
                </>
              )}
              {p.authors.includes(site.name + '*') && (
                <>
                  {'\u00A0· '}
                  <span className="pub-note">{L('Co-first author')}</span>
                </>
              )}
              {p.order && <span className="pub-order"> · {L(p.order)}</span>}
            </span>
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

// Turn the names listed in `links` into links inside a line of text.
const withLinks = (text, links) => {
  if (!links) return text
  const names = Object.keys(links).filter(n => text.includes(n))
  if (!names.length) return text
  const parts = text.split(new RegExp(`(${names.join('|')})`))
  return parts.map((part, i) =>
    links[part] ? (
      <Ext key={i} href={links[part]}>
        {part}
      </Ext>
    ) : (
      part
    )
  )
}

const Entries = ({ items, first, inline, two, L }) =>
  items.map(e => {
    const notes = e.notes && (first ? e.notes.slice(0, 2) : e.notes)
    return (
      <div key={e.title + e.place}>
        <div className="line">
          <span>
            <span className="hd">{L(e.title)}</span>,{' '}
            {e.href ? <Ext href={e.href}>{L(e.place)}</Ext> : L(e.place)}
          </span>
          <span className="dt">{L(e.date)}</span>
        </div>
        {notes &&
          (inline ? (
            <div className="inline">
              {notes.map((n, i) => (
                <span key={n}>
                  {i > 0 && ' · '}
                  {withLinks(L(n), e.links)}
                </span>
              ))}
            </div>
          ) : (
            <ul className={two && notes.length > 1 ? 'ul two' : 'ul'}>
              {notes.map(n => (
                <li key={n}>{L(n)}</li>
              ))}
            </ul>
          ))}
      </div>
    )
  })

const sections = [
  ['research-interests', 'Research'],
  ['education', 'Education'],
  ['conference-publications', 'Conference'],
  ['journal-publications', 'Journal'],
  ['experience', 'Experience'],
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
            ? '@page{size:A4;margin:12mm 14mm;}'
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
            <div>
              <div className="name">{site.name}</div>
              <div className="subtitle">
                {cv.headline[lang] || cv.headline.en}
              </div>
            </div>
            <div className="contact">
              <div>
                <span className="ci">
                  <IoMailOutline size={11} />
                </span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
              <div>
                <span className="ci">
                  <IoGlobeOutline size={11} />
                </span>
                <a href={site.url}>{site.url.replace('https://', '')}</a>
                {' • '}
                <Ext href={site.links.scholar}>Google Scholar</Ext>
              </div>
              {full && (
                <div className="updated">
                  {L('Updated on')} {cv.updated[lang] || cv.updated.en}
                </div>
              )}
            </div>
          </header>

          <Sec
            id="research-interests"
            icon={<IoBulbOutline size={12} />}
            label={L('Research')}
          >
            <div>
              {L(cv.interests.lead)} {L(cv.interests.more)}
            </div>
            <CvMap lang={lang} L={L} />
          </Sec>

          <Sec
            id="education"
            icon={<IoSchoolOutline size={12} />}
            label={L('Education')}
          >
            <Entries items={cv.education} inline L={L} />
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
              items={
                full
                  ? cv.conference
                  : cv.conference.filter(p => p.tier === 'A*')
              }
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
              <Pubs items={cv.journal} links L={L} />
            </Sec>
          )}

          <Sec
            id="experience"
            icon={<IoBriefcaseOutline size={12} />}
            label={L('Work Experience')}
          >
            <Entries items={keep(cv.experience)} first={!full} L={L} />
            {full && (
              <div>
                <span className="hd">{L('Research collaborations')}:</span>{' '}
                {cv.collaborations.map(c => L(c)).join('; ')}
              </div>
            )}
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
            {full && (
              <div>
                <span className="hd">{L('Open-source tools')}:</span>{' '}
                {cv.tools.map((t, i) => (
                  <span key={t.name}>
                    {i > 0 && ', '}
                    <Ext href={t.href}>{t.name}</Ext>
                  </span>
                ))}{' '}
                (github.com/aj-das-research)
              </div>
            )}
          </Sec>
        </div>
      </div>
    </Layout>
  )
}

export default CV
