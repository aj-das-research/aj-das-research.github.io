// The research map on the About and Publications pages: published papers
// (the ones on Google Scholar) grouped by topic and year. Add a paper to the
// topic it belongs to; `name` is the short label, `what` the two-word gloss.
const topics = [
  {
    name: { en: 'Grounding and hallucination', zh: '定位与幻觉' },
    desc: {
      en: "Keeping a model's answer tied to the image it was shown.",
      zh: '让模型的回答始终立足于它所看到的图像。'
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
      }
    ]
  },
  {
    name: { en: 'Adaptation and reliability', zh: '适应与可靠性' },
    desc: {
      en: 'Adapting models after deployment, and knowing when not to answer.',
      zh: '在部署后让模型持续适应，并知道何时不该作答。'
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
    name: { en: 'Medical image analysis', zh: '医学图像分析' },
    desc: {
      en: 'Segmentation, denoising, detection and matching in clinical images.',
      zh: '临床图像的分割、去噪、检测与匹配。'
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
  },
  {
    name: { en: 'Medical AI in perspective', zh: '医疗 AI 的视角' },
    desc: {
      en: 'Ethics and adoption of AI in clinical care.',
      zh: 'AI 在临床中的伦理与落地。'
    },
    papers: [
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
      }
    ]
  }
]

export default topics
