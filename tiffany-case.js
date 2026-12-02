(function (global) {
  const ASSET_BASE = 'assets/tiffany-v3';

  // Pixel sizes of the optimised assets (generated from assets/tiffany-v3/meta.json).
  const DIMS = {'img-01-black': [2400, 1131], 'img-01-white': [2400, 1131], 'img-02': [1400, 910], 'img-03': [1400, 910], 'img-04': [1400, 910], 'img-05': [1400, 910], 'img-10-black': [1653, 1434], 'img-10-white': [1653, 1434], 'img-11-black': [2000, 1157], 'img-11-white': [2000, 1157], 'img-13': [750, 1624], 'img-14': [750, 1624], 'img-15': [750, 1624], 'img-16-black': [3200, 2845], 'img-16-white': [3200, 2845], 'img-18-black': [3200, 3639], 'img-18-white': [3200, 3639], 'img-19': [750, 1624], 'img-20': [375, 812], 'img-21': [375, 812], 'img-22': [375, 812], 'img-23': [375, 2124], 'img-24': [375, 812], 'img-25': [750, 1624], 'img-26-black': [3081, 3679], 'img-26-white': [3081, 3679], 'img-27': [375, 1611], 'img-28': [750, 4092], 'img-29': [375, 812], 'img-30': [375, 812], 'img-31': [375, 812], 'img-32': [750, 2720], 'img-33': [750, 3074], 'img-34': [750, 1624], 'img-35': [375, 812], 'img-36': [375, 812], 'img-37': [375, 812], 'img-38': [375, 812], 'img-39': [375, 1873], 'img-40': [750, 2716], 'img-41': [375, 1317], 'img-42': [750, 3190], 'img-44': [750, 1624], 'img-45': [750, 1624], 'img-46': [750, 1624], 'img-48-black': [2215, 1382], 'img-48-white': [2215, 1382], 'persona-leo-black': [690, 650], 'persona-leo-white': [690, 650], 'persona-lisa-black': [552, 700], 'persona-lisa-white': [552, 700]};

  // Long screens scroll inside their frame; everything else shows at full height.
  const SCROLLING = new Set([23, 27, 28, 32, 33, 39, 40, 41, 42]);

  const pad2 = (n) => String(n).padStart(2, '0');
  const src = (name) => `${ASSET_BASE}/${name}.webp`;

  function escAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function img(name, alt, cls, eager) {
    const [w, h] = DIMS[name];
    return `<img class="${cls}" src="${src(name)}" alt="${escAttr(alt)}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
  }

  // Theme pair: the light and dark versions of the same artwork.
  function themed(base, alt, eager) {
    return img(`${base}-white`, alt, 'orbit-theme-img is-light', eager) + img(`${base}-black`, alt, 'orbit-theme-img is-dark', eager);
  }

  const ZOOM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>';

  // Detailed diagrams and screenshots: shown at plate width, open full size on click.
  function plate(n, alt, opts = {}) {
    const base = `img-${pad2(n)}`;
    const cls = ['orbit-figure', 'orbit-reveal'];
    if (opts.kind) cls.push(`is-${opts.kind}`);
    const zoom = opts.zoom !== false;
    const media = themed(base, alt, opts.eager);
    const frame = zoom
      ? `<button type="button" class="orbit-media-frame is-zoomable" data-zoom="${base}" aria-label="放大查看：${escAttr(alt)}">${media}<span class="orbit-zoom-hint">${ZOOM_ICON}</span></button>`
      : `<div class="orbit-media-frame">${media}</div>`;
    const cap = opts.caption ? `<figcaption class="orbit-caption">${opts.caption}</figcaption>` : '';
    return `<figure class="${cls.join(' ')}" data-img="${pad2(n)}">${frame}${cap}</figure>`;
  }

  function phoneFigure(n, alt, caption) {
    const name = `img-${pad2(n)}`;
    const isScroll = SCROLLING.has(n);
    const screen = img(name, alt, 'orbit-screen-img');
    const inner = isScroll
      ? `<div class="orbit-screen-scroll" tabindex="0" role="region" aria-label="${escAttr(alt)}，框内可上下滑动浏览">${screen}</div>`
      : screen;
    const rail = isScroll ? '<div class="orbit-scroll-rail" aria-hidden="true"><span class="orbit-scroll-thumb"></span></div>' : '';
    const scrollNote = isScroll ? '<span class="orbit-scroll-note" aria-hidden="true">框内可上下滚动</span>' : '';
    const cap = caption || isScroll
      ? `<figcaption class="orbit-caption">${caption || ''}${scrollNote}</figcaption>`
      : '';
    return `<figure class="orbit-phone-unit" data-img="${pad2(n)}"${isScroll ? ' data-scrollable="true"' : ''}>
      <div class="orbit-screen-wrap${isScroll ? ' is-scrollable' : ''}">
        <div class="orbit-screen-box">${inner}</div>
        ${rail}
      </div>
      ${cap}
    </figure>`;
  }

  function phoneGroup(items) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : 'is-three';
    return `<div class="orbit-stage orbit-reveal"><div class="orbit-phone-group ${cls}">${items.map((it) => phoneFigure(it.n, it.alt, it.caption)).join('')}</div></div>`;
  }

  function findingCard(n, title, body) {
    return `<figure class="orbit-finding orbit-reveal" data-img="${pad2(n)}">
      <div class="orbit-finding-photo">${img(`img-${pad2(n)}`, title, 'orbit-photo-img')}</div>
      <figcaption>
        <strong class="orbit-finding-title">${title}</strong>
        <span class="orbit-finding-body">${body}</span>
      </figcaption>
    </figure>`;
  }

  function overviewEntry(eyebrow, title, body, n, alt) {
    return `<div class="orbit-entry">
      <div class="orbit-entry-copy">
        <p class="orbit-entry-eyebrow">${eyebrow}</p>
        <h3 class="orbit-h3">${title}</h3>
        <p class="orbit-body-s">${body}</p>
      </div>
      ${phoneFigure(n, alt)}
    </div>`;
  }

  function chapterHead(mark, title, challenge) {
    return `<header class="orbit-heading">
      ${mark ? `<p class="orbit-mark">${mark}</p>` : ''}
      <h2 class="orbit-h2">${title}</h2>
      ${challenge ? `<p class="orbit-challenge">${challenge}</p>` : ''}
    </header>`;
  }

  /* ---------- Diagrams rebuilt as live type (previously flattened images) ---------- */

  // Was img-06
  function directionStatement() {
    return `<figure class="orbit-statement orbit-reveal" aria-label="第一条方向：在他拿不定主意时，帮上忙">
      <p class="orbit-statement-label"><span lang="en">Our first direction</span>第一条方向</p>
      <p class="orbit-statement-text">在他拿不定主意时，帮上忙</p>
    </figure>`;
  }

  // Was img-07
  function personaPlate() {
    const persona = (key, name, line, needs) => `<div class="orbit-persona">
      <div class="orbit-persona-photo">${themed(`persona-${key}`, name)}</div>
      <div class="orbit-persona-copy">
        <p class="orbit-persona-name" lang="en">${name}</p>
        <p class="orbit-persona-line">${line}</p>
        <p class="orbit-persona-label">现状与诉求</p>
        <ul class="orbit-persona-needs">${needs.map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
    </div>`;
    return `<figure class="orbit-diagram orbit-personas orbit-reveal" aria-label="两位人物：Leo 与 Lisa 的现状与诉求">
      <p class="orbit-diagram-title" lang="en">User Persona</p>
      <div class="orbit-persona-grid">
        ${persona('leo', 'Leo', '准备求婚的 88 后男士 · 来自初步调研', ['想办一场特别、合她心意的求婚', '挑戒与想方案同步，多找朋友商量', '不懂钻戒，也不知如何策划求婚', '外向想请朋友见证，内向怕尴尬'])}
        ${persona('lisa', 'Lisa', 'The Young Trend Setter · 现状', ['常和朋友聊 Tiffany，关注心仪作品', '把喜欢的存进心愿单，却缺进店理由', '买下之后只剩单据，难留住那一天'])}
      </div>
    </figure>`;
  }

  // Was img-08
  function journeyTable() {
    const rows = [
      ['01', '心动', '准备求婚的他', '想求婚，先上网搜攻略', '攻略多教先买戒指<br>10:9331', ''],
      ['02', '询问意见', '', '和朋友商量', '10:9327', ''],
      ['03', '确认品牌', '', '直接问她喜欢哪个品牌', '10:9330 / 10:9352', ''],
      ['04', '线上选戒', '', '上品牌官网、小程序，<br>按 4C 和款式挑一枚', '10:9430<br>7 个品牌公开资料', '线上都在帮他“挑一枚”，<br>没人帮他想怎么求婚'],
      ['05', '到店', 'Lisa', '和朋友聊 Tiffany，<br>存进心愿单', '10:1285', ''],
      ['06', '停在收藏', '', '心愿单停在收藏', '推测', ''],
      ['07', '预约到店', '', '线上预约：选门店、<br>目的、时间', '抽查 Cartier 官网预约说明', ''],
      ['08', '顾问接待', '', '到店时，顾问不知道<br>她想看哪一件', '推测', '从“喜欢”到<br>“出门去店里”，<br>缺一个具体的理由'],
      ['09', '买下之后', '两个人都会走到这里', '在精品店买下', '成交只在精品店', ''],
      ['10', '收取凭证', '', '拿到销售单、证书和保卡', '抽查周大福售后说明', ''],
      ['11', '查看账户', '', '线上账户里，是订单和物流', '抽查周大福售后说明', ''],
      ['12', '迎来纪念日', '', '纪念日到了，品牌不在场', '纪念日是重要的购买时刻<br>世界黄金协会 2025', '买下之后，她和品牌之间<br>只剩一张单据']
    ];
    const body = rows.map(([no, stage, sub, action, evidence, pain]) => `<tr class="${sub ? 'is-phase-start' : ''}${pain ? ' has-pain' : ''}">
        <th scope="row"><span class="orbit-journey-no">${no}</span><span class="orbit-journey-stage">${stage}${sub ? `<small>${sub}</small>` : ''}</span></th>
        <td data-label="Actions">${action}</td>
        <td data-label="Evidence" class="orbit-journey-evidence">${evidence}</td>
        <td data-label="Pain Points" class="orbit-journey-pain">${pain}</td>
      </tr>`).join('');
    return `<figure class="orbit-diagram orbit-journey orbit-reveal" aria-label="现状用户旅程图（USER JOURNEY）">
      <p class="orbit-diagram-title" lang="en">User Journey</p>
      <table>
        <thead><tr><th scope="col">Stage</th><th scope="col">Actions</th><th scope="col">Evidence</th><th scope="col">Pain Points</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </figure>`;
  }

  // Was img-09
  function onlineStats() {
    const brands = ['Tiffany', 'Cartier', 'Bvlgari', 'De Beers', '周大福', '周生生', 'DR'];
    const row = (on) => `<ul class="orbit-brand-row">${brands.map((b, i) => `<li class="${on[i] ? 'is-on' : ''}"><span class="orbit-brand-dot" aria-hidden="true"></span><span class="orbit-brand-name">${b}</span><span class="visually-hidden">${on[i] ? '：能' : '：不能'}</span></li>`).join('')}</ul>`;
    return `<figure class="orbit-diagram orbit-stats orbit-reveal" aria-label="7 个珠宝品牌线上服务调研数据对比：6/7 能在线上挑戒指，0/7 能在线上帮他想求婚">
      <div class="orbit-stats-col">
        <p class="orbit-stats-kicker" lang="en">Research online first</p>
        <p class="orbit-stats-title">从网络论坛或社交媒体获取首饰信息</p>
        <p class="orbit-stats-big">58<span>%</span></p>
        <div class="orbit-stats-bar" aria-hidden="true"><span style="width:58%"></span></div>
        <div class="orbit-stats-scale" aria-hidden="true"><span>0</span><span>100%</span></div>
        <p class="orbit-stats-note">受访者为中国女性，品类为金饰<br>来源：世界黄金协会</p>
      </div>
      <div class="orbit-stats-col">
        <p class="orbit-stats-kicker" lang="en">What 7 jewellers offer online</p>
        <p class="orbit-stats-title">7 个珠宝品牌的线上服务</p>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">6</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">能在线上挑戒指</span></p>
          ${row([1, 1, 0, 1, 1, 1, 1])}
        </div>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">0</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">能在线上帮他想求婚</span></p>
          ${row([0, 0, 0, 0, 0, 0, 0])}
        </div>
        <p class="orbit-stats-note">挑戒指：按 4C 选钻、定制戒托、预约到店或在线顾问。Cartier 的求婚策划在门店，DR 的求婚仪式由人工策划<br>整理作品集时查阅各品牌公开资料</p>
      </div>
    </figure>`;
  }

  // Was img-12
  function challengePlate() {
    return `<figure class="orbit-diagram orbit-challenge-plate orbit-reveal" aria-label="核心挑战与需求汇合：From proposal to lasting trust">
      <p class="orbit-diagram-title" lang="en">From proposal to lasting trust</p>
      <div class="orbit-question">
        <p class="orbit-question-label">挑战</p>
        <blockquote class="orbit-question-text">我们怎样才能在他拿不定主意时<em>先帮上忙</em>，<br>让这份信任把他带进精品店，<br>再把这段关系延续到之后的每个纪念日？</blockquote>
      </div>
      <div class="orbit-needs">
        <div class="orbit-needs-col">
          <p class="orbit-needs-label">用户需求</p>
          <dl>
            <div><dt>他</dt><dd>想办好一场求婚，挑对一枚戒指；可两件事他都拿不准</dd></div>
            <div><dt lang="en">Lisa</dt><dd>心愿单里有喜欢的那件，缺一个走进店里的理由；买下之后，那一天没留下什么</dd></div>
          </dl>
        </div>
        <div class="orbit-needs-col">
          <p class="orbit-needs-label">业务需求</p>
          <dl>
            <div><dt>关系</dt><dd>开启爱情之旅，离自己的顾问更近</dd></div>
            <div><dt>运营</dt><dd>更多人注册、预约到店、常回来；会员数据能分人群运营</dd></div>
          </dl>
        </div>
      </div>
    </figure>`;
  }

  // Was img-17
  function reversePlate() {
    const col = (stage, from, toA, toB, toC, now) => `<li>
      <p class="orbit-reverse-stage">${stage}</p>
      <p class="orbit-reverse-from"><s>${from}</s></p>
      <span class="orbit-reverse-line" aria-hidden="true"></span>
      <p class="orbit-reverse-to">${toA}<em>${toB}</em>${toC}</p>
      <p class="orbit-reverse-now">现状：${now}</p>
    </li>`;
    return `<figure class="orbit-diagram orbit-reverse orbit-reveal" aria-label="三处现状与目标转化对照图">
      <ol>
        ${col('心动', '只帮他挑一枚', '陪他', '一起想清楚', '', '线上服务都在帮他挑礼物')}
        ${col('到店', '心愿单只是收藏', '给她', '一个出门的理由', '', '预约约的是门店和时间')}
        ${col('纪念', '只剩一张单据', '把', '那一天', '留下来', '售后凭销售单去门店')}
      </ol>
    </figure>`;
  }

  // Was img-43
  function loopPlate() {
    const steps = [
      ['00', '心愿单 · 我的Tiffany', [['还没有第一件 Tiffany'], ['和朋友聊，存进心愿单']]],
      ['01', '', [['决定买第一件']]],
      ['02', '到店 · 线下体验', [['线上预约，去店里看那一件', 1], ['在店里买下']]],
      ['03', '纪念 · 我的Tiffany', [['顾问准备的小惊喜'], ['和第一件 Tiffany 合影']]],
      ['04', '', [['顾问上传照片', 1], ['存进“我的第一件 Tiffany”', 1]]],
      ['05', '', [['回家重温'], ['打开纪念照', 1]]],
      ['06', '', [['发到小红书']]]
    ];
    return `<figure class="orbit-diagram orbit-loop orbit-reveal" aria-label="Lisa 视角“她的第一件 Tiffany”体验闭环流程图">
      <p class="orbit-diagram-title">她的第一件 Tiffany</p>
      <ol class="orbit-loop-steps">
        ${steps.map(([no, stage, items]) => `<li class="${no === '05' ? 'is-later' : ''}">
          <span class="orbit-loop-no">${no}</span>
          <p class="orbit-loop-stage"${stage ? '' : ' aria-hidden="true"'}>${stage}</p>
          <ul>${items.map(([t, mark]) => `<li${mark ? ' class="is-touch"' : ''}>${t}</li>`).join('')}</ul>
        </li>`).join('')}
      </ol>
    </figure>`;
  }

  // Was img-47
  function convergePlate() {
    const group = (types, entry, note) => `<li class="orbit-converge-col is-${types.length}">
      <ul class="orbit-converge-types">${types.map(([n, t]) => `<li><span>${n}</span>${t}</li>`).join('')}</ul>
      <svg class="orbit-converge-lines" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
        ${types.length === 2 ? '<path d="M50 0 C50 34 100 30 100 60"/><path d="M150 0 C150 34 100 30 100 60"/>' : '<path d="M100 0 V60"/>'}
      </svg>
      <p class="orbit-converge-entry">${entry}</p>
      <p class="orbit-converge-note">${note}</p>
    </li>`;
    return `<figure class="orbit-diagram orbit-converge orbit-reveal" aria-label="五类会员汇聚到三个入口的极简结构推导图">
      <p class="orbit-diagram-title">五类会员</p>
      <ol>
        ${group([['1', '注册未购买'], ['2', '<span lang="en">Love &amp; Engagement</span>']], '探索 · 心动', '还没买、正在准备求婚的人')}
        ${group([['3', '精品店预约的客人'], ['4', 'Blue Box Cafe 预约的客人']], '线下体验 · 到店', '要去精品店、Café、看展的人')}
        ${group([['5', '高珠活动邀约']], '我的Tiffany · 纪念', '不对应某一类：每一类会员买下之后，都会回到这里')}
      </ol>
    </figure>`;
  }

  const sections = [
    {
      id: 'opener',
      navTitle: '一枚戒指之后',
      group: 'Prologue',
      cls: 'is-opener',
      render: () => `
        <a class="orbit-back" href="#/work">← 全部作品</a>
        <header class="orbit-opener">
          <h1 class="orbit-display">一枚戒指之后</h1>
          <p class="orbit-lead">如何与用户建立一段很长的关系？</p>
        </header>
        <div class="orbit-opener-body">
          <div class="orbit-opener-prose">
            <p class="orbit-body">会员体系值得做，是因为它能让顾客一次次回来。对 Tiffany 来说，<b>这段关系可以从求婚开始</b>：那是人生大事，他却往往既不懂钻戒，也没办过求婚。能不能从这一天开始，一直走下去？</p>
            <p class="orbit-body">我参与设计了 Tiffany 中国全新的 CRM 会员小程序。</p>
          </div>
          <dl class="orbit-meta">
            <div><dt>项目</dt><dd>Tiffany 中国 · CRM 会员小程序</dd></div>
            <div><dt>状态</dt><dd>正式交付的提案，已上线</dd></div>
            <div><dt>年份</dt><dd>2024.08.29 – 2024.09.21</dd></div>
          </dl>
        </div>
        ${plate(1, 'Tiffany 中国 CRM 会员小程序封面视觉', { kind: 'cover', eager: true, zoom: false })}
      `
    },
    {
      id: 'background',
      navTitle: '项目背景',
      group: 'Context',
      cls: 'has-rule',
      render: () => `
        ${chapterHead('', '项目背景')}
        <div class="orbit-prose">
          <p class="orbit-body">订婚戒指往往只买一次。Tiffany 想从这一天开始，<b>和客人建立一段长期关系</b>。</p>
          <p class="orbit-body">2024 年，Tiffany 中国要推出一个全新的 CRM 会员小程序。它不负责成交，成交仍在精品店完成。<b>它负责把客人和品牌、和自己的顾问连在一起</b>，并让会员数据以后能分人群运营。</p>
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
      group: 'Context',
      cls: 'is-compact-top',
      render: () => `
        ${chapterHead('', '我的角色')}
        <div class="orbit-prose">
          <p class="orbit-body">2024 年 8 月底到 9 月下旬，我们三人团队为 Tiffany 中国完成了这份提案：两位 UX 设计师，一位视觉设计师。<b>我参与了调研、信息架构和交互原型，并负责高保真原型的视觉设计。</b></p>
          <p class="orbit-body">我们交付了三段核心体验的全部高保真页面和交互演示。</p>
          <p class="orbit-body">提案正式交付后，小程序上线了。</p>
        </div>
      `
    },
    {
      id: 'research-early',
      navTitle: '初步调研',
      group: 'Research',
      render: () => `
        ${chapterHead('初步调研', '准备求婚的 88 后男士不知道从哪里开始')}
        <div class="orbit-prose">
          <p class="orbit-body">项目开始时，我们手里只有品牌的四个目标，还没有具体的设计方向。最初我们认为Tiffany虽然也服务自己来选产品的年轻女性，但一段会员关系最可能从订婚戒指开始，所以我们先去了解准备求婚的男士。</p>
          <p class="orbit-body">我们对准备求婚的男士做了问卷和访谈，想知道他们求婚时遇到哪些难处、又是怎么应对的。</p>
          <p class="orbit-body">两个先出来的结果定下了范围：88 年前出生的受访者大多顺其自然地结婚，没有求婚环节，所以后面<b>只看 88 后</b>；在受访男士买珠宝的各种场合里，<b>求婚排在最前面</b>，印证了从求婚开始的判断。</p>
        </div>
        <div class="orbit-findings">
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
      group: 'Research',
      render: () => `
        ${chapterHead('发现', '两个分不开的决定他都拿不准')}
        <div class="orbit-prose">
          <p class="orbit-body">把这几条放在一起看，用户面对的是两个分不开、又都拿不准的决定：<b>怎么求婚，送哪一枚</b>。一份更准的钻戒推荐解决不了这件事；</p>
          <p class="orbit-body">他需要的是在拿不定主意时，有人帮他把两件事一起想清楚，而且照顾到他是什么样的人。<b>谁在这时帮上忙，谁就更可能得到他的信任。</b></p>
        </div>
        ${directionStatement()}
      `
    },
    {
      id: 'research-deep',
      navTitle: '深入调研',
      group: 'Research',
      render: () => `
        ${chapterHead('深入调研', '会员关系在心动、到店、纪念三处断开')}
        <div class="orbit-prose">
          <p class="orbit-body"><b>求婚只是这段关系的第一天。</b>品牌要的是从这一天开始的长期关系；如果在最重要的这一次，他都只能靠猜、靠问，那走进店里、买下之后，又有谁陪着他们？</p>
          <p class="orbit-body">所以我们把视线从“他怎么求婚”，放宽到<b>一位会员和 Tiffany 的整段关系</b>。</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">两个人物</h3>
          <p class="orbit-body">我们用两个人物，把一位会员和 Tiffany 的关系从头走到尾。</p>
          <ul class="orbit-ulist">
            <li>准备求婚的他（Leo），是把初步调研的问卷和访谈归纳成的一个人，他的故事从求婚开始。</li>
            <li>Lisa 是我们为“The Young Trend Setter”这类会员写的人物：常和朋友聊 Tiffany，喜欢的作品先存进心愿单；到店和买下之后，用她来讲。</li>
          </ul>
        </div>
        ${personaPlate()}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">沿着现状走一遍</h3>
          <p class="orbit-body">两个人的路在“到店”汇合：挑求婚钻戒也好，挑第一件 Tiffany 也好，最后都要走进精品店、见到顾问。我们把调研便签、补查的公开资料和两次品牌抽查放在一起，画出他们现在的路。走一遍，<b>有三处会断开</b>。</p>
        </div>
        ${journeyTable()}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ① · 心动</p>
          <h3 class="orbit-h3">线上没人帮他想求婚</h3>
          <p class="orbit-body">沿着他的现状往前走，第一步是在线上做功课：奢侈品客人习惯先在线上研究、再去店里买，买首饰的信息也越来越多来自网上。</p>
          <p class="orbit-body">可走到这一步我们发现，线上能得到的帮助几乎都在“挑一枚”。提案时团队就观察到这一点；整理作品集时我们又查了 7 个珠宝品牌：<b>6 个能在线上挑戒指，没有一个能在线上帮他想求婚</b>。</p>
        </div>
        ${onlineStats()}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ② · 到店</p>
          <h3 class="orbit-h3">心愿单不会把人带进店</h3>
          <p class="orbit-body">走到“到店”，换成 Lisa：她把喜欢的作品存进心愿单，可成交只在精品店，心愿单只是收藏。</p>
          <p class="orbit-body">我们抽查了 Cartier 官网的到店预约，要填的是门店、来访目的、时间和联系方式，没有一步能写想看哪一件。<b>她缺一个具体的到店理由</b>；到了店里，顾问也不知道她为什么来。</p>
        </div>
        ${plate(10, 'Cartier 官网到店预约页面抽查截图', { kind: 'shot' })}

        <div class="orbit-subblock">
          <p class="orbit-tag">断开 ③ · 纪念</p>
          <h3 class="orbit-h3">买下之后只剩一张单据</h3>
          <p class="orbit-body">再往后走到买下之后。我们抽查了周大福的会员账户和售后：线上能看订单和物流，清洗、改圈要凭销售单去门店，<b>没有一处留住买下的那一天</b>。</p>
          <p class="orbit-body">可买下之后的时刻还很多，世界黄金协会的调研里，结婚纪念日仍是中国女性给自己买金饰的重要时刻。</p>
        </div>
        ${plate(11, '周大福官网售后服务说明抽查截图', { kind: 'shot' })}

        <div class="orbit-subblock">
          <h3 class="orbit-h3">品牌想要的，也落在这三段上</h3>
          <p class="orbit-body">品牌希望更多客人注册、预约到店、买下之后愿意再打开小程序，正好对着这三段。</p>
          <p class="orbit-body">设计也要<b>守住几条边界</b>：钻戒价格只由顾问当面讲，成交在精品店，每次预约都有店长和顾问跟进，订阅提醒只能在用户点击时申请。</p>
        </div>
      `
    },
    {
      id: 'reframe',
      navTitle: '重新定义问题',
      group: 'Reframe',
      render: () => `
        ${chapterHead('重新定义问题', '品牌只在他“买”的那一刻出现吗？')}
        <div class="orbit-prose">
          <p class="orbit-body">把三处断开和品牌想要的放在一起看，线上的服务都把他当成来挑货的买家，可<b>他其实是在做一个重要的人生决定</b>。大多品牌只在他“买”的那一刻出现，但<b>他拿不定主意的时候，和买下之后，品牌都不在</b>。</p>
          <p class="orbit-body">所以我们要回答的是：</p>
        </div>
        ${challengePlate()}
      `
    },
    {
      id: 'overview',
      navTitle: '方案总览',
      group: 'Solution',
      cls: 'has-rule',
      render: () => `
        ${chapterHead('方案总览', '三个入口各对应一段旅程')}
        <div class="orbit-stage orbit-entries orbit-reveal">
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
      group: 'Solution',
      render: () => `
        ${chapterHead('怎么做到 · 策略', '我们是如何做出满足客户与用户需求的方案？')}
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
          <p class="orbit-body">摊开后有两点清楚了：<b>小程序要补上三处空白</b>；价格和成交留给顾问和精品店，小程序负责把人带到顾问面前。每个人的性格、预算也不同，<b>设计不能只照顾一种人</b>。</p>
        </div>
        ${plate(16, '情景变量结构图（context map）')}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">把现状反过来，就是要去的地方</h3>
        </div>
        ${reversePlate()}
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
      group: 'Solution',
      render: () => `
        ${chapterHead('怎么做到 · 心动', '用已有信息开场，把求婚和钻戒一起想清楚', '挑战 ①：帮没办过求婚的他，把“怎么求婚”和“送哪一枚”一起想清楚')}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">先发散：找 AI 能做的事</h3>
          <p class="orbit-body">多数珠宝品牌只在线上帮客人挑礼物，我们想<b>用 AI 帮他把“怎么求婚”一起想清楚</b>。</p>
          <p class="orbit-body">脑暴时，我们围绕四个环节展开——问他什么、生成什么、之后怎么办、怎么买，光提问维度就列了九类。</p>
        </div>
        ${plate(18, 'AI 求婚脑暴发散图（BRAIN STORMING）')}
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
          <p class="orbit-body">原先第一版上来就提问，可<b>他最大的难处正是不知道从哪开始</b>。</p>
          <p class="orbit-body">小程序手里本来就有他的购买记录，最后改为先开口：“这是蒂芙尼陪伴你的 1204 天”——<b>他只需确认或编辑</b>，起步门槛和要答的题都变少了。</p>
          ${phoneGroup([
            { n: 19, alt: 'Tiffany 求婚定制开场界面' },
            { n: 20, alt: '终版开场：这是蒂芙尼陪伴你的 1204 天' }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>从“描述她”改成“回忆你们”</h3>
          <p class="orbit-body">让他看四张图选“她平常喜欢穿什么服饰”。但调研里他连她偏爱哪个品牌都要去问，这类题他也许答不准；<b>两人一起做过的事，他反倒记得很清楚</b>。</p>
          <p class="orbit-body">所以我们后来又补充了更多轻量的“二选一“（如“周末更喜欢看展还是购物”），并加上 02/08 进度提示，降低作答压力。</p>
          ${phoneGroup([
            { n: 21, alt: '早期四选一提问：她的日常服饰类型' },
            { n: 22, alt: '终版二选一提问：02/08 周末更喜欢购物还是看展' }
          ])}
        </div>

        <div class="orbit-decision is-split">
          <div class="orbit-split-copy">
            <h3 class="orbit-decision-title"><span class="orbit-num">03</span>结果可追溯、可单块重来</h3>
            <p class="orbit-body">AI 很难一次给对。<b>看得清结果从哪来，他才信；能单独改，他才敢用。</b>选了“看展”，方案就会对应生成“一场为她策划的艺术展”；方案、誓词、钻戒三块也各自支持换一换、编辑和手动修改。</p>
          </div>
          <div class="orbit-stage orbit-split-media orbit-reveal">
            <div class="orbit-phone-group is-one">${phoneFigure(23, 'AI 求婚定制完整结果页：艺术展方案、钻戒与誓词')}</div>
          </div>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">04</span>引导页删掉“技术卖点”，只讲他的难处</h3>
          <p class="orbit-body">早期引导页强调由“Ai”算法和婚礼策划专家呈现，但<b>他在意的不是工具多厉害，而是自己的求婚</b>。</p>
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
          ${plate(26, '钻戒页「安心购买」脑暴与终版收敛图')}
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
      group: 'Solution',
      render: () => `
        ${chapterHead('怎么做到 · 到店', '预约从一件作品开始', '挑战 ②：帮收藏了心愿单的她，把“喜欢”变成一个具体的到店理由')}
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
          <p class="orbit-body">预约成功页也把“鉴赏 1 件作品”写在地址和时间前面——<b>她清楚自己为什么出门</b>，顾问也能提前知道她想看什么。</p>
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
      group: 'Solution',
      render: () => `
        ${chapterHead('怎么做到 · 纪念', '让买下之后，不止剩下一张单据', '挑战 ③：怎样把那一天留下来，让她还有理由再打开小程序？')}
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
          <p class="orbit-body">第一版的回忆页只放了购买记录，<b>信息完整，但没有感情</b>。为了把照片和作品连在一起，团队比较过四种组织方式：</p>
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
        ${loopPlate()}
      `
    },
    {
      id: 'structure',
      navTitle: '结构 · 信息架构',
      group: 'Solution',
      render: () => `
        ${chapterHead('怎么做到 · 结构', '把“服务”并进“我的Tiffany”，三个入口包含整段关系')}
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
          <p class="orbit-body">我们还用最初定义的五类会员核对了一遍：从注册未购买到高珠活动邀约，<b>每一类都有落脚的入口，每个入口也只做一件事</b>。</p>
        </div>
        ${convergePlate()}
        <details class="orbit-toggle">
          <summary>查看完整信息架构全景</summary>
          <div class="orbit-toggle-body">
            ${plate(48, 'Tiffany 会员小程序完整信息架构全景图')}
          </div>
        </details>
      `
    },
    {
      id: 'impact',
      navTitle: '影响',
      group: 'Impact',
      cls: 'has-rule',
      render: () => `
        ${chapterHead('影响', '上线后我们取得了不错的成果')}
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
      <div class="case-sidebar-scroll">
        <div class="case-sidebar-inner">
          ${groups.map((g) => `
            <div class="case-nav-group">
              <p lang="en">${g}</p>
              ${sections.filter((s) => s.group === g).map((s) =>
                `<button type="button" data-case-target="${s.id}">${s.navTitle}</button>`
              ).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    </aside>`;
  }

  function lightboxHTML() {
    return `<div class="orbit-lightbox" role="dialog" aria-modal="true" aria-label="放大查看" hidden>
      <button type="button" class="orbit-lightbox-close" aria-label="关闭"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      <div class="orbit-lightbox-scroll"><img alt=""></div>
    </div>`;
  }

  function renderTiffanyCase() {
    return `<div class="page inner-page case-page case-orbit">
      <div class="case-layout">
        ${navHTML()}
        <article class="case-article">
          ${sections.map((s) => `<section class="orbit-section${s.cls ? ` ${s.cls}` : ''}" id="case-${s.id}" data-case-section="${s.id}">${s.render()}</section>`).join('')}
        </article>
      </div>
      ${lightboxHTML()}
    </div>`;
  }

  /* ---------- Behaviour ---------- */

  let revealObserver = null;
  let lastZoomTrigger = null;

  function openLightbox(trigger) {
    const box = document.querySelector('.case-orbit .orbit-lightbox');
    if (!box) return;
    const dark = document.body.classList.contains('dark');
    const base = trigger.dataset.zoom;
    const name = `${base}-${dark ? 'black' : 'white'}`;
    const image = box.querySelector('img');
    image.src = src(name);
    image.alt = trigger.querySelector('img').alt;
    [image.width, image.height] = DIMS[name];
    lastZoomTrigger = trigger;
    box.hidden = false;
    document.documentElement.classList.add('orbit-lightbox-open');
    box.querySelector('.orbit-lightbox-scroll').scrollTo(0, 0);
    box.querySelector('.orbit-lightbox-close').focus();
  }

  function closeLightbox() {
    const box = document.querySelector('.case-orbit .orbit-lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.documentElement.classList.remove('orbit-lightbox-open');
    if (lastZoomTrigger) lastZoomTrigger.focus();
  }

  function bindLightbox() {
    const page = document.querySelector('.case-orbit');
    if (!page || page.dataset.zoomBound) return;
    page.dataset.zoomBound = '1';
    page.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-zoom]');
      if (trigger) { openLightbox(trigger); return; }
      const box = event.target.closest('.orbit-lightbox');
      if (box && !event.target.closest('img')) closeLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
  window.addEventListener('hashchange', () => document.documentElement.classList.remove('orbit-lightbox-open'));

  function updateTiffanyCaseChrome() {
    bindLightbox();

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
          thumb.style.top = '0';
          return;
        }
        const thumbPct = Math.max(14, Math.min(70, scroller.clientHeight / scroller.scrollHeight * 100));
        thumb.style.height = `${thumbPct}%`;
        thumb.style.top = `${(100 - thumbPct) * (scroller.scrollTop / maxScroll)}%`;
        wrap.classList.toggle('is-scrolled', scroller.scrollTop > 12);
      };
      scroller.addEventListener('scroll', syncRail, { passive: true });
      const image = scroller.querySelector('img');
      if (image && !image.complete) image.addEventListener('load', syncRail, { once: true });
      requestAnimationFrame(syncRail);
    });

    // One quiet fade for content that starts below the fold.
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
      if (el.dataset.revealWatched) return;
      el.dataset.revealWatched = '1';
      if (el.getBoundingClientRect().top < window.innerHeight * 1.05) el.classList.add('is-visible');
      else revealObserver.observe(el);
    });
  }

  global.renderTiffanyCase = renderTiffanyCase;
  global.updateTiffanyCaseChrome = updateTiffanyCaseChrome;
  global.tiffanyCaseData = { sections, DIMS };
})(window);
