// Data for the CV page (pages/cv.js). The PDFs in public/ are printed from
// that page (run tools/build-cv-pdf.sh after changing anything here). The
// LaTeX CVs for applications live in the my_applications repo; keep the
// facts in step. Publications here follow Google Scholar only.
// short: true marks what the one-page view keeps.
const cv = {
  updated: { en: 'December 2026', zh: '2026 年 12 月' },
  // Printed from this page by tools/build-cv-pdf.sh, one per view and language.
  pdf: {
    en: { full: '/cv.pdf', short: '/cv-1page.pdf' },
    zh: { full: '/cv-chinese.pdf', short: '/cv-1page-chinese.pdf' }
  },

  // Shown under Selected Publications in the one-page view.
  counts:
    'CORE A* conference papers only, of 15 conference and 4 journal papers in total.',

  headline: {
    en: 'Ph.D. Student in Machine Learning • MBZUAI • Abu Dhabi, UAE',
    zh: '机器学习博士生 • MBZUAI • 阿联酋阿布扎比'
  },

  interests: {
    lead: 'I work on grounding, reliability and provenance in medical vision-language models and multi-agent systems, and on world models.',
    // The second paragraph of the bio on the homepage (pages/index.js).
    more: 'I want medical AI whose every claim can be checked against the evidence. My recent papers at ICLR, EMNLP, ECCV and MICCAI ground what a model writes in the scan it read, and keep it reliable when hospitals, scanners and labels change. I am now taking the same standard to multi-agent systems, where models check one another and each contribution is traced to its author, and to world models that predict what happens next.',
    items: [
      {
        name: 'Grounding',
        text: 'each finding should depend on the scan: hallucination control, reinforcement-learning post-training, 2D and 3D (CT, MR) vision-language models.'
      },
      {
        name: 'Reliability',
        text: 'knowing when not to answer and adapting safely: out-of-distribution detection, certified test-time adaptation, models that check one another.'
      },
      {
        name: 'Provenance',
        text: 'attributing content to the agent that wrote it, and a gain to the change that caused it.'
      },
      {
        name: 'World models',
        text: 'forecasting in latent space by moving the features already seen instead of regenerating the scene; robot and surgical video.'
      }
    ]
  },

  education: [
    {
      short: true,
      title: 'Ph.D. in Machine Learning',
      place: 'MBZUAI, Abu Dhabi, UAE',
      date: 'Aug 2026 – Present',
      notes: ['Advisors: Prof. Imran Razzak and Prof. Nils Lukas'],
      // Names in the notes that link to a profile.
      links: {
        'Imran Razzak':
          'https://scholar.google.com/citations?user=GlXI4N8AAAAJ&hl=en',
        'Nils Lukas': 'https://nilslukas.github.io/'
      }
    },
    {
      short: true,
      title: 'B.Tech. in Computer Science and Engineering',
      place: 'Maulana Abul Kalam Azad University of Technology, India',
      date: '2023',
      notes: [
        'GPA 9.2/10',
        'Thesis: Attention Capsules for Robust Medical Imaging (score 100/100)'
      ]
    }
  ],

  experience: [
    {
      short: true,
      title: 'Co-founder and CTO',
      place: 'MedOS Limited, UAE',
      href: 'https://medos.tech/',
      date: 'Mar 2026 – Present',
      notes: [
        'Lead engineering of medical agentic AI: an AI-native PACS that drafts radiology reports, each reviewed and signed by a radiologist, and a conversational patient-history assistant.'
      ]
    },
    {
      short: true,
      title: 'Research Engineer I',
      place: 'MBZUAI, Abu Dhabi, UAE',
      date: 'Jan 2026 – Aug 2026',
      notes: [
        'Pre-training and post-training of scientific foundation models and world models, including causal reinforcement learning and visual chain-of-thought.',
        'Self-evolving agents for scientific discovery, with safety evaluation and interpretability of agent behaviour.',
        'Domain adaptation, inference optimisation and edge deployment of these models.'
      ]
    },
    {
      short: true,
      title: 'AI Engineer',
      place: 'Innovxcare AI, Bengaluru, India',
      date: 'Jun 2025 – Jan 2026',
      notes: [
        'Built the SPARK Radiology app for real-time radiology reporting with the radiologist in the loop.',
        'Adapted open-source speech foundation models to clinical dictation, with sub-second streaming latency.',
        'Optimised small-LLM inference for low-end CPUs.'
      ]
    },
    {
      short: true,
      title: 'AI Researcher',
      place: 'Wipro GE Healthcare, Bengaluru, India',
      date: 'Feb 2025 – Jun 2025',
      notes: [
        'Fine-tuned LLMs to interpret MR/CT Radiology Information System (RIS) records.',
        'Neuro-symbolic reasoning over multi-view RGB streams; object-level image inpainting with controlled diffusion.'
      ]
    },
    {
      title: 'AI Engineer, Founding Team',
      place: 'OnFinance AI, Bengaluru, India',
      date: 'Jun 2024 – Oct 2024',
      notes: [
        "Led Voice-2-Compliance, India's first generative-AI voice compliance product for banking and financial services, adopted by the National Stock Exchange."
      ]
    },
    {
      short: true,
      title: 'Research Fellow (remote)',
      place: 'Feinberg School of Medicine, Northwestern University, USA',
      date: 'Dec 2023 – May 2024',
      notes: [
        'Medical image analysis for liver disease with Prof. Ulas Bagci: region-of-interest segmentation (PAM-UNet, EMBC 2024) and few-shot classification (ProFONet, ICPR 2024).',
        'Built a real-time polyp detection system for endoscopy video at 76 FPS (DAPoDet, Gastrointestinal Endoscopy 2024).'
      ]
    },
    {
      title: 'Research Assistant',
      place: 'Jio Institute, Navi Mumbai, India',
      date: 'May 2023 – May 2024',
      notes: [
        'Label-efficient learning for medical imaging: semi-supervised lesion localization (MICCAI 2024) and low-dose CT denoising (SEANet, ICPR 2024).'
      ]
    }
  ],

  collaborations: [
    'Prof. Pranav Rajpurkar, Harvard Medical School (2026 – present)',
    'Prof. Zongwei Zhou, Johns Hopkins University (2026 – present)'
  ],

  // Conference papers: first-author and co-first-author, plus ICLR'27 ENGRAM
  // (second author, kept at his request). Order: CORE A* venues, then A,
  // then the rest (`tier`); the one-page view keeps only the A* papers.
  // '*' after a name marks equal contribution.
  conference: [
    {
      tier: 'A*',
      tag: "ICLR'27",
      note: 'to appear',
      title: 'ShiftWM: World Models that Move What They Saw',
      authors: 'Abhijit Das, K. Mishra, I. Razzak',
      venue: 'International Conference on Learning Representations, 2027'
    },
    {
      tier: 'A*',
      tag: "ICLR'27",
      note: 'to appear',
      title:
        'Steerable but Not Readable: Fixation Heads in Medical Vision-Language Models',
      authors: 'Abhijit Das, U. Aich, B. Bozorgtabar, D. Mahapatra, I. Razzak',
      venue: 'International Conference on Learning Representations, 2027'
    },
    {
      tier: 'A*',
      tag: "ICLR'27",
      note: 'to appear',
      title: 'ENGRAM: Associative Recall for Prolonged Test-Time Adaptation',
      authors:
        'D. Mahapatra, Abhijit Das, S. Roy, Z. Ge, J. Yang, X. Li, I. Razzak, B. Bozorgtabar',
      venue: 'International Conference on Learning Representations, 2027'
    },
    {
      tier: 'A*',
      tag: "AAMAS'27",
      note: 'to appear',
      title:
        'GEM: Graph-Based Evolutionary Metacognition for Self-Improving Language Agents',
      authors:
        'Abhijit Das, A. Mehta, D. Biswas, S. Kumari, N. Wasalathilaka, B. Bozorgtabar, D. Mahapatra, I. Razzak',
      venue:
        'International Conference on Autonomous Agents and Multiagent Systems, 2027'
    },
    {
      tier: 'A*',
      tag: "AAMAS'27",
      note: 'to appear',
      title:
        'The Evolution of the Soul: Measuring Behavioral Drift in Self-Personalizing Autonomous Agents',
      authors: 'Abhijit Das, I. Razzak',
      venue:
        'International Conference on Autonomous Agents and Multiagent Systems, 2027'
    },
    {
      tier: 'A*',
      tag: "EMNLP'26",
      note: 'Main Conference',
      title:
        'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models',
      authors: 'Abhijit Das*, D. Mahapatra*, S. Roy, B. Bozorgtabar, I. Razzak',
      venue:
        'Conference on Empirical Methods in Natural Language Processing, 2026',
      links: { paper: 'https://aclanthology.org/2026.emnlp-main.88/' }
    },
    {
      tier: 'A*',
      tag: "ECCV'26",
      title:
        'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA',
      authors:
        'Abhijit Das*, D. Mahapatra*, M. Pandey, J. Dhar, S. Roy, Z. Ge, B. Bozorgtabar, I. Razzak',
      venue: 'European Conference on Computer Vision, 2026',
      links: {
        paper: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
      }
    },
    {
      tier: 'A',
      tag: "EACL'27",
      note: 'Findings · to appear',
      title:
        'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models',
      authors:
        'Abhijit Das*, E. Shabbir*, R. Ali, D. Mahapatra, I. Razzak, A. Swikir',
      venue:
        'Findings of the European Chapter of the Association for Computational Linguistics, 2027'
    },
    {
      tier: 'A',
      tag: "MICCAI'26",
      title:
        'Prompt and Probe: Data-Efficient Adaptation of Black-Box Foundation Models via Unified Active Visual Prompting',
      authors:
        'Abhijit Das*, D. Mahapatra*, S. Roy, M. Pandey, J. Dhar, N. Zaidi, Z. Ge, B. Bozorgtabar, M. Reyes, I. Razzak',
      venue: 'Medical Image Computing and Computer Assisted Intervention, 2026'
    },
    {
      tier: 'A',
      tag: "MICCAI'26",
      title:
        'PROTON: Prototype-Based Test-Time Online OOD Detection for Medical VLMs',
      authors:
        'Abhijit Das, N. Wasalathilaka, Y. Lu, A. Dukre, D. Mahapatra, S. Khan, I. Razzak',
      venue: 'Medical Image Computing and Computer Assisted Intervention, 2026',
      links: {
        paper: 'https://link.springer.com/chapter/10.1007/978-3-032-38062-3_49',
        arXiv: 'https://arxiv.org/abs/2606.20913',
        code: 'https://github.com/aj-das-research/PROTON'
      }
    },
    {
      tier: 'A',
      tag: "MICCAI'26",
      title:
        'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification',
      authors: 'N. Wasalathilaka*, Abhijit Das*, I. Razzak, D. Mahapatra',
      venue: 'Medical Image Computing and Computer Assisted Intervention, 2026',
      links: {
        arXiv: 'https://arxiv.org/abs/2606.21368',
        code: 'https://github.com/aj-das-research/GoD-miccai'
      }
    },
    {
      tier: 'A',
      tag: "MICCAI'24",
      title:
        'Confidence-Guided Semi-Supervised Learning for Generalized Lesion Localization in X-ray Images',
      authors:
        'Abhijit Das, V. Gorade, K. Kumar, S. Chakraborty, D. Mahapatra, S. Roy',
      venue: 'Medical Image Computing and Computer Assisted Intervention, 2024',
      links: {
        paper: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html',
        code: 'https://github.com/aj-das-research/AnoMed'
      }
    },
    {
      tier: 'other',
      tag: "ICPR'24",
      title:
        'ProFONet: Prototypical Feature Space Optimized Network for Few-Shot Classification',
      authors: 'Abhijit Das, V. Gorade, D. Jha, K. Biswas, P. Raj, U. Bagci',
      venue: 'International Conference on Pattern Recognition, 2024',
      links: { code: 'https://github.com/aj-das-research/ProFONet' }
    },
    {
      tier: 'other',
      tag: "ICPR'24",
      title:
        'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising',
      authors: 'Abhijit Das, V. Gorade, D. Mahapatra, S. Roy',
      venue: 'International Conference on Pattern Recognition, 2024',
      links: {
        paper: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29',
        code: 'https://github.com/aj-das-research/SEANet'
      }
    },
    {
      tier: 'other',
      tag: "EMBC'24",
      title:
        'PAM-UNet: Shifting Attention on Region of Interest in Medical Images',
      authors:
        'Abhijit Das, D. Jha, V. Gorade, K. Biswas, H. Pan, Z. Zhang, D. P. Ladner, Y. Velichko, A. Borhani, U. Bagci',
      venue:
        'International Conference of the IEEE Engineering in Medicine and Biology Society, 2024',
      links: { code: 'https://github.com/aj-das-research/PAM-UNet' }
    }
  ],

  // Journals in order of Google Scholar h5-index (checked 2026-12-18:
  // MedIA 126, Frontiers in Medicine 114, CMPB 105, GIE 79).
  journal: [
    {
      tag: "MedIA'26",
      title:
        'Clinically Admissible Counterfactual Decoding for Hallucination-Robust Medical Vision–Language Models',
      authors:
        'Abhijit Das*, D. Mahapatra*, S. Roy, B. Bozorgtabar, I. Razzak, M. Reyes',
      venue: 'Medical Image Analysis, 2026, article 104411',
      links: {
        paper:
          'https://www.sciencedirect.com/science/article/pii/S1361841526004809'
      }
    },
    {
      tag: "FrontMed'25",
      title:
        'Ethical Framework for Responsible Foundational Models in Medical Imaging',
      authors:
        'D. Jha, G. Durak, Abhijit Das, J. Sanjotra, O. Susladkar, S. Sarkar, A. Rauniyar, et al.',
      venue: 'Frontiers in Medicine, vol. 12, 2025'
    },
    {
      tag: "CMPB'25",
      title:
        'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care: Unveiling Transformative Capabilities and Challenges',
      authors: 'K. Tadepalli, Abhijit Das, T. Meena, S. Roy',
      venue: 'Computer Methods and Programs in Biomedicine, vol. 263, 2025'
    },
    {
      tag: "GIE'24",
      title:
        'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection',
      authors:
        'Abhijit Das, D. Jha, N. Tomar, N. Dasu, M. Geissler, D. Wang, M. Bakhit, K. Dasu, T. Berzin, U. Bagci',
      venue:
        'Gastrointestinal Endoscopy, vol. 99(6), 2024 (abstract, Digestive Disease Week)'
    }
  ],

  tools: [
    {
      short: true,
      name: 'SegEvalKit',
      href: 'https://github.com/aj-das-research/SegEvalKit',
      brief:
        '56 metrics, statistics and reports for medical image segmentation (with Johns Hopkins University).',
      text: 'One command computes 56 metrics on CT or MR segmentations, with the statistics, plots and HTML report needed to compare models fairly. Co-developed with Johns Hopkins University.'
    },
    {
      short: true,
      name: 'DocBerry',
      href: 'https://github.com/aj-das-research/docberry',
      brief:
        'scientific PDF to clean Markdown with correct reading order (on PyPI).',
      text: 'Turns a scientific PDF into clean Markdown, keeping the reading order of two-column papers and saving tables, figures and equations separately. On PyPI.'
    },
    {
      name: 'ShapeKit-Pro',
      href: 'https://github.com/aj-das-research/shapekit-pro',
      text: 'Anatomy-aware, evidence-gated repair of vertebra labels in CT segmentations, without training.'
    }
  ],

  skills: [
    {
      name: 'Research methods',
      text: 'Grounding and hallucination control in vision-language models; mechanistic interpretability; test-time adaptation and out-of-distribution detection; label-efficient adaptation of foundation models; reinforcement-learning post-training; latent world models; multi-agent LLM evaluation.'
    },
    {
      name: 'Engineering',
      text: 'Python, C++, TypeScript; PyTorch, Hugging Face, vLLM, SkyPilot; multi-GPU training on clusters and cloud.'
    },
    {
      name: 'Deployment',
      text: 'Model serving, streaming speech recognition, small-LLM inference on CPUs; Docker, FastAPI, GCP, AWS.'
    }
  ]
}

export default cv
