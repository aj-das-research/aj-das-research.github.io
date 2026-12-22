// The four threads of the research map (lib/research-map.js) with the text
// about each paper: same names, and each `groups` entry is one lane of that
// thread, in the same order. The map's hover card reads its text from here.
// (The Projects pages that used to show this were removed on 2026-12-18; the
// motivation / idea / vision text is kept for the CV and for later use.)
// status: 'published' | 'accepted' | 'under review' | 'in progress' | 'tool'.
import hmsLogo from '../public/images/logos/hms.svg'
import jhuLogo from '../public/images/logos/jhu.svg'

const rajpurkar = {
  logo: hmsLogo,
  logoAlt: 'Harvard Medical School',
  name: { en: 'Prof. Pranav Rajpurkar', zh: 'Pranav Rajpurkar 教授' },
  href: 'https://www.pranavrajpurkar.com/',
  title: {
    en: 'Associate Professor of Biomedical Informatics, Harvard Medical School',
    zh: '哈佛医学院生物医学信息学副教授'
  }
}

const zhou = {
  logo: jhuLogo,
  logoAlt: 'Johns Hopkins University',
  name: { en: 'Prof. Zongwei Zhou', zh: 'Zongwei Zhou 教授' },
  href: 'https://www.zongweiz.com/',
  title: {
    en: 'Assistant Professor of Computer Science, Johns Hopkins University',
    zh: '约翰斯·霍普金斯大学计算机科学助理教授'
  }
}

const lukas = {
  name: { en: 'Prof. Nils Lukas', zh: 'Nils Lukas 教授' },
  href: 'https://nilslukas.github.io/',
  title: {
    en: 'Assistant Professor of Machine Learning, MBZUAI',
    zh: 'MBZUAI 机器学习助理教授'
  }
}

const razzak = {
  name: { en: 'Prof. Imran Razzak', zh: 'Imran Razzak 教授' },
  href: 'https://scholar.google.com/citations?user=GlXI4N8AAAAJ&hl=en',
  title: { en: 'MBZUAI', zh: 'MBZUAI' }
}

const all = [
  {
    id: 'grounding-reasoning',
    title: { en: 'Grounding', zh: '定位' },
    question: {
      en: 'Does each finding a model reports depend on the scan it was shown?',
      zh: '模型报告的每一项发现，是否真的取决于它所看到的影像？'
    },
    motivation: {
      en: 'A medical vision-language model sounds just as sure whether or not it looked at the image. A report written without the scan still earns most of a published generator’s score, in 2D and in 3D.',
      zh: '医学视觉语言模型无论是否真的“看”了影像，听起来都同样笃定。一份不看影像写出的报告，仍能拿到已发表生成模型的大部分分数，二维与三维皆然。'
    },
    idea: {
      en: 'Make each finding depend on the scan. We suppress unsupported findings while the model writes, train so that grounding is kept, and carry the same test to CT and MR volumes.',
      zh: '让每一项发现都取决于影像：在模型生成时抑制缺乏依据的发现，通过训练保住这种依据，并把同样的检验带到 CT 与 MR 三维影像。'
    },
    vision: {
      en: 'A model a radiologist can check, where every finding points to a region of the scan.',
      zh: '一个放射科医生可以核查的模型：每一项发现都指向影像中的某个区域。'
    },
    groups: [
      { key: 'inference', en: 'Grounding at inference', zh: '推理阶段的定位' },
      {
        key: 'rl',
        en: 'Reinforcement-learning post-training',
        zh: '基于强化学习的后训练'
      },
      { key: '3d', en: '3D and CT imaging', zh: '三维与 CT 影像' }
    ],
    work: [
      {
        name: 'Fixation heads',
        group: 'inference',
        status: 'accepted',
        venue: 'ICLR 2027',
        text: {
          en: 'Attention heads that follow the described region can be steered, and the model’s words change. Their attention still cannot be read as evidence.',
          zh: '跟随所描述区域的注意力头可以被引导，模型的表述也随之改变；但它们的注意力仍不能被当作证据来解读。'
        }
      },
      {
        name: 'LENS',
        group: 'inference',
        status: 'published',
        venue: 'EMNLP 2026',
        href: 'https://aclanthology.org/2026.emnlp-main.88/',
        text: {
          en: 'Tokens grounded in the image keep stable scores when the image is perturbed harmlessly; ungrounded tokens do not. That gap is used to mitigate hallucination.',
          zh: '当图像受到无害扰动时，有依据的词元得分保持稳定，而缺乏依据的词元则不然；利用这一差距来抑制幻觉。'
        }
      },
      {
        name: 'PCCD',
        group: 'inference',
        status: 'published',
        venue: 'ECCV 2026',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-37335-9_23',
        text: {
          en: 'Counterfactual decoding that stays close to the original image, so the subtle evidence medical questions depend on is not destroyed.',
          zh: '让反事实图像贴近原图的解码方法，避免破坏医学问题所依赖的细微证据。'
        }
      },
      {
        name: 'Admissible PCCD',
        group: 'inference',
        status: 'published',
        venue: 'Medical Image Analysis 2026',
        tag: 'MedIA',
        href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004809',
        text: {
          en: 'The journal extension of PCCD: a counterfactual view is used for contrastive decoding only if whole-image and diagnostic-region checks show it preserves the clinically relevant content.',
          zh: 'PCCD 的期刊扩展：只有当全图与诊断区域的表征检验表明反事实视图保留了临床相关内容时，才将其用于对比解码。'
        }
      },
      {
        name: 'CAST',
        group: 'inference',
        status: 'published',
        venue: 'MICCAI 2026',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9',
        text: {
          en: 'Anatomy-guided decoding that reduces hallucination without annotations.',
          zh: '由解剖结构引导的解码方法，无需标注即可减少幻觉。'
        }
      },
      {
        name: 'Graph-of-Differences',
        group: 'inference',
        status: 'published',
        venue: 'MICCAI 2026',
        href: 'https://arxiv.org/abs/2606.21368',
        text: {
          en: 'Re-identifies a patient across medical images by aligning anatomy-structured differences instead of whole-image features.',
          zh: '通过对齐按解剖结构组织的差异（而非整图特征），在医学影像间重新识别同一患者。'
        }
      },
      {
        name: 'PAM-UNet',
        group: 'inference',
        status: 'published',
        venue: 'EMBC 2024',
        href: 'https://github.com/aj-das-research/PAM-UNet',
        text: {
          en: 'A light U-Net that shifts attention onto the region of interest for medical image segmentation.',
          zh: '一种轻量 U-Net，将注意力集中到感兴趣区域以完成医学图像分割。'
        }
      },
      {
        name: 'Twin Policy Optimization',
        group: 'rl',
        status: 'under review',
        text: {
          en: 'Reinforcement learning from verifiable rewards forgets grounded answers the model gave before training. A frozen twin of the starting model recovers them.',
          zh: '基于可验证奖励的强化学习会遗忘模型训练前已有的、有依据的回答；用起始模型的冻结副本可以将其找回。'
        }
      },
      {
        name: 'LUCID',
        group: '3d',
        status: 'under review',
        text: {
          en: 'Gives every finding a supervised token that the decoder reads beside the image, in CT and MR. Its patient-swap test re-scores a report after the model reads another patient’s scan.',
          zh: '为每一项发现设置一个受监督的词元，由解码器与图像一并读取，适用于 CT 与 MR；其“换患者测试”在模型读取另一位患者的影像后重新给报告打分。'
        }
      },
      {
        name: 'SegEvalKit',
        group: '3d',
        status: 'tool',
        href: 'https://github.com/aj-das-research/SegEvalKit',
        text: {
          en: 'One command computes 56 segmentation metrics on CT or MR volumes, with the statistics needed to compare models fairly. Co-developed with Johns Hopkins University.',
          zh: '一条命令即可在 CT 或 MR 体数据上计算 56 个分割指标，并给出公平比较模型所需的统计结果。与约翰斯·霍普金斯大学合作开发。'
        }
      },
      {
        name: {
          en: 'Benchmark for 3D medical image encoders',
          zh: '三维医学影像编码器基准'
        },
        short: { en: '3D encoder benchmark', zh: '三维编码器基准' },
        group: '3d',
        status: 'in progress',
        text: {
          en: 'An evaluation that asks what a 3D encoder captures before anything is built on it.',
          zh: '在任何东西构建于三维编码器之上之前，先评估它究竟捕捉到了什么。'
        }
      },
      {
        name: 'MDNet',
        group: '3d',
        status: 'published',
        venue: 'ICASSP 2025',
        text: {
          en: 'A multi-decoder network for organ segmentation in abdominal CT.',
          zh: '用于腹部 CT 器官分割的多解码器网络。'
        }
      },
      {
        name: 'SEANet',
        group: '3d',
        status: 'published',
        venue: 'ICPR 2024',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29',
        text: {
          en: 'Low-dose CT denoising with skip connections that fuse spatial and spectral features.',
          zh: '通过融合空间与频谱特征的跳跃连接实现低剂量 CT 去噪。'
        }
      }
    ],
    people: [rajpurkar, zhou, razzak]
  },
  {
    id: 'reliability',
    title: { en: 'Reliability', zh: '可靠性' },
    question: {
      en: 'Does a model know when not to answer, and can it adapt to a new hospital safely?',
      zh: '模型是否知道何时不该作答？它能否安全地适应一家新医院？'
    },
    motivation: {
      en: 'A deployed model meets scanners, protocols and patients it was not trained on. It answers with the same confidence, and updating it on the fly can make it worse without anyone noticing.',
      zh: '部署后的模型会遇到训练时未见过的设备、协议与患者。它仍以同样的把握作答，而在线更新可能在无人察觉的情况下使它变差。'
    },
    idea: {
      en: 'Give each decision a test that can fail. Detect the inputs a model should not answer, deploy an update only when a sequential test certifies it, and recall earlier adaptations instead of overwriting them.',
      zh: '为每一个决定配上一个可能不通过的检验：识别模型不应作答的输入；只有在序贯检验通过后才部署更新；召回先前的适应结果，而不是将其覆盖。'
    },
    vision: {
      en: 'Models that move between hospitals with stated error rates on when they answer and when they change.',
      zh: '可以在不同医院之间迁移的模型，对其何时作答、何时更新给出明确的错误率。'
    },
    groups: [
      { key: 'adapt', en: 'Adapting safely', zh: '安全适应' },
      { key: 'answer', en: 'Knowing when to answer', zh: '知道何时作答' },
      { key: 'deploy', en: 'Responsible deployment', zh: '负责任的部署' }
    ],
    work: [
      {
        name: 'ENGRAM',
        group: 'adapt',
        status: 'accepted',
        venue: 'ICLR 2027',
        text: {
          en: 'Adapting one model on the fly overwrites what it learned under earlier conditions. A plug-in associative memory recalls earlier adaptations from a visual style descriptor when a condition returns.',
          zh: '在线适应单个模型会覆盖它在先前条件下学到的内容。即插即用的联想记忆在某一条件再次出现时，根据视觉风格描述符召回先前的适应结果。'
        }
      },
      {
        name: 'VeTTA',
        group: 'adapt',
        status: 'under review',
        text: {
          en: 'Adapts a model at a new hospital and deploys the update only if a sequential test certifies it.',
          zh: '在新医院对模型进行适应，并且只有在序贯检验通过后才部署更新。'
        }
      },
      {
        name: 'Prompt and Probe',
        group: 'adapt',
        status: 'published',
        venue: 'MICCAI 2026',
        text: {
          en: 'Adapts a foundation model that is only reachable through an API, with few expert labels.',
          zh: '在仅能通过 API 访问基础模型的情况下，用少量专家标注完成适应。'
        }
      },
      {
        name: 'ProFONet',
        group: 'adapt',
        status: 'published',
        venue: 'ICPR 2024',
        href: 'https://github.com/aj-das-research/ProFONet',
        text: {
          en: 'Few-shot classification with a prototype feature space optimised so that classes stay apart from few examples.',
          zh: '小样本分类：优化原型特征空间，使各类别在样本很少时仍能区分开。'
        }
      },
      {
        name: 'PROTON',
        group: 'answer',
        status: 'published',
        venue: 'MICCAI 2026',
        href: 'https://aj-das-research.github.io/PROTON/',
        text: {
          en: 'Detects, online at test time and without labels, the inputs a medical vision-language model should not answer.',
          zh: '在测试时在线、无需标注地识别医学视觉语言模型不应作答的输入。'
        }
      },
      {
        name: 'Lesion localization',
        group: 'answer',
        status: 'published',
        venue: 'MICCAI 2024',
        href: 'https://papers.miccai.org/miccai-2024/154-Paper3485.html',
        text: {
          en: 'Semi-supervised lesion localization in X-rays that trusts a pseudo-label only when the model is confident in it.',
          zh: 'X 光病灶定位的半监督方法：仅在模型对伪标签有把握时才采信。'
        }
      },
      {
        name: 'Ethical framework',
        group: 'deploy',
        status: 'published',
        venue: 'Frontiers in Medicine 2025',
        tag: 'Front. Med.',
        text: {
          en: 'A framework for responsible foundation models in medical imaging: fairness, privacy, transparency and oversight.',
          zh: '面向医学影像基础模型的负责任框架：公平、隐私、透明与监督。'
        }
      },
      {
        name: 'Obstetric AI',
        group: 'deploy',
        status: 'published',
        venue: 'Computer Methods and Programs in Biomedicine 2025',
        tag: 'CMPB',
        text: {
          en: 'A review of where AI helps in maternal-fetal and obstetric care, and what blocks its adoption.',
          zh: '综述 AI 在母胎与产科医疗中的作用，以及阻碍其落地的因素。'
        }
      }
    ],
    people: [razzak]
  },
  {
    id: 'multi-agent-systems',
    title: { en: 'Multi-agent systems', zh: '多智能体系统' },
    question: {
      en: 'When several models work together, can they check one another, and can we tell which one wrote what?',
      zh: '当多个模型协同工作时，它们能否相互核查？我们能否分辨哪一部分出自哪个模型？'
    },
    motivation: {
      en: 'One model has no second opinion. Several models do, but only if they do not all make the same mistake, and the logs that would explain a failure can be edited by the agents themselves.',
      zh: '单个模型没有“第二意见”。多个模型可以有，但前提是它们不会都犯同样的错误；而本可以解释故障的日志，却可能被智能体自己篡改。'
    },
    idea: {
      en: 'Keep models different so that disagreement means something, measure which self-edit actually helped, and put the evidence of authorship in the content: each agent writes under its own key.',
      zh: '保持模型之间的差异，使分歧具有意义；衡量究竟是哪一次自我修改真正有益；并把作者身份的证据放进内容本身：每个智能体使用各自的密钥生成内容。'
    },
    vision: {
      en: 'Teams of models that improve themselves and can be trusted with real work, because every claim can be checked and every contribution traced.',
      zh: '能够自我改进、可以被托付真实工作的多模型团队：每一条论断都可核查，每一份贡献都可追溯。'
    },
    groups: [
      {
        key: 'improve',
        en: 'Checking and improving one another',
        zh: '相互核查与改进'
      },
      { key: 'attribute', en: 'Attribution', zh: '归因' }
    ],
    work: [
      {
        name: {
          en: 'Disagreement, Diversity, and Difficulty',
          zh: 'Disagreement, Diversity, and Difficulty'
        },
        short: { en: 'Disagreement', zh: 'Disagreement' },
        group: 'improve',
        status: 'accepted',
        venue: 'EACL 2027 Findings',
        tag: 'EACL’27',
        text: {
          en: 'Three agents with different training signals. Copies of one model carry no difficulty signal; diversity maintained during joint adaptation makes disagreement informative.',
          zh: '三个训练信号不同的智能体。同一模型的多个副本不携带难度信号；在共同适应过程中保持的多样性使分歧具有信息量。'
        }
      },
      {
        name: 'GEM',
        group: 'improve',
        status: 'accepted',
        venue: 'AAMAS 2027',
        tag: 'AAMAS’27',
        text: {
          en: 'A self-improving agent treats its archive of edits as a logged experiment, so the effect of each edit can be estimated and stale evidence unlearned.',
          zh: '自我改进的智能体把自身的修改档案视为一项有记录的实验，从而可以估计每次修改的效果，并遗忘已过时的证据。'
        }
      },
      {
        name: {
          en: 'Drift under self-revision',
          zh: '自我修订下的漂移'
        },
        short: { en: 'Self-revision drift', zh: '自我修订漂移' },
        group: 'improve',
        status: 'accepted',
        venue: 'AAMAS 2027',
        tag: 'AAMAS’27',
        text: {
          en: 'Agents that rewrite their own identity document are audited before and after each revision. Benign revisions can move the preferences and actions that oversight relies on.',
          zh: '对会改写自身身份文档的智能体，在每次修订前后进行审计。看似无害的修订也可能改变监督所依赖的偏好与行为。'
        }
      },
      {
        name: 'CoMed',
        group: 'improve',
        status: 'in progress',
        text: {
          en: 'Two small vision-language models answer with claims tied to image regions, inspect the regions their partner cites, and accept or reject each claim. At test time one model answers alone.',
          zh: '两个小型视觉语言模型给出与图像区域绑定的论断，检查对方引用的区域，并接受或拒绝每一条论断；测试时由单个模型独立作答。'
        }
      },
      {
        name: 'SwarmBlame',
        group: 'attribute',
        status: 'under review',
        text: {
          en: 'Every agent writes under its own key. A test that stays valid however the auditor reads adds up evidence across files and names the author, with a bound on framing an innocent agent.',
          zh: '每个智能体使用各自的密钥生成内容。无论审计者以何种顺序阅读都保持有效的检验，会跨文件累积证据并指认作者，同时限定冤枉无辜智能体的概率。'
        }
      },
      {
        name: 'LOCUS',
        group: 'attribute',
        status: 'under review',
        text: {
          en: 'Studies marks under successive agent edits. Robustness to edits and soundness of attribution pull in opposite directions; the method restricts marking to newly written content.',
          zh: '研究水印在智能体连续编辑下的表现。对编辑的鲁棒性与归因的可靠性相互牵制；该方法只对新写入的内容加水印。'
        }
      }
    ],
    people: [razzak, lukas]
  },
  {
    id: 'world-models',
    title: { en: 'World models', zh: '世界模型' },
    question: {
      en: 'Can a model predict what a scene does next without redrawing all of it?',
      zh: '模型能否在不重画整个场景的前提下，预测场景接下来的变化？'
    },
    motivation: {
      en: 'From one moment to the next, most of a scene stays the same. Latent world models still regenerate every feature, one step at a time.',
      zh: '从一个时刻到下一个时刻，场景的大部分并不改变；而潜空间世界模型仍然逐步地重新生成每一个特征。'
    },
    idea: {
      en: 'Forecast by moving the features the model has already seen, and predict all future steps in parallel.',
      zh: '通过移动模型已经看到的特征来预测，并且并行预测所有未来时刻。'
    },
    vision: {
      en: 'World models cheap and accurate enough to plan with, on robot and surgical video.',
      zh: '在机器人与手术视频上，足够轻量、足够准确、可用于规划的世界模型。'
    },
    groups: [
      {
        key: 'video',
        en: 'From reading video to predicting it',
        zh: '从理解视频到预测视频'
      }
    ],
    work: [
      {
        name: 'ShiftWM',
        group: 'video',
        status: 'accepted',
        venue: 'ICLR 2027',
        text: {
          en: 'A latent world model that forecasts by moving the features it has already seen instead of regenerating the scene, and predicts all future steps in parallel. As a plug-in head it cuts the error of V-JEPA 2-AC by 15.7%.',
          zh: '一种潜空间世界模型：通过移动已观察到的特征来预测，而不是重新生成整个场景，并且并行预测所有未来时刻。作为即插即用的预测头，它使 V-JEPA 2-AC 的误差降低 15.7%。'
        }
      },
      {
        name: 'DAPoDet',
        group: 'video',
        status: 'published',
        venue: 'Gastrointestinal Endoscopy 2024',
        tag: 'GIE',
        text: {
          en: 'Real-time detection of sessile serrated polyps in colonoscopy video.',
          zh: '结肠镜视频中无蒂锯齿状息肉的实时检测。'
        }
      }
    ],
    people: [razzak]
  }
]

// Work that is not accepted yet stays in the list above but is not shown on
// the site (Projects pages and research map). To bring one back, for example
// once it is on arXiv, add `show: true` to its entry.
const visible = x =>
  ['published', 'accepted', 'tool'].includes(x.status) || x.show
const projects = all
  .map(p => {
    const work = p.work.filter(visible)
    return {
      ...p,
      work,
      groups: p.groups.filter(g => work.some(x => x.group === g.key))
    }
  })
  .filter(p => p.work.length)

export default projects
