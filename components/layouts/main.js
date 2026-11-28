import Head from 'next/head'
import NavBar from '../navbar'
import { Box, Container, useColorModeValue } from '@chakra-ui/react'
import Footer from '../footer'
import site from '../../lib/site'

const Main = ({ children, router }) => {
  // The CV page is an A4 sheet on a grey gutter, so it needs a wider column.
  const sheet = router.pathname === '/cv'
  const gutter = useColorModeValue('#e9ebee', undefined)
  return (
    <Box as="main" pb={8} bg={sheet ? gutter : undefined} minH="100vh">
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

      <NavBar path={router.asPath.split(/[?#]/)[0]} />

      <Container maxW={sheet ? '900px' : 'container.md'} pt={24}>
        {children}

        <Footer />
      </Container>
    </Box>
  )
}

export default Main
