// Add one object per paper, newest first. Every field except title,
// authors and venue is optional; empty links are not rendered. Add
// video: '<YouTube id or URL>' to embed a talk or demo under a paper, and
// projects: ['<project page id>'] to list the paper on that project page, and
// equal: ['<author>', ...] to star equal-contribution authors. When co-first
// authors are listed in a different order from the paper, give the paper's
// order as publishedOrder so the page says so. Set
// highlight: false to list a paper only on its project pages, and
// journal: true for journal papers. track is shown in brackets after the
// venue (Main Conference, Findings), status after a comma (to appear), and
// thumb: '/images/papers/<file>' replaces the venue tile with a figure.
const publications = [
  {
    title:
      'GEM: Graph-Based Evolutionary Metacognition for Self-Improving Language Agents',
    authors:
      'Abhijit Das, Ashish Mehta, Debasmita Biswas, Shreya Kumari, Nichula Wasalathilaka, Behzad Bozorgtabar, Dwarikanath Mahapatra, Imran Razzak',
    venue: 'AAMAS 2027',
    status: 'to appear',
    links: {}
  },
  {
    title:
      'The Evolution of the Soul: Measuring Behavioral Drift in Self-Personalizing Autonomous Agents',
    authors: 'Abhijit Das, Imran Razzak',
    venue: 'AAMAS 2027',
    status: 'to appear',
    links: {}
  },
  {
    title: 'ShiftWM: World Models that Move What They Saw',
    authors: 'Abhijit Das, Kshitij Mishra, Imran Razzak',
    venue: 'ICLR 2027',
    status: 'to appear',
    projects: ['world-models'],
    links: {}
  },
  {
    title:
      'Steerable but Not Readable: Fixation Heads in Medical Vision-Language Models',
    authors:
      'Abhijit Das, Utathya Aich, Behzad Bozorgtabar, Dwarikanath Mahapatra, Imran Razzak',
    venue: 'ICLR 2027',
    status: 'to appear',
    projects: ['grounding-reasoning'],
    links: {}
  },
  {
    title: 'ENGRAM: Associative Recall for Prolonged Test-Time Adaptation',
    authors:
      'Dwarikanath Mahapatra, Abhijit Das, Sudipta Roy, Zongyuan Ge, Jiancheng Yang, Xiaoxiao Li, Imran Razzak, Behzad Bozorgtabar',
    venue: 'ICLR 2027',
    status: 'to appear',
    projects: ['reliability'],
    links: {}
  },
  {
    title:
      'Disagreement, Diversity, and Difficulty in Heterogeneous Multi-Agent Language Models',
    thumb: '/images/papers/d3.png',
    authors:
      'Abhijit Das, Ebad Shabbir, Rafiq Ali, Dwarikanath Mahapatra, Imran Razzak, Abdalla Swikir',
    equal: ['Abhijit Das', 'Ebad Shabbir'],
    venue: 'EACL 2027',
    track: 'Findings',
    status: 'to appear',
    links: {}
  },
  {
    title:
      'LENS: Exploiting the Cross-View Stability Gap for Hallucination Mitigation in Medical Vision–Language Models',
    thumb: '/images/papers/lens.png',
    authors:
      'Abhijit Das, Dwarikanath Mahapatra, Sudipta Roy, Behzad Bozorgtabar, Imran Razzak',
    equal: ['Abhijit Das', 'Dwarikanath Mahapatra'],
    venue: 'EMNLP 2026',
    track: 'Main Conference',
    projects: ['grounding-reasoning'],
    links: {
      paper: 'https://aclanthology.org/2026.emnlp-main.88/'
    }
  },
  {
    title:
      'Proximity-Constrained Counterfactual Decoding for Hallucination-Robust Medical VQA',
    thumb: '/images/papers/pccd.png',
    authors:
      'Abhijit Das, Dwarikanath Mahapatra, Manish Pandey, Joy Dhar, Sudipta Roy, Zongyuan Ge, Behzad Bozorgtabar, Imran Razzak',
    equal: ['Abhijit Das', 'Dwarikanath Mahapatra'],
    venue: 'ECCV 2026',
    projects: ['grounding-reasoning'],
    links: {
      paper: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23'
    }
  },
  {
    title:
      'Prompt and Probe: Data-Efficient Adaptation of Black-Box Foundation Models via Unified Active Visual Prompting',
    authors:
      'Abhijit Das, Dwarikanath Mahapatra, Sudipta Roy, Manish Pandey, Joy Dhar, Nayyar Zaidi, Zongyuan Ge, Behzad Bozorgtabar, Mauricio Reyes, Imran Razzak',
    equal: ['Abhijit Das', 'Dwarikanath Mahapatra'],
    venue: 'MICCAI 2026',
    links: {}
  },
  {
    title:
      'PROTON: Prototype-Based Test-Time Online OOD Detection for Medical VLMs',
    thumb: '/images/papers/proton.png',
    authors:
      'Abhijit Das, Nichula Wasalathilaka, Yifan Lu, Adinath Dukre, Dwarikanath Mahapatra, Shadab Khan, Imran Razzak',
    venue: 'MICCAI 2026',
    projects: ['grounding-reasoning'],
    links: {
      paper: 'https://link.springer.com/chapter/10.1007/978-3-032-38062-3_49',
      arXiv: 'https://arxiv.org/abs/2606.20913',
      code: 'https://github.com/aj-das-research/PROTON',
      'project page': 'https://aj-das-research.github.io/PROTON/'
    }
  },
  {
    title:
      'Counterfactual Anatomy-Guided Spatial-Temporal Decoding for Annotation-Free Hallucination Mitigation in Medical VLMs',
    thumb: '/images/papers/cast.png',
    authors:
      'Yifan Lu, Adinath Dukre, Abhijit Das, Ziyun Zou, Haolin Yang, Yutong Xie, Imran Razzak',
    venue: 'MICCAI 2026',
    projects: ['grounding-reasoning'],
    highlight: false,
    links: {
      paper: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9'
    }
  },
  {
    title:
      'Graph-of-Differences: Anatomy-Structured Difference Alignment for Medical Image Re-Identification',
    thumb: '/images/papers/god.png',
    authors:
      'Nichula Wasalathilaka, Abhijit Das, Imran Razzak, Dwarikanath Mahapatra',
    equal: ['Nichula Wasalathilaka', 'Abhijit Das'],
    venue: 'MICCAI 2026',
    links: {
      paper: 'https://arxiv.org/abs/2606.21368',
      code: 'https://github.com/aj-das-research/GoD-miccai'
    }
  },
  {
    title:
      'Confidence-guided Semi-supervised Learning for Generalized Lesion Localization in X-ray Images',
    thumb: '/images/papers/lesion.png',
    authors:
      'Abhijit Das, Vandan Gorade, Komal Kumar, Snehashis Chakraborty, Dwarikanath Mahapatra, Sudipta Roy',
    venue: 'MICCAI 2024',
    links: {
      paper: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html',
      code: 'https://github.com/aj-das-research/AnoMed'
    }
  },
  {
    title:
      'SEANet: Rethinking Skip-Connections Design in Encoder-Decoder Networks via Synergistic Spatial-Spectral Fusion for LDCT Denoising',
    thumb: '/images/papers/seanet.png',
    authors: 'Abhijit Das, Vandan Gorade, Dwarikanath Mahapatra, Sudipta Roy',
    venue: 'ICPR 2024',
    links: {
      paper: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29',
      code: 'https://github.com/aj-das-research/SEANet'
    }
  },
  {
    title: 'MDNet: Multi-Decoder Network for Abdominal CT Organs Segmentation',
    thumb: '/images/papers/mdnet.png',
    authors:
      'Debesh Jha, Nikhil Kumar Tomar, Koushik Biswas, Gorkem Durak, Matthew Antalek, Zheyuan Zhang, Bin Wang, Md Mostafijur Rahman, Hongyi Pan, Alpay Medetalibeyoglu, Vandan Gorade, Abhijit Das, Yury Velichko, Daniela Ladner, Amir Borhani, Ulas Bagci',
    venue: 'ICASSP 2025',
    links: {}
  },
  {
    title:
      'ProFONet: Prototypical Feature Space Optimized Network for Few-Shot Classification',
    thumb: '/images/papers/profonet.png',
    authors:
      'Abhijit Das, Vandan Gorade, Debesh Jha, Koushik Biswas, P. Raj, Ulas Bagci',
    venue: 'ICPR 2024',
    links: { code: 'https://github.com/aj-das-research/ProFONet' }
  },
  {
    title:
      'PAM-UNet: Shifting Attention on Region of Interest in Medical Images',
    thumb: '/images/papers/pamunet.png',
    authors:
      'Abhijit Das, Debesh Jha, Vandan Gorade, Koushik Biswas, Hongyi Pan, Zheyuan Zhang, Daniela P. Ladner, Yury Velichko, Amir Borhani, Ulas Bagci',
    venue: 'EMBC 2024',
    links: { code: 'https://github.com/aj-das-research/PAM-UNet' }
  },
  {
    title:
      'Clinically Admissible Counterfactual Decoding for Hallucination-Robust Medical Vision–Language Models',
    authors:
      'Abhijit Das, Dwarikanath Mahapatra, Sudipta Roy, Behzad Bozorgtabar, Imran Razzak, Mauricio Reyes',
    equal: ['Abhijit Das', 'Dwarikanath Mahapatra'],
    venue: 'Medical Image Analysis 2026',
    journal: true,
    projects: ['grounding-reasoning'],
    links: {
      paper:
        'https://www.sciencedirect.com/science/article/pii/S1361841526004809'
    }
  },
  {
    title:
      'Ethical Framework for Responsible Foundational Models in Medical Imaging',
    thumb: '/images/papers/ethical.png',
    authors:
      'Debesh Jha, Gorkem Durak, Abhijit Das, J. Sanjotra, O. Susladkar, S. Sarkar, A. Rauniyar, et al.',
    venue: 'Frontiers in Medicine 2025',
    journal: true,
    links: {}
  },
  {
    title:
      'Bridging Gaps in Artificial Intelligence Adoption for Maternal-Fetal and Obstetric Care: Unveiling Transformative Capabilities and Challenges',
    authors: 'Kalyan Tadepalli, Abhijit Das, T. Meena, Sudipta Roy',
    venue: 'Computer Methods and Programs in Biomedicine 2025',
    journal: true,
    links: {}
  },
  {
    title:
      'Enhancing Colonoscopy Outcomes with DAPoDet-Based AI for Real-Time Sessile Serrated Polyp Detection',
    authors:
      'Abhijit Das, Debesh Jha, Nikhil Tomar, Neethi Dasu, Mark Geissler, Dayang Wang, Mena Bakhit, Kirti Dasu, Tyler Berzin, Ulas Bagci',
    venue: 'Gastrointestinal Endoscopy 2024',
    status: 'abstract',
    journal: true,
    links: {}
  }
]

export default publications
