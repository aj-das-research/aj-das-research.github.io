// The research map on the About and Publications pages and in the CV:
// threads (columns) by venue year (rows). Inside a thread, each line of work
// has its own lane (`lane`; 0 is the leftmost and is the thread's trunk).
// `join: { 1: 0 }` makes lane 1 branch out of lane 0; the branch joins at the
// first trunk paper listed below it. `w` is the relative column width in
// the CV and `web` on the website.
// A paper sits in the year of its venue (ICLR 2027 -> 2027). Four threads,
// named by Abhijit on 2026-12-18: Grounding and Reasoning (rooted in the
// early Perception work), Reliability and Provenance, Multi-agent Systems
// and World Models
// (ShiftWM only). A new direction gets a lane inside a thread. Columns can
// share one heading by giving them the same `group: { en, zh }`.
// Published papers link to the paper; `open: true`
// marks work under review. `related` names the papers a paper connects to
// (links work both ways) and `what` is the short tag beside the name.
const all = [
  {
    name: { en: 'Grounding and Reasoning', zh: '定位与推理' },
    w: 1.75,
    web: 1.62,
    join: { 1: 0, 2: 1, 3: 1, 4: 1, 5: 1 },
    lines: [
      { en: 'Perception', zh: '感知' },
      { en: 'Grounding: decoding', zh: '定位：解码' },
      { en: 'Grounding: mechanisms', zh: '定位：机制' },
      { en: 'Anatomical correspondence', zh: '解剖对应' },
      {
        en: 'Reinforcement-learning post-training',
        zh: '基于强化学习的后训练'
      },
      { en: '3D vision-language models', zh: '三维视觉语言模型' }
    ],
    papers: [
      {
        year: 2027,
        lane: 2,
        name: 'Fixation heads',
        title:
          'Steerable but Not Readable: Fixation Heads in Medical Vision-Language Models (ICLR 2027)',
        related: ['LENS', 'PCCD', 'TwinPO'],
        what: "ICLR'27"
      },
      {
        year: 2026,
        lane: 4,
        name: 'TwinPO',
        ref: 'Twin Policy Optimization',
        title:
          'Twin Policy Optimization: Recovering the Grounded Answers That Reinforcement Learning Forgets in Medical VQA',
        related: ['LENS', 'GEM', 'Fixation heads'],
        what: 'RL',
        open: true
      },
      {
        year: 2026,
        lane: 5,
        name: 'LUCID',
        title:
          'LUCID: Finding-Aware Concept Tokens for 3D Medical Vision-Language Models',
        related: ['MDNet', 'SEANet', 'LENS'],
        what: '3D tokens',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'LENS',
        related: ['PCCD', 'CAST', 'PROTON', 'SwarmBlame'],
        what: 'stability gap',
        title:
          'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models (EMNLP 2026)',
        href: 'https://aclanthology.org/2026.emnlp-main.88/'
      },
      {
        year: 2026,
        lane: 1,
        name: 'PCCD',
        related: ['LENS', 'CAST', 'Fixation heads', 'Admissible PCCD'],
        what: 'decoding',
        title:
          'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA (ECCV 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
      },
      {
        year: 2026,
        lane: 1,
        name: 'Admissible PCCD',
        related: ['PCCD', 'LENS', 'CAST'],
        what: 'MedIA',
        title:
          'Clinically Admissible Counterfactual Decoding for Hallucination-Robust Medical Vision–Language Models (Medical Image Analysis, 2026)',
        href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004809'
      },
      {
        year: 2026,
        lane: 3,
        name: 'Graph-of-Differences',
        related: ['CAST', 'PAM-UNet'],
        title:
          'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification (MICCAI 2026)',
        href: 'https://arxiv.org/abs/2606.21368'
      },
      {
        year: 2026,
        lane: 1,
        name: 'CAST',
        related: ['LENS', 'PCCD', 'Graph-of-Differences'],
        what: 'decoding',
        title:
          'Counterfactual Anatomy-Guided Spatial-Temporal Decoding for Annotation-Free Hallucination Mitigation in Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9'
      },
      {
        year: 2025,
        lane: 0,
        name: 'MDNet',
        related: ['PAM-UNet', 'SEANet', 'LUCID'],
        what: 'CT',
        title:
          'MDNet: Multi-Decoder Network for Abdominal CT Organs Segmentation (ICASSP 2025)'
      },
      {
        year: 2024,
        lane: 0,
        name: 'DAPoDet',
        related: ['PAM-UNet', 'Lesion localization'],
        what: 'video',
        title:
          'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection (Gastrointestinal Endoscopy, 2024)'
      },
      {
        year: 2024,
        lane: 0,
        name: 'SEANet',
        related: ['PAM-UNet', 'MDNet', 'LUCID'],
        what: 'LDCT',
        title:
          'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising (ICPR 2024)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29'
      },
      {
        year: 2024,
        lane: 0,
        name: 'PAM-UNet',
        related: ['MDNet', 'SEANet', 'Fixation heads'],
        title:
          'PAM-UNet: Shifting Attention on Region of Interest in Medical Images (EMBC 2024)',
        href: 'https://github.com/aj-das-research/PAM-UNet'
      }
    ]
  },
  {
    name: { en: 'Reliability and Provenance', zh: '可靠性与溯源' },
    w: 1.6,
    web: 1.46,
    join: { 1: 0, 2: 0, 3: 0 },
    lines: [
      { en: 'Reliability: few labels', zh: '可靠性：少标注学习' },
      { en: 'Reliability: test time', zh: '可靠性：测试时' },
      { en: 'Perspectives', zh: '综述与观点' },
      { en: 'Provenance and watermarking', zh: '溯源与水印' }
    ],
    papers: [
      {
        year: 2027,
        lane: 1,
        name: 'ENGRAM',
        related: ['VeTTA', 'PROTON', 'Prompt and Probe'],
        what: "ICLR'27",
        title:
          'ENGRAM: Associative Recall for Prolonged Test-Time Adaptation (ICLR 2027)'
      },
      {
        year: 2026,
        lane: 1,
        name: 'VeTTA',
        title:
          'VeTTA: Test-Time Adaptation of Medical Foundation Models with Verified Sparse Weight Edits',
        related: ['ENGRAM', 'PROTON', 'Prompt and Probe', 'GEM'],
        what: 'certified',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'PROTON',
        related: ['VeTTA', 'LENS', 'Disagreement'],
        what: 'OOD',
        title:
          'PROTON: Prototype-Based Test-Time Online OOD Detection for Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38062-3_49'
      },
      {
        year: 2026,
        lane: 0,
        name: 'Prompt and Probe',
        related: ['VeTTA', 'ProFONet'],
        title:
          'Prompt and Probe: Data-Efficient Adaptation of Black-Box Foundation Models via Unified Active Visual Prompting (MICCAI 2026)'
      },
      {
        year: 2026,
        lane: 3,
        name: 'SwarmBlame',
        title:
          'SwarmBlame: Content-Only Attribution for Adversarial Agent Swarms',
        related: ['LOCUS', 'GEM', 'LENS'],
        what: 'attribution',
        open: true
      },
      {
        year: 2026,
        lane: 3,
        name: 'LOCUS',
        title: 'LOCUS: Watermarking Code Across Agent Edits',
        related: ['SwarmBlame'],
        what: 'watermarks',
        open: true
      },
      {
        year: 2025,
        lane: 2,
        name: 'Ethical framework',
        related: ['Obstetric AI', 'Agent drift'],
        title:
          'Ethical Framework for Responsible Foundational Models in Medical Imaging (Frontiers in Medicine, 2025)'
      },
      {
        year: 2025,
        lane: 2,
        name: 'Obstetric AI',
        related: ['Ethical framework'],
        what: 'review',
        title:
          'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care (Computer Methods and Programs in Biomedicine, 2025)'
      },
      {
        year: 2024,
        lane: 0,
        name: 'Lesion localization',
        related: ['ProFONet', 'DAPoDet'],
        title:
          'Confidence-guided Semi-supervised Learning for Generalized Lesion Localization in X-ray Images (MICCAI 2024)',
        href: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html'
      },
      {
        year: 2024,
        lane: 0,
        name: 'ProFONet',
        related: ['Prompt and Probe', 'Lesion localization'],
        what: 'few-shot',
        title:
          'ProFONet: Prototypical Feature Space Optimized Network for Few-Shot Classification (ICPR 2024)',
        href: 'https://github.com/aj-das-research/ProFONet'
      }
    ]
  },
  {
    name: { en: 'Multi-agent Systems', zh: '多智能体系统' },
    w: 1.55,
    web: 1.06,
    join: { 1: 0 },
    lines: [
      { en: 'Peer learning', zh: '同伴学习' },
      { en: 'Self-improvement', zh: '自我改进' }
    ],
    papers: [
      {
        year: 2027,
        lane: 0,
        name: 'Disagreement',
        ref: 'Disagreement, Diversity, and Difficulty',
        related: ['GEM', 'PROTON'],
        what: "EACL'27",
        title:
          'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models (Findings of EACL 2027)'
      },
      {
        year: 2027,
        lane: 1,
        name: 'GEM',
        title:
          'GEM: Graph-Based Evolutionary Metacognition for Self-Improving Language Agents (AAMAS 2027)',
        related: ['Agent drift', 'Disagreement', 'VeTTA', 'TwinPO'],
        what: "AAMAS'27"
      },
      {
        year: 2027,
        lane: 1,
        name: 'Agent drift',
        ref: 'Drift under self-revision',
        title:
          'The Evolution of the Soul: Measuring Behavioral Drift in Self-Personalizing Autonomous Agents (AAMAS 2027)',
        related: ['GEM', 'Ethical framework'],
        what: "AAMAS'27"
      }
    ]
  },
  {
    name: { en: 'World Models', zh: '世界模型' },
    w: 0.95,
    web: 0.8,
    join: {},
    lines: [{ en: 'Latent forecasting', zh: '潜空间预测' }],
    papers: [
      {
        year: 2027,
        lane: 0,
        name: 'ShiftWM',
        related: ['Fixation heads'],
        what: "ICLR'27",
        title: 'ShiftWM: World Models that Move What They Saw (ICLR 2027)'
      }
    ]
  }
]

// One line per paper for the hover card: the contribution, as short as it
// can be said. A paper without an entry falls back to its text in
// lib/projects.js (matched by `name`, or by `ref`).
const BRIEF = {
  'Fixation heads': {
    en: 'Region-following attention heads can be steered, but their attention is not evidence.',
    zh: '跟随区域的注意力头可以被引导，但其注意力并非证据。'
  },
  LENS: {
    en: 'Grounded tokens stay stable under harmless image changes; that gap flags hallucination.',
    zh: '有依据的词元在无害图像扰动下保持稳定；这一差距可识别幻觉。'
  },
  PCCD: {
    en: 'Counterfactual decoding that stays close to the original image.',
    zh: '贴近原图的反事实解码。'
  },
  'Admissible PCCD': {
    en: 'Journal extension: a counterfactual view is used only if it keeps the clinical content.',
    zh: '期刊扩展：仅在保留临床内容时才使用反事实视图。'
  },
  CAST: {
    en: 'Anatomy-guided decoding that reduces hallucination without annotations.',
    zh: '由解剖结构引导的解码，无需标注即可减少幻觉。'
  },
  'Graph-of-Differences': {
    en: 'Re-identifies patients by aligning anatomy-structured differences.',
    zh: '通过对齐按解剖结构组织的差异来重新识别患者。'
  },
  MDNet: {
    en: 'Multi-decoder network for abdominal CT organ segmentation.',
    zh: '用于腹部 CT 器官分割的多解码器网络。'
  },
  SEANet: {
    en: 'Low-dose CT denoising with spatial-spectral skip connections.',
    zh: '融合空间与频谱特征的跳跃连接，用于低剂量 CT 去噪。'
  },
  'PAM-UNet': {
    en: 'A light U-Net that shifts attention onto the region of interest.',
    zh: '将注意力集中到感兴趣区域的轻量 U-Net。'
  },
  ENGRAM: {
    en: 'An associative memory recalls earlier adaptations when a condition returns.',
    zh: '当某一条件再次出现时，联想记忆召回先前的适应结果。'
  },
  PROTON: {
    en: 'Label-free, online detection of inputs a medical VLM should not answer.',
    zh: '无需标注、在线识别医学 VLM 不应作答的输入。'
  },
  'Prompt and Probe': {
    en: 'Adapts an API-only foundation model with few expert labels.',
    zh: '用少量专家标注适应仅能通过 API 访问的基础模型。'
  },
  'Ethical framework': {
    en: 'Fairness, privacy, transparency and oversight for medical foundation models.',
    zh: '医学基础模型的公平、隐私、透明与监督。'
  },
  'Obstetric AI': {
    en: 'Review of AI in maternal-fetal care and what blocks its adoption.',
    zh: '综述 AI 在母胎医疗中的应用及其落地障碍。'
  },
  'Lesion localization': {
    en: 'Semi-supervised X-ray lesion localization that trusts only confident pseudo-labels.',
    zh: '仅采信高置信伪标签的半监督 X 光病灶定位。'
  },
  ProFONet: {
    en: 'Few-shot classification with an optimised prototype feature space.',
    zh: '优化原型特征空间的小样本分类。'
  },
  Disagreement: {
    en: 'Diverse agents make disagreement a usable signal of difficulty.',
    zh: '保持智能体的多样性，使分歧成为可用的难度信号。'
  },
  GEM: {
    en: 'A self-improving agent logs its edits as an experiment and measures what each one did.',
    zh: '自我改进的智能体把每次修改记录为实验，并衡量其实际效果。'
  },
  'Agent drift': {
    en: 'Agents that rewrite their own identity file drift in behaviour, even after benign edits.',
    zh: '会改写自身身份文档的智能体，即使修订看似无害，行为也会漂移。'
  },
  ShiftWM: {
    en: 'Forecasts by moving features already seen, all future steps in parallel.',
    zh: '通过移动已见特征进行预测，并行给出所有未来时刻。'
  },
  DAPoDet: {
    en: 'Real-time detection of sessile serrated polyps in colonoscopy video.',
    zh: '结肠镜视频中无蒂锯齿状息肉的实时检测。'
  }
}

// Papers under review (`open: true`) stay in the list above but are not shown
// until they are accepted or carry `show: true`. Lanes left empty are closed
// up, so the lane numbers, their names and the branches stay consistent.
const topics = all
  .map(t => {
    const papers = t.papers.filter(p => !p.open || p.show)
    const lanes = [...new Set(papers.map(p => p.lane))].sort((a, b) => a - b)
    const at = lane => lanes.indexOf(lane)
    const join = {}
    Object.entries(t.join || {}).forEach(([lane, parent]) => {
      if (at(Number(lane)) >= 0 && at(parent) >= 0)
        join[at(Number(lane))] = at(parent)
    })
    return {
      ...t,
      join,
      lines: lanes.map(l => t.lines[l]),
      papers: papers.map(p => ({
        ...p,
        lane: at(p.lane),
        brief: BRIEF[p.name]
      }))
    }
  })
  .filter(t => t.papers.length)

export default topics
