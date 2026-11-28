// The research map on the About and Publications pages. One story in four
// steps (columns), by year (rows). Published papers link to the paper;
// `open: true` marks first-author work under review, shown as a hollow dot
// without a venue. `name` is the short label, `what` the short gloss.
const topics = [
  {
    name: { en: 'Grounding', zh: '定位' },
    desc: {
      en: 'Findings that depend on the scan.',
      zh: '以影像为依据的发现。'
    },
    papers: [
      {
        year: 2026,
        name: 'LENS',
        what: 'stability gap',
        title:
          'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models (EMNLP 2026)',
        href: 'https://aclanthology.org/2026.emnlp-main.88/'
      },
      {
        year: 2026,
        name: 'PCCD',
        what: 'counterfactual decoding',
        title:
          'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA (ECCV 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
      },
      {
        year: 2026,
        name: 'CAST',
        what: 'anatomy-guided decoding',
        title:
          'Counterfactual Anatomy-Guided Spatial-Temporal Decoding for Annotation-Free Hallucination Mitigation in Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9'
      },
      { year: 2026, name: 'LUCID', what: '3D concept tokens', open: true },
      {
        year: 2026,
        name: 'Twin Policy Optimization',
        what: 'RL keeps grounding',
        open: true
      },
      {
        year: 2026,
        name: 'Fixation heads',
        what: 'attention is not evidence',
        open: true
      }
    ]
  },
  {
    name: { en: 'Reliability', zh: '可靠性' },
    desc: {
      en: 'When not to answer, and safe adaptation.',
      zh: '何时不作答，以及安全的适应。'
    },
    papers: [
      {
        year: 2026,
        name: 'PROTON',
        what: 'test-time OOD detection',
        title:
          'PROTON: Prototype-Based Test-Time Online OOD Detection for Medical VLMs (MICCAI 2026)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38062-3_49'
      },
      {
        year: 2026,
        name: 'Prompt and Probe',
        what: 'black-box adaptation',
        title:
          'Prompt and Probe: Data-Efficient Adaptation of Black-Box Foundation Models via Unified Active Visual Prompting (MICCAI 2026)'
      },
      { year: 2026, name: 'VeTTA', what: 'certified adaptation', open: true },
      {
        year: 2024,
        name: 'Lesion localization',
        what: 'semi-supervised',
        title:
          'Confidence-guided Semi-supervised Learning for Generalized Lesion Localization in X-ray Images (MICCAI 2024)',
        href: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html'
      },
      {
        year: 2024,
        name: 'ProFONet',
        what: 'few-shot learning',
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
    papers: [
      {
        year: 2026,
        name: 'Agent disagreement',
        what: "EACL'27, to appear",
        title:
          'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models (Findings of EACL 2027)'
      },
      { year: 2026, name: 'SwarmBlame', what: 'agent attribution', open: true },
      { year: 2026, name: 'GEM', what: 'which edit helped', open: true },
      {
        year: 2026,
        name: 'Self-revision drift',
        what: 'oversight under change',
        open: true
      }
    ]
  },
  {
    name: { en: 'Medical imaging', zh: '医学影像' },
    desc: {
      en: 'Segmentation, denoising, detection, reviews.',
      zh: '分割、去噪、检测与综述。'
    },
    papers: [
      {
        year: 2026,
        name: 'Graph-of-Differences',
        what: 're-identification',
        title:
          'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification (MICCAI 2026)',
        href: 'https://arxiv.org/abs/2606.21368'
      },
      {
        year: 2025,
        name: 'MDNet',
        what: 'CT segmentation',
        title:
          'MDNet: Multi-Decoder Network for Abdominal CT Organs Segmentation (ICASSP 2025)'
      },
      {
        year: 2025,
        name: 'Ethical framework',
        what: 'foundation models',
        title:
          'Ethical Framework for Responsible Foundational Models in Medical Imaging (Frontiers in Medicine, 2025)'
      },
      {
        year: 2025,
        name: 'Obstetric AI',
        what: 'review',
        title:
          'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care (Computer Methods and Programs in Biomedicine, 2025)'
      },
      {
        year: 2024,
        name: 'SEANet',
        what: 'CT denoising',
        title:
          'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising (ICPR 2024)',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29'
      },
      {
        year: 2024,
        name: 'PAM-UNet',
        what: 'segmentation',
        title:
          'PAM-UNet: Shifting Attention on Region of Interest in Medical Images (EMBC 2024)',
        href: 'https://github.com/aj-das-research/PAM-UNet'
      },
      {
        year: 2024,
        name: 'DAPoDet',
        what: 'polyp detection',
        title:
          'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection (Gastrointestinal Endoscopy, 2024)'
      }
    ]
  }
]

export default topics
