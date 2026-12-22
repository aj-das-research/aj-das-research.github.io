import { useState } from 'react'
import Video from './video'
import site from '../lib/site'
import { T, useTr } from '../lib/i18n'

// Shown as [pdf] [code] [bib] after the title.
const linkLabels = {
  paper: { en: 'pdf', zh: '论文' },
  arXiv: { en: 'arXiv', zh: 'arXiv' },
  code: { en: 'code', zh: '代码' },
  'project page': { en: 'project', zh: '项目主页' },
  video: { en: 'video', zh: '视频' }
}

const fullVenue = {
  EMNLP:
    'Proceedings of the Conference on Empirical Methods in Natural Language Processing',
  ECCV: 'European Conference on Computer Vision',
  ICLR: 'International Conference on Learning Representations',
  AAMAS: 'International Conference on Autonomous Agents and Multiagent Systems',
  EACL: 'Findings of the European Chapter of the Association for Computational Linguistics',
  MICCAI: 'Medical Image Computing and Computer Assisted Intervention',
  ICPR: 'International Conference on Pattern Recognition',
  ICASSP:
    'IEEE International Conference on Acoustics, Speech and Signal Processing',
  EMBC: 'International Conference of the IEEE Engineering in Medicine and Biology Society'
}

const yearOf = p => (p.venue.match(/\d{4}/) || [''])[0]
const shortVenue = p => p.venue.replace(/\s*\d{4}.*/, '')

// A BibTeX entry built from the paper's details.
const bibtex = p => {
  const names = p.authors.replace(/, et al\.?$/, '').split(', ')
  const key =
    names[0].split(' ').pop().toLowerCase() +
    yearOf(p) +
    p.title.split(/[^A-Za-z]+/)[0].toLowerCase()
  const venue = shortVenue(p)
  const lines = [
    `  title = {${p.title}}`,
    `  author = {${names.join(' and ')}${/et al/.test(p.authors) ? ' and others' : ''}}`,
    p.journal
      ? `  journal = {${venue}}`
      : `  booktitle = {${fullVenue[venue] || venue}}`,
    `  year = {${yearOf(p)}}`
  ]
  return `@${p.journal ? 'article' : 'inproceedings'}{${key},\n${lines.join(',\n')}\n}`
}

// One paper: year (shown once per year), a tile, then serif title with
// bracketed links, authors and the venue line.
const Publication = ({ p, showYear }) => {
  const tr = useTr()
  const [copied, setCopied] = useState(false)
  const links = Object.entries(p.links || {}).filter(([, href]) => href)
  const copy = () => {
    navigator.clipboard.writeText(bibtex(p)).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    })
  }
  return (
    <div className="pub-row">
      <div className="year">{showYear ? yearOf(p) : ''}</div>
      <div className="thumb">
        {p.thumb ? (
          <img src={p.thumb} alt="" />
        ) : (
          <div className="tile">
            <span>{shortVenue(p)}</span>
            <small>{yearOf(p)}</small>
          </div>
        )}
      </div>
      <div className="details">
        <span className="title">{p.title}</span>
        <span className="links">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              [{tr(linkLabels[label] || { en: label, zh: label })}]
            </a>
          ))}
          <button type="button" onClick={copy}>
            [{copied ? tr({ en: 'copied', zh: '已复制' }) : 'bib'}]
          </button>
        </span>
        <div className="authors">
          {p.authors.split(', ').map((name, i) => (
            <span key={name}>
              {i > 0 && ', '}
              {name === site.name ? <strong>{name}</strong> : name}
              {(p.equal || []).includes(name) && '*'}
            </span>
          ))}
        </div>
        <div className="venue">
          {p.venue}
          {p.track && ` (${p.track})`}
          {p.status && `, ${p.status}`}
          {p.equal && (
            <>
              , <T en="* equal contribution" zh="* 同等贡献" />
            </>
          )}
        </div>
        {p.video && <Video video={p.video} title={p.title} />}
      </div>
    </div>
  )
}

export default Publication
