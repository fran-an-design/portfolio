// ---- Language: Chinese (default for Chinese browsers) / British English ----
const LANG_KEY = 'fran-lang';
function initialLang() {
  try { const saved = localStorage.getItem(LANG_KEY); if (saved === 'zh' || saved === 'en') return saved; } catch (e) {}
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}
let currentLang = initialLang();
const L = (zh, en) => (currentLang === 'en' ? en : zh);
const tr = (value) => (Array.isArray(value) ? L(value[0], value[1]) : value);
function applyLangAttr() {
  document.documentElement.lang = currentLang === 'en' ? 'en-GB' : 'zh-CN';
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', L('刘靖（Fran Liu），上海的 UI Design Lead，专注数字产品界面、品牌视觉系统与 AI 互动体验设计。', 'Fran Liu is a Shanghai-based UI Design Lead specialising in digital product interfaces, brand visual systems and AI-driven interactive experiences.'));
}
applyLangAttr();

// ---- Fran's details (source: 2026-12-14 delivery package) ----
const EMAIL = 'zhengwuuo@gmail.com';
const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
// Brand names stay in Latin wordmarks in both languages.
const CLIENTS = ['Tiffany', 'Nike', 'Salomon', 'Arc’teryx', 'New Balance', 'Harry Winston', 'CHANEL', 'Hermès', 'Armani', 'Miu Miu', 'Cartier', 'Richard Mille', 'Breitling', 'adidas', 'Lacoste', 'Wilson', 'B&amp;O', 'Diageo'];
const CLIENT_LOGOS = [
  { name: 'Tiffany', url: 'assets/logos/01_Tiffany.svg', w: 5000, h: 552 },
  { name: 'Nike', url: 'assets/logos/02_Nike.svg', w: 1000, h: 356 },
  { name: 'Salomon', url: 'assets/logos/03_Salomon.svg', w: 1000, h: 116 },
  { name: 'Arc’teryx', url: 'assets/logos/04_Arcteryx.png', w: 856, h: 140 },
  { name: 'New Balance', url: 'assets/logos/05_New_Balance.svg', w: 3000, h: 1653 },
  { name: 'Harry Winston', url: 'assets/logos/06_Harry_Winston.svg', w: 300, h: 27 },
  { name: 'CHANEL', url: 'assets/logos/07_CHANEL.svg', w: 3000, h: 500 },
  { name: 'Hermès', url: 'assets/logos/08_Hermes.svg', w: 3506, h: 617 },
  { name: 'Armani', url: 'assets/logos/09_Armani.svg', w: 249, h: 60 },
  { name: 'Miu Miu', url: 'assets/logos/10_Miu_Miu.svg', w: 1033, h: 179 },
  { name: 'Cartier', url: 'assets/logos/11_Cartier.svg', w: 1024, h: 297 },
  { name: 'Richard Mille', url: 'assets/logos/12_Richard_Mille.svg', w: 360, h: 28 },
  { name: 'adidas', url: 'assets/logos/13_adidas.svg', w: 1000, h: 593 },
  { name: 'Lacoste', url: 'assets/logos/14_Lacoste.svg', w: 4745, h: 841 },
  { name: 'Wilson', url: 'assets/logos/15_Wilson.svg', w: 896, h: 212 },
  { name: 'B&O', url: 'assets/logos/16_BO.svg', w: 452, h: 145 },
  { name: 'Diageo', url: 'assets/logos/17_Diageo.svg', w: 131, h: 28 }
];
const PROFILE = [
  ['8 年 UI 与视觉设计经验，3 年设计团队管理经验，长期主导国际运动、时装、珠宝及腕表品牌的数字产品与互动体验设计，擅长结合 AI 拓展视觉表现与体验边界。',
   'Eight years in UI and visual design, including three years leading design teams, shaping digital products and interactive experiences for international sportswear, fashion, jewellery and watch brands — leveraging AI to expand visual expression and interactive possibilities.'],
  ['擅长从品牌基因与业务场景出发，将抽象的品牌语言转化为清晰、可扩展的界面系统与视觉规范。对字体、色彩、材质质感与信息层级有成熟把握，兼顾概念探索、视觉表现力与交互落地的完整度。',
   'I translate brand identity and business context into clear, scalable interface systems and visual guidelines, with a mature command of typography, colour, material craft and information hierarchy — balancing concept exploration, visual expression and interaction craft.'],
  ['具备独立主导复杂项目与跨团队协作的能力：直接对接品牌方核心决策人，推进方案共识与落地；在团队内负责视觉方向定调、关键体验评审与组件标准建设，同时保持一线核心界面的深度参与。',
   'Experienced in leading complex projects independently and collaborating across teams: I work directly with key brand decision-makers to drive alignment and delivery, while within the team I set visual direction, review critical experiences and build component standards—staying deeply hands-on across core interfaces.']
];
// Company names in English are pinyin transliterations; confirm official English names with Fran.
const EXPERIENCE = [
  { company: ['上海微央信息科技有限公司', 'Shanghai Weiyang Information Technology Co., Ltd.'], role: 'UI Design Lead', dates: '2024.08 – 2026.09', points: [
    ['主导 <b>Tiffany、Salomon、始祖鸟、Harry Winston、CHANEL、Cartier、Breitling、Wilson、Diageo 等品牌</b>的小程序 UI 与视觉设计，负责视觉方向、核心界面与 AI 互动体验设计、UI 规范及组件库建设。', 'Led UI and visual design for WeChat Mini Programs across <b>Tiffany, Salomon, Arc’teryx, Harry Winston, CHANEL, Cartier, Breitling, Wilson, Diageo</b> and other brands, defining visual direction, designing key interfaces and AI-driven experiences, and developing UI guidelines and component libraries.'],
    ['负责 <b>Salomon 等品牌</b>的数字营销与互动体验设计，涵盖创意概念、视觉提案、互动界面及 AI 视觉资产落地。', 'Led digital marketing and interactive experience design for <b>Salomon</b> and other brands, covering creative concepts, visual proposals, interactive interfaces and AI-assisted visual asset production.'],
    ['负责 <b>New Balance、adidas、Lacoste、Salomon 等品牌</b>的平面创意与视觉设计，涵盖活动视觉、图形设计及传播物料延展。', 'Directed graphic creative and visual design for <b>New Balance, adidas, Lacoste, Salomon</b> and other brands, covering campaign visuals, graphic design and communication rollouts.'],
    ['直接对接品牌决策方，推动体验方向与视觉方案共识落地；统筹团队设计评审与组件规范建设，并深度主导核心项目的界面设计。', 'Partnered directly with brand decision-makers to drive alignment and delivery on experience direction and visual solutions; oversaw team design reviews and component standards while staying deeply hands-on in leading interface design for flagship projects.']
  ] },
  { company: ['上海艾硕广告有限公司', 'Shanghai Aishuo Advertising Co., Ltd.'], role: 'Senior UI Designer', dates: '2022.09 – 2024.05', points: [
    ['负责 <b>Nike</b> 在 App、Web 及微信小程序的创意内容设计，涵盖品牌数字营销企划与 Social Retainer，参与前期内容规划、创意构思及视觉设计。', 'Designed creative content for <b>Nike</b> across app, web and WeChat Mini Programs, covering digital marketing campaigns and social retainer work, from content planning to creative development and visual design.'],
    ['主导 <b>始祖鸟、New Balance、Coach、Hermès、Armani、Miu Miu、积家、ICICLE、Lacoste、Stuart Weitzman、B&amp;O 等品牌</b>的小程序 UI 与视觉设计，根据品牌调性及项目需求确立视觉方向。', 'Led UI and visual design for WeChat Mini Programs across <b>Arc’teryx, New Balance, Coach, Hermès, Armani, Miu Miu, Jaeger-LeCoultre, ICICLE, Lacoste, Stuart Weitzman, B&amp;O</b> and other brands, defining visual direction in line with brand identity and project requirements.'],
    ['参与品牌项目比稿及客户沟通，负责创意探索、视觉提案、核心页面设计与方案汇报。', 'Participated in brand pitches and client communications, handling creative exploration, visual proposals, key screen design and solution presentations.'],
    ['负责组内设计师的任务分配与设计评审，指导方案深化及视觉延展。', 'Managed task allocation and design reviews for team designers, guiding design development and visual rollouts.']
  ] },
  { company: ['上海盖比商务咨询有限公司', 'Shanghai Gaibi Business Consulting Co., Ltd.'], role: 'Senior UI Designer', dates: '2021.08 – 2022.07', points: [
    ['负责 <b>Nike、Richard Mille 等品牌</b>的数字营销互动界面与视觉设计，同时承担公司官网设计。', 'Designed digital campaign interfaces and visuals for <b>Nike, Richard Mille</b> and other brands, alongside the company’s website.'],
    ['负责 <b>Salomon、Penhaligon’s 等品牌</b>的微信公众号视觉设计，涵盖图像编排及内容视觉表现。', 'Designed WeChat Official Account visuals for <b>Salomon, Penhaligon’s</b> and other brands, covering image art direction, layout and visual storytelling.'],
    ['协调组内美术人员的日常工作，提供设计指导并跟进项目交付。', 'Coordinated daily workflows for visual artists on the team, providing design guidance and seeing projects through to delivery.']
  ] },
  { company: ['上海键川居商务有限公司', 'Shanghai Jianchuanju Business Co., Ltd.'], role: 'UI Designer', dates: '2019.08 – 2021.06', points: [
    ['负责公司小程序及官网的 UI 设计，包括界面布局、视觉设计及日常迭代。', 'Handled UI design for the company’s WeChat Mini Program and official website, including interface layout, visual design and routine iterations.'],
    ['负责英国留学类微信公众号的图文排版与视觉设计。', 'Handled editorial layout and visual design for a UK-study WeChat Official Account.']
  ] },
  { company: ['前海注艺文化影视有限公司', 'Qianhai Zhuyi Culture &amp; Film Co., Ltd.'], role: 'UI Designer', dates: '2018.07 – 2019.06', points: [
    ['负责公司官网的界面设计与日常更新。', 'Designed the company’s website interface and handled ongoing updates.'],
    ['负责企业宣传及平面视觉设计。', 'Handled corporate promotional and graphic visual design.']
  ] }
];
const EDUCATION = { school: ['中北大学信息商务学院', 'Information and Business College, North University of China'], degree: ['本科', 'Bachelor’s degree'], dates: '2014 – 2018' };

const projects = [
  {
    slug: 'orbit',
    coverTitle: 'Tiffany',
    cover: 'assets/home-tiffany.webp',
    coverDims: [2048, 1013],
    coverSm: [1440, 'assets/home-tiffany-sm.webp?v=1'],
    workCover: 'assets/work-tiffany.webp',
    workDims: [1200, 1008],
    workSm: [860, 'assets/work-tiffany-sm.webp?v=1'],
    detailCover: ['assets/tiffany-v3/img-01-white-sm.webp?v=4', 'assets/tiffany-v3/img-01-white.webp?v=4'],
    workScrim: true,
    client: 'Tiffany',
    category: ['CRM 会员小程序', 'CRM membership Mini Program'],
    tags: ['UX', 'AI', 'UI'],
    skills: ['UX', 'AI', 'UI'],
    homeTitle: ['会员体验升级', 'Member Experience Upgrade'],
    title: ['会员体验升级', 'Member Experience Upgrade'],
    description: ['AI 求婚策划、作品预约与购后服务', 'AI proposal planning, piece viewing appointments and post-purchase service'],
    image: 'assets/home-tiffany.webp',
    role: '',
    year: '2025',
    body: '',
    coverPhoto: true,
    layout: 'tiffany'
  },
  {
    slug: 'arcteryx',
    coverTitle: "Arc'teryx",
    cover: 'assets/home-arcteryx.webp?v=2',
    coverDims: [1147, 1442],
    coverSm: [860, 'assets/home-arcteryx-sm.webp?v=2'],
    workCover: 'assets/work-arcteryx.webp?v=2',
    workDims: [1716, 1442],
    workSm: [860, 'assets/work-arcteryx-sm.webp?v=2'],
    detailCover: ['assets/arcteryx/cover-mockup-white-sm.webp?v=8', 'assets/arcteryx/cover-mockup-white.webp?v=8'],
    client: "ARC'TERYX",
    category: ['CRM 会员小程序', 'CRM membership Mini Program'],
    tags: ['UI', 'VISUAL', 'SYSTEM'],
    skills: ['UI', 'Visual'],
    homeTitle: ['以山地文化定义会员身份', 'Defining Member Identity Through Alpine Culture'],
    title: ['以山地文化定义会员身份', 'Defining Member Identity Through Alpine Culture'],
    description: ['会员视觉识别与数字体验设计', 'Membership visual identity and digital experience design'],
    image: 'assets/home-arcteryx.webp?v=2',
    role: 'UI Design Lead',
    year: '2024',
    body: 'Rebuilding the Arc’teryx member Mini Program from a course-centric app into a four-tab member centre.',
    coverPhoto: true,
    layout: 'arcteryx'
  },
  {
    slug: 'salomon',
    coverTitle: 'Salomon',
    cover: 'assets/home-salomon.webp?v=2',
    coverDims: [1147, 1442],
    coverSm: [860, 'assets/home-salomon-sm.webp?v=2'],
    workCover: 'assets/work-salomon.webp?v=2',
    workDims: [1716, 1442],
    workSm: [860, 'assets/work-salomon-sm.webp?v=2'],
    detailCover: ['assets/salomon/salomon-cover-sm.webp?v=3', 'assets/salomon/salomon-cover.webp?v=3'],
    client: 'SALOMON',
    category: ['数字营销 · 互动设计', 'Digital Marketing · Interactive Design'],
    tags: ['UI', 'VISUAL', 'AI'],
    skills: ['UI', 'Visual', 'AI'],
    homeTitle: ['品牌视觉与互动体验', 'Visual & Interactive Experience'],
    title: ['品牌视觉与互动体验', 'Visual & Interactive Experience'],
    description: ['数字营销与互动设计', 'Digital marketing and interaction design'],
    image: 'assets/home-salomon.webp?v=2',
    role: 'UI Design Lead',
    year: '2025',
    body: 'Visual direction and interactive mobile experiences for SALOMON China digital marketing and member campaigns.',
    coverPhoto: true,
    layout: 'salomon'
  },
  {
    slug: 'nike',
    coverTitle: 'Nike',
    cover: 'assets/home-nike.webp?v=2',
    coverDims: [1147, 1442],
    coverSm: [860, 'assets/home-nike-sm.webp?v=2'],
    workCover: 'assets/work-nike.webp?v=2',
    workDims: [1716, 1442],
    workSm: [860, 'assets/work-nike-sm.webp?v=2'],
    detailCover: ['assets/nike/nike-cover-sm.webp?v=3', 'assets/nike/nike-cover.webp?v=3'],
    client: 'NIKE',
    category: ['Social &amp; Campaign · 数字体验', 'Social &amp; Campaign · Digital Experience'],
    tags: ['UI', 'VISUAL', 'INTERACTIVE'],
    skills: ['UI', 'Visual', 'Interactive'],
    homeTitle: ['数字互动体验精选', 'Selected Digital Interactive Experiences'],
    title: ['数字互动体验精选', 'Selected Digital Interactive Experiences'],
    description: ['品牌数字营销与移动端互动体验设计', 'Brand digital marketing and mobile interactive experience design'],
    image: 'assets/home-nike.webp?v=2',
    role: 'Senior UI Designer',
    year: '2023',
    body: 'Mobile interactive experiences across Nike China digital marketing and member engagement initiatives.',
    coverPhoto: true,
    layout: 'nike'
  },
  {
    slug: 'harry-winston',
    coverTitle: 'Harry Winston',
    cover: 'assets/work-harry-winston.webp?v=1',
    coverDims: [1716, 1442],
    coverSm: [860, 'assets/work-harry-winston-sm.webp?v=1'],
    workCover: 'assets/work-harry-winston.webp?v=1',
    workDims: [1716, 1442],
    workSm: [860, 'assets/work-harry-winston-sm.webp?v=1'],
    detailCover: ['assets/harry-winston/hw-cover-sm.webp?v=1', 'assets/harry-winston/hw-cover.webp?v=1'],
    client: 'HARRY WINSTON',
    category: ['官方精品小程序', 'Official Boutique Mini Program'],
    tags: ['UI', 'VISUAL', 'SYSTEM'],
    skills: ['UI', 'Visual'],
    homeTitle: ['官方精品小程序', 'Official Boutique Mini Program'],
    title: ['官方精品小程序', 'Official Boutique Mini Program'],
    description: ['高奢珠宝线上鉴赏与到店预约体验设计', 'High jewellery discovery and boutique booking'],
    image: 'assets/work-harry-winston.webp?v=1',
    role: 'UI Design Lead',
    year: '2025',
    body: 'Official WeChat Mini Program for Harry Winston China — connecting high jewellery discovery, salon appointments and client care.',
    coverPhoto: true,
    layout: 'harry-winston'
  }
];
const HOME_SECONDARY_SLUGS = ['arcteryx', 'salomon', 'nike'];
const WORK_SKILLS = ['all', 'UI', 'UX', 'AI', 'Visual', 'Interactive'];
const main=document.querySelector('#main');
// Production More Works carousel at the end of every project page (strictly excludes the current project).
function renderProjectPager(slug) {
  const others = projects.filter((p) => p.slug !== slug);
  if (!others.length) return '';
  const total = String(others.length).padStart(2, '0');
  return `<nav class="project-pager more-works" aria-label="More Works">
    <div class="more-works-heading">
      <h2 class="work-card-title">More Works</h2>
      <div class="more-works-controls">
        <span class="work-card-brand more-works-count">01 / ${total}</span>
        <div class="more-works-arrows" role="group" aria-label="${L('切换更多作品', 'Navigate more works')}">
          <button class="more-works-arrow" type="button" data-more-dir="-1" aria-label="${L('上一组作品', 'Previous projects')}" disabled><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m15 18-6-6 6-6"/></svg></button>
          <button class="more-works-arrow" type="button" data-more-dir="1" aria-label="${L('下一组作品', 'Next projects')}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
      </div>
    </div>
    <div class="more-works-track" data-count="${others.length}" tabindex="0" role="region" aria-label="More Works">${others.map((p, idx) => workCard(p, idx, false)).join('')}</div>
  </nav>`;
}
window.renderProjectPager = renderProjectPager;
const featured=(p)=>`<a class="featured-card" href="#/work/${p.slug}">${p.coverPhoto?`<div class="project-image"><img src="${p.image}" alt="${p.client} project visual"></div>`:`<div class="project-image line-art" data-art="${p.slug}"><img src="${p.image}" alt="${p.client} project visual"><canvas class="art-canvas" aria-hidden="true"></canvas></div>`}<div class="featured-copy"><div class="project-meta">${p.client} <i></i> ${tr(p.category)}</div><h3>${tr(p.title)}</h3><p>${tr(p.description)}</p><span class="text-link">Read the case study <span>→</span></span></div></a>`;
const projectTagsHTML = (project) => `
      <div class="work-card-tags" aria-label="${L('设计领域', 'Disciplines')}">
        ${(project.tags || []).map((tag) => `<span class="work-tag">${tag}</span>`).join('')}
      </div>`;
const responsiveImgAttrs = (fullUrl, dims, sm, sizes) => {
  const wh = dims ? ` width="${dims[0]}" height="${dims[1]}"` : '';
  const ss = sm && dims ? ` srcset="${sm[1]} ${sm[0]}w, ${fullUrl} ${dims[0]}w" sizes="${sizes}"` : '';
  return `${wh}${ss}`;
};
const homeCard = (project) => `
  <a class="home-card" href="#/work/${project.slug}">
    <div class="home-card-media">
      <img src="${project.cover}"${responsiveImgAttrs(project.cover, project.coverDims, project.coverSm, '(max-width: 640px) 280px, (max-width: 1024px) 46vw, 410px')} alt="${project.coverTitle}" loading="lazy" decoding="async">
    </div>
    <div class="home-card-copy">
      <p class="home-card-brand">${project.coverTitle}</p>
      <div class="home-card-titles">
        <h3 class="home-card-title">${tr(project.homeTitle || project.title)}</h3>
        <p class="home-card-desc">${tr(project.description)}</p>${projectTagsHTML(project)}
      </div>
    </div>
  </a>`;
const clientLogoItemHTML = (logo, decorative) => `<div class="client-logo-item" data-brand="${logo.name}"><img src="${logo.url}" alt="${decorative ? '' : logo.name}" width="${logo.w}" height="${logo.h}" loading="lazy" decoding="async" fetchpriority="low"></div>`;
const clientLogoRowHTML = () => `<div class="client-logo-row"><div class="client-logo-marquee" aria-label="Selected client logos"><div class="client-logo-track"><div class="client-logo-group">${CLIENT_LOGOS.map((logo) => clientLogoItemHTML(logo, false)).join('')}</div><div class="client-logo-group" aria-hidden="true">${CLIENT_LOGOS.map((logo) => clientLogoItemHTML(logo, true)).join('')}</div></div></div></div>`;
const home = () => {
  const hero = projects[0];
  const secondary = HOME_SECONDARY_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  return `<section class="home-hero">
    <div class="home-hero-inner">
      <div class="home-hero-left">
        <h1 class="home-hero-title">${L('Hi，我是刘靖<br>一名 <span class="home-hero-role">UI Design Lead</span>', 'Hi, I’m Fran Liu<br><span class="home-hero-role">UI Design Lead</span>')}</h1>
      </div>
      <div class="home-hero-right">
        <p class="home-hero-lead">${L('8 年 UI 与视觉设计经验，3 年设计团队管理经验<br>长期主导国际运动、高奢、珠宝<br>及腕表品牌的数字产品与体验设计', '8 years in UI &amp; visual design, with 3 years in design team management — leading digital product and experience design for international sportswear, luxury, jewellery and watch brands.')}</p>
        <div class="home-hero-meta">
          <p class="home-hero-sub">${L('擅长将国际品牌的视觉美学转化为高完成度的数字产品界面、视觉系统与互动体验<br>兼顾信息层级、交互逻辑与视觉质感，并将 AI 融入视觉生成与互动体验设计<br>覆盖移动端产品、品牌会员生态及品牌活动企划', 'Translating international brand aesthetics into crafted digital product interfaces, visual systems and interactive experiences — balancing hierarchy, interaction logic and visual craft while integrating AI into visual generation and interactive design across mobile products, CRM ecosystems and brand campaigns.')}</p>
          <div class="home-hero-clients">
            <p class="home-hero-clients-label">Selected clients</p>
            <p class="home-hero-clients-list">${CLIENTS.map((c) => `<span>${c}</span>`).join(L('、', ', '))}...</p>
          </div>
        </div>
        ${clientLogoRowHTML()}
        <a class="home-pill" href="#/about">A little more about me</a>
      </div>
    </div>
  </section>
  <section class="home-feature" id="selected-work" aria-labelledby="home-feature-title">
    <a class="home-feature-banner" href="#/work/${hero.slug}">
      <img class="home-feature-img" src="${hero.coverSm ? hero.coverSm[1] : hero.cover}"${hero.coverSm ? ` data-hd="${hero.cover}"` : ''} width="${hero.coverDims[0]}" height="${hero.coverDims[1]}" alt="${hero.coverTitle}" loading="eager" fetchpriority="high" decoding="async">
      <span class="home-feature-scrim" aria-hidden="true"></span>
      <div class="home-feature-copy">
        <div class="home-feature-text">
          <p class="home-feature-brand">${hero.coverTitle}</p>
          <div class="home-feature-titles">
            <h2 class="home-feature-title" id="home-feature-title">${tr(hero.homeTitle || hero.title)}</h2>
            <p class="home-feature-desc">${tr(hero.description)}</p>${projectTagsHTML(hero)}
          </div>
        </div>
        <span class="home-pill home-pill-on-media">View project</span>
      </div>
    </a>
  </section>
  <section class="home-grid-section" aria-label="${L('更多作品', 'More works')}">
    <div class="home-grid">${secondary.map(homeCard).join('')}</div>
    <div class="home-more-wrap">
      <a class="home-pill" href="#/work">View more</a>
    </div>
  </section>`;
};
let activeWorkBrand = 'all';
let activeWorkSkill = 'all';
const workBrands = () => [...new Set(projects.map((p) => p.coverTitle))];
const filteredWorkProjects = () => projects.filter((p) => {
  const brandMatch = activeWorkBrand === 'all' || p.coverTitle === activeWorkBrand;
  const skillMatch = activeWorkSkill === 'all' || (p.skills || []).includes(activeWorkSkill);
  return brandMatch && skillMatch;
});
const workMorePlaceholderHTML = () => `
  <div class="work-more-placeholder" aria-label="More works upon request">
    <div class="work-more-placeholder-box">
      <p class="work-more-placeholder-text" lang="en">More works<br>upon request.</p>
    </div>
  </div>`;
const workGridContent = (list) => {
  if (!list.length) {
    return `<p class="work-empty" role="status">${L('没有符合当前筛选条件的项目，请切换筛选。', 'No matching projects. Try another filter.')}</p>`;
  }
  const showPlaceholder = activeWorkBrand === 'all' && activeWorkSkill === 'all';
  return list.map((p, idx) => workCard(p, idx, true)).join('') + (showPlaceholder ? workMorePlaceholderHTML() : '');
};
const workCard = (project, idx = 99, eagerAboveFold = false) => {
  const isEager = Boolean(eagerAboveFold && idx < 2);
  const fullUrl = project.workCover || project.cover;
  return `
  <a class="work-card" href="#/work/${project.slug}" data-brand="${project.coverTitle}">
    <div class="work-card-media"${project.workScrim ? ' data-scrim="true"' : ''}>
      <img src="${project.workSm ? project.workSm[1] : fullUrl}"${project.workSm ? ` data-hd="${fullUrl}"` : ''}${project.workDims ? ` width="${project.workDims[0]}" height="${project.workDims[1]}"` : ''} alt="${project.coverTitle}" loading="${isEager ? 'eager' : 'lazy'}"${isEager ? ' fetchpriority="high"' : ''} decoding="async">
    </div>
    <div class="work-card-copy">
      <div class="work-card-text">
        <p class="work-card-brand">${project.coverTitle}</p>
        <div class="work-card-titles">
          <h3 class="work-card-title">${tr(project.homeTitle || project.title)}</h3>
          <p class="work-card-desc">${tr(project.description)}</p>
        </div>
      </div>${projectTagsHTML(project)}
    </div>
  </a>`;
};
const work = () => {
  const brands = workBrands();
  if (activeWorkBrand !== 'all' && !brands.includes(activeWorkBrand)) activeWorkBrand = 'all';
  if (!WORK_SKILLS.includes(activeWorkSkill)) activeWorkSkill = 'all';
  const filtered = filteredWorkProjects();
  return `<div class="work-page">
    <section class="work-catalog" aria-labelledby="work-heading">
      <h1 class="page-title" id="work-heading">Selected Works</h1>
      <div class="work-filter work-filter-brands">
        <div class="work-filter-row" role="group" aria-label="${L('品牌筛选', 'Brand filter')}">
          <div class="work-filter-track" id="work-filter-track">
            <button class="work-filter-pill${activeWorkBrand === 'all' ? ' is-active' : ''}" type="button" data-work-brand="all" data-label="${L('全部', 'All')}" aria-pressed="${activeWorkBrand === 'all'}">${L('全部', 'All')}</button>
            ${brands.map((brand) => `<button class="work-filter-pill${activeWorkBrand === brand ? ' is-active' : ''}" type="button" data-work-brand="${brand}" data-label="${brand}" aria-pressed="${activeWorkBrand === brand}">${brand}</button>`).join('')}
            <canvas class="work-brand-indicator" aria-hidden="true"></canvas>
          </div>
        </div>
      </div>
      <div class="work-filter work-filter-skills">
        <div class="work-filter-row" role="group" aria-label="${L('技能筛选', 'Skill filter')}">
          <div class="work-filter-track" id="work-skill-track">
            ${WORK_SKILLS.map((skill) => `<button class="work-filter-pill${activeWorkSkill === skill ? ' is-active' : ''}" type="button" data-work-skill="${skill}" aria-pressed="${activeWorkSkill === skill}">${skill === 'all' ? L('全部', 'All') : skill}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="work-grid" id="work-grid">${workGridContent(filtered)}</div>
    </section>
  </div>`;
};
const about=()=>`<div class="page inner-page"><h1 class="page-title">A little about me.</h1><div class="about-layout"><div><h2>${L('刘靖', 'Fran Liu')}<span class="about-alt-name">${L('Fran Liu', '刘靖')}</span></h2><p class="about-role">UI Design Lead · ${L('上海', 'Shanghai')}</p></div><div>${PROFILE.map((t) => `<p>${tr(t)}</p>`).join('')}<a class="home-pill" href="#/contact">Let’s work together</a></div></div><section class="resume" aria-labelledby="resume-experience"><h2 class="resume-heading" id="resume-experience">Experience</h2><ol class="resume-list">${EXPERIENCE.map((job) => `<li class="resume-item"><p class="resume-dates">${job.dates}</p><div class="resume-body"><h3>${tr(job.company)}</h3><p class="resume-role">${job.role}</p><ul>${job.points.map((pt) => `<li>${tr(pt)}</li>`).join('')}</ul></div></li>`).join('')}</ol></section><section class="resume" aria-labelledby="resume-education"><h2 class="resume-heading" id="resume-education">Education</h2><ol class="resume-list"><li class="resume-item"><p class="resume-dates">${EDUCATION.dates}</p><div class="resume-body"><h3>${tr(EDUCATION.school)}</h3><p class="resume-role">${tr(EDUCATION.degree)}</p></div></li></ol></section></div>`;
const contact=()=>`<div class="page inner-page"><h1 class="page-title">Let’s build something</h1><p class="page-lead">Have a project, an idea, or just want to say hello? I’d love to hear from you.</p><div class="contact-grid"><div class="contact-panel"><span class="eyebrow">EMAIL</span><div class="email-box"><strong>${EMAIL}</strong><button class="home-pill" id="copy-email" type="button">Copy ${COPY_ICON}</button></div><p class="contact-note">A little note can be the start of something good.</p><a class="home-pill" href="mailto:${EMAIL}">Email me</a></div><div class="contact-panel"><span class="eyebrow">OR SEND A MESSAGE</span><form id="contact-form"><label for="name">Name</label><input id="name" name="name" placeholder="Your name" required><label for="email">Email</label><input id="email" name="email" type="email" placeholder="you@company.com" required><label for="message">Message</label><textarea id="message" name="message" placeholder="Tell me a little about your idea" required></textarea><button class="home-pill" type="submit">Write email</button><p class="form-status" aria-live="polite"></p></form></div></div></div>`;
const chapters = [
  {id:'challenge',group:'THE PROBLEM',title:'The challenge',label:'THE CONTEXT',lead:'A good idea needs a clear problem to solve.',paragraphs:['The starting point was a familiar tension: people had more tools and more choices than ever, but finding a clear path through them still took too much effort. The experience needed to feel easier without hiding the complexity behind it.','We began by listening to the people who would use it, mapping their everyday routines, and identifying the moments where uncertainty slowed them down. The goal was to create a useful foundation rather than add another layer of noise.'],insight:{label:'THE OPPORTUNITY',title:'Make a complex journey feel clear, useful, and human.',body:'Align people around the problem before deciding what to build.'}},
  {id:'people',group:'THE PROBLEM',title:'Understanding the people',label:'RESEARCH',lead:'Start with the people, not the interface.',paragraphs:['We spoke with a small group of representative users and watched how they worked. Their individual needs were different, but a pattern emerged: everyone wanted to understand what mattered now and what to do next.','We turned those observations into a set of opportunity areas. They helped the team agree on priorities before moving into screens, components, or visual polish.']},
  {id:'direction',group:'KEY DECISIONS',title:'Finding a direction',label:'THE APPROACH',lead:'Make the important things feel obvious.',paragraphs:['The direction was built around three principles: give people a clear starting point, keep decisions understandable, and make the experience flexible enough to grow with them.','Instead of designing a collection of separate screens, we treated the product as a connected system. Every interaction had a role in helping people move forward with confidence.']},
  {id:'structure',group:'KEY DECISIONS',title:'01  Shape the structure',label:'DECISION 01 OF 04',lead:'A simple structure creates room for everything else.',paragraphs:['We organized the experience around the things people were trying to accomplish. Navigation, content and actions followed the same logic, making the product feel consistent from the first visit onward.','Early sketches let us test the structure quickly. We kept the parts that helped people orient themselves and removed anything that made the journey harder to explain.'],figure:{src:'assets/line-form.webp',alt:'Original line illustration for the {client} demo case study',caption:'Exploring the system, one idea at a time · Demo illustration'}},
  {id:'system',group:'KEY DECISIONS',title:'02  Build a visual system',label:'DECISION 02 OF 04',lead:'One visual language, many thoughtful details.',paragraphs:['A small set of type, spacing, color and interaction rules gave the work a shared rhythm. The system was intentionally practical: expressive enough to feel distinct, and simple enough for a team to use every day.','Components were designed together with their states, so empty screens, loading moments and small transitions felt like part of the same experience.']},
  {id:'prototype',group:'KEY DECISIONS',title:'03  Make it tangible',label:'DECISION 03 OF 04',lead:'A prototype is a better conversation than a promise.',paragraphs:['We made an interactive prototype early and put it in front of people. Seeing the work in motion exposed questions that static layouts had left unanswered.','Each round brought the experience closer to the way people actually think and work. Small improvements to hierarchy, timing and feedback added up to a much calmer whole.'],comparison:{left:{label:'BEFORE',title:'A collection of disconnected ideas.',body:'Different paths, different rules, and no clear shared direction.'},right:{label:'THE APPROACH',title:'One connected experience.',body:'A flexible system that helps people understand where to go next.'}}},
  {id:'refine',group:'KEY DECISIONS',title:'04  Refine the details',label:'DECISION 04 OF 04',lead:'The details are where the idea becomes real.',paragraphs:['We worked through the less visible moments: what happens when a person changes their mind, encounters an empty state, or returns after time away. Those moments shaped the experience as much as the main flow.','The result is a foundation designed to evolve. It gives the team a common language while leaving space for new needs and unexpected ideas.'],figure:{src:'assets/line-field.webp',alt:'Original line illustration for the {client} demo case study',caption:'Exploring the system, one idea at a time · Demo illustration'}},
  {id:'outcome',group:'RESULTS',title:'The outcome',label:'RESULTS',lead:'A clearer experience, and a stronger foundation for what comes next.',paragraphs:['The final concept brings strategy, interaction and visual design together in one coherent experience. It is designed to make the next step clearer for the people using it and the people building it.','This is an illustrative demo case study. Replace these sections with your own research, decisions, process images and verified outcomes when your project is ready.']},
  {id:'reflection',group:'RESULTS',title:'What I learned',label:'REFLECTION',lead:'Good design makes space for better questions.',paragraphs:['The most useful work happened when we made our assumptions visible and invited people into the process early. That approach created shared understanding and helped the team focus on what would matter most.','If we continued, we would test the concept with a wider range of people, measure the experience over time, and use what we learned to guide the next iteration.']}
];

const sectionHTML=(c,i,p)=>{
  const insight=c.insight?`<div class="case-insight"><span>${c.insight.label}</span><strong>${c.insight.title}</strong><p>${c.insight.body}</p></div>`:'';
  const figureList=c.figures||(c.figure?[c.figure]:[]);
  const figures=figureList.map(f=>{
    const alt=(f.alt||'').replaceAll('{client}',p.client);
    const cap=f.caption?`<figcaption>${f.caption}</figcaption>`:'';
    if(f.placeholder){
      return `<figure class="case-figure-photo case-figure-todo"><div class="copy-todo copy-todo-block">${f.placeholder}</div>${cap}</figure>`;
    }
    const cls=f.photo?'case-figure-photo':'case-figure';
    return `<figure class="${cls}"><img src="${f.src}" alt="${alt}">${cap}</figure>`;
  }).join('');
  const comparison=c.comparison?`<div class="case-comparison"><div><span>${c.comparison.left.label}</span><strong>${c.comparison.left.title}</strong><p>${c.comparison.left.body}</p></div><div><span>${c.comparison.right.label}</span><strong>${c.comparison.right.title}</strong><p>${c.comparison.right.body}</p></div></div>`:'';
  return `<section class="case-chapter" id="case-${c.id}" data-case-section="${c.id}"><p class="eyebrow">${c.label}</p><h2>${c.title}</h2><p class="chapter-lead">${c.lead}</p>${c.paragraphs.map(t=>`<p>${t}</p>`).join('')}${insight}${figures}${comparison}</section>`;
};
const detail=(p)=>{
  if(p.layout==='tiffany'&&typeof renderTiffanyCase==='function')return renderTiffanyCase(p);
  if(p.layout==='arcteryx'&&typeof renderArcteryxCase==='function')return renderArcteryxCase(p);
  if(p.layout==='nike'&&typeof renderNikeCase==='function')return renderNikeCase(p);
  if(p.layout==='salomon'&&typeof renderSalomonCase==='function')return renderSalomonCase(p);
  if(p.layout==='harry-winston'&&typeof renderHarryWinstonCase==='function')return renderHarryWinstonCase(p);
  const pageChapters=chapters;
  const groups=[...new Set(pageChapters.map(c=>c.group))];
  const readLabel=p.readLabel||'8 min · Demo case study';
  const cover=p.coverPhoto
    ?`<div class="case-cover case-cover-photo"><img src="${p.image}" alt="${p.client} project cover"></div>`
    :`<div class="case-cover line-art" data-art="${p.slug}"><img src="${p.image}" alt="${p.client} project line illustration"><canvas class="art-canvas" aria-hidden="true"></canvas></div>`;
  const summary=p.summary||{eyebrow:'THE SHORT VERSION',title:'A little context before we begin.',items:[{label:'THE CHALLENGE',text:'Turning a complex journey into a clear, useful experience.'},{label:'THE APPROACH',text:'Listening first, designing a connected system, and testing it with people.'},{label:'THE OUTCOME',text:'A thoughtful demo concept and a foundation for future work.'}]};
  return `<div class="page inner-page case-page"><a class="back-link" href="#/work">← &nbsp; All work</a><div class="case-top"><div><h1>${tr(p.title)}</h1><p>${tr(p.description)}</p></div><div class="case-details"><div><span>PROJECT</span>${p.client}</div><div><span>ROLE</span>${p.role}</div><div><span>YEAR</span>${p.year}</div><div><span>READ</span>${readLabel}</div></div></div>${cover}<div class="case-summary"><div><p class="eyebrow">${summary.eyebrow}</p><h2>${summary.title}</h2></div><div>${summary.items.map(item=>`<p><strong>${item.label}</strong> ${item.text}</p>`).join('')}</div></div><div class="case-layout"><aside class="case-sidebar" aria-label="Case study contents"><div class="case-sidebar-scroll"><div class="case-sidebar-inner">${groups.map(group=>`<div class="case-nav-group"><p>${group}</p>${pageChapters.filter(c=>c.group===group).map(c=>`<button type="button" data-case-target="${c.id}">${c.title}</button>`).join('')}</div>`).join('')}</div></div></aside><article class="case-article">${pageChapters.map((c,i)=>sectionHTML(c,i,p)).join('')}${renderProjectPager(p.slug)}</article></div></div>`;
};
const mobileCaseQuery = matchMedia('(max-width: 1120px)');
let lastScrollY = 0;
let scrollAccum = 0;
let scrollDir = 0;
let suppressNavToggleUntil = 0;
function resetCaseHeader() {
  document.body.classList.remove('nav-hidden');
  lastScrollY = Math.max(0, window.scrollY || 0);
  scrollAccum = 0;
  scrollDir = 0;
}
function syncHeaderCompact() {
  const isMobileCase = document.body.classList.contains('is-case') && mobileCaseQuery.matches;
  const threshold = isMobileCase ? 80 : 150;
  document.querySelector('#header').classList.toggle('compact', (window.scrollY || 0) > threshold);
}
function syncCaseHeaderOnScroll() {
  const y = Math.max(0, window.scrollY || 0);
  if (!document.body.classList.contains('is-case') || !mobileCaseQuery.matches) {
    if (document.body.classList.contains('nav-hidden')) document.body.classList.remove('nav-hidden');
    lastScrollY = y;
    scrollAccum = 0;
    scrollDir = 0;
    return;
  }
  const delta = y - lastScrollY;
  lastScrollY = y;
  if (performance.now() < suppressNavToggleUntil) {
    scrollAccum = 0;
    scrollDir = 0;
    return;
  }
  if (y <= 60) {
    document.body.classList.remove('nav-hidden');
    scrollAccum = 0;
    scrollDir = 0;
    return;
  }
  if (Math.abs(delta) < 1) return;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const nearBottom = maxY > 0 && y >= maxY - 24;
  const dir = delta > 0 ? 1 : -1;
  if (dir !== scrollDir) {
    scrollDir = dir;
    scrollAccum = 0;
  }
  scrollAccum += Math.abs(delta);
  if (dir > 0 && y > 120 && scrollAccum >= 18) {
    document.body.classList.add('nav-hidden');
    scrollAccum = 0;
  } else if (dir < 0 && !nearBottom && scrollAccum >= 14) {
    document.body.classList.remove('nav-hidden');
    scrollAccum = 0;
  }
}
// Keep the reader on the same chapter when the language changes.
function captureReadingAnchor(){const sections=[...document.querySelectorAll('[data-case-section]')];let current=null;for(const section of sections){if(section.getBoundingClientRect().top<=innerHeight*0.32)current=section;}if(current)return{id:current.id,offset:current.getBoundingClientRect().top};const max=document.documentElement.scrollHeight-innerHeight;return{ratio:max>0?scrollY/max:0};}
function restoreReadingAnchor(anchor){suppressNavToggleUntil=performance.now()+400;const el=anchor.id&&document.getElementById(anchor.id);if(el){window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-anchor.offset),behavior:'instant'});}else{const max=document.documentElement.scrollHeight-innerHeight;window.scrollTo({top:Math.max(0,(anchor.ratio||0)*max),behavior:'instant'});}lastScrollY=Math.max(0,window.scrollY||0);scrollAccum=0;scrollDir=0;syncHeaderCompact();}
const SLUG_ALIASES = { field: 'salomon' };
function render(options){const keepPosition=Boolean(options&&options.keepPosition);const anchor=keepPosition?captureReadingAnchor():null;let path=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);let page=path[0]||'home';const slugKey=SLUG_ALIASES[path[1]]||path[1];let project=projects.find(p=>p.slug===slugKey);if(!keepPosition){activeWorkBrand='all';activeWorkSkill='all';}main.innerHTML=page==='work'?(project?detail(project):work()):page==='about'?about():page==='contact'?contact():home();document.querySelectorAll('[data-route]').forEach(a=>{const on=a.dataset.route===page;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(project?`${tr(project.title).replace(/<[^>]+>/g,'').replace(/&amp;/g,'&')} — Fran`:page==='home'?'Fran — Selected Works':`${page[0].toUpperCase()+page.slice(1)} — Fran`);document.body.classList.toggle('is-case',Boolean(project));if(anchor){restoreReadingAnchor(anchor)}else{window.scrollTo({top:0,behavior:'instant'});document.querySelector('#header').classList.remove('compact');resetCaseHeader();}updateNavIndicator({routeChange:true});openingArtwork = main.querySelector('.hero-art');queueBirdParallax();wire();updateReading();}
let workFilterLiquid = null;
let workBrandIndicator = null;

// A shallow pool on the brand rail: the leading edge advances first and the
// receding edge feeds it through a thin film. Heights are in CSS pixels.
function attachLiquidRailIndicator(track, canvas, items) {
  const ctx = canvas?.getContext('2d');
  if (!track || !ctx || !items.length) return null;

  const height = 12;
  const restHeight = 4;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  };
  const roundCap = (distance, radius) => {
    const t = Math.min(1, Math.max(0, distance / radius));
    return Math.sqrt(t * (2 - t));
  };

  // Sample more densely near the two menisci, where curvature is highest.
  const u = Array.from({ length: 65 }, (_, i) => (1 - Math.cos(Math.PI * i / 64)) / 2);
  const newSurface = () => ({
    left: 0, width: 0, area: 0,
    top: new Float64Array(u.length), bottom: new Float64Array(u.length)
  });
  let surface = newSurface();
  let active = null;
  let motion = null;
  let frame = 0;
  let ink;
  let railWidth = 0;

  function measureCanvas() {
    // The scrollable row owns the overflow. Measuring the canvas itself would
    // keep its previous, wider size after a desktop-to-mobile resize.
    railWidth = track.getBoundingClientRect().width;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixels = Math.max(1, Math.round(railWidth * dpr));
    if (canvas.width !== pixels || canvas.height !== Math.round(height * dpr)) {
      canvas.width = pixels;
      canvas.height = Math.round(height * dpr);
    }
    canvas.style.width = railWidth + 'px';
    ctx.setTransform(pixels / (railWidth || 1), 0, 0, canvas.height / height, 0, 0);
  }

  function restingSurface(el) {
    const s = newSurface();
    const rect = el.getBoundingClientRect();
    s.left = rect.left - track.getBoundingClientRect().left;
    s.width = rect.width;
    for (let i = 0; i < u.length; i++) {
      const edge = Math.min(u[i], 1 - u[i]) * s.width;
      s.top[i] = restHeight * roundCap(edge, 1.5);
      if (i) s.area += (s.top[i - 1] + s.top[i]) * 0.5 * (u[i] - u[i - 1]) * s.width;
    }
    return s;
  }

  function paint() {
    ctx.clearRect(0, 0, railWidth, height);
    ctx.fillStyle = ink;
    ctx.beginPath();
    for (let i = 0; i < u.length; i++) {
      const x = surface.left + u[i] * surface.width;
      const y = height - surface.top[i];
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = u.length - 1; i >= 0; i--) {
      ctx.lineTo(surface.left + u[i] * surface.width, height - surface.bottom[i]);
    }
    ctx.closePath();
    ctx.fill();
  }

  function tick(now) {
    frame = 0;
    const { from, to, start, duration, lag, forward } = motion;
    const t = Math.max(0, (now - start) / duration);
    if (t >= 1) {
      surface = to;
      motion = null;
      paint();
      return;
    }

    // Cap the release delay by distance so a long jump still carries one pool.
    const lead = ease(t / (1 - lag));
    const trail = ease((t - lag) / (1 - lag));
    surface.left = mix(from.left, to.left, forward ? trail : lead);
    const right = mix(from.left + from.width, to.left + to.width, forward ? lead : trail);
    surface.width = right - surface.left;
    const area = mix(from.area, to.area, ease(t));
    const release = ease(t / 0.29);
    const settle = ease((t - 0.60) / 0.40);
    const crest = Math.min(7, Math.max(4.6, Math.sqrt(area) * 0.49));
    const film = 1.1;
    const nose = Math.min(surface.width * 0.22, crest * 0.85);
    const shoulder = Math.min(surface.width * 0.76, nose + area / crest);
    let drawnArea = 0;
    let peak = 0;
    for (let i = 0; i < u.length; i++) {
      const behindTip = (forward ? 1 - u[i] : u[i]) * surface.width;
      const fromTail = surface.width - behindTip;
      const head = 1 - ease((behindTip - nose) / (shoulder - nose));
      const heel = 1 - ease(fromTail / (surface.width * 0.23));
      const cap = roundCap(behindTip, nose);
      const tipLift = crest * 0.42 * (1 - cap);
      const thickness = (mix(film, crest, head) + 0.85 * heel)
        * cap * roundCap(fromTail, 2);
      const top = mix(from.top[i], tipLift + thickness, release);
      surface.top[i] = mix(top, to.top[i], settle);
      surface.bottom[i] = mix(mix(from.bottom[i], tipLift, release), 0, settle);
      peak = Math.max(peak, surface.top[i]);
      if (i) {
        const h0 = surface.top[i - 1] - surface.bottom[i - 1];
        const h1 = surface.top[i] - surface.bottom[i];
        drawnArea += (h0 + h1) * 0.5 * (u[i] - u[i - 1]) * surface.width;
      }
    }

    // As the wet footprint stretches, its film must thin. Gather that same
    // visible area under the advancing crest, then spread it into the new bar.
    const scale = Math.min(area / (drawnArea || 1), (height - 1) / (peak || 1));
    for (let i = 0; i < u.length; i++) {
      surface.top[i] *= scale;
      surface.bottom[i] *= scale;
    }
    surface.area = drawnArea * scale;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function setActive(el, { animate = true } = {}) {
    if (!el) return;
    measureCanvas();
    const to = restingSurface(el);
    const previous = motion?.to || surface;
    if (animate && active === el && previous.width === to.width && Math.abs(previous.left - to.left) < 0.01) return;
    active = el;
    cancelAnimationFrame(frame);
    frame = 0;
    if (!animate || reduced.matches || !surface.width || !to.width) {
      motion = null;
      surface = to;
      paint();
      return;
    }

    // Retarget from the exact last-painted contour, including a half-drained tail.
    const travel = to.left + to.width / 2 - (surface.left + surface.width / 2);
    const distance = Math.abs(travel);
    motion = {
      from: surface, to, forward: travel >= 0, start: performance.now(),
      duration: Math.min(700, 380 + Math.sqrt(distance) * 12),
      lag: Math.min(0.19, (9.5 + Math.min(surface.width, to.width) * 0.16) / Math.max(1, distance))
    };
    surface = { ...surface, top: surface.top.slice(), bottom: surface.bottom.slice() };
    frame = requestAnimationFrame(tick);
  }

  function updateInk() {
    ink = getComputedStyle(track).getPropertyValue('--text').trim();
    paint();
  }
  function syncLayout() {
    setActive(active, { animate: Boolean(motion) });
  }
  function onMotionPreference() {
    if (reduced.matches) setActive(active, { animate: false });
  }

  updateInk();
  track.classList.add('has-brand-indicator');
  setActive(items.find((el) => el.classList.contains('is-active')) || items[0], { animate: false });
  const observer = new ResizeObserver(syncLayout);
  observer.observe(track);
  items.forEach((el) => observer.observe(el));
  reduced.addEventListener('change', onMotionPreference);
  window.addEventListener('portfolio-theme-change', updateInk);
  return {
    setActive,
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener('change', onMotionPreference);
      window.removeEventListener('portfolio-theme-change', updateInk);
      track.classList.remove('has-brand-indicator');
    }
  };
}

let renderCleanups = [];

function wireClientMarquee() {
  const hero = main.querySelector('.home-hero');
  const inner = hero?.querySelector('.home-hero-inner');
  const list = inner?.querySelector('.home-hero-clients-list');
  const row = inner?.querySelector('.client-logo-row');
  const marquee = row?.querySelector('.client-logo-marquee');
  const track = marquee?.querySelector('.client-logo-track');
  const group = track?.querySelector('.client-logo-group:not([aria-hidden="true"])');
  let duplicate = track?.querySelector('.client-logo-group[aria-hidden="true"]');
  if (!hero || !inner || !list || !row || !marquee || !track || !group) return;

  const sync = () => {
    if (!row.isConnected) return;
    const bounds = list.getBoundingClientRect();
    const rowBounds = row.getBoundingClientRect();
    marquee.style.setProperty('--logo-offset', `${bounds.left - rowBounds.left}px`);
    marquee.style.setProperty('--logo-viewport', `${bounds.width}px`);
    let changed = false;
    for (let i = 0; i < 8 && group.getBoundingClientRect().width > 0 && group.getBoundingClientRect().width < marquee.clientWidth + 64; i++) {
      group.insertAdjacentHTML('beforeend', CLIENT_LOGOS.map((logo) => clientLogoItemHTML(logo, true)).join(''));
      changed = true;
    }
    if (!duplicate || changed) {
      duplicate?.remove();
      duplicate = group.cloneNode(true);
      duplicate.setAttribute('aria-hidden', 'true');
      duplicate.querySelectorAll('img').forEach((img) => { img.alt = ''; });
      track.append(duplicate);
    }
    const width = group.getBoundingClientRect().width;
    if (width > 0) track.style.setProperty('--logo-duration', `${Math.max(35, width / 26)}s`);
  };

  sync();
  if (typeof ResizeObserver !== 'undefined') {
    const obs = new ResizeObserver(sync);
    obs.observe(hero);
    obs.observe(inner);
    obs.observe(list);
    obs.observe(row);
    obs.observe(group);
    renderCleanups.push(() => obs.disconnect());
  }
}

function wireHeroAlignment() {
  const inner = main.querySelector('.home-hero .home-hero-inner');
  const left = inner?.querySelector(':scope > .home-hero-left');
  const right = inner?.querySelector(':scope > .home-hero-right');
  const title = left?.querySelector(':scope > .home-hero-title');
  if (!inner || !left || !right || !title) return;

  const media = window.matchMedia('(min-width: 1025px)');
  const align = () => {
    if (!inner.isConnected) return;
    if (!media.matches) {
      title.style.removeProperty('--hero-title-offset');
      return;
    }
    const cta = right.querySelector(':scope > a.home-pill[href="#/about"]');
    const row = right.querySelector(':scope > .client-logo-row:not([hidden])');
    const list = right.querySelector('.home-hero-clients-list');
    const start = Array.from(right.children).find((el) => el !== cta && !el.hidden && el.getBoundingClientRect().height > 0);
    const end = row && row.getBoundingClientRect().height > 0 ? row : list;
    if (!start || !end) return;
    const target = (start.getBoundingClientRect().top + end.getBoundingClientRect().bottom) / 2;
    const box = title.getBoundingClientRect();
    const old = parseFloat(getComputedStyle(title).top) || 0;
    const next = target - (box.top + box.height / 2 - old);
    if (Math.abs(next - old) > 0.05) {
      title.style.setProperty('--hero-title-offset', `${next.toFixed(3)}px`);
    }
  };

  align();
  const obs = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(align);
  obs?.observe(right);
  obs?.observe(left);
  obs?.observe(title);
  media.addEventListener('change', align);
  renderCleanups.push(() => {
    obs?.disconnect();
    media.removeEventListener('change', align);
  });
}

function wireMoreWorks() {
  const nav = main.querySelector('.project-pager.more-works');
  const track = nav?.querySelector('.more-works-track');
  const count = nav?.querySelector('.more-works-count');
  if (!nav || !track || !count) return;
  const cards = Array.from(track.children);
  if (!cards.length) return;
  const arrowsWrap = nav.querySelector('.more-works-arrows');
  const prevBtn = nav.querySelector('[data-more-dir="-1"]');
  const nextBtn = nav.querySelector('[data-more-dir="1"]');
  const pad = (n) => String(n).padStart(2, '0');
  const updateCount = () => {
    const edge = track.getBoundingClientRect().left;
    let index = 0;
    for (let i = 1; i < cards.length; i++) {
      if (Math.abs(cards[i].getBoundingClientRect().left - edge) < Math.abs(cards[index].getBoundingClientRect().left - edge)) index = i;
    }
    const max = track.scrollWidth - track.clientWidth;
    if (max > 1 && track.scrollLeft >= max - 1) index = cards.length - 1;
    const text = `${pad(index + 1)} / ${pad(cards.length)}`;
    if (count.textContent !== text) count.textContent = text;
    if (arrowsWrap) arrowsWrap.hidden = max <= 1;
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 1;
    if (nextBtn) nextBtn.disabled = max <= 1 || track.scrollLeft >= max - 1;
  };
  const stepBy = (dir) => {
    const stride = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    const max = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(max, track.scrollLeft + dir * stride));
    track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  nav.querySelectorAll('[data-more-dir]').forEach((btn) => {
    btn.addEventListener('click', () => stepBy(Number(btn.dataset.moreDir) || 1));
  });
  track.addEventListener('scroll', updateCount, { passive: true });
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(updateCount);
    ro.observe(track);
    renderCleanups.push(() => ro.disconnect());
  }
  track.addEventListener('keydown', (e) => {
    if (e.target !== track || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const stride = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    const max = track.scrollWidth - track.clientWidth;
    const left = e.key === 'Home' ? 0 : e.key === 'End' ? max : track.scrollLeft + (e.key === 'ArrowLeft' ? -stride : stride);
    track.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  let drag = null;
  let suppressClick = false;
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || track.scrollWidth <= track.clientWidth + 1) return;
    drag = { id: e.pointerId, x: e.clientX, left: track.scrollLeft, moved: false };
  });
  track.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!(e.buttons & 1)) { drag = null; return; }
    const delta = e.clientX - drag.x;
    if (!drag.moved && Math.abs(delta) < 5) return;
    if (!drag.moved) {
      drag.moved = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(e.pointerId);
      track.style.scrollSnapType = 'none';
      track.style.userSelect = 'none';
    }
    e.preventDefault();
    track.scrollLeft = drag.left - delta;
  });
  const finish = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const moved = drag.moved;
    drag = null;
    if (moved) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      track.classList.remove('is-dragging');
      track.style.removeProperty('scroll-snap-type');
      track.style.removeProperty('user-select');
      if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
      updateCount();
    }
  };
  track.addEventListener('pointerup', finish);
  track.addEventListener('pointercancel', finish);
  track.addEventListener('click', (e) => {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);
  track.addEventListener('dragstart', (e) => e.preventDefault());
  updateCount();
}

const prefetchedCovers = new Set();
function prefetchDetailCover(slug) {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
  const project = projects.find((p) => p.slug === slug);
  if (!project || !project.detailCover) return;
  const url = project.detailCover[0] || project.detailCover[1];
  if (!url || prefetchedCovers.has(url)) return;
  prefetchedCovers.add(url);
  const im = new Image();
  im.decoding = 'async';
  im.src = url;
}
function warmCurrentPageImages() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;
  let cancelled = false;
  renderCleanups.push(() => { cancelled = true; });
  const start = () => {
    if (cancelled) return;
    const isDark = document.body.classList.contains('dark');
    const imgs = [...main.querySelectorAll('img[loading="lazy"]')].filter((el) => {
      if (el.complete && el.naturalWidth > 0) return false;
      if (el.closest('details:not([open])')) return false;
      if (el.classList.contains('orbit-theme-img')) {
        if (isDark && el.classList.contains('is-light')) return false;
        if (!isDark && el.classList.contains('is-dark')) return false;
      }
      if (el.closest('.client-logo-marquee')) return false;
      return true;
    }).slice(0, 6);
    let idx = 0;
    const next = () => {
      if (cancelled || idx >= imgs.length) return;
      const el = imgs[idx++];
      if (!el.isConnected || (el.complete && el.naturalWidth > 0)) { next(); return; }
      el.loading = 'eager';
      if (el.complete) { next(); return; }
      const done = () => setTimeout(next, 60);
      el.addEventListener('load', done, { once: true });
      el.addEventListener('error', done, { once: true });
    };
    next();
  };
  const eager = [...main.querySelectorAll('img[loading="eager"]')].filter((el) => !el.complete);
  if (!eager.length) {
    const tid = setTimeout(start, 250);
    renderCleanups.push(() => clearTimeout(tid));
    return;
  }
  let left = eager.length;
  const fallbackTid = setTimeout(start, 1800);
  renderCleanups.push(() => clearTimeout(fallbackTid));
  const onOne = () => {
    left -= 1;
    if (left <= 0) { clearTimeout(fallbackTid); start(); }
  };
  eager.forEach((el) => {
    el.addEventListener('load', onOne, { once: true });
    el.addEventListener('error', onOne, { once: true });
  });
}
function upgradeHDImages() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g|slow-2g/.test(conn.effectiveType || ''))) return;
  if (window.innerWidth <= 640) return;
  const targets = [...main.querySelectorAll('img[data-hd]')].filter((el) => !el.dataset.hdDone);
  if (!targets.length) return;
  let cancelled = false;
  const queue = [];
  let active = 0;
  const MAX_CONCURRENT = 2;
  const pump = () => {
    if (cancelled) return;
    while (active < MAX_CONCURRENT && queue.length) {
      const el = queue.shift();
      if (!el.isConnected || el.dataset.hdDone) continue;
      const hdUrl = el.dataset.hd;
      if (!hdUrl) continue;
      el.dataset.hdDone = 'loading';
      active += 1;
      const loader = new Image();
      loader.decoding = 'async';
      const done = (ok) => {
        active -= 1;
        if (!cancelled && ok && el.isConnected) {
          el.src = hdUrl;
          el.dataset.hdDone = '1';
        } else if (el.dataset.hdDone === 'loading') {
          delete el.dataset.hdDone;
        }
        pump();
      };
      loader.onload = () => {
        if (typeof loader.decode === 'function') loader.decode().then(() => done(true), () => done(true));
        else done(true);
      };
      loader.onerror = () => done(false);
      loader.src = hdUrl;
    }
  };
  const enqueue = (el) => {
    if (cancelled || el.dataset.hdQueued || el.dataset.hdDone) return;
    el.dataset.hdQueued = '1';
    const startOne = () => { queue.push(el); pump(); };
    if (el.complete && el.naturalWidth > 0) startOne();
    else {
      el.addEventListener('load', startOne, { once: true });
      el.addEventListener('error', startOne, { once: true });
    }
  };
  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach(enqueue);
    renderCleanups.push(() => { cancelled = true; });
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      enqueue(entry.target);
    });
  }, { rootMargin: '500px 0px', threshold: 0.01 });
  targets.forEach((el) => io.observe(el));
  renderCleanups.push(() => { cancelled = true; io.disconnect(); });
}
function wireProjectPrefetch() {
  const links = [...main.querySelectorAll('a[href^="#/work/"]')];
  links.forEach((a) => {
    const slug = (a.getAttribute('href') || '').replace('#/work/', '').split('/')[0];
    if (!slug) return;
    const warm = () => prefetchDetailCover(slug);
    a.addEventListener('pointerenter', warm, { passive: true, once: true });
    a.addEventListener('touchstart', warm, { passive: true, once: true });
  });
  warmCurrentPageImages();
  upgradeHDImages();
}

function wire(){renderCleanups.forEach(fn=>fn());renderCleanups=[];if(workFilterLiquid){workFilterLiquid.destroy();workFilterLiquid=null;}if(workBrandIndicator){workBrandIndicator.destroy();workBrandIndicator=null;}initArtwork();wireClientMarquee();wireHeroAlignment();wireMoreWorks();wireProjectPrefetch();const workGrid=main.querySelector('#work-grid');if(workGrid){const brandTrack=main.querySelector('#work-filter-track');const brandIndicator=brandTrack?.querySelector('.work-brand-indicator');const brandButtons=[...main.querySelectorAll('[data-work-brand]')];const skillTrack=main.querySelector('#work-skill-track');const skillButtons=[...main.querySelectorAll('[data-work-skill]')];if(brandTrack&&brandIndicator){workBrandIndicator=attachLiquidRailIndicator(brandTrack,brandIndicator,brandButtons);}if(skillTrack&&typeof attachLiquidTabs==='function'){workFilterLiquid=attachLiquidTabs(skillTrack,{itemSelector:'[data-work-skill]',drawSlots:true,activeClass:'is-active'});}const refreshWorkGrid=()=>{workGrid.innerHTML=workGridContent(filteredWorkProjects());workGrid.classList.remove('is-switching');void workGrid.offsetWidth;workGrid.classList.add('is-switching');if(typeof window.initSukiMotion==='function')window.initSukiMotion();upgradeHDImages();};brandButtons.forEach(btn=>btn.addEventListener('click',()=>{const chosen=btn.dataset.workBrand;activeWorkBrand=chosen===activeWorkBrand&&chosen!=='all'?'all':chosen;let activeBtn=null;brandButtons.forEach(b=>{const on=b.dataset.workBrand===activeWorkBrand;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));if(on)activeBtn=b;});if(workBrandIndicator&&activeBtn)workBrandIndicator.setActive(activeBtn,{animate:true});refreshWorkGrid();}));skillButtons.forEach(btn=>btn.addEventListener('click',()=>{const chosen=btn.dataset.workSkill;activeWorkSkill=chosen===activeWorkSkill&&chosen!=='all'?'all':chosen;let activeBtn=null;skillButtons.forEach(b=>{const on=b.dataset.workSkill===activeWorkSkill;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));if(on)activeBtn=b;});if(workFilterLiquid&&activeBtn)workFilterLiquid.setActive(activeBtn,{animate:true});refreshWorkGrid();}));}document.querySelectorAll('[data-case-target]').forEach(button=>button.addEventListener('click',()=>{suppressNavToggleUntil=performance.now()+1100;const prev=main.querySelector('[data-case-target].active');if(prev&&prev!==button){prev.classList.remove('active');prev.removeAttribute('aria-current');}button.classList.add('active');button.setAttribute('aria-current','location');keepChapterTabVisible(button);document.getElementById('case-'+button.dataset.caseTarget)?.scrollIntoView({block:'start'})}));document.querySelectorAll('.line-art').forEach(card=>{card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();card.style.setProperty('--move-x',((e.clientX-r.left)/r.width-.5)*12+'px');card.style.setProperty('--move-y',((e.clientY-r.top)/r.height-.5)*10+'px')});card.addEventListener('pointerleave',()=>{card.style.setProperty('--move-x','0px');card.style.setProperty('--move-y','0px')})});let scrollWork=document.querySelector('[data-scroll-work]');if(scrollWork)scrollWork.addEventListener('click',e=>{e.preventDefault();document.querySelector('#selected-work').scrollIntoView({behavior:'smooth'})});let copy=document.querySelector('#copy-email');if(copy)copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(EMAIL);copy.innerHTML='Copied ✓';setTimeout(()=>copy.innerHTML='Copy '+COPY_ICON,2000)}catch{copy.textContent=EMAIL}});let form=document.querySelector('#contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent(`Portfolio inquiry from ${d.get('name')}`);const body=encodeURIComponent(`${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`);location.href=`mailto:${EMAIL}?subject=${subject}&body=${body}`;form.querySelector('.form-status').textContent='Your email app will open with your message ready to send.'});if(typeof window.initSukiMotion==='function')window.initSukiMotion();}
const THEME_KEY='fran-theme-session';try{localStorage.removeItem('fran-theme')}catch(e){}const toggle=document.querySelector('.theme-toggle');function setTheme(dark,persist=true){document.body.classList.toggle('dark',dark);toggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');if(persist){try{sessionStorage.setItem(THEME_KEY,dark?'dark':'light')}catch(e){}}window.dispatchEvent(new Event('portfolio-theme-change'))}let savedTheme=null;try{savedTheme=sessionStorage.getItem(THEME_KEY)}catch(e){}setTheme(savedTheme!=='light',false);toggle.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark'),true));const langToggle=document.querySelector('.lang-toggle');function syncLangToggle(){if(!langToggle)return;langToggle.textContent=L('EN','中');langToggle.setAttribute('aria-label',L('Switch to English','切换到中文'));langToggle.setAttribute('lang',L('en','zh-CN'));}syncLangToggle();if(langToggle)langToggle.addEventListener('click',()=>{currentLang=currentLang==='en'?'zh':'en';try{localStorage.setItem(LANG_KEY,currentLang)}catch(e){}applyLangAttr();syncLangToggle();render({keepPosition:true});});window.addEventListener('scroll',()=>{syncHeaderCompact();syncCaseHeaderOnScroll();updateReading()},{passive:true});window.addEventListener('hashchange',render);document.querySelector('#back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

function keepChapterTabVisible(button) {
  // Desktop: a long contents list scrolls inside the sticky sidebar; keep the current chapter in view.
  const column = button.closest('.case-sidebar');
  if (column && column.scrollHeight > column.clientHeight + 1) {
    const colBounds = column.getBoundingClientRect();
    const tab = button.getBoundingClientRect();
    if (tab.top < colBounds.top + 24 || tab.bottom > colBounds.bottom - 24) {
      column.scrollTop += (tab.top + tab.height / 2) - (colBounds.top + column.clientHeight / 2);
    }
  }
  const rail = button.closest('.case-sidebar-scroll') || button.closest('.case-sidebar');
  if (!rail || rail.scrollWidth <= rail.clientWidth) return;

  const railBounds = rail.getBoundingClientRect();
  const tabBounds = button.getBoundingClientRect();
  const padding = parseFloat(getComputedStyle(rail).paddingInlineStart) || 0;
  if (tabBounds.left < railBounds.left + padding || tabBounds.right > railBounds.right - padding) {
    // Move just the horizontal rail, keeping the page at its current reading position.
    rail.scrollLeft += (tabBounds.left + tabBounds.width / 2) - (railBounds.left + rail.clientWidth / 2);
  }
}

function updateReading() {
  const bar = document.querySelector('.reading-progress span');
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.width = (max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0) + '%';

  const sections = document.querySelectorAll('[data-case-section]');
  if (!sections.length) return;

  const chapterOffset = parseFloat(getComputedStyle(sections[0]).scrollMarginTop);
  const readingLine = Math.max(innerHeight * 0.32, chapterOffset + 1);
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top > readingLine) break;
    current = section;
  }

  const previous = main.querySelector('[data-case-target].active');
  const active = main.querySelector(`[data-case-target="${current.dataset.caseSection}"]`);
  const genericSidebar = main.querySelector('.case-page .case-sidebar');
  if (genericSidebar) {
    const stuckTop = parseFloat(getComputedStyle(genericSidebar).top) || 0;
    genericSidebar.classList.toggle('is-stuck', genericSidebar.getBoundingClientRect().top <= stuckTop + 2);
  }
  if (typeof updateTiffanyCaseChrome === 'function') updateTiffanyCaseChrome();
  if (typeof updateArcteryxCaseChrome === 'function') updateArcteryxCaseChrome();
  if (active === previous) return;

  previous?.classList.remove('active');
  previous?.removeAttribute('aria-current');
  active.classList.add('active');
  active.setAttribute('aria-current', 'location');
  keepChapterTabVisible(active);
}

window.addEventListener('resize', () => {
  syncCaseHeaderOnScroll();
  updateReading();
  const active = main.querySelector('[data-case-target].active');
  if (active) keepChapterTabVisible(active);
});

const avatar = document.querySelector('.avatar');
const avatarTrigger = document.querySelector('.brand');
const portrait = avatar.querySelector('img');
const particleCanvas = avatar.querySelector('canvas');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
let openingArtwork = null;
let birdFrame = 0;

function queueBirdParallax() {
  if (!openingArtwork || birdFrame || reducedMotion.matches) return;

  birdFrame = requestAnimationFrame(() => {
    birdFrame = 0;
    if (!openingArtwork) return;
    const shift = `${Math.min(Math.max(0, window.scrollY) * 0.12, 40)}px`;
    if (openingArtwork.style.getPropertyValue('--bird-shift') !== shift) {
      openingArtwork.style.setProperty('--bird-shift', shift);
    }
  });
}

window.addEventListener('scroll', queueBirdParallax, { passive: true });
reducedMotion.addEventListener('change', queueBirdParallax);

let particleFrame = 0;
let particleProgress = 0;
let particleTarget = 0;
let portraitParticles = [];
let particleStart = 0;
let avatarPointer = { x: 96, y: 48 };
// Particles copy their colour straight from a tiny sample of the portrait with drawImage.
// Reading pixels back (getImageData) is blocked when the site is opened from file://,
// which silently killed this effect, so the sample is never read, only drawn from.
let portraitSample = null;

function makePortraitParticles() {
  if (!portrait.complete || !portrait.naturalWidth) return false;
  const sample = document.createElement('canvas');
  sample.width = sample.height = 44;
  sample.getContext('2d').drawImage(portrait, 0, 0, 44, 44);
  portraitSample = sample;
  const gaussian = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2);
  portraitParticles = [];
  // The source photo supplies the color of every fine particle.
  for (let n = 0; n < 1500; n++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random()) * 21;
    const x = 22 + Math.cos(angle) * radius;
    const y = 22 + Math.sin(angle) * radius;
    const spreadX = gaussian() * 18;
    const spreadY = gaussian() * 8;
    portraitParticles.push({
      x: 74 + x, y: 26 + y,
      dx: 24 + spreadX + (x - 22) * .35,
      dy: spreadY + (y - 22) * .12,
      size: .32 + Math.random() * .55,
      phase: Math.random() * Math.PI * 2,
      sx: Math.min(43, Math.floor(x)),
      sy: Math.min(43, Math.floor(y))
    });
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  particleCanvas.width = 288 * dpr;
  particleCanvas.height = 96 * dpr;
  particleCanvas.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  return true;
}

function drawPortraitParticles(time) {
  if (!particleStart) particleStart = time;
  particleProgress += (particleTarget - particleProgress) * (particleTarget ? .105 : .14);
  if (Math.abs(particleTarget - particleProgress) < .002) particleProgress = particleTarget;
  const context = particleCanvas.getContext('2d');
  context.clearRect(0, 0, 288, 96);
  const drift = (time - particleStart) * .001;
  for (const p of portraitParticles) {
    const shimmerX = Math.sin(drift * 1.2 + p.phase) * 1.1 * particleProgress;
    const shimmerY = Math.cos(drift * 1.4 + p.phase) * .8 * particleProgress;
    context.globalAlpha = Math.min(1, particleProgress * 2.5) * .86;
    const x = p.x + p.dx * particleProgress + shimmerX;
    const y = p.y + p.dy * particleProgress + shimmerY;
    const vx = x - avatarPointer.x, vy = y - avatarPointer.y;
    const distance = Math.max(1, Math.hypot(vx, vy));
    const push = Math.max(0, 1 - distance / 36) * 11 * particleProgress;
    const d = p.size * 2;
    context.drawImage(portraitSample, p.sx, p.sy, 1, 1, x + vx / distance * push - p.size, y + vy / distance * push - p.size, d, d);
  }
  context.globalAlpha = 1;
  if (particleTarget || particleProgress > 0) particleFrame = requestAnimationFrame(drawPortraitParticles);
  else {
    particleFrame = 0;
    particleStart = 0;
    avatar.classList.remove('particle-active');
    context.clearRect(0, 0, 288, 96);
  }
}

avatarTrigger.addEventListener('pointerenter', event => {
  if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch' || (!portraitParticles.length && !makePortraitParticles())) return;
  particleTarget = 1;
  avatar.classList.add('particle-active');
  if (!particleFrame) particleFrame = requestAnimationFrame(drawPortraitParticles);
});
avatarTrigger.addEventListener('pointermove', event => {
  const bounds = avatar.getBoundingClientRect();
  avatarPointer = { x: event.clientX - bounds.left + 74, y: event.clientY - bounds.top + 26 };
});
avatarTrigger.addEventListener('pointerleave', () => {
  particleTarget = 0;
  avatar.classList.remove('particle-active');
  if (!particleFrame && particleProgress) particleFrame = requestAnimationFrame(drawPortraitParticles);
});
avatar.addEventListener('click', () => {
  if (location.hash && location.hash !== '#/') location.hash = '#/';
  else window.scrollTo({ top: 0, behavior: 'smooth' });
});

const navLinks = document.querySelector('.nav-links');
const navIndicator = navLinks.querySelector('.nav-indicator');
const navLiquid = typeof attachLiquidTabs === 'function'
  ? attachLiquidTabs(navLinks, { itemSelector: '[data-route]', drawSlots: false, activeClass: 'active' })
  : null;
let lastActiveRoute = null;
let navInitialized = false;
function updateNavIndicator({ routeChange = false } = {}) {
  const active = navLinks.querySelector('[data-route].active');
  if (navLiquid) {
    const route = active ? active.dataset.route : null;
    const shouldAnimate = navInitialized && routeChange && lastActiveRoute !== route;
    navLiquid.setActive(active || -1, { animate: shouldAnimate });
    lastActiveRoute = route;
    navInitialized = true;
    return;
  }
  if (!active) {
    navIndicator.style.opacity = '0';
    lastActiveRoute = null;
    return;
  }
  const route = active.dataset.route;
  const shouldSlide = routeChange && lastActiveRoute && lastActiveRoute !== route;
  if (!shouldSlide) {
    navIndicator.classList.add('is-syncing');
    navIndicator.style.width = `${active.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${active.offsetLeft}px) translateY(-50%)`;
    void navIndicator.offsetWidth;
    navIndicator.style.opacity = '1';
    if (routeChange) {
      requestAnimationFrame(() => navIndicator.classList.remove('is-syncing'));
    }
  } else {
    navIndicator.classList.remove('is-syncing');
    navIndicator.style.width = `${active.offsetWidth}px`;
    navIndicator.style.transform = `translateX(${active.offsetLeft}px) translateY(-50%)`;
    navIndicator.style.opacity = '1';
  }
  lastActiveRoute = route;
}
const navResizeObserver = new ResizeObserver(() => updateNavIndicator({ routeChange: false }));
navResizeObserver.observe(navLinks);
navLinks.querySelectorAll('[data-route]').forEach(link => navResizeObserver.observe(link));
navLinks.addEventListener('transitionend', (e) => {
  if (e.propertyName === 'width') updateNavIndicator({ routeChange: false });
});

let artCleanups=[];
function initArtwork(){
  artCleanups.forEach(clean=>clean());artCleanups=[];
  document.querySelectorAll('.line-art[data-art]').forEach(box=>{
    const canvas=box.querySelector('canvas');if(!canvas)return;
    const ctx=canvas.getContext('2d');const type=box.dataset.art;
    let active=-1,frame=0,hover={x:-999,y:-999},lifts=Array(9).fill(0),dimensions={w:0,h:0};
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function resize(){const r=box.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);dimensions={w:r.width,h:r.height};ctx.setTransform(dpr*r.width/1000,0,0,dpr*r.height/600,0,0);draw()}
    const point=(x,y,z=0)=>({x:500+(x-y)*92,y:300+(x+y)*50-z*85});
    function line(a,b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
    function rounded(points,r=.16){ctx.beginPath();for(let i=0;i<points.length;i++){const a=points[(i+points.length-1)%points.length],b=points[i],c=points[(i+1)%points.length];const p={x:b.x+(a.x-b.x)*r,y:b.y+(a.y-b.y)*r},q={x:b.x+(c.x-b.x)*r,y:b.y+(c.y-b.y)*r};if(i===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);ctx.quadraticCurveTo(b.x,b.y,q.x,q.y)}ctx.closePath()}
    function tile(x,y,z,size=0.64){const corners=[[x-size,y-size],[x+size,y-size],[x+size,y+size],[x-size,y+size]];const top=corners.map(([a,b])=>point(a,b,z));const lower=corners.map(([a,b])=>point(a,b,z-.13));ctx.globalAlpha=.6;rounded(lower);ctx.stroke();for(let i=0;i<4;i++)line(top[i],lower[i]);ctx.globalAlpha=.92;rounded(top);ctx.fillStyle=document.body.classList.contains('dark')?'#242424':'#eef1f5';ctx.fill();ctx.stroke();ctx.globalAlpha=1}
    function grid(){ctx.save();ctx.globalAlpha=.12;ctx.lineWidth=1;for(let n=-2;n<=2;n++){line(point(n,-2.3,-.35),point(n,2.3,-.35));line(point(-2.3,n,-.35),point(2.3,n,-.35))}ctx.restore()}
    let anchors=[];
    function draw(){if(!dimensions.w)return;ctx.clearRect(0,0,1000,600);ctx.lineWidth=1.55;ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=document.body.classList.contains('dark')?'#aeb6bf':'#718092';anchors=[];
      if(type==='orbit'){
        grid();const nodes=[[-1.35,-1.35],[0,-1.35],[1.35,-1.35],[-1.35,0],[0,0],[1.35,0],[-1.35,1.35],[0,1.35],[1.35,1.35]];
        ctx.save();ctx.globalAlpha=.26;ctx.setLineDash([5,7]);nodes.forEach(([x,y],i)=>{if(i!==4)line(point(0,0,-.05),point(x,y,-.05))});ctx.restore();
        nodes.forEach(([x,y],i)=>{const z=.08+lifts[i]*.58;tile(x,y,z,i===4?.52:.38);anchors.push(point(x,y,.08));if(i===4){const a=point(x,y,z);ctx.beginPath();ctx.ellipse(a.x,a.y,23,12,0,0,Math.PI*2);ctx.stroke()}});
      }else if(type==='form'){
        grid();const layers=[[-.28,-.2,-.12],[0,0,.3],[.28,.2,.72],[.56,.4,1.14]];
        layers.forEach(([x,y,z],i)=>{tile(x,y,z+lifts[i]*.45,1.0);const a=point(x,y,z+lifts[i]*.45);ctx.save();ctx.globalAlpha=.35;ctx.beginPath();ctx.ellipse(a.x,a.y,42,23,0,0,Math.PI*2);ctx.stroke();ctx.restore();anchors.push(point(x,y,z))});
      }else if(type==='field'){
        const cx=500,cy=295;ctx.save();ctx.globalAlpha=.7;[145,118,95].forEach((r,i)=>{ctx.beginPath();ctx.ellipse(cx,cy-lifts[i]*25,r,r*.52,0,0,Math.PI*2);ctx.stroke()});ctx.restore();
        ctx.beginPath();ctx.moveTo(cx-53,cy+28-lifts[0]*25);ctx.lineTo(cx+53,cy-28-lifts[0]*25);ctx.lineTo(cx+17,cy+6-lifts[0]*25);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy-lifts[0]*25,14,7,0,0,Math.PI*2);ctx.stroke();
        [[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]].forEach(([x,y],i)=>{tile(x,y,.12+lifts[i+1]*.5,.22);anchors.push(point(x,y,.12))});anchors.push({x:cx,y:cy});
      }else{
        grid();ctx.beginPath();ctx.ellipse(500,340,133,68,0,0,Math.PI*2);ctx.stroke();
        const posts=[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]];posts.forEach(([x,y],i)=>{let base=point(x,y,0),top=point(x,y,1.35+lifts[i]*.4);line(base,top);anchors.push(point(x,y,.7));const next=posts[[1,3,0,2][i]];const end=point(next[0],next[1],1.35+lifts[i]*.4);ctx.beginPath();ctx.moveTo(top.x,top.y);ctx.quadraticCurveTo((top.x+end.x)/2,(top.y+end.y)/2-105,end.x,end.y);ctx.stroke();ctx.save();ctx.globalAlpha=.4;line({x:base.x+8,y:base.y+4},{x:top.x+8,y:top.y+4});ctx.restore()});
      }
    }
    function animate(){let unsettled=false;lifts=lifts.map((v,i)=>{const target=i===active?1:0;const next=reduced?target:v+(target-v)*.15;if(Math.abs(target-next)>.005)unsettled=true;return next});draw();if(unsettled)frame=requestAnimationFrame(animate);else frame=0}
    function move(e){const r=box.getBoundingClientRect();hover={x:(e.clientX-r.left)/r.width*1000,y:(e.clientY-r.top)/r.height*600};let nearest=-1,distance=150;anchors.forEach((a,i)=>{const d=Math.hypot(a.x-hover.x,a.y-hover.y);if(d<distance){distance=d;nearest=i}});if(nearest!==active){active=nearest;if(!frame)frame=requestAnimationFrame(animate)}}
    function leave(){active=-1;if(!frame)frame=requestAnimationFrame(animate)}
    const observer=new ResizeObserver(resize);observer.observe(box);box.addEventListener('pointermove',move);box.addEventListener('pointerleave',leave);const refresh=()=>draw();window.addEventListener('portfolio-theme-change',refresh);box.classList.add('art-ready');resize();artCleanups.push(()=>{observer.disconnect();box.removeEventListener('pointermove',move);box.removeEventListener('pointerleave',leave);window.removeEventListener('portfolio-theme-change',refresh);cancelAnimationFrame(frame)});
  });
}

navIndicator.style.transition = "none";
render();
requestAnimationFrame(() => { navIndicator.style.transition = ""; });
