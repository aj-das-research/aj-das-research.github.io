import { useState } from 'react'
import NextLink from 'next/link'
import {
  Container,
  Heading,
  Box,
  Text,
  Link,
  Flex,
  Button,
  ButtonGroup,
  Grid,
  GridItem,
  List,
  ListItem,
  useColorModeValue
} from '@chakra-ui/react'
import { DownloadIcon } from '@chakra-ui/icons'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import cv from '../lib/cv'
import site from '../lib/site'
import { T, useTr } from '../lib/i18n'

// One CV row: the section name on the left, its content on the right.
const Row = ({ label, children }) => (
  <Grid
    templateColumns={{ base: '1fr', md: '150px 1fr' }}
    columnGap={6}
    rowGap={1}
    mb={7}
  >
    <GridItem>
      <Heading as="h3" fontSize={15} lineHeight={1.5}>
        {label}
      </Heading>
    </GridItem>
    <GridItem minW={0}>{children}</GridItem>
  </Grid>
)

const Dated = ({ title, place, href, date, notes }) => {
  const muted = useColorModeValue('gray.600', 'gray.400')
  return (
    <Box mb={4}>
      <Flex justify="space-between" align="baseline" columnGap={4} wrap="wrap">
        <Text fontWeight="bold">{title}</Text>
        <Text fontSize="sm" color={muted} whiteSpace="nowrap">
          {date}
        </Text>
      </Flex>
      <Text fontSize="sm" fontStyle="italic">
        {href ? (
          <Link href={href} target="_blank">
            {place}
          </Link>
        ) : (
          place
        )}
      </Text>
      {notes && (
        <List styleType="disc" pl={5} mt={1} fontSize="sm" spacing={0.5}>
          {notes.map(n => (
            <ListItem key={n}>{n}</ListItem>
          ))}
        </List>
      )}
    </Box>
  )
}

const Authors = ({ authors }) =>
  authors.split(', ').map((name, i) => {
    const bare = name.replace('*', '')
    return (
      <span key={name + i}>
        {i > 0 && ', '}
        {bare === site.name ? <b>{name}</b> : name}
      </span>
    )
  })

const Pubs = ({ items, numbered }) => {
  const muted = useColorModeValue('gray.600', 'gray.400')
  const tag = useColorModeValue('teal.700', 'teal.200')
  return items.map((p, i) => (
    <Flex key={p.title} mb={4} columnGap={3}>
      {numbered && (
        <Text fontSize="sm" color={muted} minW="18px" textAlign="right">
          {items.length - i}
        </Text>
      )}
      <Box minW={0}>
        <Text fontSize="sm" lineHeight={1.5}>
          <Text as="span" fontWeight="bold" color={tag}>
            [{p.tag}]
          </Text>{' '}
          {p.note && (
            <Text as="span" color={muted}>
              {p.note} ·{' '}
            </Text>
          )}
          <b>{p.title}</b>
        </Text>
        <Text fontSize="sm">
          <Authors authors={p.authors} />.{' '}
          <Text as="span" fontStyle="italic" color={muted}>
            {p.venue}.
          </Text>
        </Text>
        {p.links && (
          <Text fontSize="sm">
            {Object.entries(p.links).map(([label, href], j) => (
              <span key={label}>
                {j > 0 && ' · '}
                <Link href={href} target="_blank">
                  {label}
                </Link>
              </span>
            ))}
          </Text>
        )}
      </Box>
    </Flex>
  ))
}

const CV = () => {
  const tr = useTr()
  const [mode, setMode] = useState('full')
  const full = mode === 'full'
  const keep = items => (full ? items : items.filter(x => x.short))
  const muted = useColorModeValue('gray.600', 'gray.400')
  const paper = useColorModeValue('whiteAlpha.700', 'whiteAlpha.100')

  return (
    <Layout title="CV">
      <Container maxW="container.md" px={0}>
        <Flex justify="space-between" align="center" wrap="wrap" gap={3} mb={5}>
          <ButtonGroup size="sm" isAttached variant="outline">
            <Button
              onClick={() => setMode('full')}
              colorScheme="teal"
              variant={full ? 'solid' : 'outline'}
            >
              <T en="Full" zh="完整版" />
            </Button>
            <Button
              onClick={() => setMode('short')}
              colorScheme="teal"
              variant={full ? 'outline' : 'solid'}
            >
              <T en="1 page" zh="一页版" />
            </Button>
          </ButtonGroup>
          <Button
            as="a"
            href={full ? cv.pdf.full : cv.pdf.short}
            target="_blank"
            size="sm"
            colorScheme="teal"
            leftIcon={<DownloadIcon />}
          >
            <T en="Download PDF" zh="下载 PDF" />
          </Button>
        </Flex>

        <Section delay={0.1}>
          <Box bg={paper} borderRadius="lg" px={{ base: 4, md: 8 }} py={8}>
            <Box textAlign="center" mb={8}>
              <Heading as="h2" fontSize={30} fontWeight="normal">
                {site.name}
              </Heading>
              <Text fontSize="sm" mt={1}>
                {tr(cv.headline)}
              </Text>
              <Text fontSize="sm">
                <Link href={`mailto:${site.email}`}>{site.email}</Link> •{' '}
                <Link href={site.links.scholar} target="_blank">
                  Google Scholar
                </Link>{' '}
                •{' '}
                <Link href={site.links.github} target="_blank">
                  GitHub
                </Link>{' '}
                •{' '}
                <Link href={site.links.linkedin} target="_blank">
                  LinkedIn
                </Link>
              </Text>
              <Text fontSize="xs" color={muted} mt={1}>
                <T en="Updated " zh="更新于 " />
                {tr(cv.updated)}
              </Text>
            </Box>

            {full && (
              <Row label={<T en="Research Interests" zh="研究兴趣" />}>
                <Text fontSize="sm">{cv.interests.lead}</Text>
                <List as="ol" styleType="decimal" pl={5} mt={1} fontSize="sm">
                  {cv.interests.items.map(it => (
                    <ListItem key={it.name}>
                      <Link as={NextLink} href={it.href} fontWeight="bold">
                        {it.name}
                      </Link>
                      : {it.text}
                    </ListItem>
                  ))}
                </List>
              </Row>
            )}

            <Row label={<T en="Education" zh="教育经历" />}>
              {keep(cv.education).map(e => (
                <Dated key={e.title} {...e} />
              ))}
            </Row>

            <Row
              label={
                full ? (
                  <T en="Conference Publications" zh="会议论文" />
                ) : (
                  <T en="Selected Publications" zh="代表性论文" />
                )
              }
            >
              <Text fontSize="xs" color={muted} mb={2}>
                <T en="* equal contribution. " zh="* 同等贡献。" />
                {!full && (
                  <Link href={site.links.scholar} target="_blank">
                    <T
                      en="All papers on Google Scholar"
                      zh="全部论文见 Google Scholar"
                    />
                  </Link>
                )}
              </Text>
              <Pubs items={keep(cv.conference)} numbered={full} />
            </Row>

            {full && (
              <Row label={<T en="Journal Publications" zh="期刊论文" />}>
                <Pubs items={cv.journal} numbered />
              </Row>
            )}

            <Row label={<T en="Experience" zh="工作经历" />}>
              {keep(cv.experience).map(e => (
                <Dated
                  key={e.title + e.place}
                  {...e}
                  notes={full ? e.notes : e.notes.slice(0, 1)}
                />
              ))}
              {full && (
                <Text fontSize="sm">
                  <b>
                    <T en="Research collaborations: " zh="研究合作：" />
                  </b>
                  {cv.collaborations.join(' • ')}
                </Text>
              )}
            </Row>

            <Row label={<T en="Open-Source Tools" zh="开源工具" />}>
              <List fontSize="sm" spacing={2}>
                {keep(cv.tools).map(t => (
                  <ListItem key={t.name}>
                    <Link href={t.href} target="_blank" fontWeight="bold">
                      {t.name}
                    </Link>
                    : {t.text}
                  </ListItem>
                ))}
              </List>
            </Row>

            {full && (
              <Row label={<T en="Patents" zh="专利" />}>
                <List styleType="disc" pl={5} fontSize="sm" spacing={1}>
                  {cv.patents.map(p => (
                    <ListItem key={p}>{p}</ListItem>
                  ))}
                </List>
              </Row>
            )}

            <Row label={<T en="Skills" zh="技能" />}>
              <List fontSize="sm" spacing={1}>
                {cv.skills.map(s => (
                  <ListItem key={s.name}>
                    <b>{s.name}:</b> {s.text}
                  </ListItem>
                ))}
              </List>
            </Row>
          </Box>
        </Section>
      </Container>
    </Layout>
  )
}

export default CV
