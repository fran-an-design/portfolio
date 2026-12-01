(function (global) {
  const ASSET_BASE = 'assets/tiffany-v2';

  const UI_META = {
    13: { w: 1125, h: 2436, scroll: false },
    14: { w: 1125, h: 2436, scroll: false },
    15: { w: 1125, h: 2436, scroll: false },
    19: { w: 1125, h: 2436, scroll: false },
    20: { w: 375, h: 812, scroll: false },
    21: { w: 375, h: 812, scroll: false },
    22: { w: 375, h: 812, scroll: false },
    23: { w: 375, h: 2124, scroll: true },
    24: { w: 375, h: 812, scroll: false },
    25: { w: 1125, h: 2436, scroll: false },
    27: { w: 375, h: 1611, scroll: true },
    28: { w: 1125, h: 6138, scroll: true },
    29: { w: 375, h: 812, scroll: false },
    30: { w: 375, h: 812, scroll: false },
    31: { w: 375, h: 812, scroll: false },
    32: { w: 1125, h: 4080, scroll: true },
    33: { w: 1125, h: 4611, scroll: true },
    34: { w: 1125, h: 2436, scroll: false },
    35: { w: 375, h: 812, scroll: false },
    36: { w: 375, h: 812, scroll: false },
    37: { w: 375, h: 812, scroll: false },
    38: { w: 375, h: 812, scroll: false },
    39: { w: 375, h: 1873, scroll: true },
    40: { w: 1125, h: 4074, scroll: true },
    41: { w: 375, h: 1317, scroll: true },
    42: { w: 1125, h: 4785, scroll: true },
    44: { w: 1125, h: 2436, scroll: false },
    45: { w: 1125, h: 2436, scroll: false },
    46: { w: 1125, h: 2436, scroll: false }
  };

  const PAIR_META = {
    1: { w: 2800, h: 1320 },
    2: { w: 2400, h: 1840 },
    3: { w: 2400, h: 1840 },
    4: { w: 2400, h: 1840 },
    5: { w: 2400, h: 1840 },
    6: { w: 2400, h: 600 },
    7: { w: 2400, h: 3060 },
    8: { w: 2944, h: 4840 },
    9: { w: 2400, h: 1120 },
    10: { w: 2400, h: 1520 },
    11: { w: 2400, h: 1480 },
    12: { w: 2400, h: 2952 },
    16: { w: 3600, h: 3993 },
    17: { w: 2400, h: 566 },
    18: { w: 3900, h: 4530 },
    26: { w: 3900, h: 4530 },
    43: { w: 4800, h: 4776 },
    47: { w: 2000, h: 562 },
    48: { w: 2400, h: 1477 }
  };

  const pad2 = (n) => String(n).padStart(2, '0');
  const pairSrc = (n, mode) => `${ASSET_BASE}/img-${pad2(n)}-${mode}.png?v=2`;
  const uiSrc = (n) => `${ASSET_BASE}/img-${pad2(n)}.png`;

  function escAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function pairFigure(n, alt, opts = {}) {
    const meta = PAIR_META[n];
    const eager = opts.eager ? 'eager' : 'lazy';
    const cls = ['orbit-figure', 'orbit-reveal'];
    if (opts.kind) cls.push(`is-${opts.kind}`);
    const frameCls = ['orbit-media-frame'];
    if (opts.photoCrop) frameCls.push('is-photo-crop');
    if (opts.kind === 'cover') frameCls.push('is-cover-frame');
    const cap = opts.caption ? `<figcaption class="orbit-caption">${opts.caption}</figcaption>` : '';
    return `<figure class="${cls.join(' ')}" data-img="${pad2(n)}">
      <div class="${frameCls.join(' ')}">
        <img class="orbit-theme-img is-light" src="${pairSrc(n, 'white')}" alt="${escAttr(alt)}" width="${meta.w}" height="${meta.h}" loading="${eager}" decoding="async">
        <img class="orbit-theme-img is-dark" src="${pairSrc(n, 'black')}" alt="${escAttr(alt)}" width="${meta.w}" height="${meta.h}" loading="${eager}" decoding="async">
      </div>
      ${cap}
    </figure>`;
  }

  function phoneFigure(n, alt, caption) {
    const meta = UI_META[n];
    const isScroll = Boolean(meta.scroll);
    const imgTag = `<img class="orbit-screen-img" src="${uiSrc(n)}" alt="${escAttr(alt)}" width="${meta.w}" height="${meta.h}" loading="lazy" decoding="async">`;
    const inner = isScroll
      ? `<div class="orbit-screen-scroll" tabindex="0" role="region" aria-label="${escAttr(alt)}，框内可上下滑动浏览">${imgTag}</div>`
      : imgTag;
    const track = isScroll
      ? `<div class="orbit-scroll-rail" aria-hidden="true"><span class="orbit-scroll-thumb"></span></div>`
      : '';
    const scrollHint = isScroll ? `<span class="orbit-scroll-note" aria-hidden="true">框内可上下滚动</span>` : '';
    const cap = caption
      ? `<figcaption class="orbit-caption">${caption}${isScroll ? '<span class="orbit-scroll-inline" aria-hidden="true"> · 可滚动</span>' : ''}</figcaption>`
      : (isScroll ? `<figcaption class="orbit-caption is-scroll-only" aria-hidden="true">${scrollHint}</figcaption>` : '');
    return `<figure class="orbit-phone-unit" data-img="${pad2(n)}"${isScroll ? ' data-scrollable="true"' : ''}>
      <div class="orbit-screen-wrap${isScroll ? ' is-scrollable' : ''}">
        <div class="orbit-screen-box${isScroll ? ' is-scrollable' : ''}">
          ${inner}
        </div>
        ${track}
      </div>
      ${cap}
    </figure>`;
  }

  function phoneGroup(items) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : 'is-three';
    return `<div class="orbit-phone-group orbit-reveal ${cls}">${items.map((it) => phoneFigure(it.n, it.alt, it.caption)).join('')}</div>`;
  }

  function findingCard(n, title, body) {
    const meta = PAIR_META[n];
    return `<figure class="orbit-finding-card orbit-reveal" data-img="${pad2(n)}">
      <div class="orbit-media-frame is-photo-crop">
        <img class="orbit-theme-img is-light" src="${pairSrc(n, 'white')}" alt="${escAttr(title)}" width="${meta.w}" height="${meta.h}" loading="lazy" decoding="async">
        <img class="orbit-theme-img is-dark" src="${pairSrc(n, 'black')}" alt="${escAttr(title)}" width="${meta.w}" height="${meta.h}" loading="lazy" decoding="async">
      </div>
      <figcaption class="orbit-finding-copy">
        <strong class="orbit-finding-title">${title}</strong>
        <span class="orbit-finding-body">${body}</span>
      </figcaption>
    </figure>`;
  }

  function overviewEntry(eyebrow, title, body, n, alt) {
    return `<div class="orbit-entry-col orbit-reveal">
      <div class="orbit-entry-copy">
        <p class="orbit-entry-eyebrow">${eyebrow}</p>
        <h3 class="orbit-h3">${title}</h3>
        <p class="orbit-body-s">${body}</p>
      </div>
      ${phoneFigure(n, alt)}
    </div>`;
  }

  const sections = [
    {
      id: 'opener',
      navTitle: '一枚戒指之后',
      group: 'PROLOGUE',
      cls: 'is-opener',
      render: () => `
        <a class="orbit-back" href="#/work">← 全部作品</a>
        <div class="orbit-opener">
          <div class="orbit-opener-main">
            <h1 class="orbit-display">一枚戒指之后</h1>
            <p class="orbit-lead">如何与用户建立一段很长的关系？</p>
            <div class="orbit-opener-prose">
              <p class="orbit-body">会员体系值得做，是因为它能让顾客一次次回来。对 Tiffany 来说，这段关系可以从求婚开始：那是人生大事，他却往往既不懂钻戒，也没办过求婚。能不能从这一天开始，一直走下去？</p>
              <p class="orbit-body">我参与设计了 Tiffany 中国全新的 CRM 会员小程序。</p>
            </div>
          </div>
          <dl class="orbit-meta">
            <div><dt>项目</dt><dd>Tiffany 中国 · CRM 会员小程序</dd></div>
            <div><dt>状态</dt><dd>正式交付的提案，已上线</dd></div>
            <div><dt>年份</dt><dd>2024.08.29 – 2024.09.21</dd></div>
          </dl>
        </div>
        ${pairFigure(1, 'Tiffany 中国 CRM 会员小程序封面视觉', { kind: 'cover', eager: true })}
      `
    },
    {
      id: 'background',
      navTitle: '项目背景',
      group: 'CONTEXT',
      cls: 'has-rule',
      render: () => `
        <div class="orbit-heading">
          <h2 class="orbit-h2">项目背景</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">订婚戒指往往只买一次。Tiffany 想从这一天开始，和客人建立一段长期关系。</p>
          <p class="orbit-body">2024 年，Tiffany 中国要推出一个全新的 CRM 会员小程序。它不负责成交，成交仍在精品店完成。它负责把客人和品牌、和自己的顾问连在一起，并让会员数据以后能分人群运营。</p>
          <p class="orbit-body">品牌为它定了四个目标：</p>
          <ol class="orbit-olist">
            <li>让客人在这里开启自己和 Tiffany 的爱情之旅。</li>
            <li>读到品牌的爱情故事，获得作品的灵感和知识。</li>
            <li>每一次互动，都感受到与 Tiffany 工艺同样用心的服务。</li>
            <li>离自己的客户顾问更近一点。</li>
          </ol>
        </div>
      `
    },
    {
      id: 'role',
      navTitle: '我的角色',
      group: 'CONTEXT',
      cls: 'is-compact-top',
      render: () => `
        <div class="orbit-heading">
          <h2 class="orbit-h2">我的角色</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">2024 年 8 月底到 9 月下旬，我们三人团队为 Tiffany 中国完成了这份提案：两位 UX 设计师，一位视觉设计师。我参与了调研、信息架构和交互原型，并负责高保真原型的视觉设计。</p>
          <p class="orbit-body">我们交付了三段核心体验的全部高保真页面和交互演示。</p>
          <p class="orbit-body">提案正式交付后，小程序上线了。</p>
        </div>
      `
    },
    {
      id: 'research-early',
      navTitle: '初步调研',
      group: 'RESEARCH',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>初步调研</p>
          <h2 class="orbit-h2">准备求婚的 88 后男士不知道从哪里开始</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">项目开始时，我们手里只有品牌的四个目标，还没有具体的设计方向。最初我们认为Tiffany虽然也服务自己来选产品的年轻女性，但一段会员关系最可能从订婚戒指开始，所以我们先去了解准备求婚的男士。</p>
          <p class="orbit-body">我们对准备求婚的男士做了问卷和访谈，想知道他们求婚时遇到哪些难处、又是怎么应对的。</p>
          <p class="orbit-body">两个先出来的结果定下了范围：88 年前出生的受访者大多顺其自然地结婚，没有求婚环节，所以后面只看 88 后；在受访男士买珠宝的各种场合里，求婚排在最前面，印证了从求婚开始的判断。</p>
        </div>
        <div class="orbit-findings-grid">
          ${findingCard(2, '很看重，却不会策划', '想办一场特别、有心意、她又喜欢的求婚，却不知从何下手，多是找朋友商量。')}
          ${findingCard(3, '不懂钻戒，也不懂品牌', '对净度、颜色几乎没有概念，知道克拉却对不上大小；选品牌多靠猜她的心意，或者直接问她。')}
          ${findingCard(4, '戒指和方案一起想', '攻略大多教人先买戒指再计划求婚，可受访者里 40% 先买戒指、30% 先定方案。金额大，他会先问她的意见。')}
          ${findingCard(5, '外向要见证，内向怕尴尬', '外向的人想请朋友一起见证，内向的人只希望别太尴尬。')}
        </div>
      `
    },
    {
      id: 'insight',
      navTitle: '发现',
      group: 'RESEARCH',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>发现</p>
          <h2 class="orbit-h2">两个分不开的决定他都拿不准</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">把这几条放在一起看，用户面对的是两个分不开、又都拿不准的决定：怎么求婚，送哪一枚。一份更准的钻戒推荐解决不了这件事；</p>
          <p class="orbit-body">他需要的是在拿不定主意时，有人帮他把两件事一起想清楚，而且照顾到他是什么样的人。谁在这时帮上忙，谁就更可能得到他的信任。</p>
        </div>
        ${pairFigure(6, '第一条方向：在他拿不定主意时，帮上忙')}
      `
    },
    {
      id: 'research-deep',
      navTitle: '深入调研',
      group: 'RESEARCH',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>深入调研</p>
          <h2 class="orbit-h2">会员关系在心动、到店、纪念三处断开</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">求婚只是这段关系的第一天。品牌要的是从这一天开始的长期关系；如果在最重要的这一次，他都只能靠猜、靠问，那走进店里、买下之后，又有谁陪着他们？</p>
          <p class="orbit-body">所以我们把视线从“他怎么求婚”，放宽到一位会员和 Tiffany 的整段关系。</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">两个人物</h3>
          <p class="orbit-body">我们用两个人物，把一位会员和 Tiffany 的关系从头走到尾。</p>
          <ul class="orbit-ulist">
            <li>准备求婚的他（Leo），是把初步调研的问卷和访谈归纳成的一个人，他的故事从求婚开始。</li>
            <li>Lisa 是我们为“The Young Trend Setter”这类会员写的人物：常和朋友聊 Tiffany，喜欢的作品先存进心愿单；到店和买下之后，用她来讲。</li>
          </ul>
        </div>
        ${pairFigure(7, '两位人物：Leo 与 Lisa 的现状与诉求')}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">沿着现状走一遍</h3>
          <p class="orbit-body">两个人的路在“到店”汇合：挑求婚钻戒也好，挑第一件 Tiffany 也好，最后都要走进精品店、见到顾问。我们把调研便签、补查的公开资料和两次品牌抽查放在一起，画出他们现在的路。走一遍，有三处会断开。</p>
        </div>
        ${pairFigure(8, '现状用户旅程图（USER JOURNEY）')}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ① · 心动</p>
          <h3 class="orbit-h3">线上没人帮他想求婚</h3>
          <p class="orbit-body">沿着他的现状往前走，第一步是在线上做功课：奢侈品客人习惯先在线上研究、再去店里买，买首饰的信息也越来越多来自网上。</p>
          <p class="orbit-body">可走到这一步我们发现，线上能得到的帮助几乎都在“挑一枚”。提案时团队就观察到这一点；整理作品集时我们又查了 7 个珠宝品牌：6 个能在线上挑戒指，没有一个能在线上帮他想求婚。</p>
        </div>
        ${pairFigure(9, '7 个珠宝品牌线上服务调研数据对比：6/7 能在线上挑戒指，0/7 能在线上帮他想求婚')}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ② · 到店</p>
          <h3 class="orbit-h3">心愿单不会把人带进店</h3>
          <p class="orbit-body">走到“到店”，换成 Lisa：她把喜欢的作品存进心愿单，可成交只在精品店，心愿单只是收藏。</p>
          <p class="orbit-body">我们抽查了 Cartier 官网的到店预约，要填的是门店、来访目的、时间和联系方式，没有一步能写想看哪一件。她缺一个具体的到店理由；到了店里，顾问也不知道她为什么来。</p>
        </div>
        ${pairFigure(10, 'Cartier 官网到店预约页面抽查截图')}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ③ · 纪念</p>
          <h3 class="orbit-h3">买下之后只剩一张单据</h3>
          <p class="orbit-body">再往后走到买下之后。我们抽查了周大福的会员账户和售后：线上能看订单和物流，清洗、改圈要凭销售单去门店，没有一处留住买下的那一天。</p>
          <p class="orbit-body">可买下之后的时刻还很多，世界黄金协会的调研里，结婚纪念日仍是中国女性给自己买金饰的重要时刻。</p>
        </div>
        ${pairFigure(11, '周大福官网售后服务说明抽查截图')}

        <div class="orbit-subblock">
          <h3 class="orbit-h3">品牌想要的，也落在这三段上</h3>
          <p class="orbit-body">品牌希望更多客人注册、预约到店、买下之后愿意再打开小程序，正好对着这三段。</p>
          <p class="orbit-body">设计也要守住几条边界：钻戒价格只由顾问当面讲，成交在精品店，每次预约都有店长和顾问跟进，订阅提醒只能在用户点击时申请。</p>
        </div>
      `
    },
    {
      id: 'reframe',
      navTitle: '重新定义问题',
      group: 'REFRAME',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>重新定义问题</p>
          <h2 class="orbit-h2">品牌只在他“买”的那一刻出现吗？</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">把三处断开和品牌想要的放在一起看，线上的服务都把他当成来挑货的买家，可他其实是在做一个重要的人生决定。大多品牌只在他“买”的那一刻出现，但他拿不定主意的时候，和买下之后，品牌都不在。</p>
          <p class="orbit-body">所以我们要回答的是：</p>
        </div>
        ${pairFigure(12, '核心挑战与需求汇合：From proposal to lasting trust')}
      `
    },
    {
      id: 'overview',
      navTitle: '方案总览',
      group: 'SOLUTION',
      cls: 'has-rule',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>方案总览</p>
          <h2 class="orbit-h2">三个入口各对应一段旅程</h2>
        </div>
        <div class="orbit-entry-grid">
          ${overviewEntry(
            '探索 · AI 求婚定制',
            '想清楚怎么求婚',
            '回答几道关于你们俩的二选一，拿到一份求婚方案、一段誓词和一枚钻戒建议。每一块都能换；想问价格和细节，直接约顾问。',
            13,
            '探索入口：Tiffany 求婚定制首屏界面'
          )}
          ${overviewEntry(
            '线下体验 · 预约鉴赏',
            '约一件作品去店里',
            '心愿单里看中哪件，就约哪件。顾问提前知道你想看什么；最近的预约，出现在“我的Tiffany”最上面。',
            14,
            '线下体验与我的Tiffany 首页界面'
          )}
          ${overviewEntry(
            '我的Tiffany · 我的 Tiffany 回忆',
            '把买下那天留下来',
            '顾问在店里为你拍下与作品的合影，照片、证书和养护都存在这件作品下面。纪念日那天，回忆会提起它。',
            15,
            '我的 Tiffany 回忆纪念照分享界面'
          )}
        </div>
      `
    },
    {
      id: 'strategy',
      navTitle: '策略',
      group: 'SOLUTION',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>怎么做到 · 策略</p>
          <h2 class="orbit-h2">我们是如何做出满足客户与用户需求的方案？</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">在开始挑战之前，我先提出了三个问题：</p>
          <ul class="orbit-ulist">
            <li>一段会员关系里，会遇到哪些人、哪些情况？</li>
            <li>哪些事该由小程序帮他做，哪些该交给顾问和门店？</li>
            <li>对他来说，什么才算“帮上忙”？</li>
          </ul>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">梳理各种“情景”变量</h3>
          <p class="orbit-body">三处断开说明了问题在哪，却没说清哪些该由小程序来做。所以我们把调研里出现过的人、场景和边界全部摊开，分成他、她、场景、品牌与门店、平台五组。</p>
          <p class="orbit-body">摊开后有两点清楚了：小程序要补上三处空白；价格和成交留给顾问和精品店，小程序负责把人带到顾问面前。每个人的性格、预算也不同，设计不能只照顾一种人。</p>
        </div>
        ${pairFigure(16, '情景变量结构图（context map）')}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">把现状反过来，就是要去的地方</h3>
        </div>
        ${pairFigure(17, '三处现状与目标转化对照图')}
        <div class="orbit-prose">
          <p class="orbit-body">由此得到三个设计挑战：</p>
          <ol class="orbit-olist">
            <li><b>心动</b>：怎样帮一个没办过求婚的人，把“怎么求婚”和“送哪一枚”一起想清楚？</li>
            <li><b>到店</b>：怎样让心愿单里的喜欢，变成一个具体的到店理由？</li>
            <li><b>纪念</b>：怎样把那一天留下来，让她还有理由再打开小程序？</li>
          </ol>
        </div>
      `
    },
    {
      id: 'spark',
      navTitle: '心动 · AI 求婚',
      group: 'SOLUTION',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>怎么做到 · 心动</p>
          <h2 class="orbit-h2">用已有信息开场，把求婚和钻戒一起想清楚</h2>
          <p class="orbit-challenge">挑战 ①：帮没办过求婚的他，把“怎么求婚”和“送哪一枚”一起想清楚</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">先发散：找 AI 能做的事</h3>
          <p class="orbit-body">多数珠宝品牌只在线上帮客人挑礼物，我们想用 AI 帮他把“怎么求婚”一起想清楚。</p>
          <p class="orbit-body">脑暴时，我们围绕四个环节展开——问他什么、生成什么、之后怎么办、怎么买，光提问维度就列了九类。</p>
        </div>
        ${pairFigure(18, 'AI 求婚脑暴发散图（BRAIN STORMING）')}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">再收敛：只留他真正需要的</h3>
          <p class="orbit-body">每个人想要的求婚不一样，他对钻石又几乎没有概念。我们把场景收窄到求婚（先放下婚礼和纪念日），只留下三样，串成一条代替顾问的 AI 问答：</p>
          <ul class="orbit-ulist">
            <li><b>求婚方案、誓词与一枚钻戒建议</b>：按他的回答一次生成。</li>
            <li><b>可保存的计划书</b>：方便留下来慢慢改。</li>
            <li><b>顾问咨询</b>：替代干巴巴的“购买指南”，有疑问能直接问人。</li>
          </ul>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>开场不提问，先确认“你们的历程”</h3>
          <p class="orbit-body">原先第一版上来就提问，可他最大的难处正是不知道从哪开始。</p>
          <p class="orbit-body">小程序手里本来就有他的购买记录，最后改为先开口：“这是蒂芙尼陪伴你的 1204 天”——他只需确认或编辑，起步门槛和要答的题都变少了。</p>
          ${phoneGroup([
            { n: 19, alt: 'Tiffany 求婚定制开场界面' },
            { n: 20, alt: '终版开场：这是蒂芙尼陪伴你的 1204 天' }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>从“描述她”改成“回忆你们”</h3>
          <p class="orbit-body">让他看四张图选“她平常喜欢穿什么服饰”。但调研里他连她偏爱哪个品牌都要去问，这类题他也许答不准；两人一起做过的事，他反倒记得很清楚。</p>
          <p class="orbit-body">所以我们后来又补充了更多轻量的“二选一“（如“周末更喜欢看展还是购物”），并加上 02/08 进度提示，降低作答压力。</p>
          ${phoneGroup([
            { n: 21, alt: '早期四选一提问：她的日常服饰类型' },
            { n: 22, alt: '终版二选一提问：02/08 周末更喜欢购物还是看展' }
          ])}
        </div>

        <div class="orbit-decision is-split">
          <div class="orbit-split-copy">
            <h3 class="orbit-decision-title"><span class="orbit-num">03</span>结果可追溯、可单块重来</h3>
            <p class="orbit-body">AI 很难一次给对。看得清结果从哪来，他才信；能单独改，他才敢用。选了“看展”，方案就会对应生成“一场为她策划的艺术展”；方案、誓词、钻戒三块也各自支持换一换、编辑和手动修改。</p>
          </div>
          <div class="orbit-split-media orbit-reveal">
            ${phoneFigure(23, 'AI 求婚定制完整结果页：艺术展方案、钻戒与誓词')}
          </div>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">04</span>引导页删掉“技术卖点”，只讲他的难处</h3>
          <p class="orbit-body">早期引导页强调由“Ai”算法和婚礼策划专家呈现，但他在意的不是工具多厉害，而是自己的求婚。</p>
          <p class="orbit-body">最后我们直接删掉技术背书，只点出他的三个卡点：没灵感策划惊喜、怕挑的钻戒打动不了她、誓言难定。</p>
          ${phoneGroup([
            { n: 24, alt: '早期引导页线框：强调 AI 算法与专家背书' },
            { n: 25, alt: '终版高保真引导页：直面他的三个求婚卡点' }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title">钻戒页：从“导购”改成“咨询”</h3>
          <p class="orbit-body">点进 AI 推荐的钻戒详情页，是他离成交最近、也最难的一步。</p>
          <p class="orbit-body">他对钻石几乎没概念，预算又牵动方案，但客户要求是“提案约定价格只由顾问当面讲”。</p>
          <p class="orbit-body">最初我们走过一段弯路：脑暴时想给全套“安心购买”保障（净度指南、切工对比、7 天退换），第一版也顺着做了“ 7 天退换”和“视频导购”。</p>
          <p class="orbit-body">可做完回头看，整页都在推他下单，<b>可用户此时要的不是被说服，而是看得懂、问得到人</b>。</p>
          ${pairFigure(26, '钻戒页「安心购买」脑暴与终版收敛图')}
          <p class="orbit-body">终版做了三处调整：</p>
          <ul class="orbit-ulist">
            <li><b>导购改咨询</b>：“视频导购”改为“视频咨询 · 一对一作品仔细讲解”，咨询预定一步提交；</li>
            <li><b>只留直观判断</b>：保留可选克拉重量和虚拟试戴，让信息足够直观，不堆参数；</li>
            <li><b>退换后移</b>：7 天退换从钻戒页移至买下后的“数字馆藏”（见“纪念”一节）——买前出现像催单，买后出现才是照护已拥有的作品。</li>
          </ul>
          ${phoneGroup([
            { n: 27, alt: '早期钻戒详情页线框长图' },
            { n: 28, alt: '终版高保真钻戒详情页长图' }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">“但想先知道价格的人，确实要多走一步。”</p>
          <p class="orbit-body-s">所以视频咨询不用到店，约好的日程也会直接回到“我的Tiffany”首屏。</p>
        </aside>
      `
    },
    {
      id: 'visit',
      navTitle: '到店 · 预约鉴赏',
      group: 'SOLUTION',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>怎么做到 · 到店</p>
          <h2 class="orbit-h2">预约从一件作品开始</h2>
          <p class="orbit-challenge">挑战 ②：帮收藏了心愿单的她，把“喜欢”变成一个具体的到店理由</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">我们调研发现了 “把她带进店” 的三种做法</h3>
          <p class="orbit-body">这些做法的差别，在于“到店的理由”由谁来给：</p>
          <ul class="orbit-ulist">
            <li><b>只约门店和时间（现状）</b>：流程最轻、门店好排班，但理由要她自己想，顾问也不知道她想看什么。</li>
            <li><b>先加顾问再私下约</b>：主动权全在顾问那边。</li>
            <li><b>直接约一件作品（我们的选择）</b>：对 Lisa 来说，<b>“去看那件手镯”比“周六下午两点去店里”更像一个出门的理由</b>。</li>
          </ul>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>从心愿单发起，让”作品“当预约的主角</h3>
          <p class="orbit-body">我们把预约入口直接放在心愿单每件作品下方，一次可以约好几件。</p>
          <p class="orbit-body">预约成功页也把“鉴赏 1 件作品”写在地址和时间前面——她清楚自己为什么出门，顾问也能提前知道她想看什么。</p>
          ${phoneGroup([
            { n: 29, alt: '心愿单每件作品下方的预约鉴赏入口' },
            { n: 30, alt: '预约成功页：鉴赏 1 件作品置于地址和时间之前' },
            { n: 31, alt: '预约成功页：支持一次预约鉴赏 4 件作品' }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">“但约具体作品会让流程变重，那件作品也未必正好在那家店有货。”</p>
          <p class="orbit-body-s">所以预约通知会先发到店长和顾问，成功页留出专属钻石顾问联系入口，随时能修改或取消。</p>
          <p class="orbit-body-s">还没想好看什么的人，也可以在门店详情里先“添加门店顾问”。</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>约好之后，把最近的日程推回首屏</h3>
          <p class="orbit-body">从约好到出门往往隔着好几天。早期的会员中心是一排平铺的服务入口，约过的事得自己翻找。</p>
          <p class="orbit-body">终版在“我的Tiffany”最上方做了动态切换：<b>有预约时，直接展示哪天、哪家店、怎么去；</b>没有预约时，则是一句欢迎。</p>
          ${phoneGroup([
            { n: 32, alt: '我的Tiffany 首页无预约态长图' },
            { n: 33, alt: '我的Tiffany 首页有预约态长图：首屏顶置日程卡片' }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>精品店和 Cafe，放在一起互相找得到</h3>
          <p class="orbit-body">Tiffany Blue Box Cafe 是用户另一个自然的到店理由，预约功能原本也在小程序里。</p>
          <p class="orbit-body">我们把 Cafe 和精品店放进同一张门店卡片和详情页里：<b>来喝下午茶的人，顺路就能看看作品；来看作品的人，下午闲暇之余也能顺带预约Cafe</b>。后期也去掉了弹层选店，直接把门店列在页面上。</p>
          ${phoneGroup([
            { n: 34, alt: '门店列表界面：标注 Blue Box Cafe', caption: '门店列表：有 Cafe 的店直接标出' },
            { n: 35, alt: '门店详情界面：精品店服务、Cafe 与顾问并排', caption: '门店详情：精品店服务、Cafe、门店顾问并排' }
          ])}
        </div>
      `
    },
    {
      id: 'memory',
      navTitle: '纪念 · Tiffany 回忆',
      group: 'SOLUTION',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>怎么做到 · 纪念</p>
          <h2 class="orbit-h2">让买下之后，不止剩下一张单据</h2>
          <p class="orbit-challenge">挑战 ③：怎样把那一天留下来，让她还有理由再打开小程序？</p>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">现实里，买下之后她和品牌之间只剩一张单据？</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">可我们发现人们原本就习惯纪念和分享：</h3>
          <ol class="orbit-olist is-rich">
            <li>
              <b>买下那一刻值得被记住</b>
              <p class="orbit-body-s">美国婚恋平台 The Knot 2019 年调研了 2 万多对新人，九成以上会在社交媒体宣布订婚，十对里有一对会请摄影师拍下求婚。</p>
            </li>
            <li>
              <b>之后还有很多日子也值得纪念</b>
              <p class="orbit-body-s">世界黄金协会的调研里，结婚纪念日也是中国女性给自己买金饰的重要时刻；Lisa 平时也常和朋友聊 Tiffany。</p>
            </li>
          </ol>
          <p class="orbit-body">因此我们提出了三个问题：<b>谁来拍、放在哪里、之后的日子怎么照顾它？</b></p>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>谁来拍：让顾问在店里拍下那一刻</h3>
          <p class="orbit-body">最值得留下的就是买下的瞬间，可用户很难自己拍好。</p>
          <p class="orbit-body">让她事后自己上传，门店零成本，但那只是一个普通相册，和作品、品牌都没有关系。</p>
          <p class="orbit-body">所以我们选择<b>由顾问在店里拍下并上传</b>，她回到线上打开、选相框、并分享。</p>
          ${phoneGroup([
            { n: 36, alt: '打开顾问上传的专属纪念照界面', caption: '打开顾问上传的专属纪念照' },
            { n: 37, alt: '选择纪念照相框界面', caption: '选相框：流光匠心、美妙奇遇、趣味蓝盒、AI 相框……也可以“不展示作品”' },
            { n: 38, alt: '编辑纪念照界面：更换照片与下载原图', caption: '她可以“更换照片”“下载原图”' }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">“但顾问要多做一步，门店忙的时候不一定顾得上。”</p>
          <p class="orbit-body-s">所以她也能随时“更换照片”和“下载原图” —— 就算顾问没拍好，这份回忆也能由用户自己补充。</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>放在哪里：照片和作品，沿着时间轴安放</h3>
          <p class="orbit-body">第一版的回忆页只放了购买记录，信息完整，但没有感情。为了把照片和作品连在一起，团队比较过四种组织方式：</p>
          <ul class="orbit-ulist">
            <li><b>只有照片</b>：像普通相册。</li>
            <li><b>只有纪念日日记</b>：要她自己写。</li>
            <li><b>只有时间轴</b>：有顺序，没内容。</li>
            <li><b>照片 + 作品放进时间轴（我们的选择）</b>：纪念日那天主动提起它，“关于作品”把每张照片连到作品详情、区块链证书和订单。</li>
          </ul>
          <p class="orbit-body">名字也从“Tiffany Memoirs”改成了更口语的“我的 Tiffany 回忆”。</p>
          ${phoneGroup([
            { n: 39, alt: '第一版回忆页长图：仅有购买记录', caption: '第一版：“陪伴你的 1204 天”，只有购买记录' },
            { n: 40, alt: '终版照片回忆与纪念日时间轴长图', caption: '照片回忆 + 纪念日：“今天是 09.07，是你的结婚纪念日”' }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>之后的日子：用“数字馆藏”照顾每一年</h3>
          <p class="orbit-body">照片留住了感情，但作品本身还需要被养护 —— 我们抽查的周大福，改圈、清洗都要凭销售单去门店。</p>
          <p class="orbit-body">而我们选择让每件买下的作品都进入<b>数字馆藏</b>：</p>
          <ul class="orbit-ulist">
            <li><b>可看可验</b>：支持 360° 查看，附区块链证书和钻石鉴定书。</li>
            <li><b>长期服务</b>：下方直接接着养护、钻石改造和客服。</li>
            <li><b>售后归位</b>：此前从钻戒页拿掉的退换说明也放在这里，照顾的是她已经拥有的作品。</li>
          </ul>
          ${phoneGroup([
            { n: 41, alt: '数字馆藏与证书早期线框草图', caption: '草图' },
            { n: 42, alt: '终版 My Tiffany Collections 数字馆藏长图', caption: 'My Tiffany Collections：360° 查看、Tiffany Care 已保障天数、售后权益有效期' }
          ])}
        </div>

        <div class="orbit-subblock">
          <h3 class="orbit-h3">体验闭环</h3>
          <p class="orbit-body">最后，我们站在Lisa 的视角，把“到店”和“纪念”连成一条完整的体验。</p>
        </div>
        ${pairFigure(43, 'Lisa 视角“她的第一件 Tiffany”体验闭环流程图')}
      `
    },
    {
      id: 'structure',
      navTitle: '结构 · 信息架构',
      group: 'SOLUTION',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>怎么做到 · 结构</p>
          <h2 class="orbit-h2">把“服务”并进“我的Tiffany”，三个入口包含整段关系</h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">在满足三个挑战后，接下我们要思考如何融合进同一套结构中，避免变成三个各做各的功能。</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">我们一共探索了三次</h3>
          <p class="orbit-body"><b>第一版（R1）</b>按品牌想展示的内容分了“会员福利 / 品牌 / 探索”，预约到店和售后养护都收在会员中心里。</p>
          <p class="orbit-body"><b>第二版（R2）</b>改按客人要做的事分，拆成四个入口：探索、Tiffany服务、线下体验、我的。</p>
          <p class="orbit-body">但养护、钻石承诺、定制镌刻、专属顾问，<b>都要先有一件买下的作品才用得上</b>——单独占一个入口，反而让她多找一层。</p>
          <p class="orbit-body"><b>第三版（我们的选择）</b>所以最终我们把服务并进“我的Tiffany”，剩下的三个入口正好接住三段旅程：在“探索”心动，在“线下体验”到店，在“我的Tiffany”纪念。</p>
        </div>
        ${phoneGroup([
          { n: 44, alt: '终版底部导航入口一：探索' },
          { n: 45, alt: '终版底部导航入口二：我的Tiffany' },
          { n: 46, alt: '终版底部导航入口三：线下体验' }
        ])}
        <div class="orbit-prose">
          <p class="orbit-body">我们还用最初定义的五类会员核对了一遍：从注册未购买到高珠活动邀约，每一类都有落脚的入口，每个入口也只做一件事。</p>
        </div>
        ${pairFigure(47, '五类会员汇聚到三个入口的极简结构推导图')}
        <details class="orbit-toggle">
          <summary>查看完整信息架构全景</summary>
          <div class="orbit-toggle-body">
            ${pairFigure(48, 'Tiffany 会员小程序完整信息架构全景图')}
          </div>
        </details>
      `
    },
    {
      id: 'impact',
      navTitle: '影响',
      group: 'IMPACT',
      cls: 'has-rule',
      render: () => `
        <div class="orbit-heading">
          <p class="orbit-eyebrow"><span class="orbit-eyebrow-rule" aria-hidden="true"></span>影响</p>
          <h2 class="orbit-h2">上线后我们<b>取得了不错的成果</b></h2>
        </div>
        <div class="orbit-prose">
          <p class="orbit-body">由于提案阶段时间紧，所以并没有做可用性测试。因此只能回到真实用户身上验证。</p>
          <p class="orbit-body">上线后，我认为这种行为变化需要更长时间才能显现。</p>
        </div>
        <div class="orbit-impact-grid orbit-reveal">
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">42%</span>
            <strong class="orbit-impact-label">新注册会员增长</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">68%</span>
            <strong class="orbit-impact-label">预约到店率</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">56%</span>
            <strong class="orbit-impact-label">顾问企业微信添加增长</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">29%</span>
            <strong class="orbit-impact-label">买下后 90 天回访率</strong>
          </div>
        </div>
        <p class="orbit-note">出于保密原因，我省略了这些指标的实际数值。</p>
        <div class="orbit-end-nav">
          <a class="orbit-back" href="#/work">← 返回全部作品</a>
        </div>
      `
    }
  ];

  function navHTML() {
    const groups = [...new Set(sections.map((s) => s.group))];
    return `<aside class="case-sidebar" aria-label="案例目录">
      <div class="case-sidebar-inner">
        ${groups.map((g) => `
          <div class="case-nav-group">
            <p>${g}</p>
            ${sections.filter((s) => s.group === g).map((s) =>
              `<button type="button" data-case-target="${s.id}">${s.navTitle}</button>`
            ).join('')}
          </div>
        `).join('')}
      </div>
    </aside>`;
  }

  function renderTiffanyCase() {
    return `<div class="page inner-page case-page case-orbit">
      <div class="case-layout">
        ${navHTML()}
        <article class="case-article">
          ${sections.map((s) => `<section class="orbit-section${s.cls ? ` ${s.cls}` : ''}" id="case-${s.id}" data-case-section="${s.id}">${s.render()}</section>`).join('')}
        </article>
        <div class="case-spacer" aria-hidden="true"></div>
      </div>
    </div>`;
  }

  let revealObserver = null;

  function updateTiffanyCaseChrome() {
    document.querySelectorAll('.case-orbit .orbit-screen-scroll').forEach((scroller) => {
      if (scroller.dataset.railBound) return;
      scroller.dataset.railBound = '1';
      const wrap = scroller.closest('.orbit-screen-wrap');
      const thumb = wrap && wrap.querySelector('.orbit-scroll-thumb');
      const syncRail = () => {
        if (!wrap || !thumb) return;
        const maxScroll = scroller.scrollHeight - scroller.clientHeight;
        if (maxScroll <= 2) {
          thumb.style.height = '100%';
          thumb.style.transform = 'translateY(0)';
          return;
        }
        const ratio = scroller.clientHeight / scroller.scrollHeight;
        const thumbPct = Math.max(14, Math.min(70, ratio * 100));
        const progress = scroller.scrollTop / maxScroll;
        const travelPct = (100 - thumbPct) * progress;
        thumb.style.height = `${thumbPct}%`;
        thumb.style.top = `${travelPct}%`;
        wrap.classList.toggle('is-scrolled', scroller.scrollTop > 12);
      };
      scroller.addEventListener('scroll', syncRail, { passive: true });
      const img = scroller.querySelector('img');
      if (img && !img.complete) img.addEventListener('load', syncRail, { once: true });
      requestAnimationFrame(syncRail);
    });

    // Subtle slow fade-in (380ms, no bounce) only for elements below viewport
    const targets = document.querySelectorAll('.case-orbit .orbit-reveal:not(.is-visible)');
    if (!targets.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -4% 0px', threshold: 0.02 });
    }
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  global.renderTiffanyCase = renderTiffanyCase;
  global.updateTiffanyCaseChrome = updateTiffanyCaseChrome;
  global.tiffanyCaseData = { sections, UI_META, PAIR_META };
})(window);
