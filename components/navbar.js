import { useState } from 'react'
import NextLink from 'next/link'
import { useLang, useTr } from '../lib/i18n'
import site from '../lib/site'

const items = [
  { href: '/', en: 'About', zh: '关于' },
  { href: '/publications/', en: 'Publications', zh: '论文' },
  { href: '/works/', en: 'Projects', zh: '研究项目' },
  { href: '/tools/', en: 'Tools', zh: '工具' },
  { href: '/startup/', en: 'Startup', zh: '创业', startup: true },
  { href: '/cv/', en: 'CV', zh: '简历' }
]

const Navbar = ({ path }) => {
  const tr = useTr()
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const isActive = href =>
    href === '/' ? path === '/' : path.startsWith(href.replace(/\/$/, ''))

  return (
    <nav className="site-nav">
      <div className="inner">
        <NextLink href="/" className="brand" scroll={false}>
          {site.name}
        </NextLink>
        <div className={open ? 'links open' : 'links'}>
          {items.map(it => (
            <NextLink
              key={it.href}
              href={it.href}
              scroll={false}
              onClick={() => setOpen(false)}
              className={
                'nl' +
                (it.startup ? ' startup' : '') +
                (isActive(it.href) ? ' active' : '')
              }
            >
              {tr(it)}
            </NextLink>
          ))}
          <div className="lang" role="group" aria-label="Language">
            <button
              type="button"
              aria-pressed={lang === 'en'}
              aria-label="English"
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === 'zh'}
              aria-label="切换到中文"
              onClick={() => setLang('zh')}
            >
              中文
            </button>
          </div>
        </div>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}

export default Navbar
