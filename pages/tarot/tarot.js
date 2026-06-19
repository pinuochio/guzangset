const majorArcana = [
  ['fool', '愚者', '开始', '适合轻装上阵，但要看清现实风险。'],
  ['magician', '魔术师', '主动', '你手里已有资源，关键是把想法变成行动。'],
  ['priestess', '女祭司', '直觉', '答案还没完全显现，先听见自己的真实感受。'],
  ['empress', '皇后', '滋养', '事情需要被照顾、培育和耐心等待。'],
  ['emperor', '皇帝', '秩序', '建立规则和边界，会让局面更稳定。'],
  ['hierophant', '教皇', '传统', '参考经验、规则或可信的人，会比独自摸索更有效。'],
  ['lovers', '恋人', '选择', '这是关于价值排序的选择，不只是喜欢或不喜欢。'],
  ['chariot', '战车', '推进', '方向明确后要大胆推进，不要半路频繁改道。'],
  ['strength', '力量', '稳定', '温和而持续的力量，比强行推进更可靠。'],
  ['hermit', '隐者', '内省', '先退一步，看清自己真正想要什么。'],
  ['wheel', '命运之轮', '转机', '局面正在变化，顺势调整比死守原计划更好。'],
  ['justice', '正义', '判断', '用事实和公平来判断，不要只凭情绪下结论。'],
  ['hanged_man', '倒吊人', '换位', '换一个角度看问题，停顿反而会带来答案。'],
  ['death', '死神', '结束', '旧阶段需要被放下，新的空间才会出现。'],
  ['temperance', '节制', '平衡', '慢慢调和两边，不要急着做极端决定。'],
  ['devil', '恶魔', '执念', '看清自己被什么吸引或束缚，是破局的开始。'],
  ['tower', '高塔', '突变', '不稳定的结构会被打破，但这也让真实浮现。'],
  ['star', '星星', '希望', '保持信心，事情会随着时间慢慢清晰。'],
  ['moon', '月亮', '迷雾', '信息不完整时，不要急着相信第一感觉。'],
  ['sun', '太阳', '明朗', '这是积极信号，坦率表达会带来更好反馈。'],
  ['judgement', '审判', '回应', '过去的选择正在回响，你需要做一次新的确认。'],
  ['world', '世界', '完成', '一段循环接近完成，可以准备进入下一阶段。']
];

const suits = [
  { id: 'wands', name: '权杖', field: '行动', advice: '把热情落到具体行动上。' },
  { id: 'cups', name: '圣杯', field: '感受', advice: '先照顾真实感受，再处理结果。' },
  { id: 'swords', name: '宝剑', field: '判断', advice: '用清晰边界减少内耗。' },
  { id: 'pentacles', name: '星币', field: '现实', advice: '回到预算、时间和可承受范围。' }
];

const ranks = [
  ['A', '起点', '新机会出现，但还需要明确目标。'],
  ['2', '权衡', '两种方向都可行，重点是你愿意承担哪一种代价。'],
  ['3', '扩展', '事情开始展开，适合寻求合作或外部反馈。'],
  ['4', '稳定', '先把基础固定好，不要急着扩大。'],
  ['5', '冲突', '问题已经浮出水面，需要正面处理。'],
  ['6', '修复', '支持、回顾或旧经验会帮你恢复节奏。'],
  ['7', '防守', '你需要保护自己的立场，也要避免过度警惕。'],
  ['8', '加速', '事情有推进速度，但需要留意节奏是否过快。'],
  ['9', '坚持', '离结果不远了，真正考验的是耐心。'],
  ['10', '完成', '一个阶段到达临界点，需要收尾或重新分配负担。'],
  ['侍从', '消息', '新消息、新念头或新尝试正在进入。'],
  ['骑士', '行动', '主动推进有效，但不要只凭冲动。'],
  ['王后', '成熟', '用更柔软、更稳定的方式掌握局面。'],
  ['国王', '掌控', '需要清晰规则、责任和最终判断。']
];

const questionProfiles = {
  love: {
    label: '感情关系',
    cues: ['感情', '喜欢', '爱', '复合', '关系', '对方'],
    focus: ['关系里的真实回应', '彼此边界是否清楚', '你的需求是否被尊重', '情绪和现实是否匹配'],
    action: '先把真实感受说清楚，再观察对方是否有稳定回应。'
  },
  work: {
    label: '事业工作',
    cues: ['工作', '事业', '职场', '面试', '项目', '合作'],
    focus: ['资源是否足够', '推进节奏是否稳定', '责任边界是否明确', '下一步是否能落地'],
    action: '把目标拆成一个今天能执行的小动作，先验证方向。'
  },
  money: {
    label: '消费现实',
    cues: ['钱', '买', '下单', '价格', '消费', '预算', '值不值'],
    focus: ['投入是否超过预算', '短期快乐和长期压力是否平衡', '是否真的必要', '是否适合先小额尝试'],
    action: '先看预算和后续维护成本，不要只被当下想要推动。'
  },
  choice: {
    label: '选择判断',
    cues: ['选择', '要不要', '是否', '该不该', '决定', '哪个'],
    focus: ['哪一边代价更清楚', '你是否在回避真正的取舍', '现在是否适合立刻决定', '有没有第三种更轻的做法'],
    action: '把每个选项的代价写出来，再选择最能承受的那一个。'
  },
  general: {
    label: '整体走向',
    cues: [],
    focus: ['事情正在往哪里变化', '真正的卡点在哪里', '你能主动调整什么', '该保留还是该收束'],
    action: '先观察局面里的重复信号，再决定要推进、等待还是收尾。'
  }
};

const fieldAdvice = {
  行动: ['适合主动推进，但要先定一个小目标。', '热情已经够了，下一步要看执行节奏。', '不要只停在想法里，先做一次低成本尝试。'],
  感受: ['情绪不是干扰，而是重要信息。', '先处理感受，再处理结论。', '别急着猜对方或结果，先确认自己的真实需要。'],
  判断: ['信息要列清楚，避免被情绪带着跑。', '适合先定规则和边界，再做下一步。', '现在需要清醒判断，不是反复内耗。'],
  现实: ['回到预算、时间和库存这些现实条件。', '先看现实条件是否支持这次行动。', '别只看想要，也要看后续成本。'],
  核心: ['这张牌像主轴，提醒你先看清问题本质。', '它说明这件事不只是表面选择，还牵动更深的需求。', '先承认局面的核心变化，再谈怎么做。']
};

function buildDeck() {
  const deck = majorArcana.map((card) => ({
    id: 'major_' + card[0],
    name: card[1],
    keyword: card[2],
    field: '核心',
    meaning: card[3]
  }));

  suits.forEach((suit) => {
    ranks.forEach((rank) => {
      deck.push({
        id: suit.id + '_' + rank[0],
        name: suit.name + rank[0],
        keyword: rank[1],
        field: suit.field,
        meaning: suit.name + '代表' + suit.field + '，' + rank[0] + '提示：' + rank[2] + suit.advice
      });
    });
  });

  return deck;
}

const cards = buildDeck();

function shuffleCards(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function makeSeed(question, selectedCards) {
  const source = question + selectedCards.map((card) => card.id + card.keyword + card.field).join('|');
  let seed = 0;
  for (let i = 0; i < source.length; i += 1) {
    seed = (seed * 31 + source.charCodeAt(i)) % 100000;
  }
  return seed;
}

function pick(list, seed) {
  return list[Math.abs(seed) % list.length];
}

function getQuestionProfile(question) {
  const clean = question || '';
  const keys = Object.keys(questionProfiles);
  for (let i = 0; i < keys.length; i += 1) {
    const profile = questionProfiles[keys[i]];
    if (profile.cues.some((cue) => clean.indexOf(cue) >= 0)) return profile;
  }
  return questionProfiles.general;
}

function buildDynamicSummary(question, selectedCards) {
  const profile = getQuestionProfile(question);
  const seed = makeSeed(question, selectedCards);
  const current = selectedCards[0];
  const block = selectedCards[1];
  const advice = selectedCards[2];
  const focus = pick(profile.focus, seed + 3);
  const currentAdvice = pick(fieldAdvice[current.field] || fieldAdvice.核心, seed + 7);
  const blockAdvice = pick(fieldAdvice[block.field] || fieldAdvice.核心, seed + 11);
  const finalAdvice = pick(fieldAdvice[advice.field] || fieldAdvice.核心, seed + 17);
  const endings = [
    '所以这次更适合先做小范围验证，不要一次把期待押满。',
    '如果你还在犹豫，可以先暂停一天，把真正担心的点写下来再决定。',
    '这组牌不是单纯的好或坏，而是在提醒你调整做法。',
    '当边界、成本和期待都被说清楚后，这件事会比现在容易判断很多。',
    '你可以保留愿望，但行动上要更具体、更稳一点。'
  ];

  return '综合建议：这次问题偏向“' + profile.label + '”，最值得看的点是“' + focus + '”。'
    + '第一张' + current.name + '说明当前主线是“' + current.keyword + '”，' + currentAdvice
    + '第二张' + block.name + '指出阻力落在“' + block.field + '”，' + blockAdvice
    + '第三张' + advice.name + '给出的行动方向是“' + advice.keyword + '”，' + finalAdvice
    + profile.action
    + pick(endings, seed + 23);
}

function buildResult(question, selectedCards) {
  const names = selectedCards.map((card) => card.name + '（' + card.keyword + '）').join('、');
  const advice = selectedCards.map((card, index) => (index + 1) + '. ' + card.name + '：' + card.meaning).join('\n');
  return '你的问题：' + question
    + '\n\n抽到的三张牌：' + names
    + '\n\n' + advice
    + '\n\n' + buildDynamicSummary(question, selectedCards);
}

Page({
  data: {
    deck: [],
    isShuffling: true,
    selectedCards: [],
    selectedCount: 0,
    question: '',
    result: '',
    canAsk: false
  },

  onLoad() {
    this.startShuffle();
  },

  startShuffle() {
    const deck = shuffleCards(cards).map((card) => Object.assign({}, card, { selected: false, selectedClass: '' }));
    this.setData({
      deck,
      isShuffling: true,
      selectedCards: [],
      selectedCount: 0,
      question: '',
      result: '',
      canAsk: false
    });
    setTimeout(() => {
      this.setData({ isShuffling: false });
    }, 900);
  },

  chooseCard(event) {
    if (this.data.isShuffling || this.data.selectedCards.length >= 3) return;
    const id = event.currentTarget.dataset.id;
    const deck = this.data.deck.map((card) => {
      if (card.id === id && !card.selected) {
        return Object.assign({}, card, { selected: true, selectedClass: 'selected' });
      }
      return card;
    });
    const selectedCards = deck.filter((card) => card.selected);
    this.setData({
      deck,
      selectedCards,
      selectedCount: selectedCards.length,
      canAsk: selectedCards.length === 3
    });
  },

  onQuestionInput(event) {
    this.setData({ question: event.detail.value });
  },

  submitQuestion() {
    const question = this.data.question.trim();
    if (!this.data.canAsk) {
      wx.showToast({ title: '请先选三张牌', icon: 'none' });
      return;
    }
    if (!question) {
      wx.showToast({ title: '请输入问题', icon: 'none' });
      return;
    }
    this.setData({ result: buildResult(question, this.data.selectedCards) });
  }
});