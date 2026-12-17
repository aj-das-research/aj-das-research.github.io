// The four projects, in the order of the research story. Each one is a step
// from one model to many. Edit the text here; the pages are rendered by
// components/project-page.js. Keep each project to three short parts:
// motivation, core idea and vision. `groups` are the lines of work inside a
// project and `leads` is the step that takes it to the next one; both are
// drawn as branches on the Projects page. status: 'published' | 'accepted' |
// 'under review' | 'in progress' | 'tool'.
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

const projects = [
  {
    id: 'grounding-reasoning',
    title: {
      en: 'Grounded medical vision-language models',
      zh: '有据可依的医学视觉语言模型'
    },
    question: {
      en: 'Does each finding a model reports depend on the scan it was shown?',
      zh: '模型报告的每一项发现，是否真的取决于它所看到的影像？'
    },
    motivation: {
      en: 'A medical vision-language model sounds just as sure whether or not it looked at the image. A report that lists every finding without seeing the scan still earns most of a published generator’s score.',
      zh: '医学视觉语言模型无论是否真的“看”了影像，听起来都同样笃定。一份不看影像、把所有发现都列出来的报告，仍能拿到已发表生成模型的大部分分数。'
    },
    idea: {
      en: 'Make each finding depend on the scan. We suppress unsupported findings while the model writes, locate where visual evidence is lost inside it, and train so that grounding is kept.',
      zh: '让每一项发现都取决于影像：在模型生成时抑制缺乏依据的发现，找出视觉证据在模型内部丢失的位置，并通过训练保住这种依据。'
    },
    vision: {
      en: 'A model a radiologist can check, where every finding points to a region of the scan.',
      zh: '一个放射科医生可以核查的模型：每一项发现都指向影像中的某个区域。'
    },
    groups: [
      { key: 'decoding', en: 'While the model writes', zh: '在模型生成时' },
      {
        key: 'inside',
        en: 'Inside the model, and in training',
        zh: '模型内部与训练过程'
      },
      { key: 'reliability', en: 'Knowing when to answer', zh: '知道何时作答' }
    ],
    leads: {
      en: 'The same standard, in three dimensions.',
      zh: '同样的标准，进入三维。'
    },
    work: [
      {
        name: 'LENS',
        group: 'decoding',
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
        group: 'decoding',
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
        group: 'decoding',
        status: 'published',
        venue: 'Medical Image Analysis 2026',
        href: 'https://www.sciencedirect.com/science/article/pii/S1361841526004809',
        text: {
          en: 'The journal extension of PCCD: a counterfactual view is used for contrastive decoding only if whole-image and diagnostic-region checks show it preserves the clinically relevant content.',
          zh: 'PCCD 的期刊扩展：只有当全图与诊断区域的表征检验表明反事实视图保留了临床相关内容时，才将其用于对比解码。'
        }
      },
      {
        name: 'CAST',
        group: 'decoding',
        status: 'published',
        venue: 'MICCAI 2026',
        href: 'https://link.springer.com/chapter/10.1007/978-3-032-38059-3_9',
        text: {
          en: 'Anatomy-guided decoding that reduces hallucination without annotations.',
          zh: '由解剖结构引导的解码方法，无需标注即可减少幻觉。'
        }
      },
      {
        name: 'PROTON',
        group: 'reliability',
        status: 'published',
        venue: 'MICCAI 2026',
        href: 'https://aj-das-research.github.io/PROTON/',
        text: {
          en: 'Detects, online at test time and without labels, the inputs a medical vision-language model should not answer.',
          zh: '在测试时在线、无需标注地识别医学视觉语言模型不应作答的输入。'
        }
      },
      {
        name: 'Prompt and Probe',
        group: 'reliability',
        status: 'published',
        venue: 'MICCAI 2026',
        text: {
          en: 'Adapts a foundation model that is only reachable through an API, with few expert labels.',
          zh: '在仅能通过 API 访问基础模型的情况下，用少量专家标注完成适应。'
        }
      },
      {
        name: 'Twin Policy Optimization',
        group: 'inside',
        status: 'under review',
        text: {
          en: 'Reinforcement learning from verifiable rewards forgets grounded answers the model gave before training. A frozen twin of the starting model recovers them.',
          zh: '基于可验证奖励的强化学习会遗忘模型训练前已有的、有依据的回答；用起始模型的冻结副本可以将其找回。'
        }
      },
      {
        name: 'Fixation heads',
        group: 'inside',
        status: 'accepted',
        venue: 'ICLR 2027',
        text: {
          en: 'Attention heads that follow the described region can be steered, and the model’s words change. Their attention still cannot be read as evidence.',
          zh: '跟随所描述区域的注意力头可以被引导，模型的表述也随之改变；但它们的注意力仍不能被当作证据来解读。'
        }
      },
      {
        name: 'VeTTA',
        group: 'reliability',
        status: 'under review',
        text: {
          en: 'Adapts a model at a new hospital and deploys the update only if a sequential test certifies it.',
          zh: '在新医院对模型进行适应，并且只有在序贯检验通过后才部署更新。'
        }
      },
      {
        name: 'ENGRAM',
        group: 'reliability',
        status: 'accepted',
        venue: 'ICLR 2027',
        text: {
          en: 'Adapting one model on the fly overwrites what it learned under earlier conditions. A plug-in associative memory recalls earlier adaptations from a visual style descriptor when a condition returns.',
          zh: '在线适应单个模型会覆盖它在先前条件下学到的内容。即插即用的联想记忆在某一条件再次出现时，根据视觉风格描述符召回先前的适应结果。'
        }
      }
    ],
    people: [rajpurkar, razzak]
  },
  {
    id: '3d-medical-imaging',
    title: {
      en: '3D medical imaging: from encoders to a clinical assistant',
      zh: '三维医学影像：从编码器到临床助手'
    },
    question: {
      en: 'Can the same standard hold for CT and MR volumes, on the tasks radiologists actually perform?',
      zh: '同样的标准能否适用于 CT 与 MR 三维影像，并覆盖放射科医生真正在做的任务？'
    },
    motivation: {
      en: 'Radiology is read in 3D, but most models and benchmarks are 2D. The report metrics used for 3D models barely change when the model is shown another patient’s scan.',
      zh: '放射科阅片是三维的，而大多数模型和基准是二维的。用于三维模型的报告指标，在换成另一位患者的影像时几乎不变。'
    },
    idea: {
      en: 'Build the 3D stack in order and check each layer before the next. First measure what encoders capture, then build a whole-body CT and MR encoder, then post-train it on the tasks radiologists actually perform.',
      zh: '按顺序搭建三维技术栈，并在进入下一层之前先检验当前一层：先度量编码器捕捉到了什么，再构建全身 CT 与 MR 编码器，然后针对放射科医生真正执行的任务进行后训练。'
    },
    vision: {
      en: 'A clinical assistant for 3D imaging whose findings can be checked against the volume.',
      zh: '一个面向三维影像的临床助手，其每一项发现都可以对照体数据核查。'
    },
    groups: [
      { key: 'measure', en: 'Measure', zh: '度量' },
      { key: 'report', en: 'See and say', zh: '看见与表达' },
      { key: 'earlier', en: 'Earlier work on CT', zh: '早期 CT 工作' }
    ],
    leads: {
      en: 'One model cannot verify itself, so add more.',
      zh: '单个模型无法验证自己，于是引入更多模型。'
    },
    work: [
      {
        name: 'LUCID',
        group: 'report',
        status: 'under review',
        text: {
          en: 'Gives every finding a supervised token that the decoder reads beside the image, in CT and MR. Its patient-swap test re-scores a report after the model reads another patient’s scan.',
          zh: '为每一项发现设置一个受监督的词元，由解码器与图像一并读取，适用于 CT 与 MR；其“换患者测试”在模型读取另一位患者的影像后重新给报告打分。'
        }
      },
      {
        name: 'SegEvalKit',
        group: 'measure',
        status: 'tool',
        href: 'https://github.com/aj-das-research/SegEvalKit',
        text: {
          en: 'One command computes 56 segmentation metrics on CT or MR volumes, with the statistics needed to compare models fairly. Co-developed with Johns Hopkins University.',
          zh: '一条命令即可在 CT 或 MR 体数据上计算 56 个分割指标，并给出公平比较模型所需的统计结果。与约翰斯·霍普金斯大学合作开发。'
        }
      },
      {
        name: 'MDNet',
        group: 'earlier',
        status: 'published',
        venue: 'ICASSP 2025',
        text: {
          en: 'A multi-decoder network for organ segmentation in abdominal CT.',
          zh: '用于腹部 CT 器官分割的多解码器网络。'
        }
      },
      {
        name: 'SEANet',
        group: 'earlier',
        status: 'published',
        venue: 'ICPR 2024',
        href: 'https://link.springer.com/chapter/10.1007/978-3-031-78198-8_29',
        text: {
          en: 'Low-dose CT denoising with skip connections that fuse spatial and spectral features.',
          zh: '通过融合空间与频谱特征的跳跃连接实现低剂量 CT 去噪。'
        }
      },
      {
        name: {
          en: 'Benchmark for 3D medical image encoders',
          zh: '三维医学影像编码器基准'
        },
        group: 'measure',
        status: 'in progress',
        text: {
          en: 'The first step of the plan above: an evaluation that asks what an encoder captures before anything is built on it.',
          zh: '上述计划的第一步：在任何东西构建于编码器之上之前，先评估它究竟捕捉到了什么。'
        }
      }
    ],
    people: [rajpurkar, zhou]
  },
  {
    id: 'models-that-check',
    title: {
      en: 'Models that check and improve one another',
      zh: '相互核查、共同改进的模型'
    },
    question: {
      en: 'One model cannot verify itself. Can several models do it for each other, and get better together?',
      zh: '单个模型无法验证自己。多个模型能否相互验证，并共同进步？'
    },
    motivation: {
      en: 'One model has no second opinion. Several models do, but only if they do not all make the same mistake.',
      zh: '单个模型没有“第二意见”。多个模型可以有，但前提是它们不会都犯同样的错误。'
    },
    idea: {
      en: 'Let models check each other’s evidence during training, keep them different so that disagreement means something, and when a system edits itself, measure which edit actually helped.',
      zh: '让模型在训练中相互核查证据；保持它们之间的差异，使分歧具有意义；当系统修改自身时，衡量究竟是哪一次修改真正有益。'
    },
    vision: {
      en: 'Systems of models that improve themselves, with autonomy extended only as far as it can be verified.',
      zh: '能够自我改进的多模型系统，其自主程度只扩展到可以被验证的范围。'
    },
    groups: [
      { key: 'check', en: 'Checking one another', zh: '相互核查' },
      { key: 'improve', en: 'Improving themselves', zh: '自我改进' }
    ],
    leads: {
      en: 'With many models at work, ask who wrote what.',
      zh: '当许多模型协同工作时，要问：谁写了什么。'
    },
    work: [
      {
        name: {
          en: 'Disagreement, Diversity, and Difficulty',
          zh: 'Disagreement, Diversity, and Difficulty'
        },
        group: 'check',
        status: 'accepted',
        venue: 'EACL 2027 Findings',
        text: {
          en: 'Three agents with different training signals. Copies of one model carry no difficulty signal; diversity maintained during joint adaptation makes disagreement informative.',
          zh: '三个训练信号不同的智能体。同一模型的多个副本不携带难度信号；在共同适应过程中保持的多样性使分歧具有信息量。'
        }
      },
      {
        name: 'CoMed',
        group: 'check',
        status: 'in progress',
        text: {
          en: 'Two small vision-language models answer with claims tied to image regions, inspect the regions their partner cites, and accept or reject each claim. At test time one model answers alone.',
          zh: '两个小型视觉语言模型给出与图像区域绑定的论断，检查对方引用的区域，并接受或拒绝每一条论断；测试时由单个模型独立作答。'
        }
      },
      {
        name: 'GEM',
        group: 'improve',
        status: 'under review',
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
        group: 'improve',
        status: 'under review',
        text: {
          en: 'Agents that rewrite their own identity document are audited before and after each revision. Benign revisions can move the preferences and actions that oversight relies on.',
          zh: '对会改写自身身份文档的智能体，在每次修订前后进行审计。看似无害的修订也可能改变监督所依赖的偏好与行为。'
        }
      }
    ],
    people: [razzak]
  },
  {
    id: 'watermarking',
    title: {
      en: 'Provenance and attribution in multi-agent systems',
      zh: '多智能体系统中的溯源与归因'
    },
    question: {
      en: 'When many agents write and rewrite one piece of work, which agent produced what?',
      zh: '当许多智能体共同编写并反复改写同一份成果时，哪一部分出自哪个智能体？'
    },
    motivation: {
      en: 'Agents now write and rewrite each other’s work, and the logs that would explain a failure can be edited by the agents themselves.',
      zh: '如今智能体会相互编写和改写彼此的工作，而本可以解释故障的日志却可能被智能体自己篡改。'
    },
    idea: {
      en: 'Put the evidence in the content. Each agent writes under its own key, and an audit names the author from the content alone, with a bound on blaming an innocent agent.',
      zh: '把证据放进内容本身：每个智能体使用各自的密钥生成内容，审计仅凭内容即可指认作者，并限定冤枉无辜智能体的概率。'
    },
    vision: {
      en: 'Teams of agents that can be trusted with real work, because every contribution can be traced.',
      zh: '可以被托付真实工作的智能体团队，因为每一份贡献都可追溯。'
    },
    groups: [
      {
        key: 'attribute',
        en: 'Attribution from content alone',
        zh: '仅凭内容归因'
      }
    ],
    work: [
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
    people: [lukas]
  }
]

export default projects
