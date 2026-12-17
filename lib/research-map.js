// The research map on the About and Publications pages: topics (columns) by
// year (rows). Inside a topic, each line of work has its own lane (`lane`,
// 0 is the leftmost and is the topic's straight trunk). `join: { 1: 0 }`
// makes lane 1 branch out of lane 0, so every line of work connects to the
// trunk; the branch joins at the first trunk paper listed below it.
// A paper sits in the year of its venue (ICLR 2027 -> 2027).
// Published papers link to the paper; `open: true` marks first-author work
// under review, drawn as a hollow dot without a venue. Keep `name` and the
// optional `what` short enough to fit on one line. Pointing at a paper shows
// a card and dotted links: `related` names the papers it connects to (links
// work both ways), `lines` names each lane, and the card text comes from
// `note` or, through `ref`, from the same paper's entry in lib/projects.js.
const topics = [
  {
    name: { en: 'Grounding', zh: '定位' },
    desc: {
      en: 'Findings that depend on the scan.',
      zh: '以影像为依据的发现。'
    },
    join: { 1: 0, 2: 0 },
    lines: [
      { en: 'Grounding at inference', zh: '推理阶段的定位' },
      {
        en: 'Reinforcement-learning post-training',
        zh: '基于强化学习的后训练'
      },
      { en: '3D and CT imaging', zh: '三维与 CT 影像' }
    ],
    papers: [
      {
        year: 2026,
        lane: 1,
        name: 'TwinPO',
        ref: 'Twin Policy Optimization',
        title:
          'Twin Policy Optimization: Recovering the Grounded Answers That Reinforcement Learning Forgets in Medical VQA',
        related: ['LENS', 'GEM', 'Fixation heads'],
        what: 'RL',
        open: true
      },
      {
        year: 2027,
        lane: 0,
        name: 'Fixation heads',
        title:
          'Steerable but Not Readable: Fixation Heads in Medical Vision-Language Models (ICLR 2027)',
        related: ['LENS', 'PCCD', 'TwinPO'],
        what: "ICLR'27"
      },
      {
        year: 2026,
        lane: 2,
        name: 'LUCID',
        title:
          'LUCID: Finding-Aware Concept Tokens for 3D Medical Vision-Language Models',
        related: ['MDNet', 'SEANet', 'LENS'],
        what: '3D tokens',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'LENS',
        related: ['PCCD', 'CAST', 'PROTON', 'SwarmBlame'],
        what: 'stability gap',
        title:
          'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models (EMNLP 2026)',
        href: 'https://aclanthology.org/2026.emnlp-main.88/'
      },
      {
        year: 2026,
        lane: 0,
        name: 'PCCD',
        related: ['LENS', 'CAST', 'Fixation heads', 'Admissible PCCD'],
        what: 'decoding',
        title:
          'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA (ECCV 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
      },
      {
        year: 2026,
        lane: 0,
        name: 'Admissible PCCD',
        related: ['PCCD', 'LENS', 'CAST'],
        what: 'MedIA',
        title:
          'Clinically Admissible Counterfactual Decoding for Hallucination-Robust Medical Vision–Language Models (Medical Image Analysis, 2026)',
        href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004809'
      },
      {
        year: 2026,
        lane: 0,
        name: 'CAST',
        related: ['LENS', 'PCCD', 'Graph-of-Differences'],
        what: 'decoding',
        title:
          'Counterfactual Anatomy-Guided Spatial-Temporal Decoding for Annotation-Free Hallucination Mitigation in Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9'
      },
      {
        year: 2026,
        lane: 0,
        name: 'Graph-of-Differences',
        related: ['CAST', 'DAPoDet'],
        note: {
          en: 'Re-identifies a patient across medical images by aligning anatomy-structured differences instead of whole-image features.',
          zh: '通过对齐按解剖结构组织的差异（而非整图特征），在医学影像间重新识别同一患者。'
        },
        title:
          'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification (MICCAI 2026)',
        href: 'https://arxiv.org/abs/2606.21368'
      },
      {
        year: 2025,
        lane: 2,
        name: 'MDNet',
        related: ['PAM-UNet', 'SEANet', 'LUCID'],
        what: 'CT',
        title:
          'MDNet: Multi-Decoder Network for Abdominal CT Organs Segmentation (ICASSP 2025)'
      },
      {
        year: 2024,
        lane: 2,
        name: 'SEANet',
        related: ['PAM-UNet', 'MDNet', 'LUCID'],
        what: 'denoising',
        title:
          'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising (ICPR 2024)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29'
      },
      {
        year: 2024,
        lane: 0,
        name: 'PAM-UNet',
        related: ['MDNet', 'SEANet', 'Fixation heads'],
        note: {
          en: 'A light U-Net that shifts attention onto the region of interest for medical image segmentation.',
          zh: '一种轻量 U-Net，将注意力集中到感兴趣区域以完成医学图像分割。'
        },
        title:
          'PAM-UNet: Shifting Attention on Region of Interest in Medical Images (EMBC 2024)',
        href: 'https://github.com/aj-das-research/PAM-UNet'
      }
    ]
  },
  {
    name: { en: 'Reliability', zh: '可靠性' },
    desc: {
      en: 'When not to answer, and safe adaptation.',
      zh: '何时不作答，以及安全的适应。'
    },
    join: { 1: 0, 2: 1 },
    lines: [
      { en: 'Adapting safely', zh: '安全适应' },
      { en: 'Knowing when to answer', zh: '知道何时作答' },
      { en: 'Responsible deployment', zh: '负责任的部署' }
    ],
    papers: [
      {
        year: 2027,
        lane: 0,
        name: 'ENGRAM',
        related: ['VeTTA', 'PROTON', 'Prompt and Probe'],
        what: "ICLR'27",
        title:
          'ENGRAM: Associative Recall for Prolonged Test-Time Adaptation (ICLR 2027)'
      },
      {
        year: 2026,
        lane: 0,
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
        what: 'OOD detection',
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
        year: 2025,
        lane: 2,
        name: 'Ethical framework',
        related: ['Obstetric AI', 'Self-revision drift'],
        note: {
          en: 'A framework for responsible foundation models in medical imaging: fairness, privacy, transparency and oversight.',
          zh: '面向医学影像基础模型的负责任框架：公平、隐私、透明与监督。'
        },
        title:
          'Ethical Framework for Responsible Foundational Models in Medical Imaging (Frontiers in Medicine, 2025)'
      },
      {
        year: 2025,
        lane: 2,
        name: 'Obstetric AI',
        related: ['Ethical framework'],
        note: {
          en: 'A review of where AI helps in maternal-fetal and obstetric care, and what blocks its adoption.',
          zh: '综述 AI 在母胎与产科医疗中的作用，以及阻碍其落地的因素。'
        },
        what: 'review',
        title:
          'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care (Computer Methods and Programs in Biomedicine, 2025)'
      },
      {
        year: 2024,
        lane: 1,
        name: 'Lesion localization',
        related: ['ProFONet', 'DAPoDet'],
        note: {
          en: 'Semi-supervised lesion localization in X-rays that trusts a pseudo-label only when the model is confident in it.',
          zh: 'X 光病灶定位的半监督方法：仅在模型对伪标签有把握时才采信。'
        },
        title:
          'Confidence-guided Semi-supervised Learning for Generalized Lesion Localization in X-ray Images (MICCAI 2024)',
        href: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html'
      },
      {
        year: 2024,
        lane: 0,
        name: 'ProFONet',
        related: ['Prompt and Probe', 'Lesion localization'],
        note: {
          en: 'Few-shot classification with a prototype feature space optimised so that classes stay apart from few examples.',
          zh: '小样本分类：优化原型特征空间，使各类别在样本很少时仍能区分开。'
        },
        what: 'few-shot',
        title:
          'ProFONet: Prototypical Feature Space Optimized Network for Few-Shot Classification (ICPR 2024)',
        href: 'https://github.com/aj-das-research/ProFONet'
      }
    ]
  },
  {
    name: { en: 'Multi-agent systems', zh: '多智能体系统' },
    desc: {
      en: 'Who wrote it, and which change helped.',
      zh: '出自谁手，哪次改动有益。'
    },
    join: { 1: 0 },
    lines: [
      { en: 'Self-improving systems', zh: '自我改进的系统' },
      { en: 'Attribution', zh: '归因' }
    ],
    papers: [
      {
        year: 2026,
        lane: 1,
        name: 'SwarmBlame',
        title:
          'SwarmBlame: Content-Only Attribution for Adversarial Agent Swarms',
        related: ['LOCUS', 'GEM', 'LENS'],
        what: 'attribution',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'LOCUS',
        title: 'LOCUS: Watermarking Code Across Agent Edits',
        related: ['SwarmBlame'],
        what: 'watermarks',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'GEM',
        title:
          'GEM: Graph-Based Evolutionary Metacognition for Self-Improving Language Agents',
        related: ['Self-revision drift', 'Disagreement', 'VeTTA', 'TwinPO'],
        what: 'self-improving',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'Self-revision drift',
        ref: 'Drift under self-revision',
        title:
          'The Evolution of the Soul: Measuring Behavioral Drift in Self-Personalizing Autonomous Agents',
        related: ['GEM', 'Ethical framework'],
        open: true
      },
      {
        year: 2027,
        lane: 0,
        name: 'Disagreement',
        ref: 'Disagreement, Diversity, and Difficulty',
        related: ['GEM', 'PROTON'],
        what: "EACL'27",
        title:
          'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models (Findings of EACL 2027)'
      }
    ]
  },
  {
    name: { en: 'World models', zh: '世界模型' },
    desc: {
      en: 'Predicting what a scene does next.',
      zh: '预测场景接下来的变化。'
    },
    join: {},
    lines: [
      { en: 'From reading video to predicting it', zh: '从理解视频到预测视频' }
    ],
    papers: [
      {
        year: 2027,
        lane: 0,
        name: 'ShiftWM',
        related: ['DAPoDet', 'CAST'],
        what: "ICLR'27",
        note: {
          en: 'A latent world model that forecasts by moving the features it has already seen instead of regenerating the scene, and predicts all future steps in parallel. As a plug-in head it cuts the error of V-JEPA 2-AC by 15.7%.',
          zh: '一种潜空间世界模型：通过移动已观察到的特征来预测，而不是重新生成整个场景，并且并行预测所有未来时刻。作为即插即用的预测头，它使 V-JEPA 2-AC 的误差降低 15.7%。'
        },
        title: 'ShiftWM: World Models that Move What They Saw (ICLR 2027)'
      },
      {
        year: 2024,
        lane: 0,
        name: 'DAPoDet',
        related: ['ShiftWM', 'Graph-of-Differences', 'Lesion localization'],
        note: {
          en: 'Real-time detection of sessile serrated polyps in colonoscopy video.',
          zh: '结肠镜视频中无蒂锯齿状息肉的实时检测。'
        },
        what: 'video',
        title:
          'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection (Gastrointestinal Endoscopy, 2024)'
      }
    ]
  }
]

export default topics
