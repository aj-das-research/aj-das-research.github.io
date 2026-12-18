// Chinese text for the CV page, keyed by the English string in lib/cv.js or
// pages/cv.js. A string without an entry here is shown in English, so when
// you change English text in the CV, update its key here too. Paper titles,
// author names and venues are left in English on purpose.
const zh = {
  'Lead engineering of medical agentic AI: an AI-native PACS that drafts radiology reports, each reviewed and signed by a radiologist, and a conversational patient-history assistant.':
    '负责医疗智能体 AI 的工程研发：AI 原生 PACS 起草放射学报告，每份报告均由放射科医生审阅并签发；以及对话式病史采集助手。',
  'Pre-training and post-training of scientific foundation models and world models, including causal reinforcement learning and visual chain-of-thought.':
    '科学基础模型与世界模型的预训练与后训练，包括因果强化学习与视觉思维链。',
  'Self-evolving agents for scientific discovery, with safety evaluation and interpretability of agent behaviour.':
    '用于科学发现的自演化智能体，以及智能体行为的安全评估与可解释性。',
  'Domain adaptation, inference optimisation and edge deployment of these models.':
    '上述模型的领域适应、推理优化与边缘部署。',
  'Built the SPARK Radiology app for real-time radiology reporting with the radiologist in the loop.':
    '开发 SPARK Radiology 应用，实现放射科医生参与的实时放射学报告。',
  'Adapted open-source speech foundation models to clinical dictation, with sub-second streaming latency.':
    '将开源语音基础模型适配到临床口述场景，流式延迟低于一秒。',
  'Optimised small-LLM inference for low-end CPUs.':
    '面向低端 CPU 优化小型 LLM 推理。',
  'Fine-tuned LLMs to interpret MR/CT Radiology Information System (RIS) records.':
    '微调 LLM 以解读 MR/CT 放射信息系统（RIS）记录。',
  'Neuro-symbolic reasoning over multi-view RGB streams; object-level image inpainting with controlled diffusion.':
    '多视角 RGB 视频流上的神经符号推理；基于可控扩散的对象级图像修复。',
  "Led Voice-2-Compliance, India's first generative-AI voice compliance product for banking and financial services, adopted by the National Stock Exchange.":
    '主导 Voice-2-Compliance：印度首个面向银行与金融服务的生成式 AI 语音合规产品，已被印度国家证券交易所采用。',
  'Medical image analysis for liver disease with Prof. Ulas Bagci: region-of-interest segmentation (PAM-UNet, EMBC 2024) and few-shot classification (ProFONet, ICPR 2024).':
    '与 Ulas Bagci 教授合作开展肝病医学影像分析：感兴趣区域分割（PAM-UNet，EMBC 2024）与小样本分类（ProFONet，ICPR 2024）。',
  'Built a real-time polyp detection system for endoscopy video at 76 FPS (DAPoDet, Gastrointestinal Endoscopy 2024).':
    '构建内镜视频实时息肉检测系统，速度达 76 FPS（DAPoDet，Gastrointestinal Endoscopy 2024）。',
  'Label-efficient learning for medical imaging: semi-supervised lesion localization (MICCAI 2024) and low-dose CT denoising (SEANet, ICPR 2024).':
    '面向医学影像的少标注学习：半监督病灶定位（MICCAI 2024）与低剂量 CT 去噪（SEANet，ICPR 2024）。',
  'Grounding and hallucination control in vision-language models; mechanistic interpretability; test-time adaptation and out-of-distribution detection; label-efficient adaptation of foundation models; reinforcement-learning post-training; latent world models; multi-agent LLM evaluation.':
    '视觉语言模型的定位与幻觉抑制；机制可解释性；测试时适应与分布外检测；基础模型的少标注适应；基于强化学习的后训练；潜空间世界模型；多智能体 LLM 系统的评估。',
  'Model serving, streaming speech recognition, small-LLM inference on CPUs; Docker, FastAPI, GCP, AWS.':
    '模型服务、流式语音识别、CPU 上的小型 LLM 推理；Docker、FastAPI、GCP、AWS。',
  'I want medical AI whose every claim can be checked against the evidence. My recent papers at ICLR, EMNLP, ECCV and MICCAI ground what a model writes in the scan it read, and keep it reliable when hospitals, scanners and labels change. I am now taking the same standard to multi-agent systems, where models check one another and each contribution is traced to its author, and to world models that predict what happens next.':
    '我希望医疗 AI 的每一条论断都能对照证据核查。我近期发表于 ICLR、EMNLP、ECCV 和 MICCAI 的论文，让模型写下的内容以它所读的影像为依据，并在医院、设备和标注发生变化时保持可靠。目前我正把同样的标准带到多智能体系统（模型相互核查，每一份贡献都可追溯到作者），以及预测接下来会发生什么的世界模型。',
  'Open-source tools': '开源工具',
  Research: '研究方向',
  'CORE A* conference papers only, of 13 conference and 4 journal papers in total.':
    '仅列出 CORE A* 会议论文；共有 13 篇会议论文与 4 篇期刊论文。',
  'Research map: published and accepted papers by thread and venue year. Bold: CORE A* conference.':
    '研究图谱：已发表与已接收的论文，按主线与会议年份排列。粗体：CORE A* 会议。',
  'I work on grounding, reliability and provenance in medical vision-language models and multi-agent systems, and on world models.':
    '我研究医学视觉语言模型与多智能体系统中的定位、可靠性与溯源，以及世界模型。',
  'World models': '世界模型',
  'forecasting in latent space by moving the features already seen instead of regenerating the scene; robot and surgical video.':
    '在潜空间中通过移动已观察到的特征（而非重新生成场景）进行预测；机器人与手术视频。',
  Grounding: '定位',
  'each finding should depend on the scan: hallucination control, reinforcement-learning post-training, 2D and 3D (CT, MR) vision-language models.':
    '每一项发现都应以影像为依据：幻觉抑制、基于强化学习的后训练、二维与三维（CT、MR）视觉语言模型。',
  Reliability: '可靠性',
  'knowing when not to answer and adapting safely: out-of-distribution detection, certified test-time adaptation, models that check one another.':
    '知道何时不该作答并安全地适应：分布外检测、经验证的测试时适应、相互核查的模型。',
  Provenance: '溯源',
  'attributing content to the agent that wrote it, and a gain to the change that caused it.':
    '将内容归因于写下它的智能体，将提升归因于带来它的改动。',
  'Ph.D. in Machine Learning': '机器学习博士',
  'MBZUAI, Abu Dhabi, UAE': 'MBZUAI，阿联酋阿布扎比',
  'Advisors: Prof. Imran Razzak and Prof. Nils Lukas':
    '导师：Imran Razzak 教授与 Nils Lukas 教授',
  'B.Tech. in Computer Science and Engineering': '计算机科学与工程学士',
  'Maulana Abul Kalam Azad University of Technology, India':
    '毛拉纳·阿布·卡拉姆·阿扎德理工大学（MAKAUT），印度',
  'GPA 9.2/10': 'GPA 9.2/10',
  'Thesis: Attention Capsules for Robust Medical Imaging (score 100/100)':
    '毕业论文：Attention Capsules for Robust Medical Imaging（得分 100/100）',
  'Co-founder and CTO': '联合创始人兼 CTO',
  'MedOS Limited, UAE': 'MedOS Limited，阿联酋',
  'Medical agentic AI: an AI-native PACS that drafts radiology reports with a radiologist in the loop, and a conversational patient-history assistant.':
    '医疗智能体 AI：AI 原生 PACS，在放射科医生参与下起草放射学报告；以及对话式病史采集助手。',
  'Research Engineer I': '研究工程师 I',
  'Scientific foundation models and world models: pre-training, post-training, causal RL and visual chain-of-thought.':
    '科学基础模型与世界模型：预训练、后训练、因果强化学习与视觉思维链。',
  'Self-evolving agents for autonomous scientific discovery; safety evaluation and interpretability of agents.':
    '用于自主科学发现的自演化智能体；智能体的安全评估与可解释性。',
  'Inference optimisation, domain adaptation and edge deployment.':
    '推理优化、领域适应与边缘部署。',
  'AI Engineer': 'AI 工程师',
  'Innovxcare AI, Bengaluru, India': 'Innovxcare AI，印度班加罗尔',
  'Built the SPARK Radiology app for real-time, expert-in-the-loop radiology reporting.':
    '构建 SPARK Radiology 应用，实现专家参与的实时放射学报告。',
  'Real-time speech recognition with open-source foundation models: domain adaptation and sub-second streaming latency.':
    '基于开源基础模型的实时语音识别：领域适应与亚秒级流式延迟。',
  'Small-LLM inference optimisation for low-end CPUs.':
    '面向低端 CPU 的小型大语言模型推理优化。',
  'AI Researcher': 'AI 研究员',
  'Wipro GE Healthcare, Bengaluru, India': 'Wipro GE Healthcare，印度班加罗尔',
  'LLM fine-tuning for MR/CT Radiology Information System (RIS) interpretation.':
    '针对 MR/CT 放射信息系统（RIS）解读的大语言模型微调。',
  'Neuro-symbolic AI on multi-view RGB streams; object-oriented image inpainting with controlled diffusion.':
    '多视角 RGB 视频流上的神经符号 AI；基于可控扩散的面向对象图像修复。',
  'AI Engineer, Founding Team': 'AI 工程师（创始团队）',
  'OnFinance AI, Bengaluru, India': 'OnFinance AI，印度班加罗尔',
  "Led Voice-2-Compliance, India's first generative-AI voice compliance solution for BFSI, adopted by the National Stock Exchange.":
    '主导 Voice-2-Compliance：印度首个面向银行、金融与保险业的生成式 AI 语音合规方案，已被印度国家证券交易所采用。',
  'Research Fellow (remote)': '研究员（远程）',
  'Feinberg School of Medicine, Northwestern University, USA':
    '西北大学范伯格医学院，美国',
  'AI for liver health (HCC, cirrhosis, interventional therapy), supervised by Prof. Ulas Bagci.':
    '肝脏健康 AI（肝细胞癌、肝硬化、介入治疗），导师为 Ulas Bagci 教授。',
  'Built a real-time polyp detection system for endoscopy video running at 76 FPS.':
    '构建内镜视频实时息肉检测系统，运行速度达 76 FPS。',
  'Research Assistant': '研究助理',
  'Jio Institute, Navi Mumbai, India': 'Jio Institute，印度新孟买',
  'Label-efficient neural networks and complementary geometric representations in CNNs.':
    '标注高效的神经网络，以及 CNN 中互补的几何表示。',
  'Prof. Pranav Rajpurkar, Harvard Medical School (2026 – present)':
    'Pranav Rajpurkar 教授，哈佛医学院（2026 年至今）',
  'Prof. Zongwei Zhou, Johns Hopkins University (2026 – present)':
    'Zongwei Zhou 教授，约翰斯·霍普金斯大学（2026 年至今）',
  'Selected from 13 conference papers, 12 as first or co-first author.':
    '选自 13 篇会议论文，其中 12 篇为第一作者或共同第一作者。',
  'One command computes 56 metrics on CT or MR segmentations, with the statistics, plots and HTML report needed to compare models fairly. Co-developed with Johns Hopkins University.':
    '一条命令即可在 CT 或 MR 分割结果上计算 56 个指标，并给出公平比较模型所需的统计、图表和 HTML 报告。与约翰斯·霍普金斯大学合作开发。',
  '56 metrics, statistics and reports for medical image segmentation (with Johns Hopkins University).':
    '面向医学图像分割的 56 个指标、统计与报告（与约翰斯·霍普金斯大学合作）。',
  'Turns a scientific PDF into clean Markdown, keeping the reading order of two-column papers and saving tables, figures and equations separately. On PyPI.':
    '将科学 PDF 转换为整洁的 Markdown，保留双栏论文的阅读顺序，并将表格、图片和公式分别保存。已发布于 PyPI。',
  'scientific PDF to clean Markdown with correct reading order (on PyPI).':
    '将科学 PDF 转换为阅读顺序正确的整洁 Markdown（已发布于 PyPI）。',
  'Anatomy-aware, evidence-gated repair of vertebra labels in CT segmentations, without training.':
    '基于解剖结构、以证据为门控的 CT 分割椎骨标签修复，无需训练。',
  'Research methods': '研究方法',
  'Training and post-training of multimodal LLMs (reinforcement-learning fine-tuning, test-time adaptation), decoding-time hallucination control, conformal risk control, mechanistic interpretability, watermark design and statistical detection, evaluation of LLM agents.':
    '多模态大语言模型的训练与后训练（强化学习微调、测试时适应）、解码阶段的幻觉抑制、共形风险控制、机制可解释性、水印设计与统计检测、大语言模型智能体评估。',
  Engineering: '工程',
  'Python, C++, TypeScript; PyTorch, Hugging Face, vLLM, SkyPilot; multi-GPU training on clusters and cloud.':
    'Python、C++、TypeScript；PyTorch、Hugging Face、vLLM、SkyPilot；集群与云上的多 GPU 训练。',
  Deployment: '部署',
  'Model serving, streaming speech recognition, small-LLM inference on CPUs, Docker, GCP, AWS, FastAPI.':
    '模型服务、流式语音识别、CPU 上的小型大语言模型推理、Docker、GCP、AWS、FastAPI。',
  'Research Interests': '研究兴趣',
  Education: '教育经历',
  'Conference Publications': '会议论文',
  'Selected Publications': '代表性论文',
  'Journal Publications': '期刊论文',
  'Work Experience': '工作经历',
  'Open-Source Tools': '开源工具',
  Skills: '技能',
  'Research collaborations': '研究合作',
  '* denotes equal contribution.': '* 表示同等贡献。',
  'Updated on': '更新于',
  Full: '完整版',
  '1 page': '一页版',
  'Download PDF': '下载 PDF',
  'Co-first author': '共同第一作者',
  'Main Conference': '主会',
  'Findings · to appear': 'Findings · 待发表',
  'to appear': '待发表',
  Research: '研究',
  Conference: '会议',
  Journal: '期刊',
  Experience: '经历',
  Tools: '工具',
  'Published order: Mahapatra, Das': '发表时的作者顺序：Mahapatra、Das'
}

export default zh
