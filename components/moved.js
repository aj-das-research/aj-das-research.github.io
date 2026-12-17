import { useEffect } from 'react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import Layout from './layouts/article'
import { T, useTr } from '../lib/i18n'

// A page that has moved. The site is a static export, so the old path keeps
// a small page that sends the visitor on and keeps the language choice.
const Moved = ({ to }) => {
  const router = useRouter()
  const tr = useTr()
  useEffect(() => {
    router.replace(to + window.location.search)
  }, [router, to])
  return (
    <Layout title={tr({ en: 'Projects', zh: '研究项目' })}>
      <p className="linked">
        <T en="This page has moved: " zh="本页已移至：" />
        <NextLink href={to}>{to}</NextLink>
      </p>
    </Layout>
  )
}

export default Moved
