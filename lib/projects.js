// The four projects, in the order of the research story. Each one is a step
// from one model to many. Edit the text here; the pages are rendered by
// components/project-page.js, and each project's figure is in
// components/figures.js. `groups` are the lines of work inside a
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
    intro: {
      en: 'Vision-language models answer questions about medical images in fluent, confident language. That confidence is the problem: a model sounds just as certain whether or not its answer rests on the image. Our own tests show how deep this runs. A report that lists every finding without seeing the scan earns most of a published generator’s score, and attention maps, the usual explanation, locate findings no better than random boxes. This project makes the answers of medical vision-language models traceable to the evidence they were given.',
      zh: '视觉语言模型会用流畅而自信的语言回答关于医学影像的问题。问题恰恰出在这份自信上：无论答案是否以影像为依据，模型听起来都同样笃定。我们自己的实验表明这一问题有多深：一份不看影像、把所有发现都列出来的报告，就能拿到已发表生成模型的大部分分数；而作为常用解释手段的注意力图，定位病灶的能力并不比随机框更好。本项目让医学视觉语言模型的回答能够追溯到其所依据的证据。'
    },
    questions: [
      {
        en: 'Where inside a model does visual evidence enter the answer, and where is it lost?',
        zh: '在模型内部，视觉证据在哪里进入答案，又在哪里丢失？'
      },
      {
        en: 'Can unsupported findings be suppressed while the model writes, without retraining it?',
        zh: '能否在模型生成时抑制缺乏依据的发现，而无需重新训练？'
      },
      {
        en: 'Can grounding be trained in, so that reinforcement learning keeps the grounded answers a model already gives?',
        zh: '能否把“有据可依”训练进模型，使强化学习保留模型原本已有的、有依据的回答？'
      },
      {
        en: 'Can a model tell, at test time and without labels, that an input lies outside what it can answer, and adapt only when the update is shown to help?',
        zh: '模型能否在测试时、无需标注地判断某个输入超出了它的能力范围，并且只在更新被证明有益时才进行适应？'
      }
    ],
    goal: {
      en: 'The goal is a model that a radiologist can check: every finding points to a region of the scan, and every claim comes with a test that could have failed.',
      zh: '目标是一个放射科医生可以核查的模型：每一项发现都指向影像中的某个区域，每一个论断都附带一个可能不通过的检验。'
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
        status: 'under review',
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
    intro: {
      en: 'Most medical vision-language work is on 2D images, but much of radiology is read in 3D. A CT or MR study holds hundreds of slices, and a report must tie each finding to a place in that volume. Today’s 3D models are judged with report metrics that barely change when the model is shown another patient’s scan, and on benchmark tasks that differ from clinical work. This project builds the 3D stack in order, and checks each layer before adding the next.',
      zh: '大多数医学视觉语言研究针对二维图像，而放射科的大量阅片是三维的。一次 CT 或 MR 检查包含数百层切片，报告必须把每一项发现对应到体数据中的某个位置。当前的三维模型所用的报告指标，在换成另一位患者的影像时几乎不变；所用的基准任务也与临床工作不同。本项目按顺序搭建三维技术栈，并在添加下一层之前先检验每一层。'
    },
    questions: [
      {
        en: 'Measure: what does a 3D encoder capture, organ by organ and finding by finding, and which metrics show it?',
        zh: '度量：三维编码器逐器官、逐发现地捕捉到了什么，哪些指标能够体现？'
      },
      {
        en: 'See: can one encoder cover whole-body CT and MR, built on what the benchmark exposes?',
        zh: '看见：能否基于基准所揭示的问题，构建一个覆盖全身 CT 与 MR 的编码器？'
      },
      {
        en: 'Say: can post-training teach the tasks radiologists perform in practice, with every finding tied to a region of the volume?',
        zh: '表达：能否通过后训练学会放射科医生实际执行的任务，并让每一项发现对应到体数据中的区域？'
      },
      {
        en: 'Work together: can several such models form an assistant that a radiologist can check?',
        zh: '协作：若干这样的模型能否组成一个放射科医生可以核查的助手？'
      }
    ],
    goal: {
      en: 'The goal is a clinical assistant for 3D imaging that reports, measures and answers across the body, built from models whose findings can be checked against the scan.',
      zh: '目标是一个面向三维影像的临床助手，能够对全身影像进行报告、测量和问答，其底层模型的每一项发现都可以对照影像核查。'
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
        href: '/tools/',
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
    intro: {
      en: 'A single model has no second opinion. Several models do, but only if they do not all make the same mistake. This project studies groups of models that check one another during training and keep improving after deployment. Two findings shape it. Disagreement among agents signals a hard question only when the agents stay diverse while they adapt together. And a system that edits itself needs to know which edit helped, because the best-scoring variant is not evidence about the edit that produced it.',
      zh: '单个模型没有“第二意见”。多个模型可以有，但前提是它们不会犯同样的错误。本项目研究在训练中相互核查、在部署后持续改进的模型群体。两项发现塑造了这一方向：只有当智能体在共同适应的过程中保持多样性时，它们之间的分歧才能指示难题；而一个会修改自身的系统需要知道哪一次修改真正有益，因为得分最高的变体并不能说明产生它的那次修改是否有效。'
    },
    questions: [
      {
        en: 'When does checking among weak, correlated models reduce error, and when does it only make them agree on a mistake?',
        zh: '在能力较弱且彼此相关的模型之间相互核查，何时能减少错误，何时只会让它们在错误上达成一致？'
      },
      {
        en: 'How much diversity must a group keep for its disagreement to carry information?',
        zh: '一个群体需要保持多少多样性，其分歧才具有信息量？'
      },
      {
        en: 'Which of a system’s own edits caused a gain, in which context, and does that evidence still hold after the data shifts?',
        zh: '系统自身的哪一次修改带来了提升，在什么情境下成立，数据分布变化后这一证据是否仍然有效？'
      },
      {
        en: 'When a system revises itself, does the behaviour that oversight relies on stay within bounds?',
        zh: '当系统修改自身时，监督所依赖的行为是否仍保持在界限之内？'
      }
    ],
    goal: {
      en: 'The goal is a self-improving system of several models in which autonomy is extended only as far as these guarantees hold.',
      zh: '目标是一个由多个模型组成、能够自我改进的系统，其自主程度只扩展到这些保证成立的范围之内。'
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
    intro: {
      en: 'AI agents now write text, data and software together, and one agent’s output is rewritten by the next. When something goes wrong, the logs that could explain it can be edited or deleted by the agents themselves. Watermarks were built for a single model writing a single passage, not for agents that rewrite, relay and imitate one another. This project asks how to keep content attributable to the agent that produced it, from the content alone. It is the same question as in the first project, one level up: there the source of a claim is a region of a scan, and here it is an agent.',
      zh: '如今，AI 智能体会共同编写文本、数据和软件，一个智能体的输出会被下一个智能体改写。一旦出了问题，本可以解释问题的日志却可能被智能体自己篡改或删除。水印原本是为单个模型生成单段文本的场景设计的，并不适用于相互改写、转述和模仿的智能体。本项目研究如何仅凭内容本身，就让内容可追溯到生成它的智能体。这与第一个项目是同一个问题，只是上升了一个层次：在那里，论断的来源是影像中的一个区域；在这里，来源是一个智能体。'
    },
    questions: [
      {
        en: 'Can the content alone, without logs a suspect could delete, name the agent that produced it?',
        zh: '能否仅凭内容本身，而不依赖可能被嫌疑方删除的日志，指认出生成它的智能体？'
      },
      {
        en: 'How can many weak signals be combined into one auditable decision that bounds the chance of blaming an innocent agent, even when a stolen mark is used to frame someone else?',
        zh: '如何将许多微弱的信号合并为一个可审计的判定，并限定冤枉无辜智能体的概率，即使有人用窃取的水印来嫁祸他人？'
      },
      {
        en: 'When agents rewrite each other’s work, can provenance record the whole chain of hands instead of blaming the last editor?',
        zh: '当智能体相互改写彼此的工作时，溯源能否记录完整的经手链条，而不是归咎于最后一个编辑者？'
      },
      {
        en: 'Do marks survive realistic chains of benign edits, and can a detector avoid claiming work its owner mostly did not write?',
        zh: '水印能否在现实的善意编辑链中保持有效？检测器能否避免把所有者基本没有参与撰写的成果归于其名下？'
      }
    ],
    goal: {
      en: 'The goal is accountable multi-agent AI: audits that trace content back to the agent responsible, with guarantees against false accusation, so that teams of agents can be trusted with real work.',
      zh: '目标是可问责的多智能体 AI：通过审计将内容追溯到负责的智能体，并提供防止误判的保证，从而让智能体团队可以被托付真实的工作。'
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
