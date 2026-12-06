(function (global) {
  const ASSET_BASE = 'assets/arcteryx';

  const DIMS = {
    'cover-triptych': [2400, 1130],
    'screen-upgrade': [375, 812],
    'screen-climb-hint': [375, 812],
    'plate-climb-tiers': [1620, 812],
    'screen-home-flow': [375, 2892],
    'screen-academy': [375, 3414],
    'screen-rebird': [375, 3272],
    'screen-recare': [375, 812],
    'plate-cards-matrix': [1280, 1690],
    'screen-profile-beta': [375, 1348],
    'screen-profile-staff': [375, 1786],
    'plate-pitch-pano': [1448, 760],
    'plate-pitch-strip': [2200, 630]
  };

  const SCROLLING = new Set([
    'screen-home-flow',
    'screen-academy',
    'screen-rebird',
    'screen-profile-beta',
    'screen-profile-staff'
  ]);

  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);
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

  function phoneFigure(name, alt, caption) {
    const isScroll = SCROLLING.has(name);
    const screen = img(name, alt, 'orbit-screen-img');
    const inner = isScroll
      ? `<div class="orbit-screen-scroll" tabindex="0" role="region" aria-label="${L(`${escAttr(alt)}，框内可上下滑动浏览`, `${escAttr(alt)}, scroll inside the frame to see more`)}">${screen}</div>`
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

  function phoneGroup(items) {
    const count = items.length;
    const cls = count === 1 ? 'is-one' : count === 2 ? 'is-two' : 'is-three';
    return `<div class="orbit-stage orbit-reveal"><div class="orbit-phone-group ${cls}">${items.map((it) => phoneFigure(it.name, it.alt, it.caption)).join('')}</div></div>`;
  }

  function chapterHead(mark, title) {
    return `<header class="orbit-heading">
      ${mark ? `<p class="orbit-mark">${mark}</p>` : ''}
      <h2 class="orbit-h2">${title}</h2>
    </header>`;
  }

  function keyPoints(items) {
    return `<ul class="arc-points orbit-reveal">${items.map((text) => `<li>${text}</li>`).join('')}</ul>`;
  }

  function archCompareTable() {
    const rows = [
      {
        old: L('首页（等级 / 活动 / 会德丰 / 自定义）', 'Home (Tier / Events / Wheelock / Custom)'),
        now: L('首页（首次攀登地标 + 三快捷入口 + 竖向活动流）', 'Home (First-visit climb landmarks + 3 quick entries + vertical feed)'),
        delta: L('首次引导与日常回访分层', 'Separates first-visit onboarding from repeat visits')
      },
      {
        old: L('活动专栏（山地课堂 / 户外体验 / 目的地门店）', 'Events (Academy / Outdoor / Destination stores)'),
        now: L('山地课堂（活动 + 目的地门店合并）', 'Academy (Events & destination stores merged)'),
        delta: L('2 个板块 → 1 个', '2 sections → 1')
      },
      {
        old: L('服务与体验（清洗 / 维修 / 会德丰 / ReBIRD / 尖货）', 'Services (Wash / Repair / Wheelock / ReBIRD / Drops)'),
        now: L('ReBIRD（ReCARE 清洗与维修合并 + ReGEAR + ReCUT）', 'ReBIRD (ReCARE wash & repair merged + ReGEAR + ReCUT)'),
        delta: L('5 项分散入口 → 1 个板块，清洗维修 2 → 1', '5 scattered entries → 1 tab; wash & repair 2 → 1')
      },
      {
        old: L('线上选购（外跳 EC 小程序）', 'Online Shop (external link to e-commerce Mini Program)'),
        now: L('收进「个人中心」列表首项', 'Moved to the top of the Profile list'),
        delta: L('释放底部主导航位置', 'Frees a primary bottom tab')
      },
      {
        old: L('我的（级别 / 门店 / 旅程 / 礼遇 / 资料）', 'Me (Tier / Stores / Journey / Perks / Profile)'),
        now: L('个人中心（四色会员卡 + 礼遇记录 + 员工核销）', 'Profile (4 tier cards + perks & care + staff tools)'),
        delta: L('去掉纯功能列表感', 'Replaces a plain utility list')
      }
    ];
    return `<figure class="orbit-diagram arc-arch orbit-reveal" aria-label="${L('旧规划 5 个底部标签与落地版 4 个底部标签对照表', 'Comparison of the earlier 5-tab plan and the 4-tab structure')}">
      <div class="arc-arch-head">
        <p class="orbit-diagram-title">${L('信息架构收拢对照：5 个底部标签 → 4 个底部标签', 'Navigation consolidation: 5 bottom tabs → 4 bottom tabs')}</p>
        <p class="arc-arch-source">${L('依据 Figma Research 早期架构脑图与最新版本画板', 'Based on the early Research architecture map and final screens in Figma')}</p>
      </div>
      <div class="arc-arch-table" role="table">
        <div class="arc-arch-row is-header" role="row">
          <span role="columnheader">${L('旧规划 · 5 个底部标签', 'Earlier plan · 5 tabs')}</span>
          <span role="columnheader">${L('落地版 · 4 个底部标签', 'Final structure · 4 tabs')}</span>
          <span role="columnheader">${L('变化说明', 'Change')}</span>
        </div>
        ${rows.map((r, i) => `
          <div class="arc-arch-row" role="row">
            <div class="arc-arch-cell" role="cell" data-col="${L('旧规划', 'Earlier')}">
              <span class="arc-arch-idx">0${i + 1}</span>
              <span>${r.old}</span>
            </div>
            <div class="arc-arch-cell is-now" role="cell" data-col="${L('落地版', 'Final')}">${r.now}</div>
            <div class="arc-arch-cell is-delta" role="cell" data-col="${L('变化', 'Change')}">${r.delta}</div>
          </div>
        `).join('')}
      </div>
    </figure>`;
  }

  const sections = [
    {
      id: 'evidence',
      navTitle: ['背景与证据', 'Context & Evidence'],
      group: 'Overview',
      render: () => `
        ${chapterHead(L('背景与证据', 'Context & Evidence'), L('品牌要做的三件事和旧架构的五个标签撞在一起', 'Three brand shifts collided with five fragmented tabs'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('项目启动时没有现成的会员访谈，我们从品牌方的需求笔记和原 5-Tab 信息架构脑图走查切入，发现三项业务转向直接撑破了旧框架：', 'There was no existing member interview research at kickoff, so we started from the brand’s brief notes and an audit of the early 5-tab information architecture map. Three strategic shifts had outgrown the old structure:')}</p>
          <ul class="orbit-ulist">
            <li>${L('<b>活动要分层</b>：山地课堂接下来只面向高阶 Alpha 会员，入门级户外体验下沉到门店，不再沿用“山地课堂”的名称。', '<b>Tiered events</b>: Arc’teryx Academy would serve high-tier Alpha members only, while entry-level outdoor experiences moved to stores under a separate name.')}</li>
            <li>${L('<b>ReBIRD 要搬到线上</b>：修补、旧衣再造成为次年 CRM 的关键指标，需要线上预约门店服务，不能只留在线下。', '<b>ReBIRD online</b>: repair and upcycling became a core CRM metric for the coming year and needed online store booking rather than staying offline.')}</li>
            <li>${L('<b>会员要按等级区分</b>：高阶会员需要专属视觉，“我的”不能做成纯功能列表。', '<b>Visible member tiers</b>: higher-tier members needed a distinct visual presence, and the profile tab could not feel like a plain utility list.')}</li>
          </ul>
          <p class="orbit-body">${L('核对当时的 5-Tab 信息架构脑图时，结构冗余也暴露出来：“服务与体验”底下并行排着清洗预约、一键维修、会德丰、ReBIRD Center 和尖货发售五个入口，其中清洗预约和 ReBIRD 在会德丰子级里又重复出现；“线上选购”单独占了一个底部标签，实际只做外跳电商小程序。', 'Auditing the 5-tab map revealed clear overlap: “Services & Experience” held five parallel entries—Wash Booking, One-Tap Repair, Wheelock Flagship, ReBIRD Center and Limited Drops—with Wash Booking and ReBIRD duplicated again under Wheelock. Meanwhile, “Online Shop” occupied a full bottom tab solely to jump out to the separate e-commerce Mini Program.')}</p>
        </div>
        ${archCompareTable()}
      `
    },
    {
      id: 'challenge',
      navTitle: ['设计挑战', 'Design Challenge'],
      group: 'Overview',
      render: () => `
        ${chapterHead(L('设计挑战', 'Design Challenge'), L('让新会员直达服务也让高阶会员看见差异', 'Fast access for new members and clear status for top tiers'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('刚注册的 Zeta 会员打开小程序，通常带着一件具体的事：洗一件冲锋衣、修一处破口，或报名一场门店活动。他们需要一进首屏就看到入口。', 'A newly registered Zeta member usually opens the Mini Program for one specific task: washing a shell jacket, booking a repair, or signing up for a store event. They need those entries on the first screen.')}</p>
          <p class="orbit-body">${L('高阶的 Alpha 会员享有七项礼遇，包括山地课堂优先参与和国际山地课堂邀请。品牌希望他们打开页面时，能立刻感到自己的等级被看见。', 'A top-tier Alpha member holds seven privileges, including priority Academy access and international Academy invitations. The brand wanted them to feel that status recognised the moment the app opens.')}</p>
        </div>
        <figure class="orbit-statement orbit-reveal" aria-label="${L('设计问题：如何兼顾新会员与高阶会员', 'How might we serve both new and high-tier members')}">
          <p class="orbit-statement-label">${L('核心设计问题', 'How might we')}</p>
          <p class="orbit-statement-text">${L('我们怎样才能用同一套结构，既帮新会员迅速办完具体的事，又让高阶会员看清自己走到了哪一级？', 'How might we use one structure to help new members finish a concrete task quickly while showing high-tier members how far they have climbed?')}</p>
        </figure>
        <div class="orbit-prose">
          <p class="orbit-body">${L('答案的形状是一座山。首次进入沿山攀登认出等级，落回日常首页直达高频服务，底层按会员生命周期收成四个板块。', 'The answer took the shape of a mountain: climb it on first entry to recognise your tier, land on a focused home feed for frequent tasks, and organise the whole product into four tabs around the member lifecycle.')}</p>
        </div>
      `
    },
    {
      id: 'shift',
      navTitle: ['核心转变', 'Core Shift'],
      group: 'Overview',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('核心转变', 'Core Shift'), L('把小程序的中心从一门课换成会员本人', 'Move the centre from a single course to the member'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('旧版小程序围着“山地课堂”这门课转，其余服务挂在它外围；早期 5-Tab 规划又试图把各业务线的入口平均摆上底栏。可会员和始祖鸟之间的往来不只上课，还包括看活动、洗修旧衣和累积等级。', 'The legacy Mini Program revolved around one course, Academy, with other services bolted onto the edges; the early 5-tab plan then tried to give every internal team an equal bottom tab. Yet a member’s relationship with Arc’teryx spans events, gear care, upcycling and tier progression.')}</p>
          <p class="orbit-body">${L('翻过来之后，小程序正式更名为“始祖鸟会员中心”，中心换成会员本人，底部收拢为四个标签：<b>首页、山地课堂、ReBIRD、个人中心</b>。“山地课堂”依然保留，与目的地门店（原“山地课堂店铺”）合并，退回到四个板块之一；纯外跳的“线上选购”让出底部位置，收进个人中心。', 'Flipping the model renamed the product to “Arc’teryx Member Centre”, centred on the member across four bottom tabs: <b>Home, Academy, ReBIRD and Profile</b>. Academy stayed intact, merged with destination stores as one of the four tabs, while the external Online Shop link moved into Profile.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-upgrade',
            alt: L('始祖鸟会员中心升级说明弹窗', 'Upgrade announcement modal for the Arc’teryx Member Centre'),
            caption: L('升级弹窗直接列出更名与三处结构合并', 'Upgrade modal listing the rename and three structural merges')
          }
        ])}
      `
    },
    {
      id: 'decision-1',
      navTitle: ['01 · 首页攀登地标', '01 · Tier Landmarks'],
      group: 'Key Decisions',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('决策 01 · 首页攀登', 'Decision 01 · First-Visit Climb'), L('四个希腊字母等级画成山上的四个地标', 'Four Greek-letter tiers mapped as landmarks up a mountain'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('Zeta、Gamma、Beta、Alpha 四个希腊字母单看分不出高低，会员很难一眼读懂自己所处的位置。', 'On their own, four Greek letters—Zeta, Gamma, Beta, Alpha—give no immediate sense of order, making it hard for members to tell where they stand.')}</p>
          <p class="orbit-body">${L('我们把四个等级放进首次进入的攀登画面里，从山脚的 Zeta 一路标到山顶的 Alpha。首次进入先播放攀登动效与欢迎语，随后用蒙层聚焦地标并提示“点击地标查看对应会员权益”，点开任意地标就能直接看清该级的有效期与礼遇，不必翻进规则长文。', 'We placed all four tiers onto the first-visit mountain scene, climbing from Zeta at the base to Alpha at the summit. After the opening climb animation and welcome message, a focused overlay invites members to tap any landmark to inspect its validity and privileges directly, without digging into a rules page.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-climb-hint',
            alt: L('首次进入攀登完成后的地标点击引导蒙层', 'First-visit overlay prompting members to tap tier landmarks'),
            caption: L('首次进入用蒙层聚焦地标，引导点击查看权益', 'Overlay focuses the landmark to prompt tapping for benefits')
          }
        ])}
        ${plate('plate-climb-tiers', L('Zeta、Gamma、Beta、Alpha 四个等级地标展开态', 'Expanded benefit popovers for Zeta, Gamma, Beta and Alpha landmarks'), {
          caption: L('从山脚 Zeta 到山顶 Alpha，点击地标直接展开有效期与礼遇', 'Tap any landmark from Zeta to Alpha to view validity and perks')
        })}
        ${keyPoints([
          L('首次进入用蒙层聚焦地标提示点击查看权益', 'Focused overlay prompts tapping landmarks on first visit'),
          L('Zeta 有效期永久，其余三级均为 12 个月', 'Zeta is permanent; the other three tiers last 12 months'),
          L('礼遇随海拔递增：Zeta 2 项，Alpha 7 项', 'Privileges scale with altitude: 2 for Zeta, 7 for Alpha'),
          L('几何山峰地标区分已达、未达与选中状态', 'Geometric summit badges distinguish reached and locked tiers')
        ])}
      `
    },
    {
      id: 'decision-2',
      navTitle: ['02 · 首页信息流', '02 · Home & Academy'],
      group: 'Key Decisions',
      render: () => `
        ${chapterHead(L('决策 02 · 首页信息流', 'Decision 02 · Home Feed'), L('首屏放三个快捷入口下方按竖向卡片承接活动', 'Three quick actions up top, followed by a vertical event feed'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('高阶会员需要身份感，但大多数回访会员只想尽快办完手头的事。', 'High-tier members want recognition, yet most returning visitors simply want to finish a concrete task quickly.')}</p>
          <p class="orbit-body">${L('落回日常首页后，我们在顶部个人状态栏下方横排三张快捷入口卡——报名山地课堂活动、预约产品养护、查看会员权益。往下再按运营节奏竖向承接限时活动、山地课堂、ReGEAR 门店活动与精彩回顾，卡片直接露出活动难度与已报人数；底部第二栏则将国际山地课堂、日常课程与目的地门店整合在同一板块内。', 'On the everyday Home screen, three horizontal quick-action cards sit right below the member status bar: join Academy events, book gear care, and check member benefits. Below them, a vertical feed carries limited exhibitions, Academy sessions with difficulty and headcount upfront, ReGEAR store events and recaps—while the second tab unites international Academy, local clinics and destination stores.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-home-flow',
            alt: L('最新版 4-Tab 竖向首页长屏', 'Final 4-tab vertical Home screen'),
            caption: L('日常首页：三张快捷入口卡加竖向运营活动流', 'Everyday Home: three quick cards above a vertical feed')
          },
          {
            name: 'screen-academy',
            alt: L('山地课堂板块：国际山地课堂、国内活动与目的地门店', 'Academy tab uniting international clinics, courses and destination stores'),
            caption: L('山地课堂板块：课程活动与目的地门店合并展示', 'Academy tab merging clinics and destination stores')
          }
        ])}
        ${keyPoints([
          L('顶部横排三张快捷卡片直达最高频动作', 'Top horizontal cards reach the three most frequent tasks'),
          L('山地课堂卡片外显活动难度与已报人数', 'Academy cards surface difficulty rating and spots filled'),
          L('目的地门店与山地课堂合并在同一板块', 'Destination stores sit inside the same Academy tab'),
          L('底部固定首页、山地课堂、ReBIRD、个人中心四栏', 'Bottom bar locks to Home, Academy, ReBIRD and Profile')
        ])}
      `
    },
    {
      id: 'decision-3',
      navTitle: ['03 · ReBIRD 板块', '03 · ReBIRD Hub'],
      group: 'Key Decisions',
      render: () => `
        ${chapterHead(L('决策 03 · ReBIRD', 'Decision 03 · ReBIRD'), L('清洗维修和旧衣再造收进同一个 ReBIRD 板块', 'Unify wash, repair and upcycling inside one ReBIRD tab'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('原来“一键维修”和“预约清洗”分开占着两个入口，修补与旧衣再造又只在部分线下门店开展。品牌想把 ReBIRD 做成次年 CRM 的核心指标，会员得先看懂它包含什么、能在线上约什么。', 'Previously, One-Tap Repair and Wash Booking sat in separate places, while patching and upcycling lived offline in select stores. For ReBIRD to become a key CRM driver, members first had to understand what it covers and what they could book online.')}</p>
          <p class="orbit-body">${L('我们给 ReBIRD 单独留出底部标签。顶部放重生工坊、门店活动、养护贴士三个入口，正文按 ReCARE™、ReGEAR™、ReCUT™ 分屏配品牌原话讲清用途；点进“产品清洗与维修服务”后，在一个 ReCARE 聚合页内同时承接“预约清洗”与“一键维修”，并新增“预约 ReGEAR 门店活动”。', 'We gave ReBIRD its own bottom tab. Three top tiles lead to Rebirth Workshops, Store Events and Care Tips, followed by full-screen stories for ReCARE™, ReGEAR™ and ReCUT™. Tapping “Product Wash & Repair” opens a single ReCARE hub that brings Wash Booking and One-Tap Repair together, alongside a new booking entry for ReGEAR store workshops.')}</p>
        </div>
        ${phoneGroup([
          {
            name: 'screen-rebird',
            alt: L('ReBIRD 中心长屏：ReCARE、ReGEAR 与 ReCUT 分屏介绍', 'ReBIRD Center long screen covering ReCARE, ReGEAR and ReCUT'),
            caption: L('ReBIRD 首页：三入口加 ReCARE / ReGEAR / ReCUT 分屏', 'ReBIRD hub with three tiles and three story screens')
          },
          {
            name: 'screen-recare',
            alt: L('ReCARE 产品养护聚合页：预约清洗与一键维修合并入口', 'ReCARE service hub combining Wash Booking and One-Tap Repair'),
            caption: L('ReCARE 聚合页：预约清洗与一键维修收进同一屏', 'ReCARE hub merging wash booking and one-tap repair')
          }
        ])}
        ${keyPoints([
          L('顶部三入口直达工坊、门店活动与养护贴士', 'Three top entries reach workshops, store events and care tips'),
          L('ReCARE、ReGEAR、ReCUT 分屏配品牌原话', 'Dedicated full screens introduce ReCARE, ReGEAR and ReCUT'),
          L('清洗与维修收进同一个 ReCARE 预约聚合页', 'Wash and repair converge inside one ReCARE booking hub'),
          L('新增 ReGEAR 门店活动线上预约按钮', 'Adds online booking for ReGEAR store workshops')
        ])}
      `
    },
    {
      id: 'decision-4',
      navTitle: ['04 · 四色会员卡', '04 · Tier Cards'],
      group: 'Key Decisions',
      render: () => `
        ${chapterHead(L('决策 04 · 个人中心', 'Decision 04 · Member Profile'), L('用四色会员卡取代功能列表式的“我的”', 'Replace a utility “Me” list with four distinct tier cards'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('品牌方在需求里明确提出“不要很功能性的‘我的’”，高级会员需要专属的视觉区分。', 'The brief explicitly asked to avoid a utilitarian “Me” screen and give higher-tier members a distinct look.')}</p>
          <p class="orbit-body">${L('我们给四个等级各设计了一张卡片：Zeta 黑、Gamma 古铜、Beta 银灰、Alpha 白。卡面只留等级标识、积分数字与“查看权益”，非当前卡直白标注“已超过该等级”或“下一等级”；卡片下方收纳礼遇、养护与活动记录，底部承接从底栏移入的“线上选购”。员工版则在此基础上展开 THE BIRD 里程与七项门店核销入口。', 'We designed four tactile tier cards—Zeta black, Gamma bronze, Beta silver and Alpha white. Each card shows only the badge, points balance and “View benefits”, while neighbouring cards state plainly “Tier passed” or “Next tier”. Below sit perks, care and event records plus the relocated Online Shop link; the staff view adds THE BIRD mileage and seven in-store redemption tools.')}</p>
        </div>
        ${plate('plate-cards-matrix', L('Zeta、Gamma、Beta、Alpha 四等级会员卡 4×4 状态矩阵', '4×4 state matrix of Zeta, Gamma, Beta and Alpha tier cards'), {
          compact: true,
          caption: L('四色卡面在不同当前等级下的状态切换：已超过、当前积分、下一等级', 'Four card finishes showing passed, current balance and next-tier states')
        })}
        ${phoneGroup([
          {
            name: 'screen-profile-beta',
            alt: L('Beta 会员个人中心长屏', 'Beta member profile long screen'),
            caption: L('会员个人中心：卡面、礼遇养护与移入底部的线上选购', 'Member profile with card carousel, records and Online Shop')
          },
          {
            name: 'screen-profile-staff',
            alt: L('始祖鸟员工版个人中心长屏：含 THE BIRD 里程与服务核销', 'Staff profile long screen with THE BIRD mileage and redemption tools'),
            caption: L('员工版：额外展开 THE BIRD 里程与七项门店核销', 'Staff view adds THE BIRD mileage and seven store tools')
          }
        ])}
        ${keyPoints([
          L('四色卡面对应 Zeta 至 Alpha 四个等级', 'Four finishes map directly from Zeta black to Alpha white'),
          L('非当前卡直白标出已超过或下一等级', 'Adjacent cards state clearly whether passed or next tier'),
          L('卡下收纳礼遇记录并承接线上选购入口', 'Records sit cleanly below alongside the relocated Online Shop'),
          L('员工版额外展开里程与七项门店核销', 'Staff profile surfaces mileage and seven redemption actions')
        ])}
      `
    },
    {
      id: 'results',
      navTitle: ['结果与迭代', 'Results & Iteration'],
      group: 'Outcome',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('结果与迭代', 'Results & Iteration'), L('从提案的横向雪山收拢到落地的四栏结构', 'From a panoramic pitch concept to a shippable four-tab system'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('这个改版方案没有公开的可用性测试记录和线上业务数据。从 Figma 早期架构脑图到终版画板，可直接核实的结构变化是：底部主导航从 <b>5 个标签精简到 4 个</b>；一键维修与预约清洗从 <b>2 个入口合并为 1 个</b>；山地课堂活动与目的地门店合并为 <b>1 个板块</b>，并补齐了 ReGEAR 门店活动线上预约。', 'No public usability test logs or post-launch conversion figures are available for this redesign. The structural changes verifiable directly across Figma iterations are: primary bottom navigation cut from <b>5 tabs to 4</b>, wash and repair consolidated from <b>2 entries to 1</b>, and Academy clinics merged with destination stores into <b>1 section</b> alongside online ReGEAR workshop booking.')}</p>
        </div>
        <div class="orbit-impact-grid arc-metrics-grid orbit-reveal">
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">5 → 4</span>
            <strong class="orbit-impact-label">${L('底部主导航标签数', 'Primary bottom tabs')}</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">2 → 1</span>
            <strong class="orbit-impact-label">${L('清洗与维修服务入口', 'Wash & repair entry points')}</strong>
          </div>
          <div class="orbit-impact-card">
            <span class="orbit-impact-value">2 → 1</span>
            <strong class="orbit-impact-label">${L('山地课堂与目的地门店板块', 'Academy & store sections')}</strong>
          </div>
        </div>
        <div class="orbit-subblock">
          <h3 class="orbit-h3">${L('从 Pitch 横滑到落地竖向的取舍', 'Trade-off: from panoramic horizontal swipe to a vertical feed')}</h3>
          <p class="orbit-body">${L('比稿阶段，我们做过一版更具视觉冲击力的 5-Tab 横向雪山全景首页：每一屏由一件实物撑起一个站点（会德丰门店、尖货发售、山地课堂、重生工坊、专属顾问），会员沿山脊左右滑动浏览。', 'During the pitch phase, we explored a high-impact 5-tab horizontal alpine panorama: each swipe stop was anchored by a physical object—Wheelock flagship, limited drops, Academy, Rebirth workshop and concierge—letting members traverse a continuous mountain ridge.')}</p>
          <p class="orbit-body">${L('进入落地细化时，团队评估了两个现实代价：横滑会把排在后面的服务藏在屏外，且每增减一个活动都要重做全景视觉。所以我们把“山的意象”收进首次进入的攀登动效与等级地标，日常首页改回三快捷入口加竖向信息流，既守住山的记忆点，也让高频服务一屏直达。', 'Moving into production, two real costs became clear: horizontal swiping hid later services off-screen, and adding or removing any campaign meant re-rendering the panorama. We kept the mountain metaphor inside the first-visit climb and tier landmarks, while returning the daily Home screen to three quick actions and a vertical feed.')}</p>
        </div>
        ${plate('plate-pitch-pano', L('Pitch 阶段横向雪山全景首页概念视觉', 'Pitch-phase horizontal alpine panorama homepage concept'), {
          caption: L('Pitch 阶段横滑雪山全景，落地时为首屏效率改回竖向', 'Pitch horizontal panorama, later simplified to a vertical feed')
        })}
        ${plate('plate-pitch-strip', L('Pitch 阶段 5-Tab 横滑首页 8 屏动效流程', 'Eight-screen swipe sequence of the pitch-phase 5-tab homepage'), {
          caption: L('Pitch 8 屏横排流程：暗场转场与早期 5-Tab 底栏', 'Pitch 8-screen swipe flow showing dark transitions and 5 tabs')
        })}
      `
    },
    {
      id: 'if-shipped',
      navTitle: ['如果上线了', 'If Shipped'],
      group: 'Outcome',
      render: () => `
        ${chapterHead(L('如果上线了', 'If Shipped'), L('上线后重点观察四个使用信号', 'Four live signals I would track after launch'))}
        <div class="orbit-prose">
          <ul class="orbit-ulist">
            <li>${L('<b>首次攀登交互</b>：新会员点击等级地标查看权益的比例，以及查看后进入权益详情的转化。', '<b>First-visit climb</b>: share of new members tapping tier landmarks and continuing to full benefit details.')}</li>
            <li>${L('<b>首页首屏效率</b>：顶部三张快捷入口卡片与下方竖向活动卡片各自的点击分布。', '<b>First-screen efficiency</b>: click distribution between the three top quick-action cards and the vertical campaign feed.')}</li>
            <li>${L('<b>ReBIRD 合并效果</b>：产品清洗与维修合并后的线上预约量，以及新增 ReGEAR 门店活动的报名数。', '<b>ReBIRD consolidation</b>: online wash and repair bookings after merging entries, plus ReGEAR store workshop sign-ups.')}</li>
            <li>${L('<b>个人中心留存</b>：会员在个人中心切换查看下一等级卡片的频次。', '<b>Profile engagement</b>: how often members swipe to inspect the next tier card inside Profile.')}</li>
          </ul>
        </div>
        <aside class="orbit-tradeoff orbit-reveal">
          <p class="orbit-tradeoff-quote">${L('最想知道的是，去掉纯外跳的“线上选购”底部标签、把位置让给 ReBIRD 后，会员寻找线上选购的路径有没有变慢，而 ReBIRD 的线上预约是不是真的多了起来。', 'What I most want to learn: after moving the external Online Shop link out of the bottom bar to make room for ReBIRD, did finding the shop slow down—and did online ReBIRD bookings actually rise?')}</p>
        </aside>
      `
    },
    {
      id: 'learnings',
      navTitle: ['收获', 'Takeaway'],
      group: 'Outcome',
      cls: 'has-rule',
      render: () => `
        ${chapterHead(L('收获', 'Takeaway'), L('先想清产品围着谁转再决定首页怎么画', 'Decide who the product revolves around before drawing the home screen'))}
        <div class="orbit-prose">
          <p class="orbit-body">${L('比稿时的横向雪山全景很抓眼球，但真正把结构理顺的，是把小程序的中心从一门课换成会员本人。中心立住了，哪些入口该合并、哪些创意该收进首次引导、哪些必须留在日常首屏，就都有了判断依据。', 'The panoramic mountain concept made a striking pitch, yet what actually resolved the product was moving its centre from a single course to the member. Once that centre was clear, every trade-off—what to merge, what belongs in first-visit onboarding, and what must stay on the daily first screen—had a clear standard.')}</p>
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
          <h1>${L('一个叫“山地课堂”的小程序装不下会员的全部', 'When a single-course Mini Program outgrows its members')}</h1>
          <p>${L('把中心从一门户外课换成会员本人，五个底部标签收拢成四个', 'Moving the centre from one outdoor course to the member across four tabs')}</p>
          <div class="orbit-top-prose">
            <p class="orbit-body">${L('始祖鸟原来的会员小程序叫“山地课堂小程序”，名字来自品牌的户外课程。但会员和始祖鸟之间的往来不只上课：冲锋衣要清洗，破口要修补，四个会员等级各有不同礼遇。', 'Arc’teryx’s previous member Mini Program was named after a single outdoor course, Academy. Yet a member’s relationship with the brand goes far beyond classes: shells need washing, tears need repair, and four member tiers carry distinct privileges.')}</p>
            <p class="orbit-body">${L('早期 5-Tab 规划里，光是“服务与体验”一栏就散着五个并行入口，“清洗预约”还在两个入口里重复出现。品牌的策略也在收紧：山地课堂接下来只面向高阶会员，入门户外体验不能再挂这个名字。<b>我们把它重做成了四个底部入口的“始祖鸟会员中心”。</b>', 'In the early 5-tab plan, “Services & Experience” alone split into five parallel entries, with wash booking duplicated twice. At the same time, Academy was narrowing to top-tier members only. <b>We rebuilt it into a four-tab Arc’teryx Member Centre.</b>')}</p>
          </div>
        </div>
        <div class="case-details">
          <div><span lang="en">Project</span>${L('始祖鸟 · 会员中心微信小程序 Revamp', 'Arc’teryx · Member Centre Mini Program')}</div>
          <div><span lang="en">Role</span>UI Design Lead</div>
          <div><span lang="en">Team</span>${L('UI Design Lead (Me) · 项目团队', 'UI Design Lead (Me) · Project Team')}</div>
          <div><span lang="en">Scope</span>Visual Direction · UI Design · IA Simplification</div>
          <div><span lang="en">Dates</span>2024</div>
          <div><span lang="en">Status</span>${L('改版方案交付（未附公开线上数据）', 'Redesign delivered · live data unverified')}</div>
        </div>
      </div>
      <div class="case-cover orbit-cover arc-cover">
        ${img('cover-triptych', L('始祖鸟会员中心最新版三屏成品展示：首页攀登、首页信息流、ReBIRD 中心', 'Arc’teryx Member Centre final screens: first-visit climb, home feed and ReBIRD hub'), 'arc-cover-img', true)}
      </div>
      <section class="arc-tldr" aria-label="${L('三段摘要', 'Case summary')}">
        <div class="arc-tldr-item">
          <p class="arc-tldr-label" lang="en">Problems</p>
          <p class="arc-tldr-text">${L('会员小程序以一门户外课程命名，早期五个底部标签里散着重复的养护入口；品牌同时要将山地课堂收归高阶会员，并把 ReBIRD 搬到线上。', 'Named after one course, the Mini Program scattered overlapping care entries across five tabs while the brand narrowed Academy to top tiers and moved ReBIRD online.')}</p>
        </div>
        <div class="arc-tldr-item">
          <p class="arc-tldr-label" lang="en">Solution</p>
          <p class="arc-tldr-text">${L('把产品中心从一门课换成会员本人：首次进入沿山攀登认出等级，日常首页直达高频动作，底部主导航从 5 个标签收拢成 4 个。', 'Reframed the product around the member: first-visit climb for tier recognition, focused daily home for frequent tasks, and primary navigation cut from 5 tabs to 4.')}</p>
        </div>
        <div class="arc-tldr-item">
          <p class="arc-tldr-label" lang="en">Results</p>
          <p class="arc-tldr-text">${L('底部主导航 <b>5 个 → 4 个</b>；清洗与维修入口 <b>2 个 → 1 个</b>；活动与目的地门店 <b>2 个板块 → 1 个</b>（核自 Figma 架构图与升级说明，无公开线上数据）。', 'Bottom tabs <b>5 → 4</b>; wash & repair entries <b>2 → 1</b>; Academy & destination stores <b>2 sections → 1</b> (verified from Figma architecture & release modal; no public live data).')}</p>
        </div>
      </section>`;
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
