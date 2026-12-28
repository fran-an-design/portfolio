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
        ${persona('leo', 'Leo', L('准备求婚的年轻人 · 来自前期调研', 'Preparing to propose · from initial research'), [
          L('想办一场特别、合她心意的求婚', 'Wants a special proposal that suits her'),
          L('挑戒指和想方案同时进行，常找朋友商量', 'Plans the proposal and picks the ring together, asking friends for advice'),
          L('不了解钻石，也不知道怎么准备求婚', 'Knows little about diamonds or how to plan a proposal'),
          L('外向想请朋友见证，内向怕尴尬', 'Extroverts want friends there; introverts worry it will be awkward')
        ])}
        ${persona('lisa', 'Lisa', L('年轻核心客群 · 现状', 'Young core client · today'), [
          L('常和朋友聊 Tiffany，关注喜欢的作品', 'Often talks about Tiffany with friends and follows favourite pieces'),
          L('心愿单存了不少，但缺少进店理由', 'Saves pieces to her wishlist, but lacks a reason to visit'),
          L('买完只剩一张单据，当天没留下记录', 'After buying, only a receipt is left')
        ])}
      </div>
    </figure>`;
  }

  // Was img-08 (condensed from 12 rows to 3 core stage rows)
  function journeyTable() {
    const rows = [
      ['01', L('心动', 'Spark'), L('准备求婚的 Leo', 'Leo, preparing to propose'), L('搜攻略、问朋友，上线按 4C 和款式挑戒指', 'Searches guides, asks friends, browses rings online by 4Cs'), L('前期定性访谈<br>7 品牌线上走查', 'Early interviews<br>7-brand review'), L('线上都在帮他“挑一枚”，<br>没人帮他想怎么求婚', 'Everything online helps pick a ring;<br>nobody helps plan the proposal')],
      ['02', L('到店', 'Visit'), L('关注作品的 Lisa', 'Lisa, browsing pieces'), L('把喜欢的存进心愿单，预约只填门店和时间', 'Saves to wishlist; booking only asks for store and time'), L('体验走查与公开预约流程对比', 'Walkthrough & booking flow review'), L('从“喜欢”到“去店里”，<br>缺一个具体的理由', 'Between liking and visiting,<br>there is no clear reason')],
      ['03', L('纪念', 'Remember'), L('买下作品之后', 'After the purchase'), L('在店里拿到单据和证书，线上只能查订单', 'Gets paper receipts in store; online only shows orders'), L('公开售后流程走查', 'After-sales flow review'), L('买完之后，和品牌之间<br>只剩一张单据', 'After buying, only a receipt<br>links them to the brand')]
    ];
    const body = rows.map(([no, stage, sub, action, evidence, pain]) => `<tr class="is-phase-start has-pain">
        <th scope="row"><span class="orbit-journey-no">${no}</span><span class="orbit-journey-stage">${stage}${sub ? `<small>${sub}</small>` : ''}</span></th>
        <td data-label="Actions">${action}</td>
        <td data-label="Evidence" class="orbit-journey-evidence">${evidence}</td>
        <td data-label="Pain Points" class="orbit-journey-pain">${pain}</td>
      </tr>`).join('');
    return `<figure class="orbit-diagram orbit-journey orbit-reveal" aria-label="${L('现状用户旅程三处核心断点', 'Three core breaks in the current user journey')}">
      <p class="orbit-diagram-title" lang="en">User Journey</p>
      <table>
        <thead><tr><th scope="col">Stage</th><th scope="col">Actions</th><th scope="col">Evidence</th><th scope="col">Pain Points</th></tr></thead>
        <tbody>${body}</tbody>
      </table>
    </figure>`;
  }

  // Was img-09 (removed mismatched 58% gold-jewellery column; kept clean 7-brand benchmark)
  function onlineStats() {
    const brands = ['Tiffany', 'Cartier', 'Bvlgari', 'De Beers', L('周大福', 'Chow Tai Fook'), L('周生生', 'Chow Sang Sang'), 'DR'];
    const row = (on) => `<ul class="orbit-brand-row">${brands.map((b, i) => `<li class="${on[i] ? 'is-on' : ''}"><span class="orbit-brand-dot" aria-hidden="true"></span><span class="orbit-brand-name">${b}</span><span class="visually-hidden">${on[i] ? L('：能', ': yes') : L('：不能', ': no')}</span></li>`).join('')}</ul>`;
    return `<figure class="orbit-diagram orbit-stats orbit-reveal" style="grid-template-columns:minmax(0,1fr)" aria-label="${L('7 个珠宝品牌线上服务对比：6/7 能在线上挑戒指，0/7 能在线上帮他想求婚', 'Online services of 7 jewellery brands: 6 of 7 help choose a ring online; 0 of 7 help plan a proposal online')}">
      <div class="orbit-stats-col">
        <p class="orbit-stats-kicker" lang="en">What 7 jewellers offer online</p>
        <p class="orbit-stats-title">${L('7 个主流珠宝品牌的线上服务走查', 'Online services across 7 major jewellery brands')}</p>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">6</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">${L('能在线上挑戒指', 'help choose a ring online')}</span></p>
          ${row([1, 1, 0, 1, 1, 1, 1])}
        </div>
        <div class="orbit-stats-row">
          <p class="orbit-stats-ratio"><span class="orbit-stats-num">0</span><span class="orbit-stats-of">/ 7</span><span class="orbit-stats-what">${L('能在线上帮他想求婚', 'help plan a proposal online')}</span></p>
          ${row([0, 0, 0, 0, 0, 0, 0])}
        </div>
        <p class="orbit-stats-note">${L('挑戒指包括按 4C 选钻、选戒托、预约到店或找在线顾问；Cartier 和 DR 的求婚服务目前主要靠门店或人工沟通。', 'Ring selection covers 4C filters, settings, boutique bookings or online advisors; Cartier and DR handle proposal help in store or via staff.')}</p>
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
            <div><dt>${L('运营', 'Operations')}</dt><dd>${L('让更多人注册、预约到店、买完后愿意常回来看看', 'More registrations, boutique bookings and return visits after buying')}</dd></div>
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
    return `<figure class="orbit-diagram orbit-loop orbit-reveal" aria-label="${L('Lisa 视角“她的第一件 Tiffany”完整流程图', 'The full journey from Lisa’s point of view: her first Tiffany')}">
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
          <p class="orbit-body">${L('2025 年，Tiffany 中国升级 CRM 会员小程序。小程序不卖货，成交在精品店里；<b>它主要把客人、品牌和专属顾问连起来</b>。', 'In 2025, Tiffany China redesigned its CRM membership Mini Program. Purchases still happen in boutiques; <b>the Mini Program connects clients with the brand and their dedicated advisors</b>.')}</p>
          <p class="orbit-body">${L('品牌定了四个目标：', 'The brand set four goals:')}</p>
          <ol class="orbit-olist">
            <li>${L('让客人从这里开始自己和 Tiffany 的爱情故事。', 'Let clients start their love story with Tiffany here.')}</li>
            <li>${L('看到品牌故事，找到作品灵感和相关知识。', 'Share brand stories, inspiration and piece knowledge.')}</li>
            <li>${L('每次互动都像线下服务一样用心。', 'Keep every digital touchpoint as thoughtful as in-store service.')}</li>
            <li>${L('让客人离专属顾问更近。', 'Bring clients closer to their dedicated advisor.')}</li>
          </ol>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('我的角色 · UI Design Lead', 'My Role · UI Design Lead')}</h3>
          <p class="orbit-body">${L('我和 1 位 UI、1 位 UX 一起完成这个项目。我主要负责<b>整体视觉方向，以及 AI 求婚定制、预约鉴赏、购后纪念这三个核心模块的主要界面</b>，同时和 UX 一起理顺主要流程和底部导航。', 'Working with one UI designer and one UX designer, I led <b>the overall visual direction and core screens for AI proposal planning, viewing appointments and post-purchase memories</b>, while collaborating with UX on the main flows and navigation.')}</p>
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
          <p class="orbit-body">${L('项目前期我们先聊了准备求婚的年轻人：多数人的第一件重要珠宝买在求婚场合，所以我们从这里入手，看了他们在挑戒指和想方案时卡在哪。', 'Early on we spoke with people preparing to propose. Since proposals are the most common first jewellery occasion, we focused on where they get stuck choosing a ring and planning the moment.')}</p>
        </div>
        <div class="orbit-findings">
          ${findingCard(2, L('很看重，但不会策划', 'It matters, but he can’t plan it'), L('想办得特别又合她心意，却不知道怎么开始，多半先找朋友商量。', 'He wants it to feel special and right for her, but doesn’t know where to start and usually asks friends.'))}
          ${findingCard(3, L('不懂钻石，也不熟品牌', 'Unfamiliar with diamonds and brands'), L('对净度、颜色没概念，选品牌大多靠猜或者直接问她。', 'He knows little about clarity or colour, and picks brands by guessing or asking her directly.'))}
          ${findingCard(4, L('戒指和方案一起想', 'Ring and plan happen together'), L('不少人一边挑戒指一边想怎么求婚，金额大，拿不准时更想先听她的意见。', 'Many decide on the ring and the plan together, and check her preference when spending significantly.'))}
          ${findingCard(5, L('性格不同，需求不同', 'Different personalities, different needs'), L('外向的人想请朋友见证，内向的人只想自然不尴尬。', 'Extroverts want friends as witnesses; introverts want it natural and low-pressure.'))}
        </div>
        <div class="orbit-subblock">
          <p class="orbit-tag">${L('核心发现', 'Key Insight')}</p>
          <h3 class="orbit-h3">${L('怎么求婚、选哪枚戒指，往往是一起决定的', 'The proposal and the ring are decided together')}</h3>
          <p class="orbit-body">${L('光靠推荐一款钻戒解决不了他的焦虑。他更需要的是在拿不准的时候，<b>有人把求婚和选戒两件事一起理清楚</b>。', 'Recommending a ring alone doesn’t ease his uncertainty. <b>He needs help thinking through both the proposal and the ring together</b>.')}</p>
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
          <p class="orbit-body">${L('求婚只是第一天。我们把视角拉长到<b>一位会员和 Tiffany 的整段关系</b>。', 'The proposal is only day one. We looked across <b>a member’s whole relationship with Tiffany</b>.')}</p>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('两个代表人物', 'Two personas')}</h3>
          <p class="orbit-body">${L('用 Leo（准备求婚）和 Lisa（关注作品、打算到店并买下第一件）串起买前、到店和买完后的经历。', 'Leo (preparing to propose) and Lisa (saving pieces, visiting the boutique and making her first purchase) trace the journey before and after buying.')}</p>
        </div>
        ${personaPlate()}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('现状体验的三处断点', 'Three breaks in the current journey')}</h3>
          <p class="orbit-body">${L('把两个人的动线合在一起走一遍，问题集中在<b>心动、到店、纪念</b>三处。', 'Putting both journeys together, <b>three gaps stand out: Spark, Visit and Remember</b>.')}</p>
        </div>
        ${journeyTable()}

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断点 ① · 心动', 'Break ① · Spark')}</p>
          <h3 class="orbit-h3">${L('线上没人帮他想求婚', 'No one online helps plan the proposal')}</h3>
          <p class="orbit-body">${L('我们看了 7 个主流珠宝品牌的线上服务：<b>6 个能在线上挑戒指，没有一个能帮他在线上想求婚方案</b>。', 'Across 7 major jewellery brands online, <b>6 help clients pick a ring, while none helps plan a proposal online</b>.')}</p>
        </div>
        ${onlineStats()}

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断点 ② · 到店', 'Break ② · Visit')}</p>
          <h3 class="orbit-h3">${L('心愿单不会把人带进店', 'A wishlist alone doesn’t bring people in')}</h3>
          <p class="orbit-body">${L('走查 Cartier 官网预约时，只填门店、时间和联系方式，不能指定想看的作品。客人少了具体的进店理由，顾问也不清楚她想看哪件。', 'On Cartier’s booking page, visitors pick a boutique, time and contact details, without specifying a piece. Guests lack a clear reason to go, and advisors don’t know what to prepare.')}</p>
        </div>
        <details class="orbit-toggle">
          <summary>${L('查看 Cartier 官网到店预约截图', 'View Cartier website booking screenshot')}</summary>
          <div class="orbit-toggle-body">
            ${plate(10, L('Cartier 官网到店预约页面抽查截图', 'Spot-check screenshot of the boutique booking page on Cartier’s website'), { kind: 'shot' })}
          </div>
        </details>

        <div class="orbit-subblock">
          <p class="orbit-tag">${L('断点 ③ · 纪念', 'Break ③ · Remember')}</p>
          <h3 class="orbit-h3">${L('买完之后只剩一张单据', 'After buying, only a receipt remains')}</h3>
          <p class="orbit-body">${L('看周大福的线上账户和售后说明，线上只有订单和物流，清洗、改圈要凭销售单去店里，没有地方留住买下的那一天。', 'Looking at Chow Tai Fook’s online account, it covers orders and delivery, while care requires bringing a receipt to a store — nothing preserves the day itself.')}</p>
        </div>
        <details class="orbit-toggle">
          <summary>${L('查看周大福售后说明截图', 'View Chow Tai Fook after-sales screenshot')}</summary>
          <div class="orbit-toggle-body">
            ${plate(11, L('周大福官网售后服务说明抽查截图', 'Spot-check screenshot of the after-sales terms on Chow Tai Fook’s website'), { kind: 'shot' })}
          </div>
        </details>

        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('品牌目标与边界', 'Goals and boundaries')}</h3>
          <p class="orbit-body">${L('品牌想让更多人注册、预约到店、买完常回来。同时有几条硬边界：<b>钻戒价格只由顾问当面沟通，成交在精品店完成，每次预约都有店长和顾问跟进</b>。', 'The brand wanted more registrations, bookings and repeat visits, while keeping clear boundaries: <b>diamond prices are shared in person by advisors, sales happen in boutiques, and every booking is followed up by store staff</b>.')}</p>
        </div>
        <div class="orbit-subblock">
          <p class="orbit-tag">${L('问题定义', 'Problem Definition')}</p>
          <h3 class="orbit-h3">${L('品牌只在他买的那一刻出现吗？', 'Should the brand only show up at purchase?')}</h3>
          <p class="orbit-body">${L('多数品牌只在“挑货下单”时出现，但<b>拿不定主意的时候，和买完之后的日子，同样需要有人陪着</b>。', 'Most brands appear only at the moment of buying, leaving clients alone <b>before they decide and after they purchase</b>.')}</p>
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
          <p class="orbit-tag">${L('服务边界', 'Service Boundary')}</p>
          <h3 class="orbit-h3">${L('小程序做什么，顾问接手什么？', 'What stays digital, and when does an advisor step in?')}</h3>
          <p class="orbit-body">${L('我们把涉及的人、场景和规则分成五组摊开看：<b>小程序负责补齐买前犹豫、到店理由和买后记录这三段</b>，价格沟通和成交全部留给顾问与门店。', 'Mapping all five groups of people, scenarios and rules made the split clear: <b>the Mini Program covers planning, visiting and keeping memories</b>, while pricing and purchases stay with advisors and boutiques.')}</p>
        </div>
        <details class="orbit-toggle">
          <summary>${L('查看情景变量梳理图（Context Map）', 'View situational variables map (Context Map)')}</summary>
          <div class="orbit-toggle-body">
            ${plate(16, L('情景变量结构图（context map）', 'Context map of situational variables'))}
          </div>
        </details>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('把现状反过来，就是我们要做的事', 'Turn each gap into a clear goal')}</h3>
        </div>
        ${reversePlate()}
      `
    },
    {
      id: 'spark',
      navTitle: ['心动 · AI 求婚', 'Spark · AI Proposal'],
      group: 'Solution',
      render: () => `
        ${chapterHead(L('怎么做到 · 心动', 'How · Spark'), L('让求婚策划与钻戒选择发生在同一次决策中', 'Bring the proposal and ring choice into one decision'), L('挑战 ①：帮没办过求婚的他，把“怎么求婚”和“送哪一枚”一起想清楚', 'Challenge ①: help him, a first-time proposer, think through ‘how to propose’ and ‘which ring to give’ together'))}
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('先把求婚这件事想透，再做减法', 'Think through proposals, then simplify')}</h3>
          <p class="orbit-body">${L('我们把“问什么、生成什么、之后怎么办、怎么买”都拆开看了一遍，最后只留三样核心内容：<b>方案 + 誓词 + 钻戒建议</b>、<b>可保存修改的计划书</b>，以及<b>随时可问的顾问咨询</b>。', 'We explored what to ask, what to generate and how to connect to boutiques, then kept three essentials for proposals: <b>a plan, vows and ring suggestion</b>, <b>a saved editable plan</b> and <b>direct advisor consultation</b>.')}</p>
        </div>
        <details class="orbit-toggle">
          <summary>${L('查看 AI 求婚方案梳理过程图', 'View AI proposal planning map')}</summary>
          <div class="orbit-toggle-body">
            ${plate(18, L('AI 求婚脑暴发散图（BRAIN STORMING）', 'AI proposal brainstorm map'))}
          </div>
        </details>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('开场不直接提问，先看“你们的历程”', 'Open with their story, not a question')}</h3>
          <p class="orbit-body">${L('第一版一上来就让人答题，但用户最怕的正是不知道怎么开头。改成用已有的购买记录先开口（“这是蒂芙尼陪伴你的 1204 天”），<b>只需确认或修改</b>，一下就轻松很多。', 'Opening with questions raised the barrier. Using existing records first (‘Tiffany has been with you for 1,204 days’) lets him <b>simply confirm or edit</b> to get started.')}</p>
          ${phoneGroup([
            { n: 19, alt: L('Tiffany 求婚定制开场界面', 'Opening screen of the Tiffany proposal planner') },
            { n: 20, alt: L('终版开场：这是蒂芙尼陪伴你的 1204 天', 'Final opening: Tiffany has been with you for 1,204 days') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('从“描述她”改成“回忆你们”', 'From ‘describe her’ to ‘remember together’')}</h3>
          <p class="orbit-body">${L('与其问“她平时爱穿什么”，不如问<b>两人一起做过的小事</b>。我们改成了更轻的二选一，并加上 02/08 进度，减少答题压力。', 'He recalls shared moments better than guessing her style. Lightweight either-or prompts with a 02/08 progress indicator keep it easy.')}</p>
          ${phoneGroup([
            { n: 21, alt: L('早期四选一提问：她的日常服饰类型', 'Early four-option question: her everyday style') },
            { n: 22, alt: L('终版二选一提问：02/08 周末更喜欢购物还是看展', 'Final either-or question: 02/08 shopping or an exhibition at the weekend') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('结果能看出依据，也能单块重来', 'Clear reasoning, editable one part at a time')}</h3>
          <p class="orbit-body">${L('AI 很难一次完全写对。把选项和结果对应起来，方案、誓词、钻戒三块都能单独换一换或手动改，用户才愿意放心用。', 'AI rarely nails it on the first try. Linking answers to the output and letting him regenerate or edit the plan, vows and ring separately builds trust.')}</p>
          ${phoneGroup([
            { n: 23, alt: L('AI 求婚定制完整结果页：艺术展方案、钻戒与誓词', 'Full AI proposal planner results: exhibition plan, ring and vows') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">04</span>${L('引导页去掉技术宣传，直说他的难处', 'Drop tech claims; speak to his real worries')}</h3>
          <p class="orbit-body">${L('他在意的不是算法有多厉害，而是自己的求婚能不能办好。最终去掉技术背书，直接点出三个卡点：没灵感、怕挑错戒指、誓言难写。', 'He cares about the proposal, not the algorithm. We dropped the tech claims and spoke straight to his three worries: ideas, ring choice and vows.')}</p>
          ${phoneGroup([
            { n: 24, alt: L('早期引导页线框：强调 AI 算法与专家背书', 'Early intro wireframe: emphasising AI algorithms and expert endorsement') },
            { type: 'video', name: 'proposal-intro', alt: L('终版高保真引导页动效演示：直面他的三个求婚卡点', 'Final high-fidelity intro motion: addressing his three proposal sticking points') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title">${L('钻戒页：从“推着买”改成“问得到人”', 'Ring page: from pushing a sale to offering a conversation')}</h3>
          <p class="orbit-body">${L('钻戒价格需要由顾问当面沟通。第一版放了“视频导购”和“7 天退换”，显得太像催单；<b>但此时他要的是看得懂、能问人</b>。', 'Because diamond prices are discussed in person, the first draft’s ‘video sales guide’ and ‘7-day returns’ felt pushy. <b>At this step he wants clarity and someone to ask</b>.')}</p>
        <details class="orbit-toggle">
          <summary>${L('查看钻戒页内容取舍过程图', 'View ring page convergence diagram')}</summary>
          <div class="orbit-toggle-body">
            ${plate(26, L('钻戒页「安心购买」脑暴与终版收敛图', 'Ring page: ‘buy with confidence’ brainstorm and final convergence'))}
          </div>
        </details>
          <ul class="orbit-ulist">
            <li>${L('<b>导购改咨询</b>：“视频导购”改为“视频咨询 · 一对一作品讲解”，一步预约；', '<b>Guide to consultation</b>: renamed to one-to-one video consultation, booked in one step;')}</li>
            <li>${L('<b>界面做减法</b>：只留克拉选择和虚拟试戴，不堆参数；', '<b>Simpler view</b>: keep carat selection and virtual try-on, cut clutter;')}</li>
            <li>${L('<b>售后往后放</b>：买之前专心看作品、问顾问；退换和保养放到买完后的「数字馆藏」里。', '<b>After-sales moved later</b>: focus on viewing and consulting before buying; returns and care live in the digital collection afterwards.')}</li>
          </ul>
          ${phoneGroup([
            { n: 27, alt: L('早期钻戒详情页线框长图', 'Early ring details wireframe (long screen)') },
            { n: 28, alt: L('终版高保真钻戒详情页长图', 'Final high-fidelity ring details page (long screen)') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“想先看价格的人，确实要多一步。”', '‘Clients wanting a price first take one extra step.’')}</p>
          <p class="orbit-body-s">${L('所以视频咨询不用跑门店，约好后日程直接出现在“我的Tiffany”首屏。', 'So video consultations work remotely and pin straight to the top of My Tiffany.')}</p>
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
          <h3 class="orbit-h3">${L('为什么直接约作品？', 'Why book a specific piece?')}</h3>
          <p class="orbit-body">${L('比起“只约门店和时间”或“先加顾问再聊”，对 Lisa 来说<b>“去看那件手镯”才是出门的理由</b>，顾问也能提前备好作品。', 'Compared with booking just a time or messaging an advisor first, <b>‘going to see that bracelet’ is a real reason to visit</b> — and lets the advisor prepare.')}</p>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('从心愿单直接约作品', 'Book straight from the wishlist')}</h3>
          <p class="orbit-body">${L('每件心愿单作品下方都有预约入口，支持多选。成功页把“鉴赏几件作品”写在地址和时间前面，一看就明白这趟去做什么。', 'Every wishlist item has a booking button supporting multiple pieces. The confirmation puts the selected pieces ahead of the address and time.')}</p>
          ${phoneGroup([
            { n: 29, alt: L('心愿单每件作品下方的预约鉴赏入口', 'Viewing appointment entry under each wishlist piece') },
            { n: 30, alt: L('预约成功页：鉴赏 1 件作品置于地址和时间之前', 'Confirmation page: ‘viewing 1 piece’ placed before the address and time') },
            { n: 31, alt: L('预约成功页：支持一次预约鉴赏 4 件作品', 'Confirmation page: a viewing of 4 pieces booked at once') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“约具体作品可能遇到门店暂时没货。”', '‘That specific piece might not be in stock at the chosen boutique.’')}</p>
          <p class="orbit-body-s">${L('所以预约通知先发给店长和顾问，成功页留有顾问联系入口，方便确认或改期；没定作品的也能在门店页先加顾问。', 'So bookings notify the store manager and advisor first, with a direct contact option to confirm or reschedule.')}</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('约完后把日程放到首屏', 'Pin the next visit to the top')}</h3>
          <p class="orbit-body">${L('“我的Tiffany”顶部会动态切换：<b>有预约时直接显示日期、门店和路线</b>，不用再翻找；没预约时显示欢迎语。', 'My Tiffany switches dynamically at the top: <b>showing the date, boutique and directions when booked</b>, and a welcome otherwise.')}</p>
          ${phoneGroup([
            { n: 32, alt: L('我的Tiffany 首页无预约态长图', 'My Tiffany home screen with no appointment (long screen)') },
            { n: 33, alt: L('我的Tiffany 首页有预约态长图：首屏顶置日程卡片', 'My Tiffany home screen with an appointment: schedule card pinned to the top (long screen)') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('精品店和 Cafe 放在一起', 'Boutique and Cafe together')}</h3>
          <p class="orbit-body">${L('把 Blue Box Cafe 和精品店放在同一张门店卡片和详情页里，喝下午茶的人顺路能看作品，看作品的人也能顺带约 Cafe；同时去掉弹层选店，门店直接平铺展示。', 'Showing the Cafe and boutique on one card and page lets visitors easily combine both, replacing the pop-up store picker with a direct list.')}</p>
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
          <p class="orbit-body">${L('订婚和纪念日原本就值得记下来，也常被分享到社交平台。我们从<b>谁来拍、放哪里、之后怎么保养</b>三个问题入手。', 'Engagements and anniversaries are moments people naturally record and share. We answered three questions: <b>who takes the photo, where it lives, and how the piece is cared for</b>.')}</p>
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">01</span>${L('谁来拍：顾问在店里拍下那一刻', 'Who takes it: the advisor in the boutique')}</h3>
          <p class="orbit-body">${L('只让客人事后传图，看起来像普通相册。改为<b>由顾问在店里拍下并上传</b>，客人在线上打开、选相框并分享。', 'Self-uploading alone feels like a generic album. Having <b>the advisor capture and upload it</b> ties the photo directly to the piece and brand.')}</p>
          ${phoneGroup([
            { n: 36, alt: L('打开顾问上传的专属纪念照界面', 'Opening the commemorative photo uploaded by the advisor'), caption: L('打开顾问上传的专属纪念照', 'Opening the dedicated commemorative photo uploaded by the advisor') },
            { n: 37, alt: L('选择纪念照相框界面', 'Choosing a frame for the photo'), caption: L('选相框：流光匠心、美妙奇遇、趣味蓝盒、AI 相框……也可以“不展示作品”', 'Choosing a frame: Luminous Craft, Wondrous Encounter, Playful Blue Box, AI Frame… or ‘don’t show the piece’') },
            { n: 38, alt: L('编辑纪念照界面：更换照片与下载原图', 'Editing the photo: replace it or download the original'), caption: L('她可以“更换照片”“下载原图”', 'She can ‘replace photo’ or ‘download original’') }
          ])}
        </div>

        <aside class="orbit-tradeoff">
          <p class="orbit-tradeoff-quote">${L('“门店忙的时候，顾问未必顾得上拍照。”', '‘When boutiques are busy, advisors may not always have time.’')}</p>
          <p class="orbit-body-s">${L('所以客人自己也能随时“更换照片”或“下载原图”，不影响记录回忆。', 'So clients can replace the photo or download the original any time.')}</p>
        </aside>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">02</span>${L('放哪里：照片和作品放在时间轴上', 'Where it lives: photos and pieces on a timeline')}</h3>
          <p class="orbit-body">${L('第一版回忆页只有购买记录，信息全但没温度。改成<b>照片和作品按时间轴排布</b>，纪念日当天主动提醒，每张照片也能直接点回作品详情、证书和订单。', 'The first draft listed purchase records only. Putting <b>photos and pieces on a timeline</b> brings back anniversaries and links straight to details, certificates and orders.')}</p>
          <p class="orbit-body">${L('名字也从“Tiffany Memoirs”改成了更自然的“我的 Tiffany 回忆”。', 'We also renamed it from ‘Tiffany Memoirs’ to the warmer ‘My Tiffany Memories’.')}</p>
          ${phoneGroup([
            { n: 39, alt: L('第一版回忆页长图：仅有购买记录', 'First version of the Memories page: purchase records only (long screen)'), caption: L('第一版：“陪伴你的 1204 天”，只有购买记录', 'First version: ‘1,204 days with you’, purchase records only') },
            { n: 40, alt: L('终版照片回忆与纪念日时间轴长图', 'Final photo memories and anniversary timeline (long screen)'), caption: L('照片回忆 + 纪念日：“今天是 09.07，是你的结婚纪念日”', 'Photo memories and anniversaries: ‘Today is 09.07, your wedding anniversary’') }
          ])}
        </div>

        <div class="orbit-decision">
          <h3 class="orbit-decision-title"><span class="orbit-num">03</span>${L('之后怎么保养：归进“数字馆藏”', 'Ongoing care inside the digital collection')}</h3>
          <p class="orbit-body">${L('买完的每件作品都收进<b>数字馆藏</b>：支持 360° 查看、区块链证书与钻石鉴定书，下方直接接养护、改款和客服，之前挪出来的退换说明也放在这里。', 'Every purchased piece enters the <b>digital collection</b> with 360° view, certificates, care, redesign, support and the returns details moved from the ring page.')}</p>
          ${phoneGroup([
            { n: 41, alt: L('数字馆藏与证书早期线框草图', 'Early sketch of the digital collection and certificate'), caption: L('草图', 'Sketch') },
            { n: 42, alt: L('终版 My Tiffany Collections 数字馆藏长图', 'Final My Tiffany Collections digital collection (long screen)'), caption: L('My Tiffany Collections：360° 查看、Tiffany Care 已保障天数、售后权益有效期', 'My Tiffany Collections: 360° view, days covered by Tiffany Care, after-sales validity') }
          ])}
        </div>

        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('完整流程', 'The full journey')}</h3>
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
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('三轮收拢', 'Three rounds to simplify')}</h3>
          <p class="orbit-body">${L('前两版要么按品牌栏目分，要么把“服务”单独拆成一个入口。但养护、镌刻、专属顾问都要先买了作品才用得上，最终并进<b>“我的Tiffany”</b>，底部只留三个清楚的入口：<b>探索、线下体验、我的Tiffany</b>。', 'Earlier drafts separated services out, though care and engraving only matter after owning a piece. Folding services into <b>My Tiffany</b> left three clear tabs: <b>Explore, Boutique Experiences and My Tiffany</b>.')}</p>
        </div>
        ${phoneGroup([
          { n: 44, alt: L('终版底部导航入口一：探索', 'Final tab bar, entry one: Explore') },
          { n: 45, alt: L('终版底部导航入口二：我的Tiffany', 'Final tab bar, entry two: My Tiffany') },
          { n: 46, alt: L('终版底部导航入口三：线下体验', 'Final tab bar, entry three: Boutique Experiences') }
        ])}
        <div class="orbit-prose">
          <p class="orbit-body">${L('拿五类常见会员核对一遍，<b>每类人都能找到对应入口，每个入口也只管一件事</b>。', 'Checking all five member types, <b>every group lands in the right tab, and each tab has one job</b>.')}</p>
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
          <p class="orbit-body">${L('这套小程序把买前犹豫、到店预约和买完后的记录串成了一条线：前面用轻量的 AI 帮客人理清求婚和选戒思路，中间把心仪作品直接带进门店预约，后面把照片、证书和保养归回作品名下。', 'The Mini Program connects pre-purchase planning, boutique viewing and post-purchase care: light AI guidance helps plan proposals and rings, wishlisted pieces go straight into bookings, and photos, certificates and care stay under each piece.')}</p>
          <p class="orbit-body">${L('作为 UI Design Lead，我负责整体视觉方向和核心界面设计，并和团队一起把底部导航收拢到三个入口，跑通了五类会员的使用场景。', 'As UI Design Lead, I led the visual direction and key interfaces, and worked with the team to streamline navigation into three entry points covering five member scenarios.')}</p>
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
            <p class="orbit-body">${L('一枚钻戒不只是一次消费。我们为 Tiffany 中国升级了 CRM 会员小程序，围绕<b>求婚策划、到店预约、购后纪念</b>三件事，把线上体验和线下顾问服务连在一起。', 'A ring is more than a single purchase. We redesigned Tiffany China’s CRM Mini Program around <b>proposal planning, boutique appointments and post-purchase memories</b>, connecting digital journeys with in-store advisors.')}</p>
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
