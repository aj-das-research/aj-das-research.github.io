import NextLink from 'next/link'

const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

const Chip = ({ children }) => <span className="chip">{children}</span>

// A highlight beside the venue, e.g. the track or a co-first-author mark.
const Mark = ({ children }) => <span className="chip mark">{children}</span>

// Newest first. Add an item at the top to post news on the home page;
// `when` is the month shown on the left, en and zh are the two texts.
const news = [
  {
    id: 'iclr-2027',
    when: "Dec'26",
    en: (
      <>
        🔥 <b>Three papers</b> are accepted to <Chip>ICLR&apos;27</Chip>:{' '}
        <i>ShiftWM: World Models that Move What They Saw</i>,{' '}
        <i>Steerable but Not Readable: Fixation Heads in Medical VLMs</i> and{' '}
        <i>ENGRAM: Associative Recall for Prolonged Test-Time Adaptation</i>.
      </>
    ),
    zh: (
      <>
        🔥 <b>三篇论文</b>被 <Chip>ICLR&apos;27</Chip> 接收：
        <i>ShiftWM: World Models that Move What They Saw</i>、
        <i>Steerable but Not Readable: Fixation Heads in Medical VLMs</i> 和{' '}
        <i>ENGRAM: Associative Recall for Prolonged Test-Time Adaptation</i>。
      </>
    )
  },
  {
    id: 'media-2026',
    when: "Dec'26",
    en: (
      <>
        🔥{' '}
        <A href="https://www.sciencedirect.com/science/article/pii/S1361841526004809">
          <i>Clinically Admissible Counterfactual Decoding</i>
        </A>{' '}
        is published in <Chip>Medical Image Analysis</Chip>.
      </>
    ),
    zh: (
      <>
        🔥{' '}
        <A href="https://www.sciencedirect.com/science/article/pii/S1361841526004809">
          <i>Clinically Admissible Counterfactual Decoding</i>
        </A>{' '}
        发表于 <Chip>Medical Image Analysis</Chip>。
      </>
    )
  },
  {
    id: 'eacl-2027',
    when: "Nov'26",
    en: (
      <>
        🔥{' '}
        <i>
          Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent
          Language Models
        </i>{' '}
        is accepted to <Chip>EACL&apos;27</Chip> <Mark>Findings</Mark>.
      </>
    ),
    zh: (
      <>
        🔥{' '}
        <i>
          Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent
          Language Models
        </i>{' '}
        被 <Chip>EACL&apos;27</Chip> <Mark>Findings</Mark> 接收。
      </>
    )
  },
  {
    id: 'emnlp-2026',
    when: "Oct'26",
    en: (
      <>
        🔥{' '}
        <A href="https://aclanthology.org/2026.emnlp-main.88/">
          <i>LENS: Exploiting the Cross-View Stability Gap</i>
        </A>{' '}
        appears at <Chip>EMNLP&apos;26</Chip> <Mark>Main Conference</Mark> in
        Budapest, Hungary.
      </>
    ),
    zh: (
      <>
        🔥{' '}
        <A href="https://aclanthology.org/2026.emnlp-main.88/">
          <i>LENS: Exploiting the Cross-View Stability Gap</i>
        </A>{' '}
        发表于 <Chip>EMNLP&apos;26</Chip> 主会（匈牙利布达佩斯）。
      </>
    )
  },
  {
    id: 'miccai-2026',
    when: "Sep'26",
    en: (
      <>
        🔥 <b>Four papers</b> at <Chip>MICCAI&apos;26</Chip> in Strasbourg,
        France: PROTON, Prompt and Probe, Graph-of-Differences and CAST.
      </>
    ),
    zh: (
      <>
        🔥 <b>4 篇论文</b>发表于 <Chip>MICCAI&apos;26</Chip>
        （法国斯特拉斯堡）：PROTON、Prompt and Probe、Graph-of-Differences 与
        CAST。
      </>
    )
  },
  {
    id: 'eccv-2026',
    when: "Sep'26",
    en: (
      <>
        🔥{' '}
        <A href="https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23">
          <i>Proximity-Constrained Counterfactual Decoding</i>
        </A>{' '}
        appears at <Chip>ECCV&apos;26</Chip> in Malmö, Sweden.
      </>
    ),
    zh: (
      <>
        🔥{' '}
        <A href="https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23">
          <i>Proximity-Constrained Counterfactual Decoding</i>
        </A>{' '}
        发表于 <Chip>ECCV&apos;26</Chip>（瑞典马尔默）。
      </>
    )
  },
  {
    id: 'phd-2026',
    when: "Aug'26",
    en: (
      <>
        🎓 I started my <b>PhD in Machine Learning</b> at MBZUAI, advised by
        Prof. Imran Razzak and Prof. Nils Lukas.
      </>
    ),
    zh: (
      <>
        🎓 我在 MBZUAI 开始攻读<b>机器学习博士学位</b>，导师为 Imran Razzak
        教授和 Nils Lukas 教授。
      </>
    )
  },
  {
    id: 'medos-2026',
    when: "Mar'26",
    en: (
      <>
        🚀 I co-founded{' '}
        <NextLink href="/startup/" scroll={false}>
          <b>MedOS Limited</b>
        </NextLink>
        , a startup building medical agentic AI.
      </>
    ),
    zh: (
      <>
        🚀 我联合创立了{' '}
        <NextLink href="/startup/" scroll={false}>
          <b>MedOS Limited</b>
        </NextLink>
        ，一家构建医疗智能体 AI 的初创公司。
      </>
    )
  }
]

export default news
