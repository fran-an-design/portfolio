(function (global) {
  const ASSET_BASE = 'assets/arcteryx';

  const DIMS = {
    'cover-mockup-white': [2676, 1324],
    'cover-mockup-black': [2676, 1324],
    'plate-pitch-pano': [1448, 760],
    'pitch-wheelock': [390, 844],
    'pitch-drop': [390, 844],
    'pitch-academy': [390, 844],
    'pitch-rebird': [390, 844],
    'card-zeta': [988, 1392],
    'card-gamma': [988, 1392],
    'card-beta': [988, 1392],
    'card-alpha': [988, 1392],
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
  const src = (name) => `${ASSET_BASE}/${name}.webp?v=${name.startsWith('cover-mockup-') ? 8 : 5}`;

  function escAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  const SM_WIDTHS = {
    'cover-mockup-white': 1200,
    'cover-mockup-black': 1200,
    'plate-pitch-pano': 1080,
    'card-zeta': 360,
    'card-gamma': 360,
    'card-beta': 360,
    'card-alpha': 360
  };

  function img(name, alt, cls, eager) {
    const [w, h] = DIMS[name];
    const smW = SM_WIDTHS[name];
    const responsive = smW
      ? ` srcset="${src(`${name}-sm`)} ${smW}w, ${src(name)} ${w}w" sizes="${smW === 360 ? '(max-width: 640px) 76px, 116px' : smW === 1080 ? '(max-width: 640px) 340px, (max-width: 1120px) 90vw, 1160px' : '(max-width: 640px) 380px, (max-width: 1120px) 90vw, 1160px'}"`
      : '';
    return `<img class="${cls}" src="${src(name)}"${responsive} alt="${escAttr(alt)}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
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

  function videoFigure(name, alt, caption) {
    const cap = caption ? `<figcaption class="orbit-caption">${caption}</figcaption>` : '';
    return `<figure class="orbit-phone-unit is-video" data-arc-video="${name}">
      <div class="orbit-screen-wrap">
        <div class="orbit-screen-box"><video class="orbit-screen-img arc-motion-video" data-src="${ASSET_BASE}/${name}.mp4?v=2" poster="${ASSET_BASE}/${name}-poster.webp?v=1" width="390" height="844" muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" tabindex="-1" aria-label="${escAttr(alt)}"></video></div>
      </div>
      ${cap}
    </figure>`;
  }

  function phoneGroup(items, opts = {}) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : count === 3 ? 'is-three' : count === 4 ? 'is-four' : 'is-five';
    return `<div class="orbit-stage orbit-reveal"><div class="orbit-phone-group ${cls}">${items.map((it) => (it.type === 'video' ? videoFigure(it.name, it.alt, it.caption) : phoneFigure(it.name, it.alt, it.caption, opts))).join('')}</div></div>`;
  }

  function conceptInsightsHTML() {
    const notes = [
      [
        '01 · 日常高频服务藏在画外',
        '01 · Everyday Services Buried Off-Screen',
        '预约山地课堂、ReBIRD™ 旧衣洗修、查积分等日常高频操作需要左右拖拽寻找，拉高了日常回访与办事成本。',
        'High-frequency tasks—booking Academy courses, scheduling ReBIRD™ wash and repair, or checking points—required dragging sideways to find, raising the friction of repeat visits and everyday errands.'
      ],
      [
        '02 · 运营迭代与维护成本过高',
        '02 · High Operational Iteration & Maintenance Cost',
        '横向全景将所有入口锁死在同一幅长图中，每次季节上新或活动更新都要联动重绘整幅山景，难以承接品牌高频的运营节奏。',
        'Locking every entry into one continuous panoramic illustration meant any seasonal drop or campaign update required redrawing the entire mountain scene—unsustainable for the brand’s frequent operating cadence.'
      ]
    ];
    return `<div class="arc-concept-notes">${notes.map(([zhTitle, enTitle, zhCopy, enCopy]) => `
      <div class="arc-concept-note">
        <h3>${L(zhTitle, enTitle)}</h3>
        <p>${L(zhCopy, enCopy)}</p>
      </div>`).join('')}</div>`;
  }

  function profileQualitiesHTML() {
    const qualities = [
      ['Colour', '从深岩色到雪峰白的色彩递进。', 'A colour progression from dark rock to summit snow white.'],
      ['Material', '哑光、古铜、银灰与雪白的材质表达。', 'Material expression across matte black, bronze, silver-grey and snow white.'],
      ['Landscape', '以不同海拔的自然景观建立等级层次。', 'Natural landscapes across rising elevations establish tier hierarchy.'],
      ['Identity', '以统一的符号与构图建立会员识别。', 'A unified symbol and composition system builds member recognition.']
    ];
    return `<div class="arc-qualities">${qualities.map(([title, zh, en]) => `
      <div class="arc-quality">
        <h3 lang="en">${title}</h3>
        <p>${L(zh, en)}</p>
      </div>`).join('')}</div>`;
  }

  function profileAnalysisHTML() {
    const materials = [
      {
        id: 'zeta',
        label: 'ZETA · 深岩',
        enLabel: 'ZETA · Dark Rock',
        material: 'Matte Black / Dark Rock',
        zh: '以深色岩石作为会员体系的起点。哑光黑与细微的明暗变化，呈现山体的坚实质感，为初始等级建立鲜明的视觉识别。',
        en: 'Dark rock marks the entry tier. Matte black and subtle tonal shifts evoke the solidity of mountain rock, establishing a distinct visual identity for the first membership level.'
      },
      {
        id: 'gamma',
        label: 'GAMMA · 岩壁',
        enLabel: 'GAMMA · Mountain Cliff',
        material: 'Muted Bronze / Mountain Cliff',
        zh: '随着海拔上升，卡面转向暖铜色。柔和的金属光泽与浮雕式符号增加视觉层次，呼应岩壁的色彩与肌理，体现会员等级的首次进阶。',
        en: 'As elevation rises, the card shifts to warm bronze. A soft metallic sheen and embossed symbol echo the cliff’s colour and texture, marking the first step up in membership.'
      },
      {
        id: 'beta',
        label: 'BETA · 雪岩',
        enLabel: 'BETA · Snow-covered Rock',
        material: 'Soft Silver-Grey / Snow-Covered Rock',
        zh: '进入更高海拔，山地景观逐渐由岩石过渡至冰雪。浅银灰色调与细腻的金属光影，强化高等级会员的身份感，也与前两个等级形成更明显的视觉区分。',
        en: 'At higher elevations, mountain terrain transitions from rock to ice and snow. Soft silver-grey tones and refined metallic highlights strengthen high-tier status and set this level clearly apart from the first two.'
      },
      {
        id: 'alpha',
        label: 'ALPHA · 雪峰',
        enLabel: 'ALPHA · Alpine Summit',
        material: 'Snow White / Alpine Summit',
        zh: '以高山雪峰象征会员体系的最高等级。雪白卡面与高海拔山景相呼应，通过明亮的色彩、细腻的光影与独立的视觉氛围，突出顶级会员的专属身份。',
        en: 'An alpine summit symbolises the pinnacle of membership. The snow-white card echoes the high-altitude peaks—using bright tones, delicate light and shadow, and a distinct visual atmosphere to highlight top-tier exclusive status.'
      }
    ];
    return `<div class="arc-analysis">
      <h3 class="arc-analysis-title">${L('四级会员的材质设计', 'Material Craft Across Four Membership Tiers')}</h3>
      <div class="arc-material-list">${materials.map((m) => `
        <div class="arc-material-row">
          <div class="arc-material-crop">${img(`card-${m.id}`, L(`${m.label} 原始会员卡设计`, `${m.enLabel} original membership card artwork`), 'arc-material-img')}</div>
          <div>
            <h3>${L(m.label, m.enLabel)}</h3>
            <p class="arc-material-eng" lang="en">${m.material}</p>
            <p class="arc-material-copy">${L(m.zh, m.en)}</p>
          </div>
        </div>`).join('')}
      </div>
    </div>`;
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
        ${chapterHead(L('背景', 'Context'), L('Arcteryx 业务转型，打破了“山地课堂”的旧规划', 'Arc’teryx’s business transformation outgrew the old Academy plan'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('从需求会议与早期五栏脑图切入，先对齐三项业务转向：', 'Starting from stakeholder briefings and the early five-tab mind map, we aligned on three business shifts:')}</p>
          <ol class="arc-olist">
            <li>${L('<b>活动分层</b>　山地课堂聚焦高阶 Alpha，入门体验下沉门店。', '<b>Tiered events</b> — Academy focused on high-tier Alpha members, while entry-level experiences moved to stores.')}</li>
            <li>${L('<b>ReBIRD™ 上线</b>　洗修与旧衣再造成为重点，需支持线上预约。', '<b>ReBIRD™ launch</b> — wash, repair and upcycling became a key priority and needed online booking.')}</li>
            <li>${L('<b>等级可见</b>　高阶会员要有专属区分，“我的”不做纯功能列表。', '<b>Visible tiers</b> — high-tier members needed exclusive distinction, so “Me” could not be a plain utility list.')}</li>
          </ol>
        </div>
      `
    },
    {
      id: 'challenge',
      navTitle: ['设计挑战', 'Design Challenge'],
      group: 'Overview',
      render: () => `
        ${chapterHead(L('设计挑战', 'Design Challenge'), L('让新会员直达服务，也让高阶会员看见差异', 'Direct service access for new members, visible distinction for high-tier members'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('新会员（Zeta）来洗修装备或报名活动，想一进首屏就办事；高阶会员（Alpha）享有 7 项礼遇，期待打开即见专属身份。', 'New members (Zeta) come to book gear care or register for events and want immediate access on the first screen; high-tier members (Alpha) hold 7 privileges and expect their exclusive status to be visible on open.')}</p>
        </div>
        <figure class="orbit-statement orbit-reveal" aria-label="${L('设计问题：如何兼顾新会员与高阶会员', 'Design question: how to serve both new and high-tier members')}">
          <p class="orbit-statement-label">${L('核心设计问题', 'Core Design Question')}</p>
          <p class="orbit-statement-text">${L('怎样用同一套视觉与结构，既让新会员快速办事，又让高阶会员看清等级？', 'How can one visual and structural system let new members act fast while making tier status clear for high-tier members?')}</p>
        </figure>
      `
    },
    {
      id: 'concept',
      navTitle: ['概念与取舍', 'Concept & Trade-offs'],
      group: 'Overview',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('概念与取舍', 'Concept & Trade-offs'), L('从一座山的视觉概念，收拢到可落地的四栏会员中心', 'From a mountain visual concept to a shippable four-tab Member Centre'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('在早期概念探索中，我以“一座山”为线索，将首页设计成沿雪山山脊横向展开的五个场景全景。视觉沉浸感很强，但在推进落地时暴露出两个现实代价：', 'In early concept exploration, I anchored the home screen in a single mountain—laying five scenes horizontally along an alpine ridge. It felt immersive, yet revealed two real production costs:')}</p>
        </div>
        ${plate('plate-pitch-pano', L('提案初稿横向雪山全景首页概念视觉', 'Pitch-phase horizontal alpine panorama homepage concept'), {
          caption: L('提案初稿横向雪山全景', 'Pitch horizontal alpine panorama')
        })}
        ${phoneGroup([
          { type: 'video', name: 'pitch-motion', alt: L('始祖鸟概念首页交互动效演示', 'Arc’teryx concept home interactive motion'), caption: L('交互动效', 'Interactive motion') },
          { name: 'pitch-wheelock', alt: L('初稿站点：会德丰门店', 'Pitch station: Wheelock Flagship'), caption: L('会德丰门店', 'Wheelock Flagship') },
          { name: 'pitch-drop', alt: L('初稿站点：尖货发售', 'Pitch station: Limited Drops'), caption: L('尖货发售', 'Limited Drops') },
          { name: 'pitch-academy', alt: L('初稿站点：山地课堂', 'Pitch station: Academy'), caption: L('山地课堂', 'Academy') },
          { name: 'pitch-rebird', alt: L('初稿站点：重生工坊', 'Pitch station: Rebirth Workshop'), caption: L('重生工坊', 'Rebirth Workshop') }
        ], { zoom: true })}
        ${conceptInsightsHTML()}
        <div class="orbit-prose arc-after-media">
          <p class="orbit-body">${L('<b>因此我主动做减法：把雪山攀登的仪式感收进首次进入，日常首页回归高效竖向布局</b>，底栏收敛为首页、山地课堂、ReBIRD™ 与个人中心四栏。', '<b>So I deliberately pared back: reserving the ritual of the alpine climb for the first visit while returning everyday Home to an efficient vertical layout</b>, consolidating the bottom bar into four tabs—Home, Academy, ReBIRD™ and Profile.')}</p>
        </div>
      `
    },
    {
      id: 'ui-climb',
      navTitle: ['01 · 首页攀登', '01 · Home Climb'],
      group: 'UI Showcase',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('01 · 首页攀登', '01 · Home Climb'), L('用山峰地标让会员等级一眼看懂', 'Making member tiers clear at a glance with mountain landmarks'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('Zeta 到 Alpha 单看字母分不出高低。首次进入用雪山攀登配<b>四枚几何地标</b>拉出层级，点开即可原地看有效期与礼遇，免去翻长规则。', 'From Zeta to Alpha, the letters alone show no hierarchy. On first entry, an alpine climb pairs with <b>four geometric landmarks</b> to lay out the progression—tapping any peak reveals validity and privileges in place, without reading lengthy rules.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-climb-complete',
            alt: L('攀登结束后的完整首屏，四枚等级地标沿山脊排开', 'Complete post-climb first screen, with four tier landmarks arranged along the ridge'),
            caption: L('攀登完成', 'Climb complete')
          },
          {
            name: 'screen-climb-zeta',
            alt: L('Zeta 等级地标展开态与礼遇说明', 'Expanded Zeta landmark and privileges popover'),
            caption: L('Zeta 礼遇', 'Zeta privileges')
          },
          {
            name: 'screen-climb-gamma',
            alt: L('Gamma 等级地标展开态与礼遇说明', 'Expanded Gamma landmark and privileges popover'),
            caption: L('Gamma 礼遇', 'Gamma privileges')
          },
          {
            name: 'screen-climb-beta',
            alt: L('Beta 等级地标展开态与礼遇说明', 'Expanded Beta landmark and privileges popover'),
            caption: L('Beta 礼遇', 'Beta privileges')
          },
          {
            name: 'screen-climb-alpha',
            alt: L('Alpha 等级地标展开态与礼遇说明', 'Expanded Alpha landmark and privileges popover'),
            caption: L('Alpha 礼遇', 'Alpha privileges')
          }
        ], { zoom: true })}
      `
    },
    {
      id: 'ui-home',
      navTitle: ['02 · 首页与山地课堂', '02 · Home & Academy'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('02 · 首页与山地课堂', '02 · Home & Academy'), L('让高频服务留在首屏，活动更好筛选', 'Keeping frequent services on the first screen, making events easier to filter'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('回访会员多为直奔任务而来。首页用<b>三张快捷卡</b>把课堂、养护与权益留在首屏，下方卡片直出难度与报名人数；第二栏合并课程与门店，省去来回切换。', 'Returning members usually arrive with a clear task. Home uses <b>three quick cards</b> to keep Academy, Care and Benefits on the first screen above event cards displaying difficulty and enrolment counts; the second tab merges courses with destination stores to save switching back and forth.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-home-flow',
            alt: L('日常首页长屏：等高线顶栏、三张快捷卡与竖向活动流', 'Everyday Home long screen with contour header, three quick cards and vertical event feed'),
            caption: L('快捷卡直达高频服务，下方衔接活动流', 'Quick cards for frequent services above the event feed')
          },
          {
            name: 'screen-academy',
            alt: L('山地课堂板块：国际课程、国内活动与目的地门店合并展示', 'Academy tab uniting international courses, local events and destination stores'),
            caption: L('国际课程、活动与目的地门店合一', 'International courses, events and destination stores in one tab')
          }
        ])}
      `
    },
    {
      id: 'ui-rebird',
      navTitle: ['03 · ReBIRD™', '03 · ReBIRD™'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('03 · ReBIRD™', '03 · ReBIRD™'), L('把分散的洗修与再造收进一个入口', 'Bringing scattered wash, repair and upcycling into one entry'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('原洗修入口分散、工坊缺线上预约。独立底栏以织物摄影配三入口，<b>往下展开 ReCARE™、ReGEAR™、ReCUT™ 全幅卡片</b>，并在养护页合并清洗、维修与门店预约。', 'Wash and repair entries were previously scattered, and workshops lacked online booking. A dedicated bottom tab pairs fabric photography with three quick entries, <b>unfolds full-bleed cards for ReCARE™, ReGEAR™ and ReCUT™</b> below, and merges washing, repair and store booking on the care screen.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-rebird',
            alt: L('ReBIRD 中心长屏：三入口与 ReCARE / ReGEAR / ReCUT 分屏介绍', 'ReBIRD Centre long screen: three entries and split-screen introductions to ReCARE, ReGEAR and ReCUT'),
            caption: L('三入口与 ReCARE / ReGEAR / ReCUT 全幅卡片', 'Three entries above full-bleed ReCARE / ReGEAR / ReCUT cards')
          },
          {
            name: 'screen-recare',
            alt: L('ReCARE 养护页：预约清洗与一键维修合并在同一屏', 'ReCARE care screen: wash booking and one-tap repair merged on one screen'),
            caption: L('预约清洗、一键维修与门店预约合一', 'Wash booking, one-tap repair and store booking in one screen')
          }
        ])}
      `
    },
    {
      id: 'ui-profile',
      navTitle: ['04 · 会员视觉体系', '04 · Member Visual System'],
      group: 'UI Showcase',
      render: () => `
        ${chapterHead(L('04 · 会员视觉体系', '04 · Member Visual System'), L('给每个等级一张专属卡，让身份一眼可见', 'An exclusive card for every tier, making status visible at a glance'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('不做纯功能列表。<b>四级会员各有专属材质卡面与海拔岩雪背景</b>，左右滑看清所处阶段与下一等级；卡下收纳礼遇、养护记录与“线上选购”，互不干扰。', 'More than a plain utility list. <b>Each of the four tiers has its own material card and altitude-graded rock or snow backdrop</b>—swiping sideways reveals current standing and the next tier, while perks, care records and Online Shop sit neatly below without getting in the way.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-profile-zeta',
            alt: L('Zeta 会员个人中心：哑光黑卡面配深岩背景', 'Zeta member profile with matte-black card and dark rock backdrop'),
            caption: L('Zeta · 哑光黑卡', 'Zeta · Matte-black card')
          },
          {
            name: 'screen-profile-gamma',
            alt: L('Gamma 会员个人中心：古铜卡面配岩壁背景', 'Gamma member profile with bronze card and cliff backdrop'),
            caption: L('Gamma · 古铜卡', 'Gamma · Bronze card')
          },
          {
            name: 'screen-profile-beta',
            alt: L('Beta 会员个人中心：银灰卡面配雪岩背景', 'Beta member profile with silver-grey card and snow-cliff backdrop'),
            caption: L('Beta · 银灰卡', 'Beta · Silver-grey card')
          },
          {
            name: 'screen-profile-alpha',
            alt: L('Alpha 会员个人中心：雪白卡面配雪峰背景', 'Alpha member profile with snow-white card and alpine summit backdrop'),
            caption: L('Alpha · 雪白卡', 'Alpha · Snow-white card')
          }
        ])}
        ${profileQualitiesHTML()}
        ${profileAnalysisHTML()}
      `
    },
    {
      id: 'outcome',
      navTitle: ['设计成果', 'Design Outcome'],
      group: 'Outcome',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('设计成果', 'Design Outcome'), L('一张会员卡，延续一次攀登', 'One membership card, continuing the climb'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('方案于 2024 上半年正式上线。整套四级会员以海拔串联：首次进入时，会员在雪山地标上看清自己的位置；之后每次打开个人中心，对应等级的山景、色彩与卡面材质都会再次出现。', 'Launched in H1 2024. Elevation runs through all four membership tiers: on the first visit, members see where they stand along alpine landmarks, and whenever they return to their profile, the matching mountain backdrop, palette and card material come back into view.')}</p>
          <p class="orbit-body">${L('我将雪山攀登的沉浸体验留在首次进入，日常首页回归高效竖向结构，直接呈现山地课堂、装备养护与会员权益，并带领团队按同一套等级规则完成了四张会员卡与个人中心全套界面设计。', 'I kept the alpine climb for the first visit while returning everyday Home to an efficient vertical layout for Academy, gear care and member perks, and led the team to deliver all four membership cards and profile interfaces under one consistent tier system.')}</p>
        </div>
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
          <h1>${L('以山地文化定义会员身份', 'Defining Member Identity Through Alpine Culture')}</h1>
          <p>${L('会员视觉识别与数字体验设计', 'Membership visual identity and digital experience design')}</p>
          <div class="orbit-top-prose">
            <p class="orbit-body">${L('原小程序围着“山地课堂”展开，难以承接旧衣洗修与高阶礼遇。<b>我主导将其升级为“始祖鸟会员中心”</b>，以海拔与装备材质作为统一视觉线索，在品牌表达与日常服务效率之间建立平衡。', 'The previous Mini Program revolved around Academy alone, unable to support gear wash-and-repair or top-tier privileges. <b>I led its upgrade into the Arc’teryx Member Centre</b>, using elevation and gear materials as a unified visual thread to balance brand expression with everyday service efficiency.')}</p>
          </div>
        </div>
        <div class="case-details">
          <div><span lang="en">Project</span>Arc’teryx Member Centre</div>
          <div><span lang="en">Role</span>UI Design Lead</div>
          <div><span lang="en">Team</span>2 UI Designers (incl. Me) · 1 UX Designer</div>
          <div><span lang="en">Scope</span>Creative Concept · Visual Direction · UI Design</div>
          <div><span lang="en">Year</span>2024</div>
          <div><span lang="en">Platform</span>WeChat Mini Program</div>
        </div>
      </div>
      <div class="case-cover orbit-cover arc-cover">
        ${img('cover-mockup-white', L('始祖鸟会员中心改版三屏展示：ReBIRD 中心、攀登首页与个人中心', 'Arc’teryx Member Centre redesign cover mockup: ReBIRD hub, climb home and member profile'), 'arc-cover-img', true)}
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

  let arcVideoObserver = null;

  function loadAndPlayArcVideo(v) {
    if (!v.getAttribute('src') && v.dataset.src) {
      v.setAttribute('src', v.dataset.src);
      v.load();
    }
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }

  function updateArcteryxCaseChrome() {
    const page = document.querySelector('.case-arc');
    if (!page) return;
    page.querySelectorAll('.arc-motion-video').forEach((v) => {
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
          loadAndPlayArcVideo(v);
        } else {
          if (!arcVideoObserver) {
            arcVideoObserver = new IntersectionObserver((entries) => {
              entries.forEach((entry) => {
                const vid = entry.target;
                if (entry.isIntersecting) {
                  loadAndPlayArcVideo(vid);
                } else if (!vid.paused) {
                  vid.pause();
                }
              });
            }, { rootMargin: '600px 0px', threshold: 0.01 });
          }
          arcVideoObserver.observe(v);
        }
      }
    });
    if (page.dataset.arcZoomBound) return;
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
