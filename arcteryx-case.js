(function (global) {
  const ASSET_BASE = 'assets/arcteryx';

  const DIMS = {
    'cover-mockup-white': [2800, 1320],
    'cover-mockup-black': [2800, 1320],
    'plate-pitch-pano': [1448, 760],
    'pitch-wheelock': [474, 1026],
    'pitch-drop': [474, 1026],
    'pitch-academy': [474, 1026],
    'pitch-rebird': [474, 1026],
    'pitch-concierge': [474, 1026],
    'screen-climb-complete': [375, 812],
    'screen-climb-zeta': [375, 812],
    'screen-climb-gamma': [375, 812],
    'screen-climb-beta': [375, 812],
    'screen-climb-alpha': [375, 812],
    'screen-home-flow': [375, 2892],
    'screen-academy': [375, 3414],
    'screen-rebird': [375, 3272],
    'screen-recare': [375, 812],
    'screen-profile-zeta': [750, 2696],
    'screen-profile-gamma': [750, 2696],
    'screen-profile-beta': [375, 1348],
    'screen-profile-alpha': [750, 2696]
  };

  const SCROLLING = new Set([
    'screen-home-flow',
    'screen-academy',
    'screen-rebird',
    'screen-profile-zeta',
    'screen-profile-gamma',
    'screen-profile-beta',
    'screen-profile-alpha'
  ]);

  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);
  const src = (name) => `${ASSET_BASE}/${name}.webp?v=${name.startsWith('cover-mockup-') ? 7 : 4}`;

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

  function themedCover(base, alt) {
    return (
      img(`${base}-white`, alt, 'orbit-theme-img is-light arc-cover-img', true) +
      img(`${base}-black`, alt, 'orbit-theme-img is-dark arc-cover-img', true)
    );
  }

  const ZOOM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>';

  function plate(name, alt, opts = {}) {
    const cls = ['orbit-figure', 'orbit-reveal', 'arc-plate'];
    if (opts.compact) cls.push('is-compact');
    const zoom = opts.zoom !== false;
    const media = img(name, alt, 'arc-plate-img', opts.eager);
    const frame = zoom
      ? `<button type="button" class="orbit-media-frame is-zoomable" data-arc-zoom="${name}" aria-label="${L(`放大查看：${escAttr(alt)}`, `View larger: ${escAttr(alt)}`)}">${media}<span class="orbit-zoom-hint">${ZOOM_ICON}</span></button>`
      : `<div class="orbit-media-frame">${media}</div>`;
    const cap = opts.caption ? `<figcaption class="orbit-caption">${opts.caption}</figcaption>` : '';
    return `<figure class="${cls.join(' ')}" data-arc-img="${name}">${frame}${cap}</figure>`;
  }

  function phoneFigure(name, alt, caption, opts = {}) {
    const isScroll = SCROLLING.has(name);
    const screen = img(name, alt, 'orbit-screen-img');
    const inner = isScroll
      ? `<div class="orbit-screen-scroll" tabindex="0" role="region" aria-label="${L(`${escAttr(alt)}，框内可上下滑动浏览`, `${escAttr(alt)}, scroll inside the frame to see more`)}">${screen}</div>`
      : opts.zoom
        ? `<button type="button" class="arc-phone-zoom" data-arc-zoom="${name}" aria-label="${L(`放大查看：${escAttr(alt)}`, `View larger: ${escAttr(alt)}`)}">${screen}</button>`
        : screen;
    const rail = isScroll ? '<div class="orbit-scroll-rail" aria-hidden="true"><span class="orbit-scroll-thumb"></span></div>' : '';
    const scrollNote = isScroll ? `<span class="orbit-scroll-note" aria-hidden="true">${L('框内可上下滚动', 'Scroll inside the frame')}</span>` : '';
    const cap = caption || isScroll
      ? `<figcaption class="orbit-caption">${caption || ''}${scrollNote}</figcaption>`
      : '';
    return `<figure class="orbit-phone-unit" data-arc-img="${name}"${isScroll ? ' data-scrollable="true"' : ''}>
      <div class="orbit-screen-wrap${isScroll ? ' is-scrollable' : ''}">
        <div class="orbit-screen-box">${inner}</div>
        ${rail}
      </div>
      ${cap}
    </figure>`;
  }

  function phoneGroup(items, opts = {}) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : count === 3 ? 'is-three' : count === 4 ? 'is-four' : 'is-five';
    return `<div class="orbit-stage orbit-reveal"><div class="orbit-phone-group ${cls}">${items.map((it) => phoneFigure(it.name, it.alt, it.caption, opts)).join('')}</div></div>`;
  }

  function chapterHead(mark, title) {
    return `<header class="orbit-heading">
      ${mark ? `<p class="orbit-mark">${mark}</p>` : ''}
      <h2 class="orbit-h2">${title}</h2>
    </header>`;
  }

  const sections = [
    {
      id: 'context',
      navTitle: ['背景', 'Context'],
      group: 'Overview',
      render: () => `
        ${chapterHead(L('背景', 'Context'), L('Arcteryx 业务转型，打破了“山地课堂”的旧规划', 'Business shifts outgrew the old Academy plan'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('从需求会议与早期五栏脑图切入，先对齐三项业务转向：', 'From stakeholder briefings and the early five-tab map, we aligned on three shifts:')}</p>
          <ol class="arc-olist">
            <li>${L('<b>活动分层</b>　山地课堂聚焦高阶 Alpha，入门体验下沉门店。', '<b>Tiered events</b> — Academy focused on Alpha members; entry events moved to stores.')}</li>
            <li>${L('<b>ReBIRD™ 上线</b>　洗修与旧衣再造成为重点，需支持线上预约。', '<b>ReBIRD™ online</b> — repair and upcycling needed online store booking.')}</li>
            <li>${L('<b>等级可见</b>　高阶会员要有专属区分，“我的”不做纯功能列表。', '<b>Visible tiers</b> — top tiers needed distinct identity, not a plain utility list.')}</li>
          </ol>
        </div>
      `
    },
    {
      id: 'challenge',
      navTitle: ['设计挑战', 'Challenge'],
      group: 'Overview',
      render: () => `
        ${chapterHead(L('设计挑战', 'Design Challenge'), L('让新会员直达服务，也让高阶会员看见差异', 'Fast access for new members, clear distinction for top tiers'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('新会员（Zeta）来洗修装备或报名活动，想一进首屏就办事；高阶会员（Alpha）享有 7 项礼遇，期待打开即见专属身份。', 'New Zeta members arrive to book care or events right away; top-tier Alpha members hold 7 perks and expect clear recognition.')}</p>
        </div>
        <figure class="orbit-statement orbit-reveal" aria-label="${L('设计问题：如何兼顾新会员与高阶会员', 'How might we serve both new and high-tier members')}">
          <p class="orbit-statement-label">${L('核心设计问题', 'How might we')}</p>
          <p class="orbit-statement-text">${L('怎样用同一套视觉与结构，既让新会员快速办事，又让高阶会员看清等级？', 'How can one system let new members act fast while showing top tiers where they stand?')}</p>
        </figure>
      `
    },
    {
      id: 'concept',
      navTitle: ['核心解法', 'Core Concept'],
      group: 'Overview',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('核心解法', 'Core Concept'), L('从一座山的视觉概念，收拢到可落地的四栏会员中心', 'From a mountain panorama concept to a shippable four-tab system'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('核心概念是“一座山”。提案初稿沿雪山山脊横向排开五个站点，视觉冲击强，但落地时暴露出两个代价：', 'The core idea was a mountain. Our pitch lined five stations across a horizontal alpine ridge—striking, yet costly in production:')}</p>
          <ol class="arc-olist">
            <li>${L('后排日常服务藏在屏外，触达效率低；', 'Everyday services further along the ridge sat hidden off-screen;')}</li>
            <li>${L('每增减活动都要重做整幅全景。', 'Every campaign update meant reworking the entire panorama.')}</li>
          </ol>
        </div>
        ${plate('plate-pitch-pano', L('提案初稿横向雪山全景首页概念视觉', 'Pitch-phase horizontal alpine panorama homepage concept'), {
          caption: L('提案初稿横向雪山全景', 'Pitch horizontal alpine panorama')
        })}
        ${phoneGroup([
          { name: 'pitch-wheelock', alt: L('初稿站点：会德丰门店', 'Pitch station: Wheelock Flagship'), caption: L('会德丰门店', 'Wheelock Flagship') },
          { name: 'pitch-drop', alt: L('初稿站点：尖货发售', 'Pitch station: Limited Drops'), caption: L('尖货发售', 'Limited Drops') },
          { name: 'pitch-academy', alt: L('初稿站点：山地课堂', 'Pitch station: Academy'), caption: L('山地课堂', 'Academy') },
          { name: 'pitch-rebird', alt: L('初稿站点：重生工坊', 'Pitch station: Rebirth Workshop'), caption: L('重生工坊', 'Rebirth Workshop') },
          { name: 'pitch-concierge', alt: L('初稿站点：专属顾问', 'Pitch station: Concierge'), caption: L('专属顾问', 'Concierge') }
        ], { zoom: true })}
        <div class="orbit-prose arc-after-media">
          <p class="orbit-body">${L('<b>终稿把雪山收进首次攀登，日常首页回归竖向布局</b>，底栏也收拢为首页、山地课堂、ReBIRD™ 与个人中心四栏。', '<b>The launched build distilled the mountain into the first-visit climb and returned Home to a vertical feed</b>, consolidating into Home, Academy, ReBIRD™ and Profile.')}</p>
        </div>
      `
    },
    {
      id: 'ui-climb',
      navTitle: ['01 · 首页攀登', '01 · Tier Climb'],
      group: 'UI Showcase',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('01 · 首页攀登', '01 · First-Visit Climb'), L('用山峰地标让会员等级一眼看懂', 'Mapping Greek-letter tiers onto mountain landmarks'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('Zeta 到 Alpha 单看字母分不出高低。首次进入用雪山攀登配<b>四枚几何地标</b>拉出层级，点开即可原地看有效期与礼遇，免去翻长规则。', 'Greek letters alone hide hierarchy. On first entry, an alpine climb maps all four tiers onto <b>four geometric landmarks</b>—tap any peak to inspect validity and perks in place.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-climb-complete',
            alt: L('攀登结束后的完整首屏，四枚等级地标沿山脊排开', 'Complete post-climb home screen revealing all four tier landmarks'),
            caption: L('攀登完成', 'Climb complete')
          },
          {
            name: 'screen-climb-zeta',
            alt: L('Zeta 等级地标展开态与礼遇说明', 'Expanded Zeta landmark and privileges popover'),
            caption: L('Zeta 礼遇', 'Zeta perks')
          },
          {
            name: 'screen-climb-gamma',
            alt: L('Gamma 等级地标展开态与礼遇说明', 'Expanded Gamma landmark and privileges popover'),
            caption: L('Gamma 礼遇', 'Gamma perks')
          },
          {
            name: 'screen-climb-beta',
            alt: L('Beta 等级地标展开态与礼遇说明', 'Expanded Beta landmark and privileges popover'),
            caption: L('Beta 礼遇', 'Beta perks')
          },
          {
            name: 'screen-climb-alpha',
            alt: L('Alpha 等级地标展开态与礼遇说明', 'Expanded Alpha landmark and privileges popover'),
            caption: L('Alpha 礼遇', 'Alpha perks')
          }
        ], { zoom: true })}
      `
    },
    {
      id: 'ui-home',
      navTitle: ['02 · 首页与山地课堂', '02 · Home & Academy'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('02 · 首页与山地课堂', '02 · Home & Academy'), L('让高频服务留在首屏，活动更好筛选', 'Frequent services upfront, clearer event filtering'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('回访会员多为直奔任务而来。首页用<b>三张快捷卡</b>把课堂、养护与权益留在首屏，下方卡片直出难度与报名人数；第二栏合并课程与门店，省去来回切换。', 'Returning members arrive with a goal. <b>Three quick cards</b> keep Academy, Care and Perks on screen above event cards showing difficulty and spots filled; tab two unites courses and stores.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-home-flow',
            alt: L('日常首页长屏：等高线顶栏、三张快捷卡与竖向活动流', 'Everyday Home long screen with contour header, three quick cards and vertical event feed'),
            caption: L('快捷卡直达高频服务，下方衔接活动流', 'Quick cards and vertical event feed')
          },
          {
            name: 'screen-academy',
            alt: L('山地课堂板块：国际课程、国内活动与目的地门店合并展示', 'Academy tab uniting international courses, local events and destination stores'),
            caption: L('国际课程、活动与目的地门店合一', 'Courses, events and stores in one tab')
          }
        ])}
      `
    },
    {
      id: 'ui-rebird',
      navTitle: ['03 · ReBIRD™', '03 · ReBIRD™'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('03 · ReBIRD™', '03 · ReBIRD™'), L('把分散的洗修与再造收进一个入口', 'Uniting wash, repair and upcycling in one tab'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('原洗修入口分散、工坊缺线上预约。独立底栏以织物摄影配三入口，<b>往下展开 ReCARE™、ReGEAR™、ReCUT™ 全幅卡片</b>，并在养护页合并清洗、维修与门店预约。', 'Care entries were scattered and workshops lacked booking. A dedicated tab opens with three frosted tiles, <b>unfolds ReCARE™, ReGEAR™ and ReCUT™</b>, and merges wash, repair and store booking on one screen.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-rebird',
            alt: L('ReBIRD 中心长屏：三入口与 ReCARE / ReGEAR / ReCUT 分屏介绍', 'ReBIRD Center long screen covering ReCARE, ReGEAR and ReCUT'),
            caption: L('三入口与 ReCARE / ReGEAR / ReCUT 全幅卡片', 'Entry tiles and three circularity pillars')
          },
          {
            name: 'screen-recare',
            alt: L('ReCARE 养护页：预约清洗与一键维修合并在同一屏', 'ReCARE booking screen merging wash booking and one-tap repair'),
            caption: L('预约清洗、一键维修与门店预约合一', 'Wash, one-tap repair and store booking')
          }
        ])}
      `
    },
    {
      id: 'ui-profile',
      navTitle: ['04 · 个人中心', '04 · Profile'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('04 · 个人中心', '04 · Member Profile'), L('给每个等级一张专属卡，让身份一眼可见', 'A tactile card and backdrop for every tier'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('不做纯功能列表。<b>四级会员各有专属材质卡面与海拔岩雪背景</b>，左右滑看清所处阶段与下一等级；卡下收纳礼遇、养护记录与“线上选购”，互不干扰。', 'No plain utility list. <b>Each tier pairs a distinct material card with an altitude-graded rock or snow backdrop</b>, showing progress on swipe while keeping perks, care records and Online Shop cleanly below.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-profile-zeta',
            alt: L('Zeta 会员个人中心：哑光黑卡面配深岩背景', 'Zeta member profile with matte-black card and dark rock backdrop'),
            caption: L('Zeta · 哑光黑卡', 'Zeta · Matte-black')
          },
          {
            name: 'screen-profile-gamma',
            alt: L('Gamma 会员个人中心：古铜卡面配岩壁背景', 'Gamma member profile with bronze card and cliff backdrop'),
            caption: L('Gamma · 古铜卡', 'Gamma · Bronze')
          },
          {
            name: 'screen-profile-beta',
            alt: L('Beta 会员个人中心：银灰卡面配雪岩背景', 'Beta member profile with silver-grey card and snow-cliff backdrop'),
            caption: L('Beta · 银灰卡', 'Beta · Silver-grey')
          },
          {
            name: 'screen-profile-alpha',
            alt: L('Alpha 会员个人中心：雪白卡面配雪峰背景', 'Alpha member profile with snow-white card and alpine summit backdrop'),
            caption: L('Alpha · 雪白卡', 'Alpha · Snow-white')
          }
        ])}
      `
    },
    {
      id: 'impact',
      navTitle: ['影响', 'Impact'],
      group: 'Impact',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('影响', 'Impact'), L('正式上线与体验验证', 'Launch and experience validation'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('方案于 2024 上半年正式上线，围绕四个体验维度持续验证价值。', 'Launched in H1 2024, validating impact across four experience signals.')}</p>
        </div>
        <div class="orbit-impact-grid arc-impact-grid orbit-reveal">
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">—</span>
            <strong class="orbit-impact-label">${L('首次攀登地标点击率', 'First-visit landmark tap rate')}</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">—</span>
            <strong class="orbit-impact-label">${L('首页快捷卡使用率', 'Home quick-card usage')}</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">—</span>
            <strong class="orbit-impact-label">${L('ReBIRD™ 线上预约量', 'Online ReBIRD™ bookings')}</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">—</span>
            <strong class="orbit-impact-label">${L('跨级卡面浏览频次', 'Next-tier card views')}</strong>
          </div>
        </div>
        <p class="orbit-note">${L('以上为体验验证指标，暂未提供与展示方案对应的可核实数据。', 'Measurement areas only; verified figures for the displayed design are not provided.')}</p>
        ${typeof window.renderProjectPager === 'function' ? window.renderProjectPager('arcteryx') : `<div class="orbit-end-nav"><a class="orbit-back" href="#/work">${L('← 返回全部作品', '← Back to all work')}</a></div>`}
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

  function topHTML() {
    return `<a class="back-link" href="#/work">${L('← &nbsp; 全部作品', '← &nbsp; All work')}</a>
      <div class="case-top">
        <div>
          <h1>${L('从一门课到整段攀登', 'Beyond the Academy')}</h1>
          <p>${L('如何让“山地课堂”小程序，装下会员的养护、活动与等级？', 'How can a single-course Mini Program carry gear care, events and member tiers?')}</p>
          <div class="orbit-top-prose">
            <p class="orbit-body">${L('原小程序围着“山地课堂”展开，难以承接旧衣洗修与高阶礼遇。<b>我们将其升级为“始祖鸟会员中心”</b>，以等级、活动与养护重建日常服务与会员价值。', 'The old Mini Program revolved around Academy alone, leaving no room for gear care or top-tier perks. <b>We rebuilt it into the Arc’teryx Member Centre</b>, uniting tiers, events and care.')}</p>
          </div>
        </div>
        <div class="case-details">
          <div><span lang="en">Project</span>${L('始祖鸟会员中心改版', 'Arc’teryx Member Centre Redesign')}</div>
          <div><span lang="en">Role</span>${L('主导 UI 设计', 'UI Design Lead')}</div>
          <div><span lang="en">Team</span>${L('一名 UX 设计、一名 UI 设计', '1 UX Designer · 1 UI Designer')}</div>
          <div><span lang="en">Scope</span>${L('结构探索、视觉方向、界面设计', 'Structure · Visual Direction · UI Design')}</div>
          <div><span lang="en">Dates</span>${L('2024 上半年', 'H1 2024')}</div>
          <div><span lang="en">Status</span>${L('改版后正式上线', 'Launched')}</div>
        </div>
      </div>
      <div class="case-cover orbit-cover arc-cover">
        ${themedCover('cover-mockup', L('始祖鸟会员中心改版三屏展示：ReBIRD 中心、攀登首页与个人中心', 'Arc’teryx Member Centre redesign cover mockup: ReBIRD hub, climb home and member profile'))}
      </div>`;
  }

  function lightboxHTML() {
    return `<div class="orbit-lightbox arc-lightbox" role="dialog" aria-modal="true" aria-label="${L('放大查看', 'Enlarged view')}" hidden>
      <button type="button" class="orbit-lightbox-close" aria-label="${L('关闭', 'Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      <div class="orbit-lightbox-scroll"><img alt=""></div>
    </div>`;
  }

  function renderArcteryxCase() {
    return `<div class="page inner-page case-page case-orbit case-arc">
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

  let lastArcZoomTrigger = null;

  function openArcLightbox(trigger) {
    const box = document.querySelector('.case-arc .arc-lightbox');
    if (!box) return;
    const name = trigger.dataset.arcZoom;
    if (!DIMS[name]) return;
    const image = box.querySelector('img');
    image.src = src(name);
    image.alt = trigger.querySelector('img')?.alt || '';
    [image.width, image.height] = DIMS[name];
    lastArcZoomTrigger = trigger;
    box.hidden = false;
    document.documentElement.classList.add('orbit-lightbox-open');
    box.querySelector('.orbit-lightbox-scroll').scrollTo(0, 0);
    box.querySelector('.orbit-lightbox-close').focus();
  }

  function closeArcLightbox() {
    const box = document.querySelector('.case-arc .arc-lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.documentElement.classList.remove('orbit-lightbox-open');
    if (lastArcZoomTrigger) lastArcZoomTrigger.focus();
  }

  function updateArcteryxCaseChrome() {
    const page = document.querySelector('.case-arc');
    if (!page || page.dataset.arcZoomBound) return;
    page.dataset.arcZoomBound = '1';
    page.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-arc-zoom]');
      if (trigger) {
        openArcLightbox(trigger);
        return;
      }
      const box = event.target.closest('.arc-lightbox');
      if (box && !event.target.closest('img')) closeArcLightbox();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeArcLightbox();
  });

  global.renderArcteryxCase = renderArcteryxCase;
  global.updateArcteryxCaseChrome = updateArcteryxCaseChrome;
  global.arcteryxCaseData = { sections, DIMS };
})(window);
