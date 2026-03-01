const WordRoots = [
  {
    id: 1,
    root: "数字人文 (Digital Humanities)",
    origin: "核心概念",
    meaning: "利用数字技术研究人文现象的跨学科领域",
    description: "数字人文是一门新兴的跨学科领域，它结合了传统人文学科的研究方法与数字技术的工具和方法，旨在通过数字手段对人文数据进行分析、可视化和呈现。数字人文不仅是一种研究方法，也是一种新的学术范式，它改变了人文学者的研究方式和成果呈现形式。",
    examples: [
      {
        word: "文本挖掘",
        meaning: "对大规模文本数据进行分析",
        breakdown: { root: "数字人文" },
        explanation: "通过自然语言处理技术对文学作品、历史文档等文本进行分析，发现文本中的模式和规律。"
      },
      {
        word: "数据可视化",
        meaning: "将人文数据转化为视觉形式",
        breakdown: { root: "数字人文" },
        explanation: "通过图表、地图等可视化手段展示人文数据，帮助研究者发现数据中的关系和趋势。"
      },
      {
        word: "数字归档",
        meaning: "对人文资料进行数字化保存",
        breakdown: { root: "数字人文" },
        explanation: "将古籍、手稿、艺术品等人文资料数字化，建立数字档案，便于保存和研究。"
      }
    ],
    quiz: {
      question: "下列哪项不是数字人文的核心特征？",
      options: ["跨学科性", "技术依赖性", "仅关注数字技术", "人文导向"],
      correctAnswer: 2
    }
  },
  {
    id: 2,
    root: "文本分析 (Text Analysis)",
    origin: "研究方法",
    meaning: "对文本数据进行 computational分析的方法",
    description: "文本分析是数字人文中最基础的研究方法之一，它利用计算机技术对文本进行分词、标注、统计等操作，以发现文本中的模式和规律。文本分析包括词频分析、主题建模、情感分析等多种技术，这些技术可以帮助研究者从大规模文本中提取有价值的信息。",
    examples: [
      {
        word: "词频分析",
        meaning: "统计文本中词汇出现的频率",
        breakdown: { root: "文本分析" },
        explanation: "通过统计文本中词汇出现的频率，研究者可以了解文本的主题和重点，例如分析小说中人物出场次数。"
      },
      {
        word: "主题建模",
        meaning: "从文本中自动发现主题",
        breakdown: { root: "文本分析" },
        explanation: "使用Latent Dirichlet Allocation等算法，从大量文本中自动识别出潜在的主题结构。"
      },
      {
        word: "情感分析",
        meaning: "分析文本中的情感倾向",
        breakdown: { root: "文本分析" },
        explanation: "通过自然语言处理技术，分析文本中的情感倾向，例如分析社交媒体上对某一事件的情感反应。"
      }
    ],
    quiz: {
      question: "下列哪项不属于文本分析的方法？",
      options: ["词频分析", "主题建模", "情感分析", "3D建模"],
      correctAnswer: 3
    }
  },
  {
    id: 3,
    root: "数据可视化 (Data Visualization)",
    origin: "技术工具",
    meaning: "将数据转化为视觉形式的技术",
    description: "数据可视化是数字人文中的重要技术，它通过图表、地图、网络等视觉形式展示人文数据，帮助研究者和受众理解数据中的关系和趋势。数据可视化不仅可以用于分析数据，也可以用于呈现研究成果，增强研究的可读性和说服力。",
    examples: [
      {
        word: "时间线可视化",
        meaning: "展示事件随时间的发展",
        breakdown: { root: "数据可视化" },
        explanation: "通过时间线展示历史事件的发展顺序和相互关系，例如展示某一文学流派的发展历程。"
      },
      {
        word: "地理空间可视化",
        meaning: "在地图上展示空间相关数据",
        breakdown: { root: "数据可视化" },
        explanation: "通过地图展示人文数据的空间分布，例如展示作家的出生地分布。"
      },
      {
        word: "网络可视化",
        meaning: "展示实体之间的关系网络",
        breakdown: { root: "数据可视化" },
        explanation: "通过网络图谱展示人物、事件、概念之间的关系，例如展示文学作品中人物之间的关系网络。"
      }
    ],
    quiz: {
      question: "下列哪项不是数据可视化的常见形式？",
      options: ["时间线", "地图", "网络图谱", "数据库"],
      correctAnswer: 3
    }
  },
  {
    id: 4,
    root: "数字归档 (Digital Archiving)",
    origin: "实践应用",
    meaning: "对人文资料进行数字化保存和管理",
    description: "数字归档是数字人文的重要实践领域，它涉及对古籍、手稿、艺术品、照片等人文资料进行数字化采集、存储、管理和访问。数字归档不仅可以保护珍贵的人文资料，还可以提高这些资料的可访问性，使更多人能够利用这些资源进行研究和学习。",
    examples: [
      {
        word: "古籍数字化",
        meaning: "将古籍转化为数字形式",
        breakdown: { root: "数字归档" },
        explanation: "通过扫描、OCR等技术将古籍转化为数字形式，建立数字图书馆，方便学者查阅和研究。"
      },
      {
        word: "口述历史数字化",
        meaning: "将口述历史记录转化为数字形式",
        breakdown: { root: "数字归档" },
        explanation: "通过录音、录像等技术记录口述历史，并将其数字化，建立口述历史数据库。"
      },
      {
        word: "数字博物馆",
        meaning: "建立虚拟博物馆展示文物",
        breakdown: { root: "数字归档" },
        explanation: "通过3D扫描、虚拟现实等技术建立数字博物馆，展示文物的三维模型，使观众能够远程参观。"
      }
    ],
    quiz: {
      question: "下列哪项不属于数字归档的内容？",
      options: ["古籍数字化", "口述历史数字化", "数字博物馆", "文本分析"],
      correctAnswer: 3
    }
  },
  {
    id: 5,
    root: "数字叙事 (Digital Narrative)",
    origin: "研究方法",
    meaning: "利用数字技术创作和呈现叙事",
    description: "数字叙事是数字人文中的新兴研究方法，它利用数字技术（如超文本、多媒体、互动技术等）创作和呈现叙事作品。数字叙事不仅改变了叙事的创作方式，也改变了受众的阅读体验，为人文研究提供了新的表达形式。",
    examples: [
      {
        word: "超文本小说",
        meaning: "利用超链接创作的互动小说",
        breakdown: { root: "数字叙事" },
        explanation: "通过超链接将不同的文本片段连接起来，读者可以选择不同的阅读路径，体验非线性的叙事。"
      },
      {
        word: "多媒体叙事",
        meaning: "结合文字、图像、音频、视频的叙事",
        breakdown: { root: "数字叙事" },
        explanation: "通过结合多种媒体形式，创造更加丰富和沉浸的叙事体验，例如结合文字和音频的有声读物。"
      },
      {
        word: "互动叙事",
        meaning: "读者可以参与和影响叙事发展的作品",
        breakdown: { root: "数字叙事" },
        explanation: "通过游戏化元素和互动设计，让读者成为叙事的参与者，例如互动式历史叙事。"
      }
    ],
    quiz: {
      question: "下列哪项属于数字叙事的形式？",
      options: ["传统纸质小说", "超文本小说", "学术论文", "新闻报道"],
      correctAnswer: 1
    }
  },
  {
    id: 6,
    root: "数字编辑 (Digital Editing)",
    origin: "实践应用",
    meaning: "利用数字技术进行文本编辑和出版",
    description: "数字编辑是数字人文中的重要实践领域，它利用数字技术对文本进行编辑、注释、出版和传播。数字编辑不仅提高了编辑工作的效率，也为文本的呈现和传播提供了新的可能性，例如交互式注释、多媒体补充等。",
    examples: [
      {
        word: "数字注释",
        meaning: "利用数字技术为文本添加注释",
        breakdown: { root: "数字编辑" },
        explanation: "通过超链接、弹出窗口等技术为文本添加注释，读者可以随时查看注释内容，而不影响正文阅读。"
      },
      {
        word: "版本比对",
        meaning: "比较文本的不同版本",
        breakdown: { root: "数字编辑" },
        explanation: "利用数字技术自动比较文本的不同版本，标记出差异，帮助编辑和研究者了解文本的演变过程。"
      },
      {
        word: "数字出版",
        meaning: "通过数字平台出版文本",
        breakdown: { root: "数字编辑" },
        explanation: "利用数字平台出版文本，支持多种格式和互动功能，例如电子书、在线期刊等。"
      }
    ],
    quiz: {
      question: "下列哪项是数字编辑的优势？",
      options: ["只能以纸质形式呈现", "无法添加多媒体内容", "支持交互式注释", "编辑效率低下"],
      correctAnswer: 2
    }
  },
  {
    id: 7,
    root: "空间人文 (Spatial Humanities)",
    origin: "研究领域",
    meaning: "利用地理信息系统研究人文现象",
    description: "空间人文是数字人文的重要研究领域，它利用地理信息系统（GIS）等空间技术研究人文现象的空间维度。空间人文关注人文现象的地理位置、空间关系和空间变化，通过地图可视化等方式呈现研究结果。",
    examples: [
      {
        word: "文学地理",
        meaning: "研究文学作品中的地理空间",
        breakdown: { root: "空间人文" },
        explanation: "通过地图展示文学作品中提到的地点，分析文学作品的空间结构和地理想象。"
      },
      {
        word: "历史地图",
        meaning: "重建历史时期的地理空间",
        breakdown: { root: "空间人文" },
        explanation: "通过历史资料和GIS技术，重建历史时期的地理空间，例如古代城市的布局。"
      },
      {
        word: "文化景观",
        meaning: "研究文化现象的空间分布",
        breakdown: { root: "空间人文" },
        explanation: "通过地图展示文化现象的空间分布，例如语言、宗教、习俗等的地理分布。"
      }
    ],
    quiz: {
      question: "空间人文主要利用哪种技术？",
      options: ["文本分析", "地理信息系统", "3D建模", "自然语言处理"],
      correctAnswer: 1
    }
  },
  {
    id: 8,
    root: "数字艺术史 (Digital Art History)",
    origin: "研究领域",
    meaning: "利用数字技术研究艺术史",
    description: "数字艺术史是数字人文的重要研究领域，它利用数字技术（如高分辨率成像、3D建模、图像处理等）研究艺术作品和艺术史。数字艺术史不仅可以帮助研究者更详细地分析艺术作品，还可以重建艺术作品的创作过程和历史语境。",
    examples: [
      {
        word: "高分辨率成像",
        meaning: "使用高分辨率技术拍摄艺术作品",
        breakdown: { root: "数字艺术史" },
        explanation: "通过高分辨率成像技术，捕捉艺术作品的细节，例如绘画中的笔触、颜料层等。"
      },
      {
        word: "3D重建",
        meaning: "重建艺术作品的三维模型",
        breakdown: { root: "数字艺术史" },
        explanation: "通过3D扫描和建模技术，重建雕塑、建筑等三维艺术作品的模型，便于研究和展示。"
      },
      {
        word: "风格分析",
        meaning: "利用计算机分析艺术风格",
        breakdown: { root: "数字艺术史" },
        explanation: "通过图像处理和模式识别技术，分析艺术作品的风格特征，例如笔触、色彩、构图等。"
      }
    ],
    quiz: {
      question: "下列哪项是数字艺术史的研究方法？",
      options: ["传统文献研究", "高分辨率成像", "口头访谈", "田野调查"],
      correctAnswer: 1
    }
  },
  {
    id: 9,
    root: "数字音乐学 (Digital Musicology)",
    origin: "研究领域",
    meaning: "利用数字技术研究音乐",
    description: "数字音乐学是数字人文的重要研究领域，它利用数字技术（如音频分析、音乐信息检索、计算机辅助音乐分析等）研究音乐。数字音乐学不仅可以帮助研究者分析音乐的结构和风格，还可以重建历史音乐作品和表演。",
    examples: [
      {
        word: "音频分析",
        meaning: "分析音乐的音频特征",
        breakdown: { root: "数字音乐学" },
        explanation: "通过音频分析技术，分析音乐的音高、节奏、音色等特征，例如分析古典音乐中的和声结构。"
      },
      {
        word: "音乐信息检索",
        meaning: "从音乐数据库中检索信息",
        breakdown: { root: "数字音乐学" },
        explanation: "通过音乐信息检索技术，从大规模音乐数据库中检索特定的音乐作品或音乐特征。"
      },
      {
        word: "计算机辅助音乐分析",
        meaning: "利用计算机辅助分析音乐",
        breakdown: { root: "数字音乐学" },
        explanation: "利用计算机程序辅助分析音乐的结构、风格和历史演变，例如分析巴赫作品中的赋格结构。"
      }
    ],
    quiz: {
      question: "数字音乐学主要研究什么？",
      options: ["音乐表演", "音乐理论", "利用数字技术研究音乐", "音乐教育"],
      correctAnswer: 2
    }
  },
  {
    id: 10,
    root: "数字语言学 (Digital Linguistics)",
    origin: "研究领域",
    meaning: "利用数字技术研究语言",
    description: "数字语言学是数字人文的重要研究领域，它利用数字技术（如语料库语言学、计算语言学、自然语言处理等）研究语言。数字语言学不仅可以帮助研究者分析语言的结构和使用规律，还可以构建语言资源和工具，促进语言研究和应用。",
    examples: [
      {
        word: "语料库语言学",
        meaning: "利用大型语料库研究语言",
        breakdown: { root: "数字语言学" },
        explanation: "通过构建和分析大型语料库，研究语言的使用规律和变化，例如分析不同时期英语词汇的变化。"
      },
      {
        word: "计算语言学",
        meaning: "利用计算机技术研究语言",
        breakdown: { root: "数字语言学" },
        explanation: "通过计算机算法和模型，研究语言的结构和处理方法，例如自动语法分析。"
      },
      {
        word: "自然语言处理",
        meaning: "让计算机理解和处理人类语言",
        breakdown: { root: "数字语言学" },
        explanation: "通过自然语言处理技术，让计算机理解、生成和翻译人类语言，例如机器翻译、语音识别等。"
      }
    ],
    quiz: {
      question: "下列哪项属于数字语言学的研究方法？",
      options: ["田野调查", "语料库分析", "口头访谈", "纸笔记录"],
      correctAnswer: 1
    }
  },
  {
    id: 11,
    root: "数字历史学 (Digital History)",
    origin: "研究领域",
    meaning: "利用数字技术研究历史",
    description: "数字历史学是数字人文的重要研究领域，它利用数字技术（如数字档案、数据库、可视化等）研究历史。数字历史学不仅可以帮助研究者更有效地管理和分析历史资料，还可以创造新的历史叙事和呈现方式。",
    examples: [
      {
        word: "数字档案",
        meaning: "数字化历史档案",
        breakdown: { root: "数字历史学" },
        explanation: "通过数字化技术，将历史档案转化为数字形式，建立数字档案库，方便研究者查阅和分析。"
      },
      {
        word: "历史数据库",
        meaning: "建立历史数据的数据库",
        breakdown: { root: "数字历史学" },
        explanation: "通过数据库技术，组织和管理历史数据，例如建立人物、事件、地点的关系数据库。"
      },
      {
        word: "历史可视化",
        meaning: "将历史数据可视化",
        breakdown: { root: "数字历史学" },
        explanation: "通过可视化技术，展示历史数据的时空分布和变化，例如历史事件的时间线、历史人口的地理分布等。"
      }
    ],
    quiz: {
      question: "数字历史学的主要特点是什么？",
      options: ["仅使用传统史料", "利用数字技术研究历史", "不关注历史语境", "只研究现代历史"],
      correctAnswer: 1
    }
  },
  {
    id: 12,
    root: "数字文学 (Digital Literature)",
    origin: "研究领域",
    meaning: "利用数字技术创作和研究文学",
    description: "数字文学是数字人文的重要研究领域，它包括利用数字技术创作的文学作品（如超文本小说、互动小说等）以及对文学作品的数字化研究。数字文学不仅扩展了文学的创作形式，也为文学研究提供了新的方法和视角。",
    examples: [
      {
        word: "超文本小说",
        meaning: "利用超链接创作的互动小说",
        breakdown: { root: "数字文学" },
        explanation: "通过超链接将不同的文本片段连接起来，读者可以选择不同的阅读路径，体验非线性的叙事。"
      },
      {
        word: "生成文学",
        meaning: "利用计算机程序生成的文学作品",
        breakdown: { root: "数字文学" },
        explanation: "通过算法和程序，自动生成文学作品，例如诗歌、小说等。"
      },
      {
        word: "数字文学分析",
        meaning: "利用数字技术分析文学作品",
        breakdown: { root: "数字文学" },
        explanation: "通过文本分析、数据可视化等技术，分析文学作品的结构、主题、风格等特征。"
      }
    ],
    quiz: {
      question: "下列哪项属于数字文学的形式？",
      options: ["传统纸质小说", "超文本小说", "诗歌朗诵", "戏剧表演"],
      correctAnswer: 1
    }
  },
  {
    id: 13,
    root: "数字考古学 (Digital Archaeology)",
    origin: "研究领域",
    meaning: "利用数字技术研究考古学",
    description: "数字考古学是数字人文的重要研究领域，它利用数字技术（如3D扫描、地理信息系统、虚拟现实等）研究考古遗址和文物。数字考古学不仅可以帮助研究者更详细地记录和分析考古数据，还可以重建考古遗址和文物，为公众提供沉浸式的考古体验。",
    examples: [
      {
        word: "3D扫描",
        meaning: "扫描考古遗址和文物",
        breakdown: { root: "数字考古学" },
        explanation: "通过3D扫描技术，记录考古遗址和文物的三维信息，建立数字模型，便于分析和展示。"
      },
      {
        word: "地理信息系统",
        meaning: "管理和分析考古空间数据",
        breakdown: { root: "数字考古学" },
        explanation: "通过GIS技术，管理和分析考古遗址的空间数据，例如遗址的布局、文物的分布等。"
      },
      {
        word: "虚拟现实",
        meaning: "创建考古遗址的虚拟环境",
        breakdown: { root: "数字考古学" },
        explanation: "通过虚拟现实技术，创建考古遗址的虚拟环境，让用户可以沉浸式地体验和探索遗址。"
      }
    ],
    quiz: {
      question: "数字考古学主要利用哪种技术？",
      options: ["3D扫描", "文本分析", "音乐分析", "自然语言处理"],
      correctAnswer: 0
    }
  },
  {
    id: 14,
    root: "数字哲学 (Digital Philosophy)",
    origin: "研究领域",
    meaning: "研究数字技术对哲学的影响",
    description: "数字哲学是数字人文的重要研究领域，它研究数字技术对哲学的影响，以及哲学对数字技术的反思。数字哲学不仅关注数字技术的伦理、认识论和本体论问题，还探索数字技术如何改变人类的思维方式和社会结构。",
    examples: [
      {
        word: "数字伦理",
        meaning: "研究数字技术的伦理问题",
        breakdown: { root: "数字哲学" },
        explanation: "研究数字技术带来的伦理问题，例如隐私、人工智能的道德责任、数字鸿沟等。"
      },
      {
        word: "数字认识论",
        meaning: "研究数字技术对知识的影响",
        breakdown: { root: "数字哲学" },
        explanation: "研究数字技术如何改变人类的知识获取和认知方式，例如搜索引擎对记忆的影响。"
      },
      {
        word: "数字本体论",
        meaning: "研究数字存在的本质",
        breakdown: { root: "数字哲学" },
        explanation: "研究数字存在的本质和意义，例如虚拟世界的存在性、数字身份的本质等。"
      }
    ],
    quiz: {
      question: "数字哲学主要研究什么？",
      options: ["数字技术的编程", "数字技术对哲学的影响", "数字艺术的创作", "数字经济的发展"],
      correctAnswer: 1
    }
  },
  {
    id: 15,
    root: "数字人文工具 (Digital Humanities Tools)",
    origin: "技术工具",
    meaning: "用于数字人文研究的软件和工具",
    description: "数字人文工具是数字人文研究的重要支撑，它们包括文本分析工具、数据可视化工具、数字编辑工具、空间分析工具等。这些工具不仅可以提高研究效率，还可以帮助研究者发现传统方法难以发现的模式和规律。",
    examples: [
      {
        word: "文本分析工具",
        meaning: "用于分析文本的软件",
        breakdown: { root: "数字人文工具" },
        explanation: "例如NLTK、spaCy等自然语言处理库，用于文本分词、标注、情感分析等。"
      },
      {
        word: "数据可视化工具",
        meaning: "用于可视化数据的软件",
        breakdown: { root: "数字人文工具" },
        explanation: "例如D3.js、Tableau等，用于创建交互式数据可视化。"
      },
      {
        word: "数字编辑工具",
        meaning: "用于数字编辑的软件",
        breakdown: { root: "数字人文工具" },
        explanation: "例如TEI（Text Encoding Initiative）编辑器，用于创建和编辑数字文本。"
      }
    ],
    quiz: {
      question: "下列哪项属于数字人文工具？",
      options: ["Microsoft Word", "NLTK", "Photoshop", "Excel"],
      correctAnswer: 1
    }
  },
  {
    id: 16,
    root: "数字人文教育 (Digital Humanities Education)",
    origin: "实践应用",
    meaning: "在教育中应用数字人文方法",
    description: "数字人文教育是数字人文的重要实践领域，它涉及在教育中应用数字人文的方法和工具，培养学生的数字素养和人文素养。数字人文教育不仅可以丰富教学内容和方法，还可以培养学生的跨学科思维和创新能力。",
    examples: [
      {
        word: "数字人文课程",
        meaning: "专门的数字人文课程",
        breakdown: { root: "数字人文教育" },
        explanation: "开设专门的数字人文课程，教授数字人文的理论、方法和工具，例如数字人文导论、文本分析方法等。"
      },
      {
        word: "数字人文工作坊",
        meaning: "实践导向的数字人文培训",
        breakdown: { root: "数字人文教育" },
        explanation: "组织数字人文工作坊，通过实践活动教授数字人文工具的使用，例如数据可视化工作坊、文本分析工作坊等。"
      },
      {
        word: "数字人文项目",
        meaning: "学生参与的数字人文项目",
        breakdown: { root: "数字人文教育" },
        explanation: "组织学生参与数字人文项目，例如数字归档项目、数字叙事项目等，培养学生的实践能力。"
      }
    ],
    quiz: {
      question: "数字人文教育的主要目标是什么？",
      options: ["仅教授数字技术", "仅教授人文学科", "培养数字素养和人文素养", "培养编程能力"],
      correctAnswer: 2
    }
  },
  {
    id: 17,
    root: "数字人文伦理 (Digital Humanities Ethics)",
    origin: "理论研究",
    meaning: "研究数字人文中的伦理问题",
    description: "数字人文伦理是数字人文的重要理论研究领域，它研究数字人文实践中的伦理问题，例如数据隐私、知识产权、数字鸿沟、算法偏见等。数字人文伦理不仅可以指导数字人文实践的规范发展，还可以为数字时代的人文价值提供理论支撑。",
    examples: [
      {
        word: "数据隐私",
        meaning: "保护研究数据中的个人隐私",
        breakdown: { root: "数字人文伦理" },
        explanation: "在数字人文研究中，保护研究数据中的个人隐私，例如在使用社交媒体数据时匿名化处理。"
      },
      {
        word: "知识产权",
        meaning: "尊重和保护知识产权",
        breakdown: { root: "数字人文伦理" },
        explanation: "在数字人文研究中，尊重和保护知识产权，例如正确引用数字资源、获得使用许可等。"
      },
      {
        word: "数字鸿沟",
        meaning: "关注数字技术的不平等访问",
        breakdown: { root: "数字人文伦理" },
        explanation: "关注数字技术的不平等访问，努力缩小数字鸿沟，例如为弱势群体提供数字人文资源和培训。"
      }
    ],
    quiz: {
      question: "下列哪项属于数字人文伦理的关注范围？",
      options: ["数据隐私", "编程技巧", "硬件维护", "网络安全"],
      correctAnswer: 0
    }
  },
  {
    id: 18,
    root: "数字人文基础设施 (Digital Humanities Infrastructure)",
    origin: "技术支持",
    meaning: "支持数字人文研究的技术基础设施",
    description: "数字人文基础设施是数字人文研究的重要技术支持，它包括数字人文平台、数据库、存储系统、计算资源等。这些基础设施不仅可以为数字人文研究提供技术支持，还可以促进数字人文资源的共享和协作。",
    examples: [
      {
        word: "数字人文平台",
        meaning: "支持数字人文研究的在线平台",
        breakdown: { root: "数字人文基础设施" },
        explanation: "例如数字人文中心的网站、在线协作平台等，用于分享资源、展示项目和促进协作。"
      },
      {
        word: "数字人文数据库",
        meaning: "存储和管理数字人文数据的数据库",
        breakdown: { root: "数字人文基础设施" },
        explanation: "例如文本语料库、历史数据库、艺术图像数据库等，为数字人文研究提供数据支持。"
      },
      {
        word: "计算资源",
        meaning: "支持数字人文研究的计算资源",
        breakdown: { root: "数字人文基础设施" },
        explanation: "例如高性能计算集群、云服务等，用于处理大规模数字人文数据和复杂计算。"
      }
    ],
    quiz: {
      question: "数字人文基础设施的主要作用是什么？",
      options: ["提供技术支持", "仅存储数据", "仅提供资金", "仅培训人员"],
      correctAnswer: 0
    }
  },
  {
    id: 19,
    root: "数字人文协作 (Digital Humanities Collaboration)",
    origin: "实践模式",
    meaning: "跨学科、跨机构的数字人文合作",
    description: "数字人文协作是数字人文的重要实践模式，它涉及跨学科、跨机构的合作，例如人文学者与计算机科学家、图书馆员、博物馆专业人员等的合作。数字人文协作不仅可以整合不同领域的专业知识，还可以促进资源共享和创新。",
    examples: [
      {
        word: "跨学科团队",
        meaning: "由不同学科专家组成的团队",
        breakdown: { root: "数字人文协作" },
        explanation: "例如由文学学者、计算机科学家、图书馆员组成的团队，共同开展数字人文项目。"
      },
      {
        word: "跨机构合作",
        meaning: "不同机构之间的合作",
        breakdown: { root: "数字人文协作" },
        explanation: "例如大学、图书馆、博物馆之间的合作，共享资源和专业知识。"
      },
      {
        word: "国际合作",
        meaning: "不同国家和地区之间的合作",
        breakdown: { root: "数字人文协作" },
        explanation: "例如不同国家的数字人文中心之间的合作，共同开展国际数字人文项目。"
      }
    ],
    quiz: {
      question: "数字人文协作的主要特点是什么？",
      options: ["仅在单一学科内合作", "跨学科、跨机构合作", "仅在同一机构内合作", "仅在同一国家内合作"],
      correctAnswer: 1
    }
  },
  {
    id: 20,
    root: "数字人文未来 (Digital Humanities Future)",
    origin: "未来展望",
    meaning: "数字人文的发展趋势和前景",
    description: "数字人文未来是数字人文的重要研究领域，它关注数字人文的发展趋势和前景，例如人工智能、虚拟现实、区块链等新兴技术对数字人文的影响，以及数字人文在未来社会中的角色和价值。数字人文未来研究不仅可以预测数字人文的发展方向，还可以为数字人文的可持续发展提供理论指导。",
    examples: [
      {
        word: "人工智能与数字人文",
        meaning: "人工智能技术在数字人文中的应用",
        breakdown: { root: "数字人文未来" },
        explanation: "例如利用机器学习技术分析文学作品、生成数字叙事、辅助人文研究等。"
      },
      {
        word: "虚拟现实与数字人文",
        meaning: "虚拟现实技术在数字人文中的应用",
        breakdown: { root: "数字人文未来" },
        explanation: "例如创建虚拟博物馆、虚拟考古遗址、虚拟历史场景等，提供沉浸式的人文体验。"
      },
      {
        word: "区块链与数字人文",
        meaning: "区块链技术在数字人文中的应用",
        breakdown: { root: "数字人文未来" },
        explanation: "例如利用区块链技术保护数字人文资源的知识产权、建立去中心化的数字人文数据库等。"
      }
    ],
    quiz: {
      question: "下列哪项技术可能对数字人文的未来发展产生重要影响？",
      options: ["人工智能", "传统印刷技术", "手写记录", "口头传承"],
      correctAnswer: 0
    }
  }
];
