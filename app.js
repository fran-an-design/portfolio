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
  if (meta) meta.setAttribute('content', L('刘靖（Fran Liu），上海的 UI 设计负责人，为国际品牌设计小程序、移动端界面和 Campaign H5。', 'Fran Liu is a Shanghai-based UI design lead creating Mini Programs, mobile interfaces and campaign pages for international brands.'));
}
applyLangAttr();

// ---- Fran's details (source: Notion › Fran’s Portfolio › Website, 2026-12-02) ----
const EMAIL = 'zhengwuuo@gmail.com';
// Brand names follow the Figma homepage order; stay in Latin wordmarks in both languages.
const CLIENTS = ['Tiffany', 'Harry Winston', 'Nike', 'Richard Mille', 'CHANEL', 'Armani', 'Miu Miu', 'Stuart Weitzman', 'Lacoste', 'adidas', "Penhaligon's", 'New Balance', 'Salomon', "Arc'teryx", 'Wilson', 'Diageo', 'B&amp;O', 'ICICLE'];
const PROFILE = [
  ['8 年 UI 与视觉设计经验，专注品牌小程序、移动端界面及 Campaign H5 创意设计，服务过运动、时装、珠宝及腕表等领域的国际品牌。',
   'I have eight years of experience in UI and visual design, specialising in brand Mini Programs, mobile interfaces and creative campaign H5 pages for international brands in sportswear, fashion, jewellery and watches.'],
  ['擅长将品牌视觉语言应用于数字界面，独立完成创意构思、视觉提案、核心页面及平面延展设计。对字体、色彩、图像与版式有成熟的把握，兼顾信息层级与交互细节。',
   'I bring brands’ visual languages into digital interfaces, taking work from creative concept and visual proposal to key screens and graphic extensions on my own. I have a mature command of type, colour, imagery and layout, with equal attention to information hierarchy and interaction detail.'],
  ['具备 3 年设计团队管理经验，能够直接对接品牌客户，阐述设计方案，协调项目分工，并负责设计指导与交付质量审核。',
   'I have three years of experience managing design teams. I work directly with brand clients, present design solutions, coordinate project roles, and provide design direction and quality review for every deliverable.']
];
// Company names in English are pinyin transliterations; confirm official English names with Fran.
const EXPERIENCE = [
  { company: ['上海微央信息科技有限公司', 'Shanghai Weiyang Information Technology Co., Ltd.'], role: 'UI Design Lead', dates: '2024.08.12 – 2026.09.30', points: [
    ['负责 <b>Tiffany、CHANEL、Harry Winston、始祖鸟、Salomon、New Balance、Lacoste、Wilson、Diageo 等品牌的小程序设计</b>，涵盖整体视觉方向、UI 界面与交互设计，结合品牌风格与使用场景完成设计方案。', "Responsible for <b>Mini Program design for Tiffany, CHANEL, Harry Winston, Arc'teryx, Salomon, New Balance, Lacoste, Wilson, Diageo and other brands</b>, covering overall visual direction, UI and interaction design, with solutions built around each brand’s style and use cases."],
    ['负责 <b>Salomon 等品牌的 Campaign H5 创意设计</b>，完成创意构思、视觉提案与互动页面设计，把握活动的视觉风格与画面表现。', 'Responsible for <b>creative campaign H5 design for Salomon and other brands</b>, from concept and visual proposal to interactive pages, setting the visual style and imagery of each campaign.'],
    ['负责 <b>adidas、New Balance、Salomon 等品牌的平面创意与视觉设计</b>，涵盖活动图形、版式设计及传播物料延展。', 'Responsible for <b>graphic and visual design for adidas, New Balance, Salomon and other brands</b>, including campaign graphics, layouts and extended communication materials.'],
    ['负责设计团队的任务分配、方案评审与设计指导，明确项目视觉方向，跟进设计执行并把控交付质量。', 'Managed task allocation, design reviews and direction for the design team, set the visual direction of each project, and followed execution through to the quality of delivery.']
  ] },
  { company: ['上海艾硕广告有限公司', 'Shanghai Aishuo Advertising Co., Ltd.'], role: 'Senior UI Designer', dates: '2022.09 – 2024.05', points: [
    ['负责 <b>Nike</b> 在 App、Web 及微信小程序的创意内容设计，涵盖 Social Retainer、Campaign H5 与商业推广，参与前期内容规划，完成视觉提案与设计执行。', 'Designed creative content for <b>Nike</b> across its app, website and WeChat Mini Program, covering social retainer work, campaign H5 pages and commercial promotions; took part in early content planning and delivered visual proposals and execution.'],
    ['主导<b>积家、Armani、Miu Miu、ICICLE、Stuart Weitzman、B&amp;O 等品牌</b>小程序 Campaign 的 UI 与视觉设计，结合品牌调性与活动主题确立视觉方向。', 'Led UI and visual design for Mini Program campaigns for <b>Jaeger-LeCoultre, Armani, Miu Miu, ICICLE, Stuart Weitzman, B&amp;O and other brands</b>, setting the visual direction from each brand’s tone and campaign theme.'],
    ['参与项目比稿，承担创意方案的视觉探索、提案设计与核心页面制作。', 'Took part in competitive pitches, handling visual exploration, proposal design and key screens for creative concepts.'],
    ['负责组内设计师及美术人员的任务分配与设计评审，指导方案修改和视觉延展，并承担重点项目的设计执行。', 'Allocated tasks and reviewed work for the team’s designers and artists, guided revisions and visual extensions, and personally executed key projects.']
  ] },
  { company: ['上海盖比商务咨询有限公司', 'Shanghai Gaibi Business Consulting Co., Ltd.'], role: 'Senior UI Designer', dates: '2021.09 – 2022.07', points: [
    ['负责 <b>Nike、Richard Mille 等品牌 Campaign H5 的 UI 与视觉设计</b>，完成页面布局与视觉表现，同时承担公司官网设计。', 'Designed the UI and visuals of <b>campaign H5 pages for Nike, Richard Mille and other brands</b>, from page layout to visual execution, and also designed the company website.'],
    ['负责 <b>Salomon、潘海利根等品牌</b>的微信公众号视觉设计，根据品牌风格与内容主题完成图像编排及长图设计。', "Designed WeChat Official Account visuals for <b>Salomon, Penhaligon's and other brands</b>, composing images and long-form graphics to suit each brand’s style and content."],
    ['协调组内美术人员的日常工作，提供设计指导，审核方案并跟进修改与交付。', 'Coordinated the team’s artists day to day, provided design guidance, and reviewed work through revisions to delivery.']
  ] },
  { company: ['上海键川居商务有限公司', 'Shanghai Jianchuanju Business Co., Ltd.'], role: 'UI Designer', dates: '2019.08 – 2021.06', points: [
    ['负责公司小程序及官网的 UI 设计与日常更新，完成页面布局、视觉设计及内容适配。', 'Designed and maintained the UI of the company’s Mini Program and website, handling layout, visual design and content adaptation.'],
    ['负责英国留学类微信公众号的图文设计，完成内容编排、配图及推送素材制作。', 'Designed posts for a WeChat Official Account about studying in the UK, including layout, images and publishing assets.']
  ] },
  { company: ['前海注艺文化影视有限公司', 'Qianhai Zhuyi Culture &amp; Film Co., Ltd.'], role: 'UI Designer', dates: '2018.07 – 2019.06', points: [
    ['负责公司官网的界面设计与日常更新。', 'Designed and maintained the company website’s interface.'],
    ['负责企业宣传及日常平面物料设计，完成版式编排与视觉延展。', 'Designed corporate promotional and everyday print materials, including layout and visual extensions.']
  ] }
];
const EDUCATION = { school: ['中北大学信息商务学院', 'Information and Business College, North University of China'], degree: ['本科', 'Bachelor’s degree'], dates: '2014 – 2018' };

const projects = [
  {
    slug: 'orbit',
    coverTitle: 'Tiffany',
    cover: 'assets/home-tiffany.webp',
    workCover: 'assets/work-tiffany.webp',
    workScrim: true,
    client: 'Tiffany',
    category: ['CRM 会员小程序', 'CRM membership Mini Program'],
    tags: ['UX', 'UI', 'CRM'],
    skills: ['UI', 'UX'],
    homeTitle: ['从求婚开始的会员体验', 'A CRM Experience That Begins with a Proposal'],
    title: ['从心动到长久相伴', 'Beyond the Ring'],
    description: ['以求婚策划、精品店预约与购后纪念，连接珠宝消费前后的品牌服务。', 'Connecting proposal planning, boutique appointments and post-purchase memories.'],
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
    cover: 'assets/home-arcteryx.webp',
    workCover: 'assets/work-arcteryx.webp',
    client: "ARC'TERYX",
    category: ['CRM 会员小程序', 'CRM membership Mini Program'],
    tags: ['UI', 'SYSTEM', 'MINI PROGRAM'],
    skills: ['UI'],
    homeTitle: ['CRM小程序-始祖鸟会员中心重塑', 'CRM Mini Program — Arc’teryx Member Centre'],
    title: ['一个叫“山地课堂”的小程序装不下会员的全部', 'When a single-course Mini Program outgrows its members'],
    description: ['把中心从一门户外课换成会员本人，五个标签收拢成四个', 'Moving the centre from a single course to the member across four tabs'],
    image: 'assets/home-arcteryx.webp',
    role: 'UI Design Lead',
    year: '2024',
    body: 'Rebuilding the Arc’teryx member Mini Program from a course-centric app into a four-tab member centre.',
    coverPhoto: true,
    layout: 'arcteryx'
  },
  {
    slug: 'field',
    coverTitle: 'Salomon',
    cover: 'assets/home-salomon.webp',
    workCover: 'assets/work-salomon.webp',
    client: 'SALOMON',
    category: ['Campaign H5 · 创意视觉', 'Campaign H5 · Visual design'],
    tags: ['VISUAL', 'H5', 'SOCIAL'],
    skills: ['H5', 'Visual'],
    homeTitle: ['户外越野 Campaign H5', 'Trail Running Campaign H5'],
    title: ['户外越野 Campaign H5', 'Trail Running Campaign H5'],
    description: ['把山野速度感转译为移动端互动体验', 'Translating trail performance into an interactive mobile campaign'],
    image: 'assets/home-salomon.webp',
    role: 'Art direction, Campaign H5',
    year: '2024',
    body: 'Turning technical trail heritage into an expressive, high-tempo interactive mobile launch.',
    coverPhoto: true
  },
  {
    slug: 'nike',
    coverTitle: 'Nike',
    cover: 'assets/home-nike.webp',
    workCover: 'assets/work-nike.webp',
    client: 'NIKE',
    category: ['Social &amp; Campaign · 数字体验', 'Social &amp; Campaign · Digital experience'],
    tags: ['ART DIRECTION', 'VISUAL', 'H5'],
    skills: ['H5', 'Visual'],
    homeTitle: ['新品发售创意数字体验', 'Product Launch Digital Campaign'],
    title: ['新品发售创意数字体验', 'Product Launch Digital Campaign'],
    description: ['串联 App、Web 与小程序的整合视觉企划', 'Cohesive visual storytelling across App, Web and Mini Program'],
    image: 'assets/home-nike.webp',
    role: 'Senior UI Designer, Visual direction',
    year: '2023',
    body: 'Building a unified launch language across App, Web and WeChat Mini Program touchpoints.',
    coverPhoto: true
  }
];
const HOME_SECONDARY_SLUGS = ['arcteryx', 'nike', 'field'];
const WORK_SKILLS = ['all', 'UI', 'UX', 'H5', 'Visual'];
const main=document.querySelector('#main');
// Previous / next project links shown at the end of every project page (labels stay English, like the rest of the UI).
function renderProjectPager(slug){const i=projects.findIndex(p=>p.slug===slug);if(i<0)return'';const n=projects.length;const prev=projects[(i-1+n)%n],next=projects[(i+1)%n];const name=p=>p.coverTitle||p.client;return `<nav class="project-pager" aria-label="More projects"><a class="pager-link is-prev" href="#/work/${prev.slug}" aria-label="Previous project: ${name(prev)}"><span class="pager-arrow" aria-hidden="true">←</span>${name(prev)}</a><a class="pager-link is-next" href="#/work/${next.slug}" aria-label="Next project: ${name(next)}">${name(next)}<span class="pager-arrow" aria-hidden="true">→</span></a></nav>`;}
window.renderProjectPager=renderProjectPager;
const featured=(p)=>`<a class="featured-card" href="#/work/${p.slug}">${p.coverPhoto?`<div class="project-image"><img src="${p.image}" alt="${p.client} project visual"></div>`:`<div class="project-image line-art" data-art="${p.slug}"><img src="${p.image}" alt="${p.client} project visual"><canvas class="art-canvas" aria-hidden="true"></canvas></div>`}<div class="featured-copy"><div class="project-meta">${p.client} <i></i> ${tr(p.category)}</div><h3>${tr(p.title)}</h3><p>${tr(p.description)}</p><span class="text-link">Read the case study <span>→</span></span></div></a>`;
const projectTagsHTML = (project) => `
      <div class="work-card-tags" aria-label="${L('设计领域', 'Disciplines')}">
        ${(project.tags || []).map((tag) => `<span class="work-tag">${tag}</span>`).join('')}
      </div>`;
const homeCard = (project) => `
  <a class="home-card" href="#/work/${project.slug}">
    <div class="home-card-media">
      <img src="${project.cover}" alt="${project.coverTitle}" loading="lazy" decoding="async">
    </div>
    <div class="home-card-copy">
      <p class="home-card-brand">${project.coverTitle}</p>
      <div class="home-card-titles">
        <h3 class="home-card-title">${tr(project.homeTitle || project.title)}</h3>
        <p class="home-card-desc">${tr(project.description)}</p>${projectTagsHTML(project)}
      </div>
    </div>
  </a>`;
const home = () => {
  const hero = projects[0];
  const secondary = HOME_SECONDARY_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  return `<section class="home-hero">
    <div class="home-hero-inner">
      <div class="home-hero-left">
        <h1 class="home-hero-title">${L('Hi，我是刘靖<br>一名 <span class="home-hero-role">UI Design Lead</span>', 'Hi, I’m Fran Liu<br><span class="home-hero-role">UI Design Lead</span>')}</h1>
      </div>
      <div class="home-hero-right">
        <p class="home-hero-lead">${L('我有 8 年 UI 与视觉设计经验<br>服务过运动/高奢/珠宝<br>及腕表等领域的国际品牌，有 3 年团队管理经验', '8 years in UI &amp; visual design across sportswear, luxury, jewellery and watch brands, with 3 years leading design teams.')}</p>
        <div class="home-hero-meta">
          <p class="home-hero-sub">${L('专注于品牌数字体验与创意视觉设计<br>以品牌理念为出发点，将视觉创意融入数字产品<br>为国际品牌打造具有独特视觉语言的移动端体验、品牌小程序及 Campaign H5', 'Focused on brand digital experiences and creative visual direction — translating brand identity into mobile interfaces, Mini Programs and Campaign H5.')}</p>
          <div class="home-hero-clients">
            <p class="home-hero-clients-label">Selected clients</p>
            <p class="home-hero-clients-list">${CLIENTS.map((c) => `<span>${c}</span>`).join(L('、', ', '))}...</p>
          </div>
        </div>
        <a class="home-pill" href="#/about">A little more about me</a>
      </div>
    </div>
  </section>
  <section class="home-feature" id="selected-work" aria-labelledby="home-feature-title">
    <a class="home-feature-banner" href="#/work/${hero.slug}">
      <img class="home-feature-img" src="${hero.cover}" alt="${hero.coverTitle}" loading="eager" decoding="async">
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
  <section class="home-grid-section" aria-label="${L('更多作品', 'More selected works')}">
    <div class="home-grid">${secondary.map(homeCard).join('')}</div>
    <div class="home-more-wrap">
      <a class="home-pill" href="#/work">View more projects</a>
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
const workGridContent = (list) => list.length
  ? list.map(workCard).join('')
  : `<p class="work-empty" role="status">${L('没有符合当前筛选条件的项目，请切换筛选。', 'No matching projects. Try another filter.')}</p>`;
const workCard = (project) => `
  <a class="work-card" href="#/work/${project.slug}" data-brand="${project.coverTitle}">
    <div class="work-card-media"${project.workScrim ? ' data-scrim="true"' : ''}>
      <img src="${project.workCover || project.cover}" alt="${project.coverTitle}" loading="lazy" decoding="async">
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
const work = () => {
  const brands = workBrands();
  if (activeWorkBrand !== 'all' && !brands.includes(activeWorkBrand)) activeWorkBrand = 'all';
  if (!WORK_SKILLS.includes(activeWorkSkill)) activeWorkSkill = 'all';
  const filtered = filteredWorkProjects();
  return `<div class="work-page">
    <section class="work-catalog" aria-labelledby="work-heading">
      <h1 class="page-title" id="work-heading">Selected work</h1>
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
const about=()=>`<div class="page inner-page"><h1 class="page-title">A little about me.</h1><div class="about-layout"><div><h2>${L('刘靖', 'Fran Liu')}<span class="about-alt-name">${L('Fran Liu', '刘靖')}</span></h2><p class="about-role">UI Design Lead · ${L('上海', 'Shanghai')}</p></div><div>${PROFILE.map((t) => `<p>${tr(t)}</p>`).join('')}<a class="text-link" href="#/contact">Let’s work together <span>↗</span></a></div></div><section class="resume" aria-labelledby="resume-experience"><h2 class="resume-heading" id="resume-experience">Experience</h2><ol class="resume-list">${EXPERIENCE.map((job) => `<li class="resume-item"><p class="resume-dates">${job.dates}</p><div class="resume-body"><h3>${tr(job.company)}</h3><p class="resume-role">${job.role}</p><ul>${job.points.map((pt) => `<li>${tr(pt)}</li>`).join('')}</ul></div></li>`).join('')}</ol></section><section class="resume" aria-labelledby="resume-education"><h2 class="resume-heading" id="resume-education">Education</h2><ol class="resume-list"><li class="resume-item"><p class="resume-dates">${EDUCATION.dates}</p><div class="resume-body"><h3>${tr(EDUCATION.school)}</h3><p class="resume-role">${tr(EDUCATION.degree)}</p></div></li></ol></section></div>`;
const contact=()=>`<div class="page inner-page"><h1 class="page-title">Let’s build something</h1><p class="page-lead">Have a project, an idea, or just want to say hello? I’d love to hear from you.</p><div class="contact-grid"><div class="contact-panel"><span class="eyebrow">EMAIL</span><div class="email-box"><strong>${EMAIL}</strong><button class="button primary" id="copy-email">Copy <span>▢</span></button></div><p class="contact-note">A little note can be the start of something good.</p><a class="button" href="mailto:${EMAIL}">Email me ↗</a></div><div class="contact-panel"><span class="eyebrow">OR SEND A MESSAGE</span><form id="contact-form"><label for="name">Name</label><input id="name" name="name" placeholder="Your name" required><label for="email">Email</label><input id="email" name="email" type="email" placeholder="you@company.com" required><label for="message">Message</label><textarea id="message" name="message" placeholder="Tell me a little about your idea" required></textarea><button class="button primary" type="submit">Write email <span>↗</span></button><p class="form-status" aria-live="polite"></p></form></div></div></div>`;
const chapters = [
  {id:'challenge',group:'THE PROBLEM',title:'The challenge',label:'THE CONTEXT',lead:'A good idea needs a clear problem to solve.',paragraphs:['The starting point was a familiar tension: people had more tools and more choices than ever, but finding a clear path through them still took too much effort. The experience needed to feel easier without hiding the complexity behind it.','We began by listening to the people who would use it, mapping their everyday routines, and identifying the moments where uncertainty slowed them down. The goal was to create a useful foundation rather than add another layer of noise.'],insight:{label:'THE OPPORTUNITY',title:'Make a complex journey feel clear, useful, and human.',body:'Align people around the problem before deciding what to build.'}},
  {id:'people',group:'THE PROBLEM',title:'Understanding the people',label:'RESEARCH',lead:'Start with the people, not the interface.',paragraphs:['We spoke with a small group of representative users and watched how they worked. Their individual needs were different, but a pattern emerged: everyone wanted to understand what mattered now and what to do next.','We turned those observations into a set of opportunity areas. They helped the team agree on priorities before moving into screens, components, or visual polish.']},
  {id:'direction',group:'KEY DECISIONS',title:'Finding a direction',label:'THE APPROACH',lead:'Make the important things feel obvious.',paragraphs:['The direction was built around three principles: give people a clear starting point, keep decisions understandable, and make the experience flexible enough to grow with them.','Instead of designing a collection of separate screens, we treated the product as a connected system. Every interaction had a role in helping people move forward with confidence.']},
  {id:'structure',group:'KEY DECISIONS',title:'01  Shape the structure',label:'DECISION 01 OF 04',lead:'A simple structure creates room for everything else.',paragraphs:['We organized the experience around the things people were trying to accomplish. Navigation, content and actions followed the same logic, making the product feel consistent from the first visit onward.','Early sketches let us test the structure quickly. We kept the parts that helped people orient themselves and removed anything that made the journey harder to explain.'],figure:{src:'assets/line-form.png',alt:'Original line illustration for the {client} demo case study',caption:'Exploring the system, one idea at a time · Demo illustration'}},
  {id:'system',group:'KEY DECISIONS',title:'02  Build a visual system',label:'DECISION 02 OF 04',lead:'One visual language, many thoughtful details.',paragraphs:['A small set of type, spacing, color and interaction rules gave the work a shared rhythm. The system was intentionally practical: expressive enough to feel distinct, and simple enough for a team to use every day.','Components were designed together with their states, so empty screens, loading moments and small transitions felt like part of the same experience.']},
  {id:'prototype',group:'KEY DECISIONS',title:'03  Make it tangible',label:'DECISION 03 OF 04',lead:'A prototype is a better conversation than a promise.',paragraphs:['We made an interactive prototype early and put it in front of people. Seeing the work in motion exposed questions that static layouts had left unanswered.','Each round brought the experience closer to the way people actually think and work. Small improvements to hierarchy, timing and feedback added up to a much calmer whole.'],comparison:{left:{label:'BEFORE',title:'A collection of disconnected ideas.',body:'Different paths, different rules, and no clear shared direction.'},right:{label:'THE APPROACH',title:'One connected experience.',body:'A flexible system that helps people understand where to go next.'}}},
  {id:'refine',group:'KEY DECISIONS',title:'04  Refine the details',label:'DECISION 04 OF 04',lead:'The details are where the idea becomes real.',paragraphs:['We worked through the less visible moments: what happens when a person changes their mind, encounters an empty state, or returns after time away. Those moments shaped the experience as much as the main flow.','The result is a foundation designed to evolve. It gives the team a common language while leaving space for new needs and unexpected ideas.'],figure:{src:'assets/line-field.png',alt:'Original line illustration for the {client} demo case study',caption:'Exploring the system, one idea at a time · Demo illustration'}},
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
function render(options){const keepPosition=Boolean(options&&options.keepPosition);const anchor=keepPosition?captureReadingAnchor():null;let path=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);let page=path[0]||'home';let project=projects.find(p=>p.slug===path[1]);if(!keepPosition){activeWorkBrand='all';activeWorkSkill='all';}main.innerHTML=page==='work'?(project?detail(project):work()):page==='about'?about():page==='contact'?contact():home();document.querySelectorAll('[data-route]').forEach(a=>{const on=a.dataset.route===page;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(project?`${tr(project.title).replace(/<[^>]+>/g,'')} — Fran`:page==='home'?'Fran — Selected Works':`${page[0].toUpperCase()+page.slice(1)} — Fran`);document.body.classList.toggle('is-case',Boolean(project));if(anchor){restoreReadingAnchor(anchor)}else{window.scrollTo({top:0,behavior:'instant'});document.querySelector('#header').classList.remove('compact');resetCaseHeader();}updateNavIndicator({routeChange:true});openingArtwork = main.querySelector('.hero-art');queueBirdParallax();wire();updateReading();}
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

function wire(){if(workFilterLiquid){workFilterLiquid.destroy();workFilterLiquid=null;}if(workBrandIndicator){workBrandIndicator.destroy();workBrandIndicator=null;}initArtwork();const workGrid=main.querySelector('#work-grid');if(workGrid){const brandTrack=main.querySelector('#work-filter-track');const brandIndicator=brandTrack?.querySelector('.work-brand-indicator');const brandButtons=[...main.querySelectorAll('[data-work-brand]')];const skillTrack=main.querySelector('#work-skill-track');const skillButtons=[...main.querySelectorAll('[data-work-skill]')];if(brandTrack&&brandIndicator){workBrandIndicator=attachLiquidRailIndicator(brandTrack,brandIndicator,brandButtons);}if(skillTrack&&typeof attachLiquidTabs==='function'){workFilterLiquid=attachLiquidTabs(skillTrack,{itemSelector:'[data-work-skill]',drawSlots:true,activeClass:'is-active'});}const refreshWorkGrid=()=>{workGrid.innerHTML=workGridContent(filteredWorkProjects());workGrid.classList.remove('is-switching');void workGrid.offsetWidth;workGrid.classList.add('is-switching');};brandButtons.forEach(btn=>btn.addEventListener('click',()=>{const chosen=btn.dataset.workBrand;activeWorkBrand=chosen===activeWorkBrand&&chosen!=='all'?'all':chosen;let activeBtn=null;brandButtons.forEach(b=>{const on=b.dataset.workBrand===activeWorkBrand;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));if(on)activeBtn=b;});if(workBrandIndicator&&activeBtn)workBrandIndicator.setActive(activeBtn,{animate:true});refreshWorkGrid();}));skillButtons.forEach(btn=>btn.addEventListener('click',()=>{const chosen=btn.dataset.workSkill;activeWorkSkill=chosen===activeWorkSkill&&chosen!=='all'?'all':chosen;let activeBtn=null;skillButtons.forEach(b=>{const on=b.dataset.workSkill===activeWorkSkill;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));if(on)activeBtn=b;});if(workFilterLiquid&&activeBtn)workFilterLiquid.setActive(activeBtn,{animate:true});refreshWorkGrid();}));}document.querySelectorAll('[data-case-target]').forEach(button=>button.addEventListener('click',()=>{suppressNavToggleUntil=performance.now()+1100;const prev=main.querySelector('[data-case-target].active');if(prev&&prev!==button){prev.classList.remove('active');prev.removeAttribute('aria-current');}button.classList.add('active');button.setAttribute('aria-current','location');keepChapterTabVisible(button);document.getElementById('case-'+button.dataset.caseTarget)?.scrollIntoView({block:'start'})}));document.querySelectorAll('.line-art').forEach(card=>{card.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();card.style.setProperty('--move-x',((e.clientX-r.left)/r.width-.5)*12+'px');card.style.setProperty('--move-y',((e.clientY-r.top)/r.height-.5)*10+'px')});card.addEventListener('pointerleave',()=>{card.style.setProperty('--move-x','0px');card.style.setProperty('--move-y','0px')})});let scrollWork=document.querySelector('[data-scroll-work]');if(scrollWork)scrollWork.addEventListener('click',e=>{e.preventDefault();document.querySelector('#selected-work').scrollIntoView({behavior:'smooth'})});let copy=document.querySelector('#copy-email');if(copy)copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(EMAIL);copy.innerHTML='Copied ✓';setTimeout(()=>copy.innerHTML='Copy <span>▢</span>',2000)}catch{copy.textContent=EMAIL}});let form=document.querySelector('#contact-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);const subject=encodeURIComponent(`Portfolio inquiry from ${d.get('name')}`);const body=encodeURIComponent(`${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`);location.href=`mailto:${EMAIL}?subject=${subject}&body=${body}`;form.querySelector('.form-status').textContent='Your email app will open with your message ready to send.'})}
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
