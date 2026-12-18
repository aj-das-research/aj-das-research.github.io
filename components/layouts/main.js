import Head from 'next/head'
import { Box, Container } from '@chakra-ui/react'
import NavBar from '../navbar'
import Footer from '../footer'
import NetworkBg from '../network-bg'
import site from '../../lib/site'

const Main = ({ children, router }) => {
  // The CV page is an A4 sheet on a grey gutter, so it needs a wider column.
  const sheet = router.pathname === '/cv'
  return (
    <Box as="main" bg={sheet ? '#e9ebee' : undefined} minH="100vh">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={`${site.name}, ${site.tagline}`} />
        <meta name="author" content={site.name} />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={site.name} />
        <meta name="twitter:image" content={`${site.url}/card.png`} />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={site.name} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${site.url}/card.png`} />
        <title>{`${site.name} - Homepage`}</title>
      </Head>

      {!sheet && <NetworkBg />}
      <NavBar path={router.asPath.split(/[?#]/)[0]} />

      <Container maxW={sheet ? '900px' : '840px'} w="90%" px={0} pt="98px">
        {children}
        {/* The Startup page is a single short block and ends without the footer. */}
        {!['/startup', '/works/medos'].includes(router.pathname) && <Footer />}
      </Container>
    </Box>
  )
}

export default Main
