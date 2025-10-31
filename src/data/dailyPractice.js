/**
 * 日常修行指南数据库
 *
 * 包含日常养生、修行实践、生活智慧等内容
 * 将道家思想融入日常生活
 */

export const dailyPracticeData = {
  // 一日修行指南
  dailyRoutine: {
    title: '道家一日作息',
    description: '顺应天时，天人合一',
    schedule: [
      {
        time: '卯时（5:00-7:00）',
        period: '清晨',
        organ: '大肠经',
        activities: [
          '自然醒来，不要赖床',
          '起床后饮一杯温水',
          '排便，排出体内浊气',
          '简单洗漱，面向东方深呼吸'
        ],
        principle: '清晨阳气初升，是一天之始。早起顺应阳气生发，有助于身心清爽。'
      },
      {
        time: '辰时（7:00-9:00）',
        period: '早晨',
        organ: '胃经',
        activities: [
          '食用温热早餐',
          '可食粥、豆浆、面食',
          '细嚼慢咽，八分饱',
          '早餐后散步或练习太极'
        ],
        principle: '辰时胃经当令，是吃早餐的最佳时机。好的早餐为一天提供能量。'
      },
      {
        time: '巳时（9:00-11:00）',
        period: '上午',
        organ: '脾经',
        activities: [
          '工作学习的黄金时段',
          '脾主运化，思维敏捷',
          '适合处理重要事务',
          '保持心情愉悦'
        ],
        principle: '上午阳气充足，精神饱满，是工作和学习的最佳时间。'
      },
      {
        time: '午时（11:00-13:00）',
        period: '中午',
        organ: '心经',
        activities: [
          '进食午餐，营养均衡',
          '午餐后小憩15-30分钟',
          '闭目养神，不必熟睡',
          '静坐冥想也可'
        ],
        principle: '午时心经当令，小憩可养心气。子午觉是道家养生的重要方法。'
      },
      {
        time: '申时（15:00-17:00）',
        period: '下午',
        organ: '膀胱经',
        activities: [
          '多喝温水，促进代谢',
          '适当活动筋骨',
          '工作学习第二个黄金期',
          '可饮一杯清茶'
        ],
        principle: '下午是排毒的好时机，多喝水有助于膀胱排毒。'
      },
      {
        time: '酉时（17:00-19:00）',
        period: '傍晚',
        organ: '肾经',
        activities: [
          '进食晚餐，宜清淡',
          '七分饱即可',
          '不宜大鱼大肉',
          '饭后散步百步'
        ],
        principle: '肾经当令，晚餐过饱会增加肾脏负担，宜清淡少食。'
      },
      {
        time: '戌时（19:00-21:00）',
        period: '黄昏',
        organ: '心包经',
        activities: [
          '可进行轻松活动',
          '读书、听音乐、与家人交流',
          '避免剧烈运动',
          '准备静坐或冥想'
        ],
        principle: '戌时是准备休息的时间，保持心情平和，不宜过度兴奋。'
      },
      {
        time: '亥时（21:00-23:00）',
        period: '夜晚',
        organ: '三焦经',
        activities: [
          '静坐20-30分钟',
          '温水泡脚15分钟',
          '整理内心，回顾一天',
          '准备就寝'
        ],
        principle: '亥时三焦通百脉，此时静坐效果好。23点前入睡最佳。'
      },
      {
        time: '子时（23:00-1:00）',
        period: '深夜',
        organ: '胆经',
        activities: [
          '进入深度睡眠',
          '此时必须睡觉',
          '不可熬夜',
          '保证睡眠质量'
        ],
        principle: '子时阳气初生，睡眠可养胆气。熬夜伤胆，影响健康。'
      }
    ]
  },

  // 四季养生
  seasonalPractice: {
    title: '四季修行要诀',
    seasons: [
      {
        season: '春季养生',
        principle: '春生 - 养肝',
        features: '万物生长，阳气上升',
        practices: [
          '早睡早起，多到户外活动',
          '饮食宜甘温，少酸多甜',
          '保持心情舒畅，勿动怒',
          '可多食韭菜、春笋、豆芽等',
          '练习舒展的导引动作'
        ],
        taboos: ['大怒伤肝', '久坐久卧', '过度进补'],
        quote: '春三月，此谓发陈，天地俱生，万物以荣。'
      },
      {
        season: '夏季养生',
        principle: '夏长 - 养心',
        features: '阳气最盛，万物茂盛',
        practices: [
          '晚睡早起，中午小憩',
          '饮食清淡，多吃苦味',
          '保持心静，勿躁勿怒',
          '可多食苦瓜、莲子、绿豆',
          '避免在烈日下暴晒'
        ],
        taboos: ['贪凉过度', '冷饮伤脾', '大汗淋漓'],
        quote: '夏三月，此谓蕃秀，天地气交，万物华实。'
      },
      {
        season: '秋季养生',
        principle: '秋收 - 养肺',
        features: '阳气渐收，天气干燥',
        practices: [
          '早睡早起，与鸡俱兴',
          '饮食滋阴润燥，少辛多酸',
          '收敛神气，勿悲勿忧',
          '可多食梨、百合、银耳',
          '适当运动，勿汗出过多'
        ],
        taboos: ['悲忧伤肺', '过食辛辣', '秋冻过度'],
        quote: '秋三月，此谓容平，天气以急，地气以明。'
      },
      {
        season: '冬季养生',
        principle: '冬藏 - 养肾',
        features: '阳气内藏，天寒地冻',
        practices: [
          '早睡晚起，待日光而起',
          '饮食温补，少咸多苦',
          '藏精蓄锐，避寒就温',
          '可多食黑芝麻、核桃、羊肉',
          '减少剧烈运动，注重静养'
        ],
        taboos: ['过度出汗', '房事过度', '熬夜伤肾'],
        quote: '冬三月，此谓闭藏，水冰地坼，无扰乎阳。'
      }
    ]
  },

  // 静坐冥想指南
  meditationGuide: {
    title: '静坐入门指南',
    description: '静坐是道家修行的基础功法',
    preparations: {
      title: '准备工作',
      items: [
        '选择安静、通风的环境',
        '时间：清晨或傍晚为宜',
        '不宜过饱或过饿',
        '穿着宽松舒适的衣服',
        '可点一支清香（可选）'
      ]
    },
    postures: {
      title: '坐姿要领',
      methods: [
        {
          name: '单盘',
          description: '一只脚放在另一腿上，初学者适用',
          difficulty: '初级'
        },
        {
          name: '双盘',
          description: '两脚交叉盘在双腿上，较为稳固',
          difficulty: '中级'
        },
        {
          name: '自然坐',
          description: '坐在椅子上，双脚平放地面',
          difficulty: '最简单'
        }
      ],
      keyPoints: [
        '脊柱自然挺直',
        '头正颈直，下颌微收',
        '双肩放松，不耸肩',
        '双手结印或自然放在膝上',
        '舌抵上腭，口唇轻闭',
        '双眼轻闭或微睁'
      ]
    },
    breathingMethods: {
      title: '呼吸方法',
      techniques: [
        {
          name: '自然呼吸',
          description: '顺其自然，不刻意控制，适合初学者',
          steps: ['放松身心', '观察呼吸', '让呼吸自然流动']
        },
        {
          name: '腹式呼吸',
          description: '呼吸时腹部起伏，气沉丹田',
          steps: ['吸气时腹部鼓起', '呼气时腹部收缩', '呼吸深长缓慢']
        },
        {
          name: '数息法',
          description: '数呼吸次数，帮助专注',
          steps: ['呼吸时默数1-10', '数乱重新开始', '心随息止']
        }
      ]
    },
    mentalFocus: {
      title: '意念要领',
      points: [
        '放松身体，排除杂念',
        '不强求无念，顺其自然',
        '杂念来了不要排斥，让它自然流走',
        '专注呼吸或守住丹田',
        '保持觉知，不昏沉不散乱'
      ]
    },
    duration: {
      title: '时长建议',
      beginner: '5-10分钟',
      intermediate: '20-30分钟',
      advanced: '40-60分钟',
      note: '重在坚持，每天固定时间练习比一次练很久更有效'
    }
  },

  // 日常修心要诀
  mentalCultivation: {
    title: '日常修心要诀',
    principles: [
      {
        principle: '清心寡欲',
        description: '减少不必要的欲望，保持内心清静',
        practice: '每天反思：我真的需要这个吗？区分需要和想要。'
      },
      {
        principle: '知足常乐',
        description: '珍惜已有的，不过分贪求',
        practice: '每天感恩：列举三件感恩的事情，培养知足之心。'
      },
      {
        principle: '宽容待人',
        description: '对他人的过失保持宽容',
        practice: '换位思考：理解他人的难处，少责备多理解。'
      },
      {
        principle: '不争不怒',
        description: '保持平和心态，不与人争执',
        practice: '遇事先深呼吸三次，平静后再回应，避免冲动。'
      },
      {
        principle: '行善积德',
        description: '多做善事，帮助他人',
        practice: '每天做一件小善事，如让座、微笑、助人等。'
      },
      {
        principle: '反躬自省',
        description: '每日检讨自己的言行',
        practice: '睡前回顾一天：哪里做得好？哪里需要改进？'
      }
    ]
  },

  // 饮食养生
  dietaryGuidance: {
    title: '道家饮食养生',
    principles: [
      '五谷为养',
      '五果为助',
      '五畜为益',
      '五菜为充'
    ],
    guidelines: [
      {
        rule: '清淡为主',
        description: '少油少盐，避免重口味，保护脾胃'
      },
      {
        rule: '七八分饱',
        description: '每餐不宜过饱，留两三分余地'
      },
      {
        rule: '温热为宜',
        description: '少食生冷，温热的食物对脾胃好'
      },
      {
        rule: '细嚼慢咽',
        description: '充分咀嚼，有助消化吸收'
      },
      {
        rule: '天然为上',
        description: '多食天然食材，少食加工食品'
      },
      {
        rule: '因时而食',
        description: '遵循四季，吃当季食物'
      }
    ],
    recommendedFoods: [
      { name: '五谷', items: ['小米', '糙米', '燕麦', '荞麦', '薏米'] },
      { name: '蔬菜', items: ['白萝卜', '山药', '莲藕', '白菜', '菠菜'] },
      { name: '水果', items: ['苹果', '梨', '桃', '葡萄', '枣'] },
      { name: '坚果', items: ['核桃', '杏仁', '芝麻', '松子', '花生'] },
      { name: '药食同源', items: ['枸杞', '红枣', '山楂', '菊花', '百合'] }
    ]
  },

  // 每日实践清单
  dailyChecklist: {
    title: '每日修行清单',
    morning: [
      '早起（日出前后）',
      '饮温水一杯',
      '简单拉伸或太极',
      '诵读经典（如《清静经》）'
    ],
    daytime: [
      '保持正念觉知',
      '遇事不急不躁',
      '少说多听',
      '行一善事'
    ],
    evening: [
      '静坐20-30分钟',
      '温水泡脚',
      '反省当日',
      '感恩记录'
    ]
  }
};

// 获取当季养生建议
export const getCurrentSeasonAdvice = () => {
  const month = new Date().getMonth() + 1;
  let seasonIndex;
  if (month >= 3 && month <= 5) seasonIndex = 0; // 春
  else if (month >= 6 && month <= 8) seasonIndex = 1; // 夏
  else if (month >= 9 && month <= 11) seasonIndex = 2; // 秋
  else seasonIndex = 3; // 冬
  return dailyPracticeData.seasonalPractice.seasons[seasonIndex];
};

// 获取当前时辰建议
export const getCurrentHourAdvice = () => {
  const hour = new Date().getHours();
  const schedule = dailyPracticeData.dailyRoutine.schedule;
  // 简化匹配逻辑
  if (hour >= 5 && hour < 7) return schedule[0];
  if (hour >= 7 && hour < 9) return schedule[1];
  if (hour >= 9 && hour < 11) return schedule[2];
  if (hour >= 11 && hour < 13) return schedule[3];
  if (hour >= 15 && hour < 17) return schedule[4];
  if (hour >= 17 && hour < 19) return schedule[5];
  if (hour >= 19 && hour < 21) return schedule[6];
  if (hour >= 21 && hour < 23) return schedule[7];
  return schedule[8]; // 深夜
};
