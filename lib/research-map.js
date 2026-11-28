// The research map on the About and Publications pages: topics (columns) by
// year (rows). Inside a topic, each line of work has its own lane (`lane`,
// 0 is the leftmost and is the topic's straight trunk). `join: { 1: 0 }`
// makes lane 1 branch out of lane 0, so every line of work connects to the
// trunk; the branch joins at the first trunk paper listed below it.
// Published papers link to the paper; `open: true` marks first-author work
// under review, drawn as a hollow dot without a venue. Keep `name` and the
// optional `what` short enough to fit on one line.
const topics = [
  {
    name: { en: 'Grounding', zh: '定位' },
    desc: {
      en: 'Findings that depend on the scan.',
      zh: '以影像为依据的发现。'
    },
    join: { 1: 0 },
    papers: [
      {
        year: 2026,
        lane: 1,
        name: 'Fixation heads',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'TwinPO',
        what: 'RL',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'LUCID',
        what: '3D tokens',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'LENS',
        what: 'stability gap',
        title:
          'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models (EMNLP 2026)',
        href: 'https://aclanthology.org/2026.emnlp-main.88/'
      },
      {
        year: 2026,
        lane: 0,
        name: 'PCCD',
        what: 'decoding',
        title:
          'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA (ECCV 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
      },
      {
        year: 2026,
        lane: 0,
        name: 'CAST',
        what: 'decoding',
        title:
          'Counterfactual Anatomy-Guided Spatial-Temporal Decoding for Annotation-Free Hallucination Mitigation in Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9'
      }
    ]
  },
  {
    name: { en: 'Reliability', zh: '可靠性' },
    desc: {
      en: 'When not to answer, and safe adaptation.',
      zh: '何时不作答，以及安全的适应。'
    },
    join: { 1: 0 },
    papers: [
      {
        year: 2026,
        lane: 0,
        name: 'VeTTA',
        what: 'certified',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'PROTON',
        what: 'OOD detection',
        title:
          'PROTON: Prototype-Based Test-Time Online OOD Detection for Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38062-3_49'
      },
      {
        year: 2026,
        lane: 0,
        name: 'Prompt and Probe',
        title:
          'Prompt and Probe: Data-Efficient Adaptation of Black-Box Foundation Models via Unified Active Visual Prompting (MICCAI 2026)'
      },
      {
        year: 2024,
        lane: 1,
        name: 'Lesion localization',
        title:
          'Confidence-guided Semi-supervised Learning for Generalized Lesion Localization in X-ray Images (MICCAI 2024)',
        href: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html'
      },
      {
        year: 2024,
        lane: 0,
        name: 'ProFONet',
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
    papers: [
      {
        year: 2026,
        lane: 1,
        name: 'SwarmBlame',
        what: 'attribution',
        open: true
      },
      {
        year: 2026,
        lane: 1,
        name: 'LOCUS',
        what: 'watermarks',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'GEM',
        what: 'self-improving',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'Self-revision drift',
        open: true
      },
      {
        year: 2026,
        lane: 0,
        name: 'Disagreement',
        what: "EACL'27",
        title:
          'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models (Findings of EACL 2027)'
      }
    ]
  },
  {
    name: { en: 'Medical imaging', zh: '医学影像' },
    desc: {
      en: 'Segmentation, denoising, detection, reviews.',
      zh: '分割、去噪、检测与综述。'
    },
    join: { 1: 0, 2: 1 },
    papers: [
      {
        year: 2026,
        lane: 0,
        name: 'Graph-of-Differences',
        title:
          'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification (MICCAI 2026)',
        href: 'https://arxiv.org/abs/2606.21368'
      },
      {
        year: 2025,
        lane: 1,
        name: 'MDNet',
        what: 'CT',
        title:
          'MDNet: Multi-Decoder Network for Abdominal CT Organs Segmentation (ICASSP 2025)'
      },
      {
        year: 2025,
        lane: 2,
        name: 'Ethical framework',
        title:
          'Ethical Framework for Responsible Foundational Models in Medical Imaging (Frontiers in Medicine, 2025)'
      },
      {
        year: 2025,
        lane: 2,
        name: 'Obstetric AI',
        what: 'review',
        title:
          'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care (Computer Methods and Programs in Biomedicine, 2025)'
      },
      {
        year: 2024,
        lane: 1,
        name: 'SEANet',
        what: 'denoising',
        title:
          'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising (ICPR 2024)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29'
      },
      {
        year: 2024,
        lane: 1,
        name: 'PAM-UNet',
        title:
          'PAM-UNet: Shifting Attention on Region of Interest in Medical Images (EMBC 2024)',
        href: 'https://github.com/aj-das-research/PAM-UNet'
      },
      {
        year: 2024,
        lane: 0,
        name: 'DAPoDet',
        what: 'polyps',
        title:
          'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection (Gastrointestinal Endoscopy, 2024)'
      }
    ]
  }
]

export default topics
