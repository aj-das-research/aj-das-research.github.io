import {
  Container,
  Badge,
  Heading,
  Box,
  Button,
  Text,
  Image,
  SimpleGrid,
  useColorModeValue
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { T, useTr } from '../lib/i18n'
import thumb from '../public/images/works/medos_eyecatch.png'

const MEDOS = 'https://medos.tech/'

const Product = ({ name, tagline, children }) => {
  const border = useColorModeValue('blackAlpha.200', 'whiteAlpha.300')
  return (
    <Box borderWidth="1px" borderColor={border} borderRadius="lg" p={5}>
      <Heading as="h4" fontSize={18} mb={1}>
        {name}
      </Heading>
      <Badge colorScheme="teal" mb={3}>
        {tagline}
      </Badge>
      <Text fontSize="sm">{children}</Text>
    </Box>
  )
}

const Startup = () => {
  const tr = useTr()
  const muted = useColorModeValue('gray.600', 'gray.400')
  return (
    <Layout title={tr({ en: 'Startup', zh: '创业' })}>
      <Container maxW="100%" px={0} pb={2}>
        <SimpleGrid columns={[1, 1, 2]} gap={8} alignItems="center">
          <Box>
            <h1
              className="page-title"
              style={{ fontSize: '2rem', fontWeight: 600 }}
            >
              <T en="Startup" zh="创业" />
            </h1>
            <Text fontSize="lg" mb={5}>
              <T
                en={
                  <>
                    I co-founded <b>MedOS Limited</b>, where I am CTO: medical
                    agentic AI that takes on complete clinical workflows, with
                    clinicians kept in control.
                  </>
                }
                zh={
                  <>
                    我联合创立了 <b>MedOS Limited</b> 并担任 CTO：医疗智能体
                    AI，承担完整的临床工作流程，同时让临床医生始终掌握主导权。
                  </>
                }
              />
            </Text>
            <Button
              as="a"
              href={MEDOS}
              target="_blank"
              rel="noopener noreferrer"
              colorScheme="teal"
              borderRadius="full"
              rightIcon={<ExternalLinkIcon />}
            >
              medos.tech
            </Button>
            <Text fontSize="sm" color={muted} mt={4}>
              <T
                en="Company and product inquiries go through the MedOS website. Academic mail goes to my university address."
                zh="公司与产品相关事宜请通过 MedOS 网站联系；学术邮件请发送至我的大学邮箱。"
              />
            </Text>
          </Box>
          <Image
            borderRadius="lg"
            w="full"
            src={thumb.src}
            alt={tr({ en: 'MedOS Limited logo', zh: 'MedOS Limited 标志' })}
          />
        </SimpleGrid>

        <Section delay={0.1}>
          <Heading as="h3" variant="section-title" mt={10}>
            <T en="Products" zh="产品" />
          </Heading>
          <Text fontSize="sm" color={muted} mb={4}>
            <T
              en="In development, launching January 2027."
              zh="开发中，将于 2027 年 1 月发布。"
            />
          </Text>
          <SimpleGrid columns={[1, 1, 2]} gap={5}>
            <Product
              name="AI PACS"
              tagline={tr({ en: 'Radiology reporting', zh: '放射学报告' })}
            >
              <T
                en="An AI-native picture archiving and communication system that reads imaging studies and drafts the radiology report automatically, end to end. An expert radiologist stays in the loop to review, correct and sign off every report before it reaches the patient's care team."
                zh="一款 AI 原生的影像归档与通信系统（PACS），可读取影像检查并端到端自动起草放射学报告。专业放射科医生全程参与，在每份报告送达患者的医疗团队之前进行审阅、修改和签发。"
              />
            </Product>
            <Product
              name="ANAMORA"
              tagline={tr({
                en: 'Digital identity of human health',
                zh: '人类健康的数字身份'
              })}
            >
              <T
                en="A conversational AI that talks with patients before their visit, collects their medical history and analyses it, so the doctor starts the consultation already informed. ANAMORA then keeps each person's health record in one place across modalities, from device readings to prescriptions, and links records across a family."
                zh="一款对话式 AI，在患者就诊前与其交流，收集并分析病史，让医生在问诊开始时就已掌握情况。ANAMORA 还将每个人跨模态的健康记录（从设备读数到处方）集中保存在一处，并关联家庭成员之间的记录。"
              />
            </Product>
          </SimpleGrid>
        </Section>

        <Section delay={0.2}>
          <Heading as="h3" variant="section-title" mt={10}>
            <T en="How it connects to my research" zh="与我的研究的关系" />
          </Heading>
          <Text>
            <T
              en="MedOS is where the research meets clinical practice. A report drafted by a model is only useful if a radiologist can check each finding against the image, which is the grounding problem I study; and a record assembled by several AI agents is only trustworthy if every entry can be traced to its source, which is the provenance problem."
              zh="MedOS 是我的研究与临床实践相结合的地方。模型起草的报告，只有当放射科医生能够对照影像核查每一项发现时才真正有用，这正是我研究的定位（grounding）问题；由多个 AI 智能体汇集而成的健康记录，只有当每一条内容都能追溯到来源时才值得信任，这正是溯源问题。"
            />
          </Text>
        </Section>
      </Container>
    </Layout>
  )
}

export default Startup
