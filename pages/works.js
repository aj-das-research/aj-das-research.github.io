import { Container, Heading, SimpleGrid, Divider, Text } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { WorkGridItem } from '../components/grid-item'

import thumbGrounding from '../public/images/works/grounding_eyecatch.png'
import thumbWatermarking from '../public/images/works/watermarking_eyecatch.png'
import thumbMedOS from '../public/images/works/medos_eyecatch.png'
import { T, useTr } from '../lib/i18n'

const Works = () => {
  const tr = useTr()
  return (
    <Layout title={tr({ en: 'Projects', zh: '研究项目' })}>
      <Container>
        <Heading as="h3" fontSize={20} mb={2}>
          <T
            en="Traceable medical AI, from one model to many"
            zh="可追溯的医疗 AI：从单个模型到多个模型"
          />
        </Heading>
        <Text mb={6}>
          <T
            en="One question runs through my work: what caused this output? For a single medical vision-language model, the answer should be a region of the scan. For several models working together, it should be the agent that wrote a passage, or the change that made the system better. The two pages below describe each half."
            zh="我的研究贯穿着同一个问题：这个输出是由什么造成的？对单个医学视觉语言模型而言，答案应当是影像中的某个区域；对多个协同工作的模型而言，答案应当是写下某段内容的智能体，或让系统变好的那一次改动。下面两页分别介绍这两部分。"
          />
        </Text>

        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section>
            <WorkGridItem
              id="grounding-reasoning"
              title={tr({
                en: 'Grounding and Reasoning in Multimodal LLMs',
                zh: '多模态大语言模型中的定位与推理'
              })}
              thumbnail={thumbGrounding}
            />
          </Section>
          <Section>
            <WorkGridItem
              id="watermarking"
              title={tr({
                en: 'Provenance and Attribution in Multi-Agent Systems',
                zh: '多智能体系统中的溯源与归因'
              })}
              thumbnail={thumbWatermarking}
            />
          </Section>
        </SimpleGrid>

        <Section delay={0.2}>
          <Divider my={6} />

          <Heading as="h3" fontSize={20} mb={4}>
            <T en="Venture" zh="创业" />
          </Heading>
        </Section>

        <SimpleGrid columns={[1, 1, 2]} gap={6}>
          <Section delay={0.3}>
            <WorkGridItem
              id="medos"
              title="MedOS Limited"
              thumbnail={thumbMedOS}
            >
              <T
                en="Medical agentic AI solutions"
                zh="医疗智能体 AI 解决方案"
              />
            </WorkGridItem>
          </Section>
        </SimpleGrid>
      </Container>
    </Layout>
  )
}

export default Works
