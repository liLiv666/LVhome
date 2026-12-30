// All site copy lives here. Every visible string is { en, zh }. Text is in Livy's own voice ("I").
// Source: her curatorial brief 《梦蝶之后：一艘驶向自我的花船》 and her CV (Nov 2026).
// Anything marked TODO is a draft or a gap waiting for Livy.

export const SITE = {
  owner: 'Livy',
  title: { en: 'After the Butterfly Dream', zh: '梦蝶之后' },
  subtitle: { en: 'A Boat Toward Becoming Livy', zh: '一艘驶向自我的花船' },
  kicker: { en: "Livy's island archive", zh: 'Livy 的星岛档案' },
  tagline: {
    en: 'This is not a portfolio of what I have done. It is a voyage through the places, choices and identities that have made me.',
    zh: '这不是一份履历，而是一场关于“我如何成为我”的航行。',
  },
  chris: 'https://lizhuojin.com',
};

export const PROFILE = {
  name: { en: 'Qiyuan (Livy) Li', zh: 'Livy · Qiyuan Li' },
  // Assembled at runtime so the address is not sitting in the page for scrapers.
  emailParts: ['liqiyuanlivy', 'outlook.com'],
  // TODO: LinkedIn URL (the CV has the word but no link).
  linkedin: '',
};

// The boat ticket on the opening screen.
export const TICKET = {
  vessel: { en: 'Vessel · The Livy', zh: '船名 · Livy 号' },
  route: { en: 'Route · From Memory to Becoming', zh: '航线 · 从记忆到成为' },
  destination: { en: 'Destination · Identity', zh: '目的地 · 自我' },
};

export const UI = {
  board: { en: 'Follow the Butterfly', zh: '跟随蝴蝶登船' },
  direct: { en: 'Explore the islands', zh: '直接探索星岛' },
  pickLook: { en: 'Who is boarding?', zh: '谁来登船？' },
  skip: { en: 'Skip', zh: '跳过' },
  outside: { en: 'Step outside', zh: '出船看看' },
  inside: { en: 'Go back in', zh: '回到船里' },
  ride: { en: 'Take the boat again', zh: '再坐一次船' },
  lang: { en: '中文', zh: 'EN' },
  sound: { en: 'Sound', zh: '声音' },
  chris: { en: 'Visit Chris', zh: '去 Chris 家' },
  cv: { en: 'Profile', zh: '职业档案' },
  close: { en: 'Close', zh: '关闭' },
  up: { en: 'Upstairs', zh: '上楼' },
  down: { en: 'Downstairs', zh: '下楼' },
  hint: { en: 'Click the floor to walk · click things to look closer · follow the butterfly upstairs', zh: '点地板走路 · 点物件看详情 · 跟着蝴蝶上楼' },
  hintTouch: { en: 'Tap the floor to walk · tap things · follow the butterfly', zh: '点地板走路 · 点物件 · 跟着蝴蝶' },
  hintOutside: { en: 'Drag to circle the boat · click a deck to go in', zh: '拖动绕船一圈 · 点任意一层进去' },
  followUp: { en: 'The stairs are lit. Follow the butterfly up.', zh: '楼梯亮了，跟着蝴蝶上楼。' },
  followButterfly: { en: 'Follow the butterfly', zh: '跟随蝴蝶登船' },
  followFlight: { en: 'Follow the butterfly to the flight cabin', zh: '跟着蝴蝶去飞行舱' },
  followMaker: { en: 'Next: my wardrobe and dress form', zh: '下一站：我的衣柜与人台' },
  followStairs: { en: 'Follow the butterfly to the stairs', zh: '跟着蝴蝶去楼梯' },
  arriveFlight: { en: 'First stop: the flight cabin — my CV.', zh: '第一站：飞行舱，查看我的履历。' },
  arriveMaker: { en: 'Next stop: the wardrobe and dress form — my interests.', zh: '下一站：衣柜与人台，看看我的兴趣。' },
  takeControls: { en: 'Take the controls', zh: '握住方向盘' },
  flyAgain: { en: 'Fly the route again', zh: '再飞一次这段航线' },
  flightDemo: { en: 'The wheel turns; the route opens ahead.', zh: '方向盘转动，航线在前方展开。' },
  stairsUp: { en: 'Stairs up', zh: '上楼的楼梯' },
  topDeck: { en: 'This is the top. Use the deck map to go anywhere.', zh: '已经到顶了，可以用右边的楼层图去任意一层。' },
  experience: { en: 'Experience', zh: '经历' },
  summary: { en: 'Professional summary', zh: '简历版' },
  email: { en: 'Email me', zh: '给我写信' },
  copy: { en: 'Copy', zh: '复制' },
  copied: { en: 'Copied', zh: '已复制' },
  returnTo: { en: 'Return to any deck', zh: '回到任意一层' },
  viewCv: { en: 'View my profile', zh: '查看我的职业档案' },
  contact: { en: 'Contact Livy', zh: '联系 Livy' },
  soon: { en: 'Coming soon', zh: '即将展出' },
};

export const GARDEN = {
  title: { en: 'Plant something of your own', zh: '种下一颗属于你的种子' },
  intro: {
    en: 'Choose a seed, then tend it with water and feed. Your garden stays on this device.',
    zh: '选一颗种子，再用浇水和施肥照料它。花圃会保存在这台设备上。',
  },
  empty: { en: 'My planter is waiting for its first seed.', zh: '我的花盆还在等第一颗种子。' },
  choose: { en: 'Choose a seed', zh: '选择种子' },
  water: { en: 'Water', zh: '浇水' },
  feed: { en: 'Fertilise', zh: '施肥' },
  watered: { en: 'Watered', zh: '浇水' },
  fed: { en: 'Fed', zh: '施肥' },
  growing: { en: 'Water once for a sprout; keep tending it to see it bloom.', zh: '浇一次水会发芽，继续照料，花朵就会开放。' },
  replace: { en: 'Choosing another seed replaces this plant and starts it over.', zh: '重新选种会替换现在的植物，并从头开始生长。' },
  saveError: { en: 'This browser could not save the garden. You can keep tending it during this visit.', zh: '浏览器无法保存花圃；本次访问期间仍可以继续照料。' },
  stages: [
    { en: 'Seed', zh: '种子' },
    { en: 'Sprout', zh: '新芽' },
    { en: 'Leaves', zh: '枝叶' },
    { en: 'In bloom', zh: '开花' },
  ],
};

export const GARDEN_SEEDS = [
  {
    id: 'jasmine',
    name: { en: 'Jasmine', zh: '茉莉' },
    note: { en: 'Small white flowers, softly scented.', zh: '白色小花，清香淡淡。' },
  },
  {
    id: 'kapok',
    name: { en: 'Kapok', zh: '木棉' },
    note: { en: 'A bright red-orange bloom from Guangzhou.', zh: '一朵来自广州的橙红色木棉。' },
  },
  {
    id: 'orchid',
    name: { en: 'Butterfly orchid', zh: '蝴蝶兰' },
    note: { en: 'A little echo of the butterfly that brought you here.', zh: '像一只停在枝头的蝴蝶。' },
  },
];

// Lines shown while the little boat crosses to the flower boat; `at` is seconds into the ride.
export const RIDE = [
  { at: 0.8, text: { en: 'Calm water tonight. Keep your ticket.', zh: '今晚水很静，船票拿好。' } },
  { at: 5.5, text: { en: 'A butterfly is flying ahead of us —', zh: '前面有一只蝴蝶在飞——' } },
  { at: 10.5, text: { en: 'There she is: the flower boat.', zh: '花船到了。' } },
];

// One entry per deck, bottom to top. `butterfly` is how the butterfly looks on that deck.
export const DECKS = [
  {
    id: 'cities',
    no: 'Deck 01',
    name: { en: 'Cities and Growth', zh: '城市与成长' },
    place: { en: 'Guangzhou · Oxford · Hong Kong · Philadelphia', zh: '广州 · 牛津 · 香港 · 费城' },
    years: '2013–2026',
    question: { en: 'Four cities, one changing point of view.', zh: '四座城市，一种不断变化的视角。' },
    intro: {
      en: 'An open gallery around the courtyard: Guangzhou, Oxford, Hong Kong and Philadelphia meet on one floor.',
      zh: '围绕天井展开的城市展厅：广州、牛津、香港和费城在同一层相遇。',
    },
    butterfly: 'ink',
  },
  {
    id: 'career',
    no: 'Deck 02',
    name: { en: 'Routes and Making', zh: '航线与创作' },
    place: { en: 'Flight room · Fashion studio', zh: '飞行舱 · 服装工作室' },
    years: '2023–2026',
    question: { en: 'The work I do, and the things I make.', zh: '我做过的事，也有我亲手创造的东西。' },
    intro: {
      en: 'A shared floor with two clear stops: first the flight cabin and my CV, then the wardrobe and the work that lets me play.',
      zh: '这一层有两个清晰的停靠点：先到飞行舱看我的履历，再去衣柜和人台看看我的兴趣。',
    },
    butterfly: 'digital',
  },
  {
    id: 'mirror',
    no: 'Roof',
    name: { en: 'The Water Mirror', zh: '水镜台' },
    place: { en: 'An unfinished identity', zh: '未完成的身份' },
    years: '',
    question: { en: 'Where the butterfly flies out.', zh: '蝴蝶从这里飞出去。' },
    intro: {
      en: 'Open sky, still water, low flowers. From here you can look back down at every deck.',
      zh: '开阔的天空、静止的水面、低矮的花。从这里可以回望整艘船的每一层。',
    },
    butterfly: 'light',
  },
];

// What each object on the boat opens. Body blocks: { p }, { h }, { list }, { quote }, { meta }.
// The id matches `id` on the object in decks.js.
export const PANELS = {
  // --- Deck 01 · Guangzhou -----------------------------------------------------------------
  'gz-window': {
    "title": {
      "zh": "好奇心有了形状",
      "en": "When curiosity took shape"
    },
    "body": [
      {
        "meta": {
          "zh": "广州市南武中学 · 初中 · 2013–2016",
          "en": "Guangzhou Nanwu Middle School · 2013–2016"
        }
      },
      {
        "p": {
          "zh": "2013 年到 2016 年，我在广州市南武中学读初中。那几年，我对世界的好奇渐渐有了具体的形状。读历史时，我会想，过去的选择怎样影响今天的政治？学科学时，我又好奇，人们如何从观察中找到规律，再用数学把它们写下来？",
          "en": "At Nanwu, my curiosity about the world began to take the shape of specific questions. Reading history, I wondered how past decisions shaped the politics of the present. In science, I wanted to know how people found patterns in what they observed and put those patterns into mathematics."
        }
      },
      {
        "p": {
          "zh": "我也开始对宗教感兴趣，想知道不同的人如何理解生命、安放信念。与此同时，我发现自己很享受创作。有些想法还说不清楚，换成颜色、线条和形状，反而能让人看见。艺术就这样成了我表达自己的一种方式。",
          "en": "I was also drawn to religion and the different ways people made sense of life through faith. At the same time, I discovered how much I loved making things. Colour, line and form could bring an idea into focus before I had the words for it. Art became a language of my own."
        }
      }
    ]
  },
  'gz-desk': {
    kicker: { en: 'Deck 01 · Guangzhou', zh: '第一层 · 广州' },
    title: { en: 'What makes a great business?', zh: '从喜欢一个品牌，到看懂一家企业' },
    body: [
      { meta: { en: 'Guangzhou Nanwu Middle School · 2013–2016', zh: '广州南武中学 · 2013–2016' } },
      { p: { en: 'Growing up, I loved discovering brands that not everyone knew about. Years later, I would see some of those same brands opening stores everywhere. It made me curious: what was it about these businesses that drew me in before they became widely popular? Was it simply personal taste, or was there something more fundamental at their business?', zh: '小时候，我特别喜欢发掘那些还没多少人知道的品牌。几年后，我发现其中一些品牌已经把店开到了大街小巷。我很好奇，在它们走红之前，究竟是什么吸引了我？只是恰好合我的口味，还是这些企业本身就有某种更深层的吸引力？' } },
      { p: { en: 'That curiosity gradually evolved into a bigger question: how do you distinguish a good product from a great business, and a great business from a worthwhile investment?', zh: '这份好奇渐渐变成了一个更大的问题：从一件好产品，到一家好企业，再到一笔值得做的投资，每一步该如何判断？' } },
    ],
  },
  'gz-landmark': {
    kicker: { en: 'Deck 01 · Guangzhou', zh: '第一层 · 广州' },
    title: { en: 'Canton Tower', zh: '广州塔' },
    body: [
      { p: { en: 'The tower rises above the city I first called home. I remember Guangzhou through its rain, its banyan trees, and the glow of this familiar skyline.', zh: '广州塔从我最初称作家的城市里升起。雨水、榕树，还有这道熟悉的天际线，一起留在我的广州记忆里。' } },
    ],
  },
  'atrium': {
    kicker: { en: 'The courtyard', zh: '中央天井' },
    title: { en: 'Zhuangzi dreamed he was a butterfly', zh: '庄周梦蝶' },
    body: [
      { p: { en: 'Zhuangzi dreamed he was a butterfly, and woke unsure whether he was a man who had dreamed of being a butterfly, or a butterfly now dreaming of being a man.', zh: '庄周梦见自己变成了蝴蝶，醒来以后，不知道是庄周梦见了蝴蝶，还是蝴蝶梦见了庄周。' } },
      { p: { en: 'I have kept changing between cities, schools and identities. So which one is really me? Am I myself, or a dream made of all of these?', zh: '我一直在不同的城市、学校和身份之间变化。那么哪一个才是真正的我？我是我自己，还是由这些经历共同构成的一个梦？' } },
      { p: { en: 'This courtyard runs through the whole boat. Plants hang down it, water sits at the bottom, and from every deck you can see where you are.', zh: '这个天井贯穿整艘船。植物从上面垂下来，最底下是水，从每一层都能看到自己在哪里。' } },
    ],
  },

  // --- Deck 02 · Oxford --------------------------------------------------------------------
  'ox-library': {
    "title": {
      "zh": "在牛津读中学",
      "en": "My school years in Oxford"
    },
    "body": [
      {
        "meta": {
          "zh": "Headington School · 英国牛津 · 2016–2021",
          "en": "Headington School · Oxford, UK · 2016–2021"
        }
      },
      {
        "p": {
          "zh": "我离开广州，来到英国牛津的 Headington School 寄宿，在这里完成了 GCSE 和 A-Level 课程。记忆里的牛津，有雨天的长廊，也有图书馆里一排排深色的木书架。",
          "en": "I left Guangzhou to board at Headington School in Oxford, where I completed my GCSEs and A-levels. I remember long corridors on rainy days and rows of dark wooden shelves in the library."
        }
      },
      {
        "p": {
          "zh": "在两种文化之间生活，我开始留意人们表达自己的不同方式。一件衣服的剪裁、一段音乐的节奏，都能让人看见一点个性。",
          "en": "Living between two cultures made me more attentive to how people express themselves, from the cut of a jacket to the rhythm of a song."
        }
      }
    ]
  },
  'ox-band': {
    "title": {
      "zh": "课后的爵士乐",
      "en": "Jazz after class"
    },
    "body": [
      {
        "p": {
          "zh": "中学时，放学后我喜欢弹贝斯和吉他，最常弹的是爵士乐。弹贝斯时，我喜欢跟着鼓点找律动。换到吉他上，同一段音乐又多了和弦与旋律的变化。",
          "en": "At secondary school, I spent much of my free time playing bass and guitar. Jazz was the style I returned to most often. On bass, I listened for the groove in the drums. On guitar, I heard the same music through its chords and melodies."
        }
      }
    ]
  },
  'ox-irise': {
    "title": {
      "zh": "校园义卖的一天",
      "en": "A campus fundraiser"
    },
    "body": [
      {
        "meta": {
          "zh": "Irise International · 学生大使 · 2019.03–2020.01",
          "en": "Irise International · Student Ambassador · Mar 2019 – Jan 2020"
        }
      },
      {
        "p": {
          "zh": "这场校园义卖从一批手工饰品开始。作为 Irise International 的学生大使，我制定了筹款计划，和项目负责人协调由非洲女性制作的饰品，让饰品供应与筹款计划相配合。",
          "en": "Our campus fundraiser began with handmade accessories. As a student ambassador for Irise International, I planned the fundraiser and worked with project representatives to source pieces made by women in Africa."
        }
      },
      {
        "p": {
          "zh": "我设计宣传材料，向同学们介绍饰品背后的故事和善款的用途。最终，我们筹得 560 英镑，超过了原定目标，支持女性经济自主和经期健康教育。",
          "en": "I designed campaign materials and spoke to fellow students about the makers and the purpose of the fundraiser. We raised £560, exceeding our target and supporting women’s economic empowerment and menstrual health education."
        }
      }
    ]
  },
  'ox-shop': {
    "title": {
      "zh": "从服装草图到淘宝店",
      "en": "From sketches to a Taobao store"
    },
    "body": [
      {
        "meta": {
          "zh": "Lost in Odor · 服装品牌联合创始人 · 2020.08–2023.03",
          "en": "Lost in Odor · Co-founder · Aug 2020 – Mar 2023"
        }
      },
      {
        "p": {
          "zh": "还在牛津读书时，我和合伙人创立了服装品牌 Lost in Odor，在淘宝上直接面向顾客销售。以前我设计衣服，先想的是自己喜欢什么。开店以后，我多了一个问题：谁会穿它，又会在什么场合穿？",
          "en": "While still at school in Oxford, I co-founded Lost in Odor, a clothing brand selling directly to customers on Taobao. I used to start a design by asking what I liked. Running a shop added another question. Who would wear it, and where?"
        }
      },
      {
        "p": {
          "zh": "我们一起开发产品、分配营销预算，也一起打理店铺的日常运营。我把顾客反馈和销售数据放在一起看，调整产品定位和面向不同客群的推广方式。品牌的线上关注者逐渐超过了 7,000 人。",
          "en": "My co-founder and I developed products, set marketing budgets and ran the shop together. I paired customer feedback with sales data to refine our positioning and tailor campaigns to different audiences. Our online following grew to over 7,000."
        }
      }
    ]
  },
  'ox-landmark': {
    kicker: { en: 'Deck 01 · Oxford', zh: '第一层 · 牛津' },
    title: { en: 'The Bodleian Libraries', zh: '牛津大学图书馆' },
    body: [
      { p: { en: 'In Oxford, old stone and quiet reading rooms became part of my everyday life. The Bodleian stands for the years I spent learning to make a home somewhere new.', zh: '在牛津，古老的石墙和安静的阅览室成了日常。博德利图书馆让我想起那些在新的地方慢慢安顿下来的日子。' } },
    ],
  },
  'ox-greenhouse': {
    kicker: { en: 'Deck 01 · Oxford', zh: '第一层 · 牛津' },
    title: { en: 'The greenhouse', zh: '温室' },
    body: [
      { p: { en: 'A Nanyang greenhouse inside an English school. Plants from somewhere warm, growing behind glass in a cold, wet place: that was how those years felt.', zh: '英式学校里的一间南洋温室。来自温暖地方的植物，在一个又冷又湿的地方、隔着玻璃生长：那几年就是这种感觉。' } },
      { p: { en: 'Leaving, adapting, remaking myself.', zh: '离开、适应、重新塑造自己。' } },
    ],
  },
  // --- Deck 01 · HKU -----------------------------------------------------------------------
  'hku-market': {
    kicker: { en: 'Deck 01 · Hong Kong · Market', zh: '第一层 · 香港 · 市场' },
    title: { en: 'Economics, marketing, finance', zh: '经济、市场、金融' },
    body: [
      { meta: { en: 'The University of Hong Kong · Bachelor of Economics · Sept 2021 – Jun 2025', zh: '香港大学 · 经济学学士 · 2021 年 9 月 – 2025 年 6 月' } },
      { p: { en: 'In Hong Kong I studied economics, with a minor in Marketing: how markets work, and how companies create value.', zh: '在香港，我读经济学，辅修市场营销：市场怎么运转，公司怎么创造价值。' } },
      { h: { en: 'Coursework', zh: '相关课程' } },
      { list: { en: ['Intermediate Macroeconomics', 'Intermediate Microeconomics', 'Corporate Finance', 'Portfolio Management'], zh: ['中级宏观经济学', '中级微观经济学', '公司金融', '投资组合管理'] } },
    ],
  },
  'hku-landmark': {
    "title": {
      "zh": "薄扶林",
      "en": "Pok Fu Lam"
    },
    "body": [
      {
        "p": {
          "zh": "在香港大学读书时，我慢慢熟悉了薄扶林。大学的红砖楼、山坡和街道，连在一起，成了我记忆里香港的样子。",
          "en": "During my years at the University of Hong Kong, I came to know Pok Fu Lam through its hillside streets and the red brick buildings of the campus."
        }
      }
    ]
  },
  'hku-image': {
    "title": {
      "zh": "蝶变 · 一场微型展览",
      "en": "Metamorphosis · A miniature exhibition"
    },
    "body": [
      {
        "meta": {
          "zh": "香港大学 · 艺术史辅修 · 艺术史与视觉研究",
          "en": "The University of Hong Kong · Art History minor · Visual studies"
        }
      },
      {
        "p": {
          "zh": "在港大辅修艺术史时，我开始留意一件作品怎样被观看。同一只蝴蝶，停在画框里和悬在观众眼前，会让人想到同一件事吗？",
          "en": "During my art history minor at HKU, I grew interested in the way we look at art. Would a butterfly in a frame make us think of the same things as one suspended right in front of us?"
        }
      },
      {
        "p": {
          "zh": "我曾以蝴蝶为主题做过策展，想谈生命的短暂，也想谈变化和转化。岛上的小展厅延续了这个想法。沿着三幅画看过去，最后一只蝴蝶飞出了画框。",
          "en": "I once developed a butterfly exhibition about the brevity of life and the possibility of transformation. This little gallery revisits that idea. Follow the three pictures and the last butterfly slips out of its frame."
        }
      }
    ]
  },
  'hk-edelman': {
    "title": {
      "zh": "把味道写进品牌故事",
      "en": "Telling stories through food"
    },
    "body": [
      {
        "meta": {
          "zh": "Edelman International · 餐饮组公关实习生 · 北京 · 2022.06–08",
          "en": "Edelman International · F&B PR Intern · Beijing · Jun – Aug 2022"
        }
      },
      {
        "p": {
          "zh": "在爱德曼餐饮组实习时，我深度参与了万豪国际的「Taste of Wonders」传播项目。从行业调研、内容创作，到与达人和消费者创作者（KOL、KOC）沟通合作，我也跟踪传播数据，协调团队内部的信息。",
          "en": "On Edelman’s food and beverage team, I played a key role in Marriott International’s “Taste of Wonders” campaign. I researched the industry, created content, coordinated with influencers and consumer creators, tracked campaign data and kept the team informed."
        }
      },
      {
        "p": {
          "zh": "我还为新奇士（Sunkist）的社交账号撰写内容，为「618」等重要促销节点构思创意。同样是介绍一种水果，日常分享和大促文案需要找到不同的语气。",
          "en": "I also wrote social content for Sunkist and developed ideas for major retail events including the 618 shopping festival. Talking about the same fruit demanded a different voice in an everyday post and a sales campaign."
        }
      }
    ]
  },
  'hk-green': {
    "title": {
      "zh": "一份会变化的内容日历",
      "en": "A social calendar in motion"
    },
    "body": [
      {
        "meta": {
          "zh": "Green Hospitality · 社交媒体实习生 · 香港 · 2022.01–04",
          "en": "Green Hospitality · Social Media Intern · Hong Kong · Jan – Apr 2022"
        }
      },
      {
        "p": {
          "zh": "在 Green Hospitality，我负责社交媒体内容日历和账号的日常运营。我追踪媒体趋势，按账号的语气写文案、设计配图，再根据受众反应调整选题和发布时间。",
          "en": "At Green Hospitality, I managed the social media calendar and day-to-day publishing. I followed media trends, wrote in the voice of each account and designed post visuals, adapting topics and timing to audience response."
        }
      },
      {
        "p": {
          "zh": "三个月内，Instagram 新增了 111 位关注者，LinkedIn 新增了 165 位。",
          "en": "Over three months, the accounts gained 111 followers on Instagram and 165 on LinkedIn."
        }
      }
    ]
  },
  'hku-table': {
    kicker: { en: 'Deck 01 · Where the rooms meet', zh: '第一层 · 两间屋的交汇处' },
    title: { en: 'The long table', zh: '中央长桌' },
    body: [
      { quote: { en: 'I became interested in both how value is created and how value is perceived.', zh: '我开始同时关心两件事：价值如何被创造，以及价值如何被看见。' } },
      { p: { en: 'This deck is where my identity took shape: someone who understands economics and business, and art and culture, at the same time.', zh: '这一层是我身份形成的中心：一个同时理解经济、商业、艺术和文化的我。' } },
    ],
  },

  // --- Deck 01 · Philadelphia ---------------------------------------------------------------
  'penn-desk': {
    kicker: { en: 'Deck 01 · Philadelphia · Research', zh: '第一层 · 费城 · 研究' },
    title: { en: 'University of Pennsylvania', zh: '宾夕法尼亚大学' },
    body: [
      { meta: { en: 'International Master of Public Administration · Philadelphia · Jun 2025 – Jun 2026', zh: '国际公共管理硕士 · 费城 · 2025 年 6 月 – 2026 年 6 月' } },
      { p: { en: 'At Penn my view widened from companies and markets to institutions, policy and whole social systems.', zh: '在宾大，我的视角从公司和市场，扩大到了制度、政策和整个社会系统。' } },
      { h: { en: 'Coursework', zh: '相关课程' } },
      { list: { en: ['Strategic Economic Analysis', 'Strategic Management', 'Quantitative Decision-Making'], zh: ['战略经济分析', '战略管理', '量化决策'] } },
    ],
  },
  'philly-landmark': {
    kicker: { en: 'Deck 01 · Philadelphia', zh: '第一层 · 费城' },
    title: { en: 'LOVE', zh: 'LOVE 雕塑' },
    body: [
      { p: { en: 'A bright red word in the middle of Philadelphia. I arrived here for public administration, and began to look beyond companies and markets toward the systems around them.', zh: '费城市中心那抹鲜红的 LOVE。来到这里读公共管理以后，我开始从公司和市场，望向它们周围更大的社会系统。' } },
    ],
  },
  'mirror-final': {
    kicker: { en: 'Roof · The Water Mirror', zh: '船顶 · 水镜台' },
    title: { en: 'An unfinished identity', zh: '未完成的身份' },
    body: [
      { quote: { en: 'I set out looking for a fixed identity. I leave with a constellation of places, disciplines and unfinished questions.', zh: '我从地球出发，是想找到一个固定的身份。离开时，我带走的是一片由地点、学科和未完成的问题组成的星座。' } },
      { final: true },
    ],
  },
  'mirror-ticket': {
    kicker: { en: 'Roof · The Water Mirror', zh: '船顶 · 水镜台' },
    title: { en: 'A blank ticket', zh: '一张空白船票' },
    body: [
      { p: { en: 'No route, no destination yet. The next part of the voyage is still to be written.', zh: '还没有航线，也还没有目的地。下一段航程还没写。' } },
      { final: true },
    ],
  },
};

// The Maker's Loft. Each piece of furniture opens one part of the design work.
// TODO: Livy's sketches, fabrics and finished pieces (images go in assets/art/).
export const LOFT = {
  'loft-drawers': {
    title: { en: 'Sketches', zh: '草图' },
    hint: { en: 'Pull open the drawers', zh: '拉开抽屉' },
    text: { en: 'My high-school fashion sketches live in these drawers.', zh: '高中时的服装设计草图，都放在这几个抽屉里。' },
    art: { style: 'ink', seed: 6 },
  },
  'loft-fabric': {
    title: { en: 'Fabric and inspiration', zh: '布料与灵感' },
    hint: { en: 'Touch the fabric', zh: '摸摸布料' },
    text: { en: 'The fabrics I chose, and where the ideas came from.', zh: '我选的布料，还有灵感从哪里来。' },
    art: { style: 'field', seed: 11, colors: ['#a3262a', '#efe3c8', '#2a2a2a'] },
  },
  'loft-mirror': {
    title: { en: 'Finished pieces', zh: '成品' },
    hint: { en: 'Look in the mirror', zh: '照照镜子' },
    text: { en: 'What the sketches became.', zh: '草图最后变成的样子。' },
    art: { style: 'dawn', seed: 8 },
  },
  'loft-rack': {
    title: { en: 'My interests: fashion and making', zh: '我的兴趣：服装与创作' },
    hint: { en: 'Meet the dress form', zh: '看看衣架与人台' },
    text: {
      en: 'I like using clothing, fabric and shape to explore identity and self-expression. This is the playful side of me, gathered around the dress form.',
      zh: '我喜欢用服装、面料和轮廓去探索身份与表达。衣柜和人台旁边，放着我更自在、爱动手的一面。',
    },
    art: { style: 'moon', seed: 4 },
  },
};

// The Flight Room console: one heading per part of my working life.
export const CAREER = [
  {
    dir: { en: 'North', zh: '北' },
    org: { en: 'Financial Street Securities', zh: '金融街证券' },
    role: { en: 'Investment Research Intern, Asset Management Division', zh: '资产管理部 · 投资研究实习生' },
    place: { en: 'Beijing', zh: '北京' },
    map: [66, 27],
    period: 'Dec 2025 – Jan 2026',
    memory: { en: 'Beijing: portfolios and sector weights', zh: '北京：投资组合与行业权重' },
    story: {
      en: 'In Beijing I sat with an asset management team and watched an equity portfolio week by week: which sectors were winning, where the drawdowns were, which earnings were coming. My job was to turn all of that into something a senior investor could read in a few minutes and decide on.',
      zh: '在北京，我跟着资产管理团队，一周一周地盯一个股票组合：哪些行业在跑赢，回撤在哪里，接下来有哪些业绩催化剂。我的工作是把这些整理成资深投资人几分钟就能看完、能拿来做决定的东西。',
    },
    bullets: {
      en: [
        'Monitored equity portfolio performance across technology, consumer, industrials and financials, tracking benchmark returns, sector allocation, drawdowns and earnings catalysts for weekly portfolio reviews.',
        'Ran relative-value analysis on listed holdings using valuation multiples, earnings revisions, margin trends and peer benchmarking, identifying 12% upside across outperforming sectors for tactical allocation views.',
        'Built portfolio exposure summaries by sector, market cap and theme, analysing concentration risk, factor sensitivity and benchmark deviation; improved risk-return review efficiency by 25%.',
        'Prepared investment committee materials on equity allocation, turning fundamentals, valuation signals, catalysts and downside scenarios into concise recommendations.',
      ],
      zh: [
        '跟踪科技、消费、工业和金融板块的股票组合表现，监测基准收益、行业配置、回撤和业绩催化剂，支持每周组合复盘。',
        '用估值倍数、盈利预测调整、利润率趋势和同业对比，对持仓做相对价值分析，在跑赢的板块中找到 12% 的上行空间，支持战术配置观点。',
        '按行业、市值和投资主题做组合敞口汇总，分析集中度风险、因子敏感度和基准偏离，使风险收益复盘效率提升 25%。',
        '为投委会准备股票配置材料，把基本面、估值信号、催化剂和下行情景整理成简明的建议。',
      ],
    },
  },
  {
    dir: { en: 'West', zh: '西' },
    org: { en: 'GF Securities', zh: '广发证券' },
    role: { en: 'Equity Research Intern, Machinery Group', zh: '机械组 · 行业研究实习生' },
    place: { en: 'Shanghai', zh: '上海' },
    map: [73, 42],
    period: 'Jan 2024 – Apr 2024',
    memory: { en: 'Shanghai: energy research and oil data', zh: '上海：能源研究与油气数据' },
    story: {
      en: 'In Shanghai I followed US shale oil from a long way off: rigs, drilled-but-uncompleted wells, production guidance, how productive each well was. Out of the numbers came a view that supply was tighter than it looked.',
      zh: '在上海，我隔着很远去看美国页岩油：钻机数量、已钻未完井、产量指引、单井产能。从这些数字里，我得出了供给比看上去更紧的判断。',
    },
    bullets: {
      en: [
        'Assessed US shale oil supply by tracking drilling activity, DUC inventory, production guidance and well productivity, identifying structural tightness that supported 5% upside in earnings visibility.',
        'Benchmarked listed shale producers on production growth, lifting cost, reserve life, leverage and free-cash-flow yield to identify outperformers for sector allocation.',
        'Built research summaries on oilfield services and shale operators, analysing the capex cycle, rig demand, margin expansion and commodity price sensitivity; improved portfolio review efficiency by 20%.',
        'Developed sector outlook materials on shale oil covering supply-demand, crude price scenarios, cost inflation and downside risks for energy allocation decisions.',
      ],
      zh: [
        '跟踪钻井活动、DUC 库存、产量指引和单井产能，评估美国页岩油供给，发现结构性偏紧，支撑盈利可见度 5% 的上行空间。',
        '从产量增速、开采成本、储量寿命、杠杆和自由现金流收益率等维度对比上市页岩油公司，筛选跑赢标的，支持行业配置。',
        '撰写油服和页岩油公司研究摘要，分析资本开支周期、钻机需求、利润率扩张和大宗价格敏感度，使组合复盘效率提升 20%。',
        '制作页岩油行业展望材料，涵盖供需、油价情景、成本通胀和下行风险，支持能源板块配置决策。',
      ],
    },
  },
  {
    dir: { en: 'South', zh: '南' },
    org: { en: 'Deloitte', zh: '德勤' },
    role: { en: 'Strategy Consulting Intern', zh: '战略咨询实习生' },
    place: { en: 'Beijing', zh: '北京' },
    map: [66, 27],
    period: 'Jun 2023 – Sept 2023',
    memory: { en: 'Beijing: policy and strategy', zh: '北京：政策与战略研究' },
    story: {
      en: 'At Deloitte two of my worlds met. I read more than two hundred papers and reports on intangible cultural heritage, looking at how culture becomes a business, and I read national policy to see where the money and attention were going.',
      zh: '在德勤，我的两个世界碰到了一起。我读了两百多篇关于非物质文化遗产的论文和报告，看文化怎样变成生意；也读国家政策，看资金和注意力在往哪里去。',
    },
    bullets: {
      en: [
        'Synthesised 200+ academic articles and industry reports on intangible cultural heritage, identifying commercialisation trends, policy support and investable themes across consumer, tourism and digital content.',
        "Analysed China's 14th Five-Year Plan and high-quality development policies, identifying AI, quantum computing and semiconductor opportunities, with R&D spending rising 7% a year across strategic emerging industries.",
        'Built thematic investment frameworks mapping policy priorities, growth drivers, competitive landscapes and commercialisation paths into sector allocation insights for client discussions.',
        'Prepared executive research materials on policy-driven opportunities: market size, regulatory catalysts, funding support and downside risks.',
      ],
      zh: [
        '梳理 200 多篇关于非物质文化遗产的学术论文和行业报告，总结消费、文旅和数字内容领域的商业化趋势、政策支持机制和可投资主题。',
        '分析“十四五”规划和高质量发展相关政策，识别人工智能、量子计算和半导体领域的机会；战略性新兴产业研发投入年均增长 7%。',
        '搭建主题投资框架，把政策重点、行业增长动力、竞争格局和商业化路径转化为行业配置观点，用于客户讨论。',
        '为管理层准备政策驱动型投资机会的研究材料，涵盖市场规模、监管催化剂、资金支持和下行风险。',
      ],
    },
  },
  {
    dir: { en: 'East', zh: '东' },
    org: { en: 'Independent research', zh: '个人研究' },
    role: { en: 'Gold · Costco · China’s money market', zh: '黄金 · Costco · 中国货币市场' },
    place: { en: 'Philadelphia · Independent research', zh: '费城 · 个人研究' },
    map: [27, 24],
    period: '2024 – 2026',
    memory: { en: 'My own desk: gold, Costco, the money market', zh: '我自己的书桌：黄金、Costco、货币市场' },
    story: {
      en: 'Some questions I chased on my own: what gold is really worth when the dollar matters less, why Costco can live on such thin margins, and what thirty-six years of China’s money market look like when you draw them. The last one became a published paper.',
      zh: '有些问题是我自己追着去研究的：当美元的分量变轻，黄金到底值多少；Costco 为什么能靠那么薄的利润活得这么好；把中国货币市场三十多年的数据画出来，会是什么样子。最后这个成了一篇发表的论文。',
    },
    bullets: {
      en: [
        'Money Market Insights in China: Evidence from Visual Analytics Approach (Feb – Apr 2024). Used Tableau, Python and R to analyse China’s money market from 1984 to 2020: money supply, deposit flows and exchange rates. Co-authored paper published by Forum for Economic and Financial Studies.',
        'Gold macro strategy (Dec 2025 – Jan 2026). Built a fair-value framework for gold as both monetary hedge and commodity amid de-dollarisation; a tactical long thesis on dovish Fed expectations and haven demand, projecting 15–20% upside with stop-loss discipline.',
        'Costco financial analysis (Aug – Dec 2025). Ratio analysis against Walmart, Sears and BJ’s; linked membership fees, pricing discipline, inventory turnover and Kirkland to margin resilience; compared sustainable growth with actual expansion for an investment recommendation.',
      ],
      zh: [
        '《中国货币市场洞察：基于可视化分析的证据》（2024 年 2–4 月）。用 Tableau、Python 和 R 分析 1984–2020 年中国货币市场的货币供应、存款流动和汇率变化；合著论文发表于 Forum for Economic and Financial Studies。',
        '黄金宏观策略（2025 年 12 月 – 2026 年 1 月）。在去美元化背景下，把黄金同时作为货币对冲工具和大宗商品，建立公允价值框架；基于美联储偏鸽预期和避险需求提出战术做多观点，预计 15–20% 上行空间，并设定止损纪律。',
        'Costco 财务分析（2025 年 8–12 月）。与沃尔玛、Sears 和 BJ’s 做比率对比；把会员费、定价纪律、库存周转和 Kirkland 自有品牌与利润率韧性联系起来；对比可持续增长率与实际扩张速度，给出投资建议。',
      ],
    },
  },
];

export const SKILLS = {
  en: ['Excel', 'PowerPoint', 'Python', 'R', 'Tableau', 'Bloomberg Terminal', 'FactSet', 'Capital IQ'],
  zh: ['Excel', 'PowerPoint', 'Python', 'R', 'Tableau', 'Bloomberg 终端', 'FactSet', 'Capital IQ'],
};

// Lines Livy says when you find her on the roof.
export const LIVY = {
  lines: [
    { en: 'You made it all the way up!', zh: '你一路走到顶啦！' },
    { en: 'Thanks for coming aboard.', zh: '谢谢你来我的船上。' },
    { en: 'The butterfly always ends up here.', zh: '蝴蝶最后总会飞到这里。' },
  ],
};
