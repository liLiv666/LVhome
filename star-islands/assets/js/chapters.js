import {getLang} from './i18n.js';
export const tr=(zh,en)=>getLang()==='zh'?zh:en;
export const ending=['小时候，我想知道什么值得买。现在，我想知道什么值得投资。','I used to wonder what was worth buying. Now I want to understand what is worth investing in.'];
export function chapters(){
  return [
    {
      name:tr('观察','Observation'),object:tr('逛逛小店','Shopfronts'),
      story:tr('在广州读初中时，我喜欢逛街。我留意到，一些自己喜欢的小众品牌渐渐被更多人发现，还在不同街区开出了新店。我想知道，其他人是从什么时候开始喜欢它的？','In Guangzhou, I loved shopping after school. A niche label I liked would turn up in more neighbourhoods, with more people wearing it. I wondered when everyone else had started noticing it.'),
      question:tr('如果只跟踪一家店，你会看什么？','If you followed one shop, what would you watch?'),
      insight:tr('路过一家新店，能看见的是扩张。要了解顾客是否喜欢它，还得看看有多少人愿意再来。','A new shop is visible evidence of expansion. Repeat purchases tell me whether customers want to come back.'),
      next:tr('为什么有的品牌能从小众变成大众？','Why do some niche brands reach a wider market?')
    },
    {
      name:tr('经济学','Economics'),object:tr('试调价格','Price counter'),
      story:tr('在牛津，我的 A-Level 课程包括数学、高等数学、经济和物理。我尤其喜欢经济学，因为它让我能把逛街时冒出来的问题，变成可以推演的模型。','In Oxford I studied Maths, Further Maths, Economics and Physics at A-level. Economics gave me a way to turn questions from my shopping trips into models I could test.'),
      question:tr('老顾客会跟着品牌一起涨价吗？收入增加后，还能留下多少利润？','Will regular customers accept a price rise, and how much of the extra revenue becomes profit?'),
      insight:tr('有顾客想买，也得有货可卖。价格同时影响两边，销量增加也未必能抵消降价。','A sale needs a willing buyer and stock on the shelf. Even a rise in volume may not offset a price cut.'),
      next:tr('企业的成功是否只取决于市场供需？','Is a business’s success determined by supply and demand alone?')
    },
    {
      name:tr('制度','Institutions'),object:tr('选择经营方式','Business plan'),
      story:tr('在香港大学学经济学时，我开始把目光从店铺移到它所在的城市。政治环境、法律和制度，会怎样改变一家企业愿意承担的成本和风险？','Studying economics at HKU drew my attention beyond the shop to the city around it. How do politics, laws and institutions change the costs and risks a business will accept?'),
      question:tr('定价相同，法律和监管成本会让哪条扩张路径更有优势？','At the same price, which channel holds up better under local rules?'),
      insight:tr('租金、履约费用和合规要求落在不同的环节。规则变化时，原本省钱的经营方式可能失去优势。','Rent, fulfilment and compliance costs fall in different places. A change in rules can undo a cost advantage.'),
      next:tr('如果想理解企业的未来，是否也需要理解它所在的世界？','To understand a company’s future, do we also need to understand its world?')
    },
    {
      name:tr('公共政策','Policy'),object:tr('走进市政厅','Policy desk'),
      story:tr('我选择在宾夕法尼亚大学攻读国际公共管理硕士（IMPA），想从公共政策和制度的角度，理解经济、商业和社会如何彼此影响。','I chose Penn’s International Master of Public Administration to understand how public policy and institutions connect the economy, business and society.'),
      question:tr('谁承担新政策的成本？这家店还值得扩张吗？','Who bears the policy cost, and is expansion still viable?'),
      insight:tr('政策先改变了成本或到手价，顾客随之调整购买量。评估政策时，我会同时看顾客、企业和公共预算。','Policy changes costs or checkout prices. Shoppers respond. I want to trace those effects across customers, businesses and the public budget.'),
      next:tr('理解了市场和制度之后，怎样把这些认知转化成投资判断？','How can an understanding of markets and institutions inform an investment thesis?')
    },
    {
      name:tr('投资判断','Investment Thesis'),object:tr('投资判断模拟器','Thesis simulator'),
      story:tr('在金融街证券跟踪投资组合、在广发证券研究行业，也做过自己的商业分析后，我又想起广州那些小店。我希望成为投资人，去分辨一家刚被看见的公司，能不能把顾客的喜欢变成长久的价值。','After tracking a portfolio at Financial Street Securities, doing industry research at GF Securities and developing my own analyses, I keep returning to those shops in Guangzhou. I want to be an investor who can recognise when early customer enthusiasm might become lasting value.'),
      question:tr('一家有潜力的公司，需要兑现哪些承诺才值得投资？','What would have to come true for a promising company to be worth investing in?'),
      insight:tr('我会写下判断成立的条件，也写下什么证据会让我改变想法。','I want to name the conditions behind a thesis and the evidence that would change my mind.'),
      next:tr(...ending)
    }
  ];
}
