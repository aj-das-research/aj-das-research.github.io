import { forwardRef } from 'react'
import Logo from './logo'
import NextLink from 'next/link'
import {
  Container,
  Box,
  Link,
  Stack,
  Heading,
  Flex,
  Menu,
  MenuItem,
  MenuList,
  MenuButton,
  IconButton,
  useColorModeValue
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'
import ThemeToggleButton from './theme-toggle-button'
import LangToggle from './lang-toggle'
import { T } from '../lib/i18n'
import { IoLogoGithub } from 'react-icons/io5'
import site from '../lib/site'

const LinkItem = ({ href, path, target, children, ...props }) => {
  const active = path === href
  const inactiveColor = useColorModeValue('gray.800', 'whiteAlpha.900')
  return (
    <Link
      as={NextLink}
      href={href}
      scroll={false}
      p={2}
      bg={active ? 'grassTeal' : undefined}
      color={active ? '#202023' : inactiveColor}
      target={target}
      {...props}
    >
      {children}
    </Link>
  )
}

const MenuLink = forwardRef((props, ref) => (
  <Link ref={ref} as={NextLink} {...props} />
))

const Navbar = props => {
  const { path } = props

  return (
    <Box
      position="fixed"
      as="nav"
      w="100%"
      bg={useColorModeValue('#ffffff40', '#20202380')}
      css={{ backdropFilter: 'blur(10px)' }}
      zIndex={2}
      {...props}
    >
      <Container
        display="flex"
        p={2}
        maxW="container.md"
        wrap="wrap"
        align="center"
        justify="space-between"
      >
        <Flex align="center" mr={5}>
          <Heading as="h1" size="lg" letterSpacing={'tighter'}>
            <Logo />
          </Heading>
        </Flex>

        <Stack
          direction={{ base: 'column', md: 'row' }}
          display={{ base: 'none', md: 'flex' }}
          width={{ base: 'full', md: 'auto' }}
          alignItems="center"
          flexGrow={1}
          mt={{ base: 4, md: 0 }}
        >
          <LinkItem href="/publications/" path={path}>
            <T en="Publications" zh="论文" />
          </LinkItem>
          <LinkItem href="/works/" path={path}>
            <T en="Projects" zh="研究项目" />
          </LinkItem>
          <LinkItem href="/tools/" path={path}>
            <T en="Tools" zh="工具" />
          </LinkItem>
          <LinkItem href="/startup/" path={path}>
            <T en="Startup" zh="创业" />
          </LinkItem>
          <LinkItem href="/cv/" path={path}>
            <T en="CV" zh="简历" />
          </LinkItem>
          <LinkItem
            target="_blank"
            href={site.links.github}
            path={path}
            display="inline-flex"
            alignItems="center"
            style={{ gap: 4 }}
            pl={2}
          >
            <IoLogoGithub />
            GitHub
          </LinkItem>
        </Stack>

        <Box flex={1} align="right" whiteSpace="nowrap">
          <LangToggle mr={2} verticalAlign="middle" />
          <ThemeToggleButton />

          <Box ml={2} display={{ base: 'inline-block', md: 'none' }}>
            <Menu isLazy id="navbar-menu">
              <MenuButton
                as={IconButton}
                icon={<HamburgerIcon />}
                variant="outline"
                aria-label="Options"
              />
              <MenuList>
                <MenuItem as={MenuLink} href="/">
                  <T en="About" zh="关于" />
                </MenuItem>
                <MenuItem as={MenuLink} href="/publications/">
                  <T en="Publications" zh="论文" />
                </MenuItem>
                <MenuItem as={MenuLink} href="/works/">
                  <T en="Projects" zh="研究项目" />
                </MenuItem>
                <MenuItem as={MenuLink} href="/tools/">
                  <T en="Tools" zh="工具" />
                </MenuItem>
                <MenuItem as={MenuLink} href="/startup/">
                  <T en="Startup" zh="创业" />
                </MenuItem>
                <MenuItem as={MenuLink} href="/cv/">
                  <T en="CV" zh="简历" />
                </MenuItem>
                <MenuItem as={Link} href={site.links.github} target="_blank">
                  GitHub
                </MenuItem>
              </MenuList>
            </Menu>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default Navbar
