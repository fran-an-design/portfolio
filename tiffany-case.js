(function (global) {
  const ASSET_BASE = 'assets/tiffany-v3';

  // Pixel sizes of the optimised assets (generated from assets/tiffany-v3/meta.json).
  const DIMS = {'img-01-black': [2676, 1324], 'img-01-white': [2676, 1324], 'img-02': [1400, 910], 'img-03': [1400, 910], 'img-04': [1400, 910], 'img-05': [1400, 910], 'img-10-black': [1653, 1434], 'img-10-white': [1653, 1434], 'img-11-black': [2000, 1157], 'img-11-white': [2000, 1157], 'img-13': [750, 1624], 'img-14': [750, 1624], 'img-15': [750, 1624], 'img-16-black': [3200, 2845], 'img-16-white': [3200, 2845], 'img-18-black': [3200, 3639], 'img-18-white': [3200, 3639], 'img-19': [750, 1624], 'img-20': [375, 812], 'img-21': [375, 812], 'img-22': [375, 812], 'img-23': [375, 2124], 'img-24': [375, 812], 'img-25': [750, 1624], 'img-26-black': [3081, 3679], 'img-26-white': [3081, 3679], 'img-27': [375, 1611], 'img-28': [750, 4092], 'img-29': [375, 812], 'img-30': [375, 812], 'img-31': [375, 812], 'img-32': [750, 2552], 'img-33': [750, 3080], 'img-34': [750, 1624], 'img-35': [750, 1624], 'img-36': [375, 812], 'img-37': [375, 812], 'img-38': [375, 812], 'img-39': [375, 1873], 'img-40': [750, 2716], 'img-41': [375, 1317], 'img-42': [750, 2724], 'img-44': [750, 1624], 'img-45': [750, 1624], 'img-46': [750, 1624], 'img-48-black': [2215, 1382], 'img-48-white': [2215, 1382], 'persona-leo-black': [690, 650], 'persona-leo-white': [690, 650], 'persona-lisa-black': [552, 700], 'persona-lisa-white': [552, 700]};

  // Long screens scroll inside their frame; everything else shows at full height.
  const SCROLLING = new Set([23, 27, 28, 32, 33, 39, 40, 41, 42]);

  // Every visible string is written as L(Chinese, British English). The page language comes from <html lang>.
  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);

  const UPDATED_V5 = new Set(['img-28', 'img-32', 'img-33', 'img-35', 'img-42', 'img-44', 'img-45', 'img-46']);
  const pad2 = (n) => String(n).padStart(2, '0');
  const src = (name) => `${ASSET_BASE}/${name}.webp${name.startsWith('img-01-') ? '?v=4' : name === 'img-14' ? '?v=6' : UPDATED_V5.has(name) ? '?v=5' : ''}`;

  function escAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const SM_WIDTHS = {
    'img-01-black': 1200, 'img-01-white': 1200,
    'img-02': 900, 'img-03': 900, 'img-04': 900, 'img-05': 900,
    'img-10-black': 1200, 'img-10-white': 1200,
    'img-11-black': 1200, 'img-11-white': 1200,
    'img-16-black': 1200, 'img-16-white': 1200,
    'img-18-black': 1200, 'img-18-white': 1200,
    'img-26-black': 1200, 'img-26-white': 1200,
    'img-48-black': 1200, 'img-48-white': 1200
  };

  function img(name, alt, cls, eager) {
    const [w, h] = DIMS[name];
    const smW = SM_WIDTHS[name];
    const responsive = smW
      ? ` srcset="${src(`${name}-sm`)} ${smW}w, ${src(name)} ${w}w" sizes="${smW === 900 ? '(max-width: 640px) 280px, 560px' : '(max-width: 640px) 380px, (max-width: 1120px) 90vw, 1160px'}"`
      : '';
    return `<img class="${cls}" src="${src(name)}"${responsive} alt="${escAttr(alt)}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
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
      ? `<button type="button" class="orbit-media-frame is-zoomable" data-zoom="${base}" aria-label="${L(`放大查看：${escAttr(alt)}`, `View larger: ${escAttr(alt)}`)}">${media}<span class="orbit-zoom-hint">${ZOOM_ICON}</span></button>`
      : `<div class="orbit-media-frame">${media}</div>`;
    const cap = opts.caption ? `<figcaption class="orbit-caption">${opts.caption}</figcaption>` : '';
    return `<figure class="${cls.join(' ')}" data-img="${pad2(n)}">${frame}${cap}</figure>`;
  }

  function phoneFigure(n, alt, caption) {
    const name = `img-${pad2(n)}`;
    const isScroll = SCROLLING.has(n);
    const screen = img(name, alt, 'orbit-screen-img');
    const inner = isScroll
      ? `<div class="orbit-screen-scroll" tabindex="0" role="region" aria-label="${L(`${escAttr(alt)}，框内可上下滑动浏览`, `${escAttr(alt)}, scroll inside the frame to see more`)}">${screen}</div>`
      : screen;
    const rail = isScroll ? '<div class="orbit-scroll-rail" aria-hidden="true"><span class="orbit-scroll-thumb"></span></div>' : '';
    const scrollNote = isScroll ? `<span class="orbit-scroll-note" aria-hidden="true">${L('框内可上下滚动', 'Scroll inside the frame')}</span>` : '';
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

  function videoFigure(name, alt, caption) {
    const cap = caption ? `<figcaption class="orbit-caption">${caption}</figcaption>` : '';
    return `<figure class="orbit-phone-unit is-video" data-orbit-video="${name}">
      <div class="orbit-screen-wrap">
        <div class="orbit-screen-box"><video class="orbit-screen-img arc-motion-video" data-src="${ASSET_BASE}/${name}.mp4?v=1" poster="${ASSET_BASE}/${name}-poster.webp?v=1" width="375" height="812" muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" tabindex="-1" aria-label="${escAttr(alt)}"></video></div>
      </div>
      ${cap}
    </figure>`;
  }

  function phoneGroup(items) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : 'is-three';
    return `<div class="orbit-stage orbit-reveal"><div class="orbit-phone-group ${cls}">${items.map((it) => (it.type === 'video' ? videoFigure(it.name, it.alt, it.caption) : phoneFigure(it.n, it.alt, it.caption))).join('')}</div></div>`;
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
    return `<figure class="orbit-statement orbit-reveal" aria-label="${L('第一条方向：在他拿不定主意时，帮上忙', 'Our first direction: help him when he can’t make up his mind')}">
      <p class="orbit-statement-label">${L('<span lang="en">Our first direction</span>第一条方向', '<span>Our first direction</span>')}</p>
      <p class="orbit-statement-text">${L('在他拿不定主意时，帮上忙', 'Help him when he can’t make up his mind')}</p>
    </figure>`;
  }

  // Was img-07
  function personaPlate() {
    const persona = (key, name, line, needs) => `<div class="orbit-persona" data-persona="${key}">
      <div class="orbit-persona-photo">${themed(`persona-${key}`, name)}</div>
      <div class="orbit-persona-copy">
        <p class="orbit-persona-name" lang="en">${name}</p>
        <p class="orbit-persona-line">${line}</p>
        <p class="orbit-persona-label">${L('现状与诉求', 'Current situation and needs')}</p>
        <ul class="orbit-persona-needs">${needs.map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
    </div>`;
    return `<figure class="orbit-diagram orbit-personas orbit-reveal" aria-label="${L('两位人物：Leo 与 Lisa 的现状与诉求', 'Two personas: the situations and needs of Leo and Lisa')}">
      <p class="orbit-diagram-title" lang="en">User Persona</p>
      <div class="orbit-persona-grid">
        ${persona('leo', 'Leo', L('准备求婚的 88 后男士 · 来自初步调研', 'A man born in 1988 or later, preparing to propose · from the initial research'), [
          L('想办一场特别、合她心意的求婚', 'Wants a special proposal that suits her'),
          L('挑戒与想方案同步，多找朋友商量', 'Chooses the ring and plans at the same time, often asking friends'),
          L('不懂钻戒，也不知如何策划求婚', 'Knows little about diamonds or how to plan a proposal'),
          L('外向想请朋友见证，内向怕尴尬', 'Extroverts want friends as witnesses; introverts fear awkwardness')
        ])}
        ${persona('lisa', 'Lisa', L('The Young Trend Setter · 现状', 'The Young Trend Setter · today'), [
          L('常和朋友聊 Tiffany，关注心仪作品', 'Often talks about Tiffany with friends and follows pieces she loves'),
          L('把喜欢的存进心愿单，却缺进店理由', 'Saves favourites to her wishlist, but lacks a reason to visit'),
          L('买下之后只剩单据，难留住那一天', 'After buying, only a receipt is left and the day is hard to keep')
        ])}
      </div>
    </figure>`;
  }

  // Was img-08
  function journeyTable() {
    const rows = [
      ['01', L('心动', 'Spark'), L('准备求婚的他', 'Him, preparing to propose'), L('想求婚，先上网搜攻略', 'Wants to propose; searches online for guides first'), L('攻略多教先买戒指<br>前期男士调研访谈', 'Most guides say buy the ring first<br>Initial men’s research interviews'), ''],
      ['02', L('询问意见', 'Asks for advice'), '', L('和朋友商量', 'Talks it over with friends'), L('前期男士问卷与访谈', 'Initial men’s survey & interviews'), ''],
      ['03', L('确认品牌', 'Settles on a brand'), '', L('直接问她喜欢哪个品牌', 'Asks her outright which brand she likes'), L('前期男士问卷与访谈', 'Initial men’s survey & interviews'), ''],
      ['04', L('线上选戒', 'Chooses a ring online'), '', L('上品牌官网、小程序，<br>按 4C 和款式挑一枚', 'Uses brand websites and Mini Programs,<br>choosing by the 4Cs and style'), L('7 个主流珠宝品牌公开资料对标', 'Public-source benchmark of 7 major jewellery brands'), L('线上都在帮他“挑一枚”，<br>没人帮他想怎么求婚', 'Everything online helps him ‘pick a ring’;<br>no one helps him plan the proposal')],
      ['05', L('到店', 'Visit'), 'Lisa', L('和朋友聊 Tiffany，<br>存进心愿单', 'Talks about Tiffany with friends,<br>saves pieces to her wishlist'), L('品牌目标客群洞察与调研', 'Brand target-audience insights & research'), ''],
      ['06', L('停在收藏', 'Stays a favourite'), '', L('心愿单停在收藏', 'The wishlist remains a list of favourites'), L('体验走查与场景痛点分析', 'Experience walkthrough & pain-point analysis'), ''],
      ['07', L('预约到店', 'Books a visit'), '', L('线上预约：选门店、<br>目的、时间', 'Books online: boutique,<br>purpose and time'), L('抽查 Cartier 官网预约说明', 'Spot check: Cartier website booking details'), ''],
      ['08', L('顾问接待', 'Advisor greets her'), '', L('到店时，顾问不知道<br>她想看哪一件', 'On arrival, the advisor doesn’t know<br>which piece she wants to see'), L('体验走查与场景痛点分析', 'Experience walkthrough & pain-point analysis'), L('从“喜欢”到<br>“出门去店里”，<br>缺一个具体的理由', 'Between ‘liking it’<br>and ‘going to the boutique’<br>there is no concrete reason')],
      ['09', L('买下之后', 'After the purchase'), L('两个人都会走到这里', 'Both of them reach this point'), L('在精品店买下', 'Buys in the boutique'), L('成交只在精品店', 'Purchases happen only in boutiques'), ''],
      ['10', L('收取凭证', 'Receives the paperwork'), '', L('拿到销售单、证书和保卡', 'Receives the receipt, certificate and warranty card'), L('抽查周大福售后说明', 'Spot check: Chow Tai Fook after-sales terms'), ''],
      ['11', L('查看账户', 'Checks the account'), '', L('线上账户里，是订单和物流', 'The online account shows orders and delivery'), L('抽查周大福售后说明', 'Spot check: Chow Tai Fook after-sales terms'), ''],
      ['12', L('迎来纪念日', 'An anniversary arrives'), '', L('纪念日到了，品牌不在场', 'The anniversary comes; the brand isn’t there'), L('纪念日是重要的购买时刻<br>世界黄金协会 2025', 'Anniversaries are key buying moments<br>World Gold Council 2025'), L('买下之后，她和品牌之间<br>只剩一张单据', 'After the purchase, a receipt is all<br>that links her to the brand')]
    ];
    const body = rows.map(([no, stage, sub, action, evidence, pain]) => `<tr class="${sub ? 'is-phase-start' : ''}${pain ? ' has-pain' : ''}">
        <th scope="row"><span class="orbit-journey-no">${no}</span><span class="orbit-journey-stage">${stage}${sub ? `<small>${sub}</small>` : ''}</span></th>
        <td data-label="Actions">${action}</td>
        <td data-label="Evidence" class="orbit-journey-evidence">${evidence}</td>
        <td data-label="Pain Points" class="orbit-journey-pain">${pain}</td>
      </tr>`).join('');
    return `<figure class="orbit-diagram orbit-journey orbit-reveal" aria-label="${L('现状用户旅程图（USER JOURNEY）', 'Current user journey map')}">
      <p class="orbit-diagram-title" lang="en">User Journey</p>
      <table>
        <thead><tr><th scope="col">Stage</th><th scope="col">Actions</th><th scope="col">Evidence</th><th scope="col">Pain Points</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </figure>`;
  }

  // Was img-09
  function onlineStats() {
    const brands = ['Tiffany', 'Cartier', 'Bvlgari', 'De Beers', L('周大福', 'Chow Tai Fook'), L('周生生', 'Chow Sang Sang'), 'DR'];
    const row = (on) => `<ul class="orbit-brand-row">${brands.map((b, i) => `<li class="${on[i] ? 'is-on' : ''}"><span class="orbit-brand-dot" aria-hidden="true"></span><span class="orbit-brand-name">${b}</span><span class="visually-hidden">${on[i] ? L('：能', ': yes') : L('：不能', ': no')}</span></li>`).join('')}</ul>`;
    return `<figure class="orbit-diagram orbit-stats orbit-reveal" aria-label="${L('7 个珠宝品牌线上服务调研数据对比：6/7 能在线上挑戒指，0/7 能在线上帮他想求婚', 'Online services of 7 jewellery brands: 6 of 7 help you choose a ring online; 0 of 7 help plan a proposal online')}">
      <div class="orbit-stats-col">
        <p class="orbit-stats-kicker" lang="en">Research online first</p>
        <p class="orbit-stats-title">${L('从网络论坛或社交媒体获取首饰信息', 'Get jewellery information from online forums or social media')}</p>
        <p class="orbit-stats-big">58<span>%</span></p>
        <div class="orbit-stats-bar" aria-hidden="true"><span style="width:58%"></span></div>
        <div class="orbit-stats-scale" aria-hidden="true"><span>0</span><span>100%</span></div>
        <p class="orbit-stats-note">${L('受访者为中国女性，品类为金饰<br>来源：世界黄金协会', 'Respondents: women in China; category: gold jewellery<br>Source: World Gold Council')}</p>
      </div>
      <div class="orbit-stats-col">
        <p class="orbit-stats-kicker" lang="en">What 7 jewellers offer online</p>
        <p class="orbit-stats-title">${L('7 个珠宝品牌的线上服务', 'Online services of 7 jewellery brands')}</p>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">6</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">${L('能在线上挑戒指', 'help you choose a ring online')}</span></p>
          ${row([1, 1, 0, 1, 1, 1, 1])}
        </div>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">0</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">${L('能在线上帮他想求婚', 'help him plan a proposal online')}</span></p>
          ${row([0, 0, 0, 0, 0, 0, 0])}
        </div>
        <p class="orbit-stats-note">${L('挑戒指：按 4C 选钻、定制戒托、预约到店或在线顾问。Cartier 的求婚策划在门店，DR 的求婚仪式由人工策划<br>来源：7 个主流珠宝品牌公开线上服务横向对标', 'Choosing a ring means selecting a diamond by the 4Cs, customising the setting, or booking a boutique visit or online advisor. Cartier’s proposal planning happens in store; DR’s proposal ceremonies are planned by staff<br>Source: benchmark of public online services across 7 major jewellery brands')}</p>
      </div>
    </figure>`;
  }

  // Was img-12
  function challengePlate() {
    return `<figure class="orbit-diagram orbit-challenge-plate orbit-reveal" aria-label="${L('核心挑战与需求汇合：From proposal to lasting trust', 'Core challenge and needs: from proposal to lasting trust')}">
      <p class="orbit-diagram-title" lang="en">From proposal to lasting trust</p>
      <div class="orbit-question">
        <p class="orbit-question-label">${L('挑战', 'Challenge')}</p>
        <blockquote class="orbit-question-text">${L('我们怎样才能在他拿不定主意时<em>先帮上忙</em>，<br>让这份信任把他带进精品店，<br>再把这段关系延续到之后的每个纪念日？', 'How might we <em>help first</em>, while he can’t make up his mind,<br>let that trust bring him into the boutique,<br>and carry the relationship on to every anniversary that follows?')}</blockquote>
      </div>
      <div class="orbit-needs">
        <div class="orbit-needs-col">
          <p class="orbit-needs-label">${L('用户需求', 'User needs')}</p>
          <dl>
            <div><dt>${L('他', 'Him')}</dt><dd>${L('想办好一场求婚，挑对一枚戒指；可两件事他都拿不准', 'Wants to get the proposal right and choose the right ring, but is unsure about both')}</dd></div>
            <div><dt lang="en">Lisa</dt><dd>${L('心愿单里有喜欢的那件，缺一个走进店里的理由；买下之后，那一天没留下什么', 'Has a piece she loves on her wishlist but no reason to walk into the boutique; after buying, nothing of that day remains')}</dd></div>
          </dl>
        </div>
        <div class="orbit-needs-col">
          <p class="orbit-needs-label">${L('业务需求', 'Business needs')}</p>
          <dl>
            <div><dt>${L('关系', 'Relationship')}</dt><dd>${L('开启爱情之旅，离自己的顾问更近', 'Begin a love story and feel closer to one’s own advisor')}</dd></div>
            <div><dt>${L('运营', 'Operations')}</dt><dd>${L('更多人注册、预约到店、常回来；会员数据能分人群运营', 'More registrations, boutique bookings and return visits; member data that supports segmented engagement')}</dd></div>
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
      <p class="orbit-reverse-now">${L('现状：', 'Today: ')}${now}</p>
    </li>`;
    return `<figure class="orbit-diagram orbit-reverse orbit-reveal" aria-label="${L('三处现状与目标转化对照图', 'Three current states reversed into goals')}">
      <ol>
        ${col(L('心动', 'Spark'), L('只帮他挑一枚', 'Only helps him pick a ring'), L('陪他', ''), L('一起想清楚', 'Think it through'), L('', ' with him'), L('线上服务都在帮他挑礼物', 'online services only help him pick a gift'))}
        ${col(L('到店', 'Visit'), L('心愿单只是收藏', 'The wishlist is just a list'), L('给她', 'Give her '), L('一个出门的理由', 'a reason to go'), '', L('预约约的是门店和时间', 'bookings are for a boutique and a time'))}
        ${col(L('纪念', 'Remember'), L('只剩一张单据', 'Only a receipt remains'), L('把', 'Make '), L('那一天', 'that day'), L('留下来', ' last'), L('售后凭销售单去门店', 'after-sales care needs a receipt in store'))}
      </ol>
    </figure>`;
  }

  // Was img-43
  function loopPlate() {
    const steps = [
      ['00', L('心愿单 · 我的Tiffany', 'Wishlist · My Tiffany'), [[L('还没有第一件 Tiffany', 'Doesn’t own a Tiffany piece yet')], [L('和朋友聊，存进心愿单', 'Talks with friends, saves to her wishlist')]]],
      ['01', '', [[L('决定买第一件', 'Decides to buy her first piece')]]],
      ['02', L('到店 · 线下体验', 'Visit · Boutique Experiences'), [[L('线上预约，去店里看那一件', 'Books online to see that piece in the boutique'), 1], [L('在店里买下', 'Buys it in the boutique')]]],
      ['03', L('纪念 · 我的Tiffany', 'Remember · My Tiffany'), [[L('顾问准备的小惊喜', 'A small surprise from the advisor')], [L('和第一件 Tiffany 合影', 'A photo with her first Tiffany')]]],
      ['04', '', [[L('顾问上传照片', 'The advisor uploads the photo'), 1], [L('存进“我的第一件 Tiffany”', 'Saved to ‘My first Tiffany’'), 1]]],
      ['05', '', [[L('回家重温', 'Looks back at home')], [L('打开纪念照', 'Opens the photo'), 1]]],
      ['06', '', [[L('发到小红书', 'Posts it on Xiaohongshu')]]]
    ];
    return `<figure class="orbit-diagram orbit-loop orbit-reveal" aria-label="${L('Lisa 视角“她的第一件 Tiffany”体验闭环流程图', 'The experience loop from Lisa’s point of view: her first Tiffany')}">
      <p class="orbit-diagram-title">${L('她的第一件 Tiffany', 'Her first Tiffany')}</p>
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
    return `<figure class="orbit-diagram orbit-converge orbit-reveal" aria-label="${L('五类会员汇聚到三个入口的极简结构推导图', 'Five member types converging on three entry points')}">
      <p class="orbit-diagram-title">${L('五类会员', 'Five member types')}</p>
      <ol>
        ${group([['1', L('注册未购买', 'Registered, not yet purchased')], ['2', '<span lang="en">Love &amp; Engagement</span>']], L('探索 · 心动', 'Explore · Spark'), L('还没买、正在准备求婚的人', 'People who haven’t bought yet and are preparing to propose'))}
        ${group([['3', L('精品店预约的客人', 'Boutique appointment clients')], ['4', L('Blue Box Cafe 预约的客人', 'Blue Box Cafe guests')]], L('线下体验 · 到店', 'Boutique Experiences · Visit'), L('要去精品店、Café、看展的人', 'People heading to a boutique, the Café or an exhibition'))}
        ${group([['5', L('高珠活动邀约', 'High jewellery event invitees')]], L('我的Tiffany · 纪念', 'My Tiffany · Remember'), L('不对应某一类：每一类会员买下之后，都会回到这里', 'Not tied to one type: every member comes back here after buying'))}
      </ol>
    </figure>`;
  }

  const sections = [
    {
      id: 'background',
      navTitle: ['项目背景与角色', 'Project Background & Role'],
      group: 'Context',
      cls: 'has-rule',
      render: () => `
        ${chapterHead('', L('项目背景与我的角色', 'Project Background & My Role'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('订婚戒指往往只买一次。Tiffany 想从这一天开始，<b>和客人建立一段长期关系</b>。', 'An engagement ring is usually bought only once. Tiffany wanted to start from that day and <b>build a long-term relationship with its clients</b>.')}</p>
          <p class="orbit-body">${L('2025 年，Tiffany 中国启动全新的 CRM 会员小程序升级。它不负责线上成交，成交仍在精品店完成；<b>它负责把客人和品牌、和自己的专属顾问连在一起</b>，并支撑后续的会员分层运营。', 'In 2025, Tiffany China initiated a new CRM membership Mini Program redesign. It does not handle checkout, which stays in boutiques; <b>its job is to connect clients with the brand and their dedicated advisors</b>, while supporting segmented CRM engagement.')}</p>
          <p class="orbit-body">${L('品牌为它定了四个目标：', 'The brand set four goals:')}</p>
          <ol class="orbit-olist">
            <li>${L('让客人在这里开启自己和 Tiffany 的爱情之旅。', 'Let clients begin their own love story with Tiffany here.')}</li>
            <li>${L('读到品牌的爱情故事，获得作品的灵感和知识。', 'Let them read the brand’s love stories and gain inspiration and knowledge about its pieces.')}</li>
            <li>${L('每一次互动，都感受到与 Tiffany 工艺同样用心的服务。', 'Make every interaction deliver service as thoughtful as Tiffany’s craftsmanship.')}</li>
            <li>${L('离自己的客户顾问更近一点。', 'Bring them a little closer to their own client advisor.')}</li>
          </ol>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('我的角色 · UI Design Lead', 'My Role · UI Design Lead')}</h3>
          <p class="orbit-body">${L('2025 年，我作为 <b>UI Design Lead</b>，与 1 位 UI 设计师及 1 位 UX 设计师共同完成 Tiffany 中国 CRM 会员小程序的设计。', 'In 2025, as <b>UI Design Lead</b>, I worked with one UI designer and one UX designer on Tiffany China’s CRM Mini Program.')}</p>
          <p class="orbit-body">${L('我主导<b>整体数字视觉方向与三大核心体验（AI 求婚定制 / 预约鉴赏 / 购后纪念）的核心界面设计</b>，并与 UX 深度共创关键交互策略与导航架构，确保高奢视觉克制感与复杂服务体验的统一。', 'I led <b>overall digital visual direction and core interface design across the three signature experiences (AI proposal planner, viewing appointments and post-purchase memories)</b>, co-creating key interaction strategies and navigation architecture closely with UX to unify luxury visual restraint with a complex service experience.')}</p>
        </div>
      `
    },
    {
      id: 'research-early',
      navTitle: ['调研洞察', 'Research Insights'],
      group: 'Research',
      render: () => `
        ${chapterHead(L('初步调研', 'Initial Research'), L('准备求婚的人，最难的是从哪里开始', 'For someone preparing to propose, the hardest part is where to begin'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('项目开始时，我们手里只有品牌的四个目标，还没有具体的设计方向。最初我们认为Tiffany虽然也服务自己来选产品的年轻女性，但一段会员关系最可能从订婚戒指开始，所以我们先去了解准备求婚的男士。', 'When the project began, all we had were the brand’s four goals and no concrete design direction. Tiffany also serves young women who choose pieces for themselves, but we first believed a membership relationship was most likely to begin with an engagement ring, so we started with men preparing to propose.')}</p>
          <p class="orbit-body">${L('我们对准备求婚的男士做了问卷和访谈，想知道他们求婚时遇到哪些难处、又是怎么应对的。', 'We ran a survey and interviews with men preparing to propose, to learn what difficulties they faced and how they dealt with them.')}</p>
          <p class="orbit-body">${L('两个先出来的结果定下了范围：88 年前出生的受访者大多顺其自然地结婚，没有求婚环节，所以后面<b>只看 88 后</b>；在受访男士买珠宝的各种场合里，<b>求婚排在最前面</b>，印证了从求婚开始的判断。', 'Two early results set the scope. Most respondents born before 1988 had simply got married without a proposal, so from then on we <b>looked only at those born in 1988 or later</b>. And of all the occasions on which the men we surveyed bought jewellery, <b>proposals ranked first</b>, which confirmed our decision to start there.')}</p>
        </div>
        <div class="orbit-findings">
          ${findingCard(2, L('很看重，却不会策划', 'It matters to him, but he can’t plan it'), L('想办一场特别、有心意、她又喜欢的求婚，却不知从何下手，多是找朋友商量。', 'He wants a proposal that is special, heartfelt and one she will love, but doesn’t know where to begin, and mostly turns to friends for advice.'))}
          ${findingCard(3, L('不懂钻戒，也不懂品牌', 'He doesn’t know diamonds or brands'), L('对净度、颜色几乎没有概念，知道克拉却对不上大小；选品牌多靠猜她的心意，或者直接问她。', 'He has almost no sense of clarity or colour, and knows the word carat but can’t picture the size. He picks a brand by guessing what she would like, or simply asks her.'))}
          ${findingCard(4, L('戒指和方案一起想', 'Ring and plan are decided together'), L('攻略大多教人先买戒指再计划求婚，可受访者里 40% 先买戒指、30% 先定方案。金额大，他会先问她的意见。', 'Most guides say to buy the ring first and plan the proposal later, yet 40% of respondents bought the ring first and 30% settled the plan first. With so much money at stake, he asks her opinion first.'))}
          ${findingCard(5, L('外向要见证，内向怕尴尬', 'Extroverts want witnesses; introverts fear awkwardness'), L('外向的人想请朋友一起见证，内向的人只希望别太尴尬。', 'Extroverts want friends there to witness it; introverts just hope it won’t be too awkward.'))}
        </div>
        <div class="orbit-subblock">
          <p class="orbit-tag">${L('核心发现', 'Key Insight')}</p>
          <h3 class="orbit-h3">${L('怎么求婚、选哪枚钻戒，是两个分不开的决定', 'How to propose and which diamond ring to choose are two inseparable decisions')}</h3>
          <p class="orbit-body">${L('把这几条放在一起看，用户面对的是两个分不开、又都拿不准的决定：<b>怎么求婚，送哪一枚</b>。一份更准的钻戒推荐解决不了这件事；', 'Taken together, these findings show a user facing two decisions that are inseparable and that he is unsure about: <b>how to propose, and which ring to give</b>. A more accurate ring recommendation would not solve this;')}</p>
          <p class="orbit-body">${L('他需要的是在拿不定主意时，有人帮他把两件事一起想清楚，而且照顾到他是什么样的人。<b>谁在这时帮上忙，谁就更可能得到他的信任。</b>', 'while he can’t make up his mind, he needs someone to help him think both through together, in a way that suits the kind of person he is. <b>Whoever helps at that moment is more likely to earn his trust.</b>')}</p>
        </div>
        ${directionStatement()}
      `
    },
    {
      id: 'research-deep',
      navTitle: ['体验断点与定义', 'Experience Breaks & Definition'],
      group: 'Research',
      render: () => `
        ${chapterHead(L('深入调研', 'Deeper Research'), L('会员关系在心动、到店、纪念三处断开', 'The membership relationship breaks at three points: Spark, Visit and Remember'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('<b>求婚只是这段关系的第一天。</b>品牌要的是从这一天开始的长期关系；如果在最重要的这一次，他都只能靠猜、靠问，那走进店里、买下之后，又有谁陪着他们？', '<b>The proposal is only the first day of this relationship.</b> The brand wants a long-term relationship that starts on that day. If, at the most important moment of all, he can only guess and ask around, who will be with them when they walk into the boutique, or after the purchase?')}</p>
          <p class="orbit-body">${L('所以我们把视线从“他怎么求婚”，放宽到<b>一位会员和 Tiffany 的整段关系</b>。', 'So we widened our view from ‘how he proposes’ to <b>a member’s whole relationship with Tiffany</b>.')}</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('两个人物', 'Two personas')}</h3>
          <p class="orbit-body">${L('我们用两个人物，把一位会员和 Tiffany 的关系从头走到尾。', 'We used two personas to follow a member’s relationship with Tiffany from beginning to end.')}</p>
          <ul class="orbit-ulist">
            <li>${L('准备求婚的他（Leo），是把初步调研的问卷和访谈归纳成的一个人，他的故事从求婚开始。', 'Leo, the man preparing to propose, is a composite drawn from the survey and interviews in our initial research. His story begins with the proposal.')}</li>
            <li>${L('Lisa 是我们为“The Young Trend Setter”这类会员写的人物：常和朋友聊 Tiffany，喜欢的作品先存进心愿单；到店和买下之后，用她来讲。', 'Lisa is the persona we wrote for members in the ‘The Young Trend Setter’ segment: she often talks about Tiffany with friends and saves the pieces she likes to her wishlist. We follow her for the boutique visit and life after the purchase.')}</li>
          </ul>
        </div>
        ${personaPlate()}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('沿着现状走一遍', 'Walking through the current journey')}</h3>
          <p class="orbit-body">${L('两个人的路在“到店”汇合：挑求婚钻戒也好，挑第一件 Tiffany 也好，最后都要走进精品店、见到顾问。我们把调研便签、补查的公开资料和两次品牌抽查放在一起，画出他们现在的路。走一遍，<b>有三处会断开</b>。', 'Their paths meet at the boutique visit: whether choosing an engagement ring or a first Tiffany piece, both end up walking into a boutique and meeting an advisor. We combined our research notes, additional public sources and two brand spot checks to map the journey as it is today. Walking through it, <b>it breaks at three points</b>.')}</p>
        </div>
        ${journeyTable()}

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断开 ① · 心动', 'Break ① · Spark')}</p>
          <h3 class="orbit-h3">${L('线上没人帮他想求婚', 'No one online helps him plan the proposal')}</h3>
          <p class="orbit-body">${L('沿着他的现状往前走，第一步是在线上做功课：奢侈品客人习惯先在线上研究、再去店里买，买首饰的信息也越来越多来自网上。', 'Following his current journey, the first step is doing his homework online: luxury clients tend to research online before buying in store, and more and more jewellery information comes from the internet.')}</p>
          <p class="orbit-body">${L('可走到这一步我们发现，线上能得到的帮助几乎都在“挑一枚”。我们对 7 个主流珠宝品牌的线上服务进行了横向对标：<b>6 个能在线上挑戒指，没有一个能在线上帮他想求婚</b>。', 'But at this step we found that almost all the help available online is about ‘picking a ring’. Benchmarking public online services across 7 major jewellery brands confirmed this gap: <b>6 let him choose a ring online, and none helps him plan a proposal online</b>.')}</p>
        </div>
        ${onlineStats()}

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断开 ② · 到店', 'Break ② · Visit')}</p>
          <h3 class="orbit-h3">${L('心愿单不会把人带进店', 'A wishlist doesn’t bring people into the boutique')}</h3>
          <p class="orbit-body">${L('走到“到店”，换成 Lisa：她把喜欢的作品存进心愿单，可成交只在精品店，心愿单只是收藏。', 'At the visit stage, the story switches to Lisa. She saves the pieces she likes to her wishlist, but purchases happen only in boutiques, so the wishlist is just a list of favourites.')}</p>
          <p class="orbit-body">${L('我们抽查了 Cartier 官网的到店预约，要填的是门店、来访目的、时间和联系方式，没有一步能写想看哪一件。<b>她缺一个具体的到店理由</b>；到了店里，顾问也不知道她为什么来。', 'We spot-checked the boutique booking on Cartier’s website. It asks for the boutique, the purpose of the visit, a time and contact details, but there is no step to say which piece you want to see. <b>She lacks a concrete reason to visit</b>, and once she arrives, the advisor doesn’t know why she has come.')}</p>
        </div>
        ${plate(10, L('Cartier 官网到店预约页面抽查截图', 'Spot-check screenshot of the boutique booking page on Cartier’s website'), { kind: 'shot' })}

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断开 ③ · 纪念', 'Break ③ · Remember')}</p>
          <h3 class="orbit-h3">${L('买下之后只剩一张单据', 'After the purchase, only a receipt remains')}</h3>
          <p class="orbit-body">${L('再往后走到买下之后。我们抽查了周大福的会员账户和售后：线上能看订单和物流，清洗、改圈要凭销售单去门店，<b>没有一处留住买下的那一天</b>。', 'Further along comes life after the purchase. We spot-checked Chow Tai Fook’s member account and after-sales service: online you can see orders and delivery, while cleaning and resizing require taking the receipt to a store. <b>Nothing keeps the day of the purchase</b>.')}</p>
          <p class="orbit-body">${L('可买下之后的时刻还很多，世界黄金协会的调研里，结婚纪念日仍是中国女性给自己买金饰的重要时刻。', 'Yet there are many moments after the purchase. In World Gold Council research, wedding anniversaries remain an important occasion for women in China to buy gold jewellery for themselves.')}</p>
        </div>
        ${plate(11, L('周大福官网售后服务说明抽查截图', 'Spot-check screenshot of the after-sales terms on Chow Tai Fook’s website'), { kind: 'shot' })}

        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('品牌想要的，也落在这三段上', 'What the brand wants maps onto the same three stages')}</h3>
          <p class="orbit-body">${L('品牌希望更多客人注册、预约到店、买下之后愿意再打开小程序，正好对着这三段。', 'The brand wanted more clients to register, book boutique visits and keep opening the Mini Program after buying, which matches these three stages exactly.')}</p>
          <p class="orbit-body">${L('设计也要<b>守住几条边界</b>：钻戒价格只由顾问当面讲，成交在精品店，每次预约都有店长和顾问跟进，订阅提醒只能在用户点击时申请。', 'The design also had to <b>respect a few boundaries</b>: diamond prices are discussed only by an advisor in person, purchases take place in boutiques, every booking is followed up by a boutique manager and an advisor, and notification permission can only be requested when the user taps.')}</p>
        </div>
        <div class="orbit-subblock">
          <p class="orbit-tag">${L('重新定义问题', 'Reframing the Problem')}</p>
          <h3 class="orbit-h3">${L('品牌只在他“买”的那一刻出现吗？', 'Does the brand only appear at the moment he ‘buys’?')}</h3>
          <p class="orbit-body">${L('把三处断开和品牌想要的放在一起看，线上的服务都把他当成来挑货的买家，可<b>他其实是在做一个重要的人生决定</b>。大多品牌只在他“买”的那一刻出现，但<b>他拿不定主意的时候，和买下之后，品牌都不在</b>。', 'Putting the three breaks next to what the brand wanted, online services all treat him as a shopper choosing a product, but <b>he is actually making an important life decision</b>. Most brands appear only at the moment he ‘buys’; <b>when he can’t make up his mind, and after the purchase, the brand isn’t there</b>.')}</p>
          <p class="orbit-body">${L('所以我们要回答的是：', 'So the question we had to answer was:')}</p>
        </div>
        ${challengePlate()}
      `
    },
    {
      id: 'overview',
      navTitle: ['方案总览与策略', 'Solution Overview & Strategy'],
      group: 'Solution',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('方案总览', 'Solution Overview'), L('三个入口，连接购买前后的会员体验', 'Three entry points connecting the membership experience before and after purchase'))}
        <div class="orbit-stage orbit-entries orbit-reveal">
          ${overviewEntry(
            L('探索 · AI 求婚定制', 'Explore · AI proposal planner'),
            L('想清楚怎么求婚', 'Work out how to propose'),
            L('回答几道关于你们俩的二选一，拿到一份求婚方案、一段誓词和一枚钻戒建议。每一块都能换；想问价格和细节，直接约顾问。', 'Answer a few either-or questions about the two of you and get a proposal plan, a set of vows and a ring suggestion. Each part can be swapped; for prices and details, book an advisor directly.'),
            13,
            L('探索入口：Tiffany 求婚定制首屏界面', 'Explore: opening screen of the Tiffany proposal planner')
          )}
          ${overviewEntry(
            L('线下体验 · 预约鉴赏', 'Boutique Experiences · Viewing appointments'),
            L('约一件作品去店里', 'Book a piece to see in the boutique'),
            L('心愿单里看中哪件，就约哪件。顾问提前知道你想看什么；最近的预约，出现在“我的Tiffany”最上面。', 'Book whichever piece you like on your wishlist. Your advisor knows in advance what you want to see, and your next appointment appears at the top of ‘My Tiffany’.'),
            14,
            L('线下体验与我的Tiffany 首页界面', 'Boutique Experiences and the My Tiffany home screen')
          )}
          ${overviewEntry(
            L('我的Tiffany · 我的 Tiffany 回忆', 'My Tiffany · My Tiffany Memories'),
            L('把买下那天留下来', 'Hold on to the day of purchase'),
            L('顾问在店里为你拍下与作品的合影，照片、证书和养护都存在这件作品下面。纪念日那天，回忆会提起它。', 'Your advisor photographs you with the piece in the boutique, and the photo, certificate and care information are all stored with that piece. On your anniversary, Memories brings it back.'),
            15,
            L('我的 Tiffany 回忆纪念照分享界面', 'Sharing a commemorative photo in My Tiffany Memories')
          )}
        </div>
        <div class="orbit-subblock">
          <p class="orbit-tag">${L('边界策略', 'Boundary Strategy')}</p>
          <h3 class="orbit-h3">${L('数字服务做到哪一步，顾问从哪一步接手？', 'Where should digital service end and the advisor take over?')}</h3>
          <p class="orbit-body">${L('在开始挑战之前，我先提出了三个问题：', 'Before taking on the challenges, I first posed three questions:')}</p>
          <ul class="orbit-ulist">
            <li>${L('一段会员关系里，会遇到哪些人、哪些情况？', 'Which people and situations come up in a membership relationship?')}</li>
            <li>${L('哪些事该由小程序帮他做，哪些该交给顾问和门店？', 'What should the Mini Program do for him, and what should be left to advisors and boutiques?')}</li>
            <li>${L('对他来说，什么才算“帮上忙”？', 'What counts as ‘helping’ from his point of view?')}</li>
          </ul>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('梳理各种“情景”变量', 'Mapping the situational variables')}</h3>
          <p class="orbit-body">${L('三处断开说明了问题在哪，却没说清哪些该由小程序来做。所以我们把调研里出现过的人、场景和边界全部摊开，分成他、她、场景、品牌与门店、平台五组。', 'The three breaks showed where the problems were, but not which of them the Mini Program should take on. So we laid out every person, scenario and boundary that came up in the research, in five groups: him, her, scenarios, brand and boutiques, and platform.')}</p>
          <p class="orbit-body">${L('摊开后有两点清楚了：<b>小程序要补上三处空白</b>；价格和成交留给顾问和精品店，小程序负责把人带到顾问面前。每个人的性格、预算也不同，<b>设计不能只照顾一种人</b>。', 'Two things became clear. <b>The Mini Program had to fill the three gaps</b>, while prices and purchases stay with advisors and boutiques, and the Mini Program’s role is to bring people to an advisor. People’s personalities and budgets also differ, so <b>the design couldn’t cater to just one type of person</b>.')}</p>
        </div>
        ${plate(16, L('情景变量结构图（context map）', 'Context map of situational variables'))}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('把现状反过来，就是要去的地方', 'Reverse the current state to find the destination')}</h3>
        </div>
        ${reversePlate()}
        <div class="orbit-prose">
          <p class="orbit-body">${L('由此得到三个设计挑战：', 'This gave us three design challenges:')}</p>
          <ol class="orbit-olist">
            <li>${L('<b>心动</b>：怎样帮一个没办过求婚的人，把“怎么求婚”和“送哪一枚”一起想清楚？', '<b>Spark</b>: how might we help someone who has never planned a proposal think through ‘how to propose’ and ‘which ring to give’ together?')}</li>
            <li>${L('<b>到店</b>：怎样让心愿单里的喜欢，变成一个具体的到店理由？', '<b>Visit</b>: how might we turn a favourite on a wishlist into a concrete reason to visit?')}</li>
            <li>${L('<b>纪念</b>：怎样把那一天留下来，让她还有理由再打开小程序？', '<b>Remember</b>: how might we hold on to that day, so she still has a reason to open the Mini Program again?')}</li>
          </ol>
        </div>
      `
    },
    {
      id: 'spark',
      navTitle: ['心动 · AI 求婚', 'Spark · AI Proposal'],
      group: 'Solution',
      render: () => `
        ${chapterHead(L('怎么做到 · 心动', 'How · Spark'), L('让求婚策划与钻戒选择发生在同一次决策中', 'Bring the proposal and ring choice into one decision'), L('挑战 ①：帮没办过求婚的他，把“怎么求婚”和“送哪一枚”一起想清楚', 'Challenge ①: help him, a first-time proposer, think through ‘how to propose’ and ‘which ring to give’ together'))}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('先发散：找 AI 能做的事', 'Diverge first: what could AI do?')}</h3>
          <p class="orbit-body">${L('多数珠宝品牌只在线上帮客人挑礼物，我们想<b>用 AI 帮他把“怎么求婚”一起想清楚</b>。', 'Most jewellery brands only help clients choose a gift online. We wanted to <b>use AI to help him think through ‘how to propose’ as well</b>.')}</p>
          <p class="orbit-body">${L('脑暴时，我们围绕四个环节展开——问他什么、生成什么、之后怎么办、怎么买，光提问维度就列了九类。', 'In our brainstorm we worked through four steps: what to ask him, what to generate, what happens next and how to buy. For the questions alone we listed nine categories.')}</p>
        </div>
        ${plate(18, L('AI 求婚脑暴发散图（BRAIN STORMING）', 'AI proposal brainstorm map'))}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('再收敛：只留他真正需要的', 'Then converge: keep only what he really needs')}</h3>
          <p class="orbit-body">${L('每个人想要的求婚不一样，他对钻石又几乎没有概念。我们把场景收窄到求婚（先放下婚礼和纪念日），只留下三样，串成一条代替顾问的 AI 问答：', 'Everyone wants a different proposal, and he knows almost nothing about diamonds. We narrowed the scope to proposals (setting weddings and anniversaries aside for now) and kept just three things, linked into one AI question flow that stands in for an advisor:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>求婚方案、誓词与一枚钻戒建议</b>：按他的回答一次生成。', '<b>A proposal plan, vows and a ring suggestion</b>: generated in one go from his answers.')}</li>
            <li>${L('<b>可保存的计划书</b>：方便留下来慢慢改。', '<b>A plan he can save</b>: so he can keep it and refine it over time.')}</li>
            <li>${L('<b>顾问咨询</b>：替代干巴巴的“购买指南”，有疑问能直接问人。', '<b>Advisor consultation</b>: in place of a dry ‘buying guide’, he can ask a person directly.')}</li>
          </ul>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('开场不提问，先确认“你们的历程”', 'Don’t open with questions; confirm ‘your story so far’ first')}</h3>
          <p class="orbit-body">${L('原先第一版上来就提问，可<b>他最大的难处正是不知道从哪开始</b>。', 'Our first version opened with questions, yet <b>his biggest difficulty was not knowing where to start</b>.')}</p>
          <p class="orbit-body">${L('小程序手里本来就有他的购买记录，最后改为先开口：“这是蒂芙尼陪伴你的 1204 天”——<b>他只需确认或编辑</b>，起步门槛和要答的题都变少了。', 'The Mini Program already had his purchase history, so in the end it speaks first: ‘Tiffany has been with you for 1,204 days’. <b>He only needs to confirm or edit</b>, which lowers the barrier to starting and cuts the number of questions.')}</p>
          ${phoneGroup([
            { n: 19, alt: L('Tiffany 求婚定制开场界面', 'Opening screen of the Tiffany proposal planner') },
            { n: 20, alt: L('终版开场：这是蒂芙尼陪伴你的 1204 天', 'Final opening: Tiffany has been with you for 1,204 days') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('从“描述她”改成“回忆你们”', 'From ‘describe her’ to ‘remember the two of you’')}</h3>
          <p class="orbit-body">${L('让他看四张图选“她平常喜欢穿什么服饰”。但调研里他连她偏爱哪个品牌都要去问，这类题他也许答不准；<b>两人一起做过的事，他反倒记得很清楚</b>。', 'He was shown four images and asked to choose ‘what she usually likes to wear’. But in the research he even had to ask which brands she preferred, so he might not answer this kind of question well; <b>what he remembers clearly is what the two of them have done together</b>.')}</p>
          <p class="orbit-body">${L('所以我们后来又补充了更多轻量的“二选一”（如“周末更喜欢看展还是购物”），并加上 02/08 进度提示，降低作答压力。', 'So we added more lightweight either-or questions (such as ‘at the weekend, would you rather see an exhibition or go shopping?’) and a 02/08 progress indicator to ease the pressure of answering.')}</p>
          ${phoneGroup([
            { n: 21, alt: L('早期四选一提问：她的日常服饰类型', 'Early four-option question: her everyday style') },
            { n: 22, alt: L('终版二选一提问：02/08 周末更喜欢购物还是看展', 'Final either-or question: 02/08 shopping or an exhibition at the weekend') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('结果可追溯、可单块重来', 'Traceable results that can be redone one part at a time')}</h3>
          <p class="orbit-body">${L('AI 很难一次给对。<b>看得清结果从哪来，他才信；能单独改，他才敢用。</b>选了“看展”，方案就会对应生成“一场为她策划的艺术展”；方案、誓词、钻戒三块也各自支持换一换、编辑和手动修改。', 'AI rarely gets it right first time. <b>He trusts a result only if he can see where it came from, and uses it only if he can change parts of it.</b> Choose ‘exhibition’ and the plan becomes ‘an art exhibition curated for her’; the plan, vows and ring can each be regenerated, edited or changed by hand.')}</p>
          ${phoneGroup([
            { n: 23, alt: L('AI 求婚定制完整结果页：艺术展方案、钻戒与誓词', 'Full AI proposal planner results: exhibition plan, ring and vows') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">04</span>${L('引导页删掉“技术卖点”，只讲他的难处', 'Drop the ‘tech selling points’ from the intro and speak only to his difficulties')}</h3>
          <p class="orbit-body">${L('早期引导页强调由“AI”算法和婚礼策划专家呈现，但<b>他在意的不是工具多厉害，而是自己的求婚</b>。', 'The early intro screen stressed that results came from ‘AI’ algorithms and wedding-planning experts, but <b>he cares about his own proposal, not how clever the tool is</b>.')}</p>
          <p class="orbit-body">${L('最后我们直接删掉技术背书，只点出他的三个卡点：没灵感策划惊喜、怕挑的钻戒打动不了她、誓言难定。', 'In the end we removed the technology claims and named only his three sticking points: no ideas for a surprise, worry that the ring won’t move her, and not knowing what to say in his vows.')}</p>
          ${phoneGroup([
            { n: 24, alt: L('早期引导页线框：强调 AI 算法与专家背书', 'Early intro wireframe: emphasising AI algorithms and expert endorsement') },
            { type: 'video', name: 'proposal-intro', alt: L('终版高保真引导页动效演示：直面他的三个求婚卡点', 'Final high-fidelity intro motion: addressing his three proposal sticking points') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title">${L('钻戒页：从“导购”改成“咨询”', 'Ring page: from ‘sales guide’ to ‘consultation’')}</h3>
          <p class="orbit-body">${L('点进 AI 推荐的钻戒详情页，是他离成交最近、也最难的一步。', 'Opening the details page for the ring the AI recommends is his step closest to a purchase, and the hardest.')}</p>
          <p class="orbit-body">${L('他对钻石几乎没概念，预算又牵动方案，但品牌业务边界明确要求：钻戒价格只由顾问当面沟通。', 'He knows almost nothing about diamonds and his budget shapes the plan, yet the brand’s business boundary requires diamond prices to be discussed only in person by an advisor.')}</p>
          <p class="orbit-body">${L('最初我们走过一段弯路：脑暴时想给全套“安心购买”保障（净度指南、切工对比、7 天退换），第一版也顺着做了“7 天退换”和“视频导购”。', 'At first we took a wrong turn. In the brainstorm we wanted to offer a full set of ‘buy with confidence’ assurances (a clarity guide, cut comparisons, 7-day returns), and the first version followed suit with ‘7-day returns’ and a ‘video shopping guide’.')}</p>
          <p class="orbit-body">${L('可做完回头看，整页都在推他下单，<b>可用户此时要的不是被说服，而是看得懂、问得到人</b>。', 'Looking back once it was done, the whole page was pushing him to buy, <b>yet at this point he doesn’t want to be persuaded; he wants to understand, and to be able to ask someone</b>.')}</p>
          ${plate(26, L('钻戒页「安心购买」脑暴与终版收敛图', 'Ring page: ‘buy with confidence’ brainstorm and final convergence'))}
          <p class="orbit-body">${L('终版做了三处调整：', 'The final version made three changes:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>导购改咨询</b>：“视频导购”改为“视频咨询 · 一对一作品仔细讲解”，咨询预定一步提交；', '<b>Consultation instead of sales guidance</b>: ‘video shopping guide’ became ‘video consultation · a one-to-one walkthrough of the piece’, booked in a single step;')}</li>
            <li>${L('<b>只留直观判断</b>：保留可选克拉重量和虚拟试戴，让信息足够直观，不堆参数；', '<b>Only what he can judge at a glance</b>: we kept the carat selector and virtual try-on so the information stays intuitive, without piling on specifications;')}</li>
            <li>${L('<b>退换后移</b>：7 天退换从钻戒页移至买下后的“数字馆藏”（见“纪念”一节）——买前出现像催单，买后出现才是照护已拥有的作品。', '<b>Returns moved later</b>: 7-day returns moved from the ring page to the post-purchase ‘digital collection’ (see the Remember section). Shown before buying, it reads like pressure to order; shown afterwards, it is care for a piece she already owns.')}</li>
          </ul>
          ${phoneGroup([
            { n: 27, alt: L('早期钻戒详情页线框长图', 'Early ring details wireframe (long screen)') },
            { n: 28, alt: L('终版高保真钻戒详情页长图', 'Final high-fidelity ring details page (long screen)') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“但想先知道价格的人，确实要多走一步。”', '‘But people who want to know the price first do have to take an extra step.’')}</p>
          <p class="orbit-body-s">${L('所以视频咨询不用到店，约好的日程也会直接回到“我的Tiffany”首屏。', 'So video consultations don’t require a boutique visit, and a booked appointment goes straight to the top of the My Tiffany home screen.')}</p>
        </aside>
      `
    },
    {
      id: 'visit',
      navTitle: ['到店 · 预约鉴赏', 'Visit · Viewing Appointments'],
      group: 'Solution',
      render: () => `
        ${chapterHead(L('怎么做到 · 到店', 'How · Visit'), L('预约从一件作品开始', 'Appointments start with a piece'), L('挑战 ②：帮收藏了心愿单的她，把“喜欢”变成一个具体的到店理由', 'Challenge ②: help her, with pieces saved to her wishlist, turn ‘liking’ into a concrete reason to visit'))}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('我们调研发现了 “把她带进店” 的三种做法', 'Our research found three ways to ‘bring her into the boutique’')}</h3>
          <p class="orbit-body">${L('这些做法的差别，在于“到店的理由”由谁来给：', 'The difference between them is who provides the ‘reason to visit’:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>只约门店和时间（现状）</b>：流程最轻、门店好排班，但理由要她自己想，顾问也不知道她想看什么。', '<b>Book only a boutique and a time (today)</b>: the lightest flow and easy for boutique scheduling, but she has to come up with the reason herself, and the advisor doesn’t know what she wants to see.')}</li>
            <li>${L('<b>先加顾问再私下约</b>：主动权全在顾问那边。', '<b>Add an advisor first, then arrange privately</b>: the advisor holds all the initiative.')}</li>
            <li>${L('<b>直接约一件作品（我们的选择）</b>：对 Lisa 来说，<b>“去看那件手镯”比“周六下午两点去店里”更像一个出门的理由</b>。', '<b>Book a specific piece (our choice)</b>: for Lisa, <b>‘going to see that bracelet’ is more of a reason to go out than ‘visiting the boutique at 2 pm on Saturday’</b>.')}</li>
          </ul>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('从心愿单发起，让“作品”当预约的主角', 'Start from the wishlist, and make the piece the focus of the appointment')}</h3>
          <p class="orbit-body">${L('我们把预约入口直接放在心愿单每件作品下方，一次可以约好几件。', 'We put the booking entry directly under each piece on the wishlist, and several pieces can be booked at once.')}</p>
          <p class="orbit-body">${L('预约成功页也把“鉴赏 1 件作品”写在地址和时间前面——<b>她清楚自己为什么出门</b>，顾问也能提前知道她想看什么。', 'The confirmation page also puts ‘viewing 1 piece’ before the address and time, so <b>she knows why she is going</b>, and the advisor knows in advance what she wants to see.')}</p>
          ${phoneGroup([
            { n: 29, alt: L('心愿单每件作品下方的预约鉴赏入口', 'Viewing appointment entry under each wishlist piece') },
            { n: 30, alt: L('预约成功页：鉴赏 1 件作品置于地址和时间之前', 'Confirmation page: ‘viewing 1 piece’ placed before the address and time') },
            { n: 31, alt: L('预约成功页：支持一次预约鉴赏 4 件作品', 'Confirmation page: a viewing of 4 pieces booked at once') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“但约具体作品会让流程变重，那件作品也未必正好在那家店有货。”', '‘But booking a specific piece makes the flow heavier, and that piece may not be in stock at that boutique.’')}</p>
          <p class="orbit-body-s">${L('所以预约通知会先发到店长和顾问，成功页留出专属钻石顾问联系入口，随时能修改或取消。', 'So the booking notification goes first to the boutique manager and advisor, and the confirmation page offers a way to contact a dedicated diamond advisor, with changes or cancellations possible at any time.')}</p>
          <p class="orbit-body-s">${L('还没想好看什么的人，也可以在门店详情里先“添加门店顾问”。', 'People who haven’t decided what to see can first ‘add a boutique advisor’ from the boutique details page.')}</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('约好之后，把最近的日程推回首屏', 'Once booked, bring the next appointment back to the home screen')}</h3>
          <p class="orbit-body">${L('从约好到出门往往隔着好几天。早期的会员中心是一排平铺的服务入口，约过的事得自己翻找。', 'There are often several days between booking and going. The early member centre was a flat row of service entries, so she had to dig for what she had booked.')}</p>
          <p class="orbit-body">${L('终版在“我的Tiffany”最上方做了动态切换：<b>有预约时，直接展示哪天、哪家店、怎么去；</b>没有预约时，则是一句欢迎。', 'The final version adds a dynamic slot at the top of ‘My Tiffany’: <b>when there is an appointment, it shows the date, the boutique and how to get there;</b> when there isn’t, it shows a welcome.')}</p>
          ${phoneGroup([
            { n: 32, alt: L('我的Tiffany 首页无预约态长图', 'My Tiffany home screen with no appointment (long screen)') },
            { n: 33, alt: L('我的Tiffany 首页有预约态长图：首屏顶置日程卡片', 'My Tiffany home screen with an appointment: schedule card pinned to the top (long screen)') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('精品店和 Cafe，放在一起互相找得到', 'Boutique and Cafe side by side, each leading to the other')}</h3>
          <p class="orbit-body">${L('Tiffany Blue Box Cafe 是用户另一个自然的到店理由，预约功能原本也在小程序里。', 'The Tiffany Blue Box Cafe is another natural reason to visit, and Cafe booking was already part of the Mini Program.')}</p>
          <p class="orbit-body">${L('我们把 Cafe 和精品店放进同一张门店卡片和详情页里：<b>来喝下午茶的人，顺路就能看看作品；来看作品的人，下午闲暇之余也能顺带预约Cafe</b>。后期也去掉了弹层选店，直接把门店列在页面上。', 'We put the Cafe and the boutique on the same store card and details page: <b>people coming for afternoon tea can look at pieces on the way, and people coming to see pieces can also book the Cafe for a relaxed afternoon</b>. Later we removed the pop-up store picker and listed the boutiques directly on the page.')}</p>
          ${phoneGroup([
            { n: 34, alt: L('门店列表界面：标注 Blue Box Cafe', 'Boutique list with the Blue Box Cafe marked'), caption: L('门店列表：有 Cafe 的店直接标出', 'Boutique list: locations with a Cafe are marked') },
            { n: 35, alt: L('门店详情界面：精品店服务、Cafe 与顾问并排', 'Boutique details: boutique services, Cafe and advisors side by side'), caption: L('门店详情：精品店服务、Cafe、门店顾问并排', 'Boutique details: services, Cafe and advisors side by side') }
          ])}
        </div>
      `
    },
    {
      id: 'memory',
      navTitle: ['纪念 · Tiffany 回忆', 'Remember · Tiffany Memories'],
      group: 'Solution',
      render: () => `
        ${chapterHead(L('怎么做到 · 纪念', 'How · Remember'), L('让买下之后，不止剩下一张单据', 'Leave more than a receipt after the purchase'), L('挑战 ③：怎样把那一天留下来，让她还有理由再打开小程序？', 'Challenge ③: how might we hold on to that day, so she still has a reason to open the Mini Program again?'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('现实里，买下之后她和品牌之间只剩一张单据？', 'In reality, is a receipt all that’s left between her and the brand after the purchase?')}</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('可我们发现人们原本就习惯纪念和分享：', 'But we found that people already like to commemorate and share:')}</h3>
          <ol class="orbit-olist is-rich">
            <li>
              <b>${L('买下那一刻值得被记住', 'The moment of purchase is worth remembering')}</b>
              <p class="orbit-body-s">${L('美国婚恋平台 The Knot 2019 年调研了 2 万多对新人，九成以上会在社交媒体宣布订婚，十对里有一对会请摄影师拍下求婚。', 'In 2019 the US wedding platform The Knot surveyed more than 20,000 couples: over 90% announced their engagement on social media, and one in ten hired a photographer to capture the proposal.')}</p>
            </li>
            <li>
              <b>${L('之后还有很多日子也值得纪念', 'Many later days are worth celebrating too')}</b>
              <p class="orbit-body-s">${L('世界黄金协会的调研里，结婚纪念日也是中国女性给自己买金饰的重要时刻；Lisa 平时也常和朋友聊 Tiffany。', 'In World Gold Council research, wedding anniversaries are also an important occasion for women in China to buy gold jewellery for themselves; Lisa, too, often talks about Tiffany with friends.')}</p>
            </li>
          </ol>
          <p class="orbit-body">${L('因此我们提出了三个问题：<b>谁来拍、放在哪里、之后的日子怎么照顾它？</b>', 'So we asked three questions: <b>who takes the photo, where is it kept, and how is the piece cared for in the years that follow?</b>')}</p>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('谁来拍：让顾问在店里拍下那一刻', 'Who takes the photo: the advisor captures the moment in the boutique')}</h3>
          <p class="orbit-body">${L('最值得留下的就是买下的瞬间，可用户很难自己拍好。', 'The moment of purchase is the one most worth keeping, but it is hard for clients to photograph it well themselves.')}</p>
          <p class="orbit-body">${L('让她事后自己上传，门店零成本，但那只是一个普通相册，和作品、品牌都没有关系。', 'Letting her upload photos herself afterwards would cost the boutique nothing, but it would be just an ordinary album, unconnected to the piece or the brand.')}</p>
          <p class="orbit-body">${L('所以我们选择<b>由顾问在店里拍下并上传</b>，她回到线上打开、选相框、并分享。', 'So we chose to have <b>the advisor take and upload the photo in the boutique</b>; she then opens it online, chooses a frame and shares it.')}</p>
          ${phoneGroup([
            { n: 36, alt: L('打开顾问上传的专属纪念照界面', 'Opening the commemorative photo uploaded by the advisor'), caption: L('打开顾问上传的专属纪念照', 'Opening the dedicated commemorative photo uploaded by the advisor') },
            { n: 37, alt: L('选择纪念照相框界面', 'Choosing a frame for the photo'), caption: L('选相框：流光匠心、美妙奇遇、趣味蓝盒、AI 相框……也可以“不展示作品”', 'Choosing a frame: Luminous Craft, Wondrous Encounter, Playful Blue Box, AI Frame… or ‘don’t show the piece’') },
            { n: 38, alt: L('编辑纪念照界面：更换照片与下载原图', 'Editing the photo: replace it or download the original'), caption: L('她可以“更换照片”“下载原图”', 'She can ‘replace photo’ or ‘download original’') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“但顾问要多做一步，门店忙的时候不一定顾得上。”', '‘But it’s an extra step for advisors, and when the boutique is busy they may not get to it.’')}</p>
          <p class="orbit-body-s">${L('所以她也能随时“更换照片”和“下载原图” —— 就算顾问没拍好，这份回忆也能由用户自己补充。', 'So she can ‘replace photo’ or ‘download original’ at any time. Even if the advisor’s photo isn’t right, she can add to the memory herself.')}</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('放在哪里：照片和作品，沿着时间轴安放', 'Where it’s kept: photos and pieces placed along a timeline')}</h3>
          <p class="orbit-body">${L('第一版的回忆页只放了购买记录，<b>信息完整，但没有感情</b>。为了把照片和作品连在一起，团队比较过四种组织方式：', 'The first version of the Memories page showed only purchase records: <b>complete information, but no feeling</b>. To connect photos with pieces, the team compared four ways of organising them:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>只有照片</b>：像普通相册。', '<b>Photos only</b>: like an ordinary album.')}</li>
            <li>${L('<b>只有纪念日日记</b>：要她自己写。', '<b>Anniversary diary only</b>: she has to write it herself.')}</li>
            <li>${L('<b>只有时间轴</b>：有顺序，没内容。', '<b>Timeline only</b>: order, but no content.')}</li>
            <li>${L('<b>照片 + 作品放进时间轴（我们的选择）</b>：纪念日那天主动提起它，“关于作品”把每张照片连到作品详情、区块链证书和订单。', '<b>Photos and pieces on a timeline (our choice)</b>: it brings the piece up on the anniversary, and ‘About this piece’ links each photo to the piece details, blockchain certificate and order.')}</li>
          </ul>
          <p class="orbit-body">${L('名字也从“Tiffany Memoirs”改成了更口语的“我的 Tiffany 回忆”。', 'We also renamed it from ‘Tiffany Memoirs’ to the more conversational ‘My Tiffany Memories’.')}</p>
          ${phoneGroup([
            { n: 39, alt: L('第一版回忆页长图：仅有购买记录', 'First version of the Memories page: purchase records only (long screen)'), caption: L('第一版：“陪伴你的 1204 天”，只有购买记录', 'First version: ‘1,204 days with you’, purchase records only') },
            { n: 40, alt: L('终版照片回忆与纪念日时间轴长图', 'Final photo memories and anniversary timeline (long screen)'), caption: L('照片回忆 + 纪念日：“今天是 09.07，是你的结婚纪念日”', 'Photo memories and anniversaries: ‘Today is 09.07, your wedding anniversary’') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('之后的日子：用“数字馆藏”照顾每一年', 'The years after: a ‘digital collection’ that cares for every year')}</h3>
          <p class="orbit-body">${L('照片留住了感情，但作品本身还需要被养护 —— 我们抽查的周大福，改圈、清洗都要凭销售单去门店。', 'The photo keeps the feeling, but the piece itself still needs care. At Chow Tai Fook, which we spot-checked, resizing and cleaning both require taking the receipt to a store.')}</p>
          <p class="orbit-body">${L('而我们选择让每件买下的作品都进入<b>数字馆藏</b>：', 'We chose to add every purchased piece to a <b>digital collection</b>:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>可看可验</b>：支持 360° 查看，附区块链证书和钻石鉴定书。', '<b>View and verify</b>: 360° viewing, with a blockchain certificate and diamond grading report.')}</li>
            <li>${L('<b>长期服务</b>：下方直接接着养护、钻石改造和客服。', '<b>Long-term service</b>: care, diamond redesign and customer service follow directly below.')}</li>
            <li>${L('<b>售后归位</b>：此前从钻戒页拿掉的退换说明也放在这里，照顾的是她已经拥有的作品。', '<b>After-sales in its proper place</b>: the returns information removed from the ring page lives here, caring for a piece she already owns.')}</li>
          </ul>
          ${phoneGroup([
            { n: 41, alt: L('数字馆藏与证书早期线框草图', 'Early sketch of the digital collection and certificate'), caption: L('草图', 'Sketch') },
            { n: 42, alt: L('终版 My Tiffany Collections 数字馆藏长图', 'Final My Tiffany Collections digital collection (long screen)'), caption: L('My Tiffany Collections：360° 查看、Tiffany Care 已保障天数、售后权益有效期', 'My Tiffany Collections: 360° view, days covered by Tiffany Care, after-sales validity') }
          ])}
        </div>

        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('体验闭环', 'The experience loop')}</h3>
          <p class="orbit-body">${L('最后，我们站在Lisa 的视角，把“到店”和“纪念”连成一条完整的体验。', 'Finally, from Lisa’s point of view, we joined Visit and Remember into one complete experience.')}</p>
        </div>
        ${loopPlate()}
      `
    },
    {
      id: 'structure',
      navTitle: ['结构 · 信息架构', 'Structure · Information Architecture'],
      group: 'Solution',
      render: () => `
        ${chapterHead(L('怎么做到 · 结构', 'How · Structure'), L('从四个入口收敛到三个，让服务回归会员旅程', 'Converging from four entry points to three, bringing services back to the member journey'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('在满足三个挑战后，接下我们要思考如何融合进同一套结构中，避免变成三个各做各的功能。', 'With the three challenges addressed, we next had to bring them into one structure, so they wouldn’t become three separate features.')}</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('我们一共探索了三次', 'We explored three versions')}</h3>
          <p class="orbit-body">${L('<b>第一版（R1）</b>按品牌想展示的内容分了“会员福利 / 品牌 / 探索”，预约到店和售后养护都收在会员中心里。', '<b>Version 1 (R1)</b> was organised around what the brand wanted to show: ‘Member benefits / Brand / Explore’, with boutique booking and after-sales care tucked inside the member centre.')}</p>
          <p class="orbit-body">${L('<b>第二版（R2）</b>改按客人要做的事分，拆成四个入口：探索、Tiffany服务、线下体验、我的。', '<b>Version 2 (R2)</b> was organised around what clients want to do, with four entry points: Explore, Tiffany Services, Boutique Experiences and Me.')}</p>
          <p class="orbit-body">${L('但养护、钻石承诺、定制镌刻、专属顾问，<b>都要先有一件买下的作品才用得上</b>——单独占一个入口，反而让她多找一层。', 'But care, the diamond promise, custom engraving and a dedicated advisor <b>are only useful once you own a piece</b>. Giving them their own entry point just added another layer to search through.')}</p>
          <p class="orbit-body">${L('<b>第三版（我们的选择）</b>所以最终我们把服务并进“我的Tiffany”，剩下的三个入口正好接住三段旅程：在“探索”心动，在“线下体验”到店，在“我的Tiffany”纪念。', '<b>Version 3 (our choice)</b>: in the end we folded services into ‘My Tiffany’, and the remaining three entry points map neatly onto the three stages: Spark in ‘Explore’, Visit in ‘Boutique Experiences’ and Remember in ‘My Tiffany’.')}</p>
        </div>
        ${phoneGroup([
          { n: 44, alt: L('终版底部导航入口一：探索', 'Final tab bar, entry one: Explore') },
          { n: 45, alt: L('终版底部导航入口二：我的Tiffany', 'Final tab bar, entry two: My Tiffany') },
          { n: 46, alt: L('终版底部导航入口三：线下体验', 'Final tab bar, entry three: Boutique Experiences') }
        ])}
        <div class="orbit-prose">
          <p class="orbit-body">${L('我们还用最初定义的五类会员核对了一遍：从注册未购买到高珠活动邀约，<b>每一类都有落脚的入口，每个入口也只做一件事</b>。', 'We also checked the structure against the five member types defined at the start, from ‘registered, not yet purchased’ to ‘high jewellery event invitees’: <b>every type has an entry point, and each entry point does one job</b>.')}</p>
        </div>
        ${convergePlate()}
        <details class="orbit-toggle">
          <summary>${L('查看完整信息架构全景', 'View the full information architecture')}</summary>
          <div class="orbit-toggle-body">
            ${plate(48, L('Tiffany 会员小程序完整信息架构全景图', 'Full information architecture of the Tiffany membership Mini Program'))}
          </div>
        </details>
      `
    },
    {
      id: 'outcome',
      navTitle: ['设计成果', 'Design Outcome'],
      group: 'Outcome',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('设计成果', 'Design Outcome'), L('三个阶段，一套连贯体验', 'Three stages, one connected experience'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('最终方案把原本割裂的线上选品、门店预约和购后售后串成一条线：前期用克制的 AI 引导帮顾客理清求婚和选戒思路，中期让心仪作品直接带进预约与顾问接待，购后把纪念照、证书和洗护归回作品名下。', 'The final solution connects previously fragmented online browsing, boutique booking and post-purchase aftercare into one continuous line: early on, restrained AI guidance helps clients clarify both proposal and ring ideas; mid-journey, wishlisted pieces flow straight into appointments and advisor reception; post-purchase, commemorative photos, certificates and cleaning care live together under each piece.')}</p>
          <p class="orbit-body">${L('作为 UI Design Lead，我主导了整体视觉方向与核心页面设计，并和团队做了三轮导航收敛，拿五类常见会员场景逐一跑通最终的三个入口。', 'As UI Design Lead, I directed the overall visual language and core interface design, working with the team through three rounds of navigation convergence and walking all five common member scenarios through the final three entry points.')}</p>
        </div>
        ${typeof window.renderProjectPager === 'function' ? window.renderProjectPager('orbit') : `<div class="orbit-end-nav"><a class="orbit-back" href="#/work">${L('← 返回全部作品', '← Back to all work')}</a></div>`}
      `
    }
  ];

  function navHTML() {
    const groups = [...new Set(sections.map((s) => s.group))];
    return `<aside class="case-sidebar" aria-label="${L('案例目录', 'Case study contents')}">
      <div class="case-sidebar-scroll">
        <div class="case-sidebar-inner">
          ${groups.map((g) => `
            <div class="case-nav-group">
              <p lang="en">${g}</p>
              ${sections.filter((s) => s.group === g).map((s) =>
                `<button type="button" data-case-target="${s.id}">${L(s.navTitle[0], s.navTitle[1])}</button>`
              ).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    </aside>`;
  }

  function lightboxHTML() {
    return `<div class="orbit-lightbox" role="dialog" aria-modal="true" aria-label="${L('放大查看', 'Enlarged view')}" hidden>
      <button type="button" class="orbit-lightbox-close" aria-label="${L('关闭', 'Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      <div class="orbit-lightbox-scroll"><img alt=""></div>
    </div>`;
  }

  /* Same opening as the other case pages: back link, title + details, full-width cover. */
  function topHTML() {
    return `<a class="back-link" href="#/work">${L('← &nbsp; 全部作品', '← &nbsp; All work')}</a>
      <div class="case-top">
        <div>
          <h1>${L('从心动到长久相伴', 'From First Spark to Lasting Companionship')}</h1>
          <p>${L('如何让一次珠宝消费，成为一段品牌关系的开始？', 'How can a jewellery purchase become the beginning of a lasting client relationship?')}</p>
          <div class="orbit-top-prose">
            <p class="orbit-body">${L('对 Tiffany 而言，一枚钻戒不仅代表一次购买，更承载着人生中的重要时刻。购买之前，顾客需要决策支持；购买之后，品牌关系也不应就此结束。', 'For Tiffany, an engagement ring represents more than a purchase. It marks a significant moment in life. Clients need guidance before buying, and the relationship need not end with the purchase.')}</p>
            <p class="orbit-body">${L('我们为 Tiffany 中国设计了 CRM 会员小程序，围绕求婚策划、精品店预约和购后纪念三个场景，连接线上决策、线下顾问服务与长期会员体验。', 'We designed a CRM membership Mini Program for Tiffany China, connecting online decision-making, in-boutique advisory services and ongoing client experiences through proposal planning, boutique appointments and post-purchase memories.')}</p>
          </div>
        </div>
        <div class="case-details">
          <div><span lang="en">Project</span>${L('Tiffany 中国 · CRM 会员小程序', 'Tiffany China · CRM membership Mini Program')}</div>
          <div><span lang="en">Role</span>UI Design Lead</div>
          <div><span lang="en">Team</span>UI Design Lead (Me) · 1 UI Designer · 1 UX Designer</div>
          <div><span lang="en">Scope</span>Visual Direction · UI Design · UX Collaboration</div>
          <div><span lang="en">Year</span>2025</div>
          <div><span lang="en">Platform</span>WeChat Mini Program</div>
        </div>
      </div>
      <div class="case-cover orbit-cover">${img('img-01-white', L('Tiffany 中国 CRM 会员小程序封面视觉', 'Cover visual for the Tiffany China CRM membership Mini Program'), 'orbit-cover-img', true)}</div>`;
  }

  function renderTiffanyCase() {
    return `<div class="page inner-page case-page case-orbit">
      ${topHTML()}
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
  let orbitVideoObserver = null;
  let lastZoomTrigger = null;

  function loadAndPlayOrbitVideo(v) {
    if (!v.getAttribute('src') && v.dataset.src) {
      v.setAttribute('src', v.dataset.src);
      v.load();
    }
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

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

    document.querySelectorAll('.case-orbit:not(.case-arc) [data-orbit-video] video').forEach((v) => {
      v.muted = true;
      v.defaultMuted = true;
      v.loop = true;
      v.playsInline = true;
      v.controls = false;
      v.removeAttribute('controls');
      if (!v.dataset.loopBound) {
        v.dataset.loopBound = '1';
        v.addEventListener('ended', () => {
          v.currentTime = 0;
          const pr = v.play();
          if (pr && typeof pr.catch === 'function') pr.catch(() => {});
        });
      }
      if (!v.dataset.videoWatched) {
        v.dataset.videoWatched = '1';
        if (typeof IntersectionObserver === 'undefined') {
          loadAndPlayOrbitVideo(v);
        } else {
          if (!orbitVideoObserver) {
            orbitVideoObserver = new IntersectionObserver((entries) => {
              entries.forEach((entry) => {
                const vid = entry.target;
                if (entry.isIntersecting) {
                  loadAndPlayOrbitVideo(vid);
                } else if (!vid.paused) {
                  vid.pause();
                }
              });
            }, { rootMargin: '600px 0px', threshold: 0.01 });
          }
          orbitVideoObserver.observe(v);
        }
      }
    });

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
