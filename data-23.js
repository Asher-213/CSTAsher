// ============================================
// IELTS Writing Dictation Data - 雅思写作听写数据
// Topic: Education & Technology
// Band: 8-9
// ============================================
// 格式说明：
//   ieltsArticle 是一个数组，包含一篇或多篇文章
//   每篇文章包含：
//     - title: 文章英文标题
//     - titleCN: 文章中文标题
//     - band: 雅思分数等级
//     - topic: 话题分类
//     - sentences: 句子数组，每句含 en(英文) 和 cn(中文)
//     - wordMeanings: 重点单词释义 { "word": "词性. 中文释义" }
//
// 👇👇👇 在此处插入你自己的文章 👇👇👇
// 你可以复制上面的格式，添加新的文章到 ieltsArticle 数组中
// 👆👆👆 在此处插入你自己的文章 👆👆👆

var ieltsArticle = [
  {
    id: 1,
    title: "The Impact of Technology on Education",
    titleCN: "科技对教育的影响",
    band: "Band 8.5",
    topic: "Education & Technology",
    sentences: [
      {
        en: "Technology has fundamentally transformed the landscape of education in the 21st century.",
        cn: "科技已经从根本上改变了21世纪教育的面貌。"
      },
      {
        en: "From online learning platforms to artificial intelligence tutors, the traditional classroom model is being reshaped at an unprecedented pace.",
        cn: "从在线学习平台到人工智能导师，传统课堂模式正以前所未有的速度被重塑。"
      },
      {
        en: "Proponents of educational technology argue that it democratizes access to knowledge, enabling students from remote areas to benefit from world-class resources.",
        cn: "教育技术的支持者认为，它使获取知识的途径民主化，使偏远地区的学生也能受益于世界一流的资源。"
      },
      {
        en: "Furthermore, adaptive learning algorithms can tailor educational content to individual needs, thereby enhancing the efficiency of knowledge acquisition.",
        cn: "此外，自适应学习算法可以根据个人需求定制教育内容，从而提高知识获取的效率。"
      },
      {
        en: "However, critics contend that excessive reliance on technology may undermine the development of critical thinking and interpersonal skills.",
        cn: "然而，批评者认为，过度依赖科技可能会削弱批判性思维和人际交往能力的发展。"
      },
      {
        en: "The absence of face-to-face interaction in digital learning environments could potentially lead to social isolation and diminished emotional intelligence.",
        cn: "数字学习环境中面对面互动的缺失可能会导致社交孤立和情商下降。"
      },
      {
        en: "Moreover, the digital divide remains a pressing concern, as disadvantaged communities often lack the infrastructure necessary to participate fully in technology-driven education.",
        cn: "此外，数字鸿沟仍然是一个紧迫的问题，因为弱势群体往往缺乏充分参与技术驱动教育所需的基础设施。"
      },
      {
        en: "In my view, the optimal approach lies in striking a delicate balance between technological innovation and humanistic pedagogy.",
        cn: "在我看来，最佳方法在于在技术创新和人文教学法之间取得微妙的平衡。"
      },
      {
        en: "Schools should integrate technology as a complementary tool rather than a wholesale replacement for traditional teaching methods.",
        cn: "学校应将科技作为补充工具整合，而不是完全取代传统教学方法。"
      },
      {
        en: "Only through such a balanced approach can we ensure that the benefits of educational technology are realized without sacrificing the holistic development of learners.",
        cn: "只有通过这种平衡的方法，我们才能确保在不牺牲学习者全面发展的情况下实现教育技术的益处。"
      }
    ],
    wordMeanings: {
      "fundamentally": "adv. 根本上",
      "transformed": "v. 改变了",
      "landscape": "n. 面貌，格局",
      "platforms": "n. 平台",
      "artificial": "adj. 人工的",
      "intelligence": "n. 智能，智力",
      "tutors": "n. 导师",
      "unprecedented": "adj. 前所未有的",
      "proponents": "n. 支持者",
      "democratizes": "v. 使民主化",
      "remote": "adj. 偏远的",
      "adaptive": "adj. 自适应的",
      "algorithms": "n. 算法",
      "tailor": "v. 定制",
      "acquisition": "n. 获取",
      "critics": "n. 批评者",
      "contend": "v. 主张，认为",
      "excessive": "adj. 过度的",
      "reliance": "n. 依赖",
      "undermine": "v. 削弱",
      "critical": "adj. 批判性的",
      "interpersonal": "adj. 人际的",
      "isolation": "n. 孤立",
      "diminished": "adj. 减弱的",
      "emotional": "adj. 情感的",
      "divide": "n. 鸿沟，差距",
      "pressing": "adj. 紧迫的",
      "disadvantaged": "adj. 弱势的",
      "infrastructure": "n. 基础设施",
      "optimal": "adj. 最佳的",
      "striking": "v. 取得（平衡）",
      "delicate": "adj. 微妙的",
      "humanistic": "adj. 人文的",
      "pedagogy": "n. 教学法",
      "complementary": "adj. 互补的",
      "wholesale": "adj. 彻底的，全面的",
      "holistic": "adj. 全面的"
    }
  },
  {
    id: 2,
    title: "The Role of Government in Environmental Protection",
    titleCN: "政府在环境保护中的角色",
    band: "Band 9",
    topic: "Environment & Government",
    sentences: [
      {
        en: "Environmental degradation has emerged as one of the most formidable challenges confronting humanity in the contemporary era.",
        cn: "环境恶化已成为当代人类面临的最严峻挑战之一。"
      },
      {
        en: "While individual actions undoubtedly contribute to environmental conservation, it is my firm conviction that governments must assume the primary responsibility for safeguarding our planet.",
        cn: "虽然个人行动无疑有助于环境保护，但我坚信政府必须承担保护我们星球的首要责任。"
      },
      {
        en: "First and foremost, governments possess the legislative authority to enact and enforce environmental regulations that are binding on all sectors of society.",
        cn: "首先，政府拥有立法权，可以制定和执行对社会所有部门具有约束力的环境法规。"
      },
      {
        en: "For instance, the implementation of carbon pricing mechanisms has proven effective in curbing greenhouse gas emissions in numerous countries.",
        cn: "例如，碳定价机制的实施已被证明在许多国家有效遏制了温室气体排放。"
      },
      {
        en: "Secondly, governments are uniquely positioned to mobilize financial resources on a scale commensurate with the magnitude of environmental challenges.",
        cn: "其次，政府独特地能够动员与环境挑战规模相称的财政资源。"
      },
      {
        en: "Subsidies for renewable energy, investment in green infrastructure, and funding for environmental research all require the fiscal capacity that only sovereign states can provide.",
        cn: "可再生能源补贴、绿色基础设施投资和环境研究资金都需要只有主权国家才能提供的财政能力。"
      },
      {
        en: "Thirdly, international environmental issues such as climate change and biodiversity loss necessitate coordinated multilateral action, which can only be orchestrated through diplomatic channels by national governments.",
        cn: "第三，气候变化和生物多样性丧失等国际环境问题需要协调的多边行动，这只能由各国政府通过外交渠道来组织。"
      },
      {
        en: "The Paris Agreement stands as a testament to what can be achieved when governments commit to collective action on environmental issues.",
        cn: "《巴黎协定》证明了当各国政府致力于环境问题的集体行动时可以取得的成就。"
      },
      {
        en: "Nevertheless, this is not to diminish the importance of individual contributions; rather, personal environmental stewardship should be viewed as complementary to governmental initiatives.",
        cn: "然而，这并不是要贬低个人贡献的重要性；相反，个人环境管理应被视为政府倡议的补充。"
      },
      {
        en: "In conclusion, while every citizen has a moral obligation to protect the environment, the scale and complexity of ecological crises demand that governments take the lead in formulating and implementing comprehensive environmental strategies.",
        cn: "总之，虽然每个公民都有保护环境的道德义务，但生态危机的规模和复杂性要求政府在制定和实施全面环境战略方面发挥主导作用。"
      }
    ],
    wordMeanings: {
      "degradation": "n. 恶化",
      "emerged": "v. 出现",
      "formidable": "adj. 严峻的",
      "confronting": "v. 面临",
      "contemporary": "adj. 当代的",
      "conservation": "n. 保护",
      "conviction": "n. 信念",
      "safeguarding": "v. 保护",
      "legislative": "adj. 立法的",
      "enact": "v. 制定",
      "enforce": "v. 执行",
      "binding": "adj. 有约束力的",
      "implementation": "n. 实施",
      "carbon": "n. 碳",
      "mechanisms": "n. 机制",
      "curbing": "v. 遏制",
      "emissions": "n. 排放",
      "mobilize": "v. 动员",
      "commensurate": "adj. 相称的",
      "magnitude": "n. 规模",
      "subsidies": "n. 补贴",
      "renewable": "adj. 可再生的",
      "fiscal": "adj. 财政的",
      "sovereign": "adj. 主权的",
      "biodiversity": "n. 生物多样性",
      "necessitate": "v. 需要",
      "multilateral": "adj. 多边的",
      "orchestrated": "v. 组织，策划",
      "diplomatic": "adj. 外交的",
      "testament": "n. 证明",
      "collective": "adj. 集体的",
      "diminish": "v. 贬低，减少",
      "stewardship": "n. 管理",
      "complementary": "adj. 互补的",
      "obligation": "n. 义务",
      "ecological": "adj. 生态的",
      "formulating": "v. 制定",
      "comprehensive": "adj. 全面的",
      "strategies": "n. 战略，策略"
    }
  }
];
