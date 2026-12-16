(function (global) {
  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);

  function hwImg(name, w, h, alt, eager) {
    const sm = `assets/harry-winston/${name}-sm.webp?v=1`;
    const full = `assets/harry-winston/${name}.webp?v=1`;
    const esc = String(alt || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    return `<img src="${full}" srcset="${sm} 1200w, ${full} ${w}w" sizes="(max-width: 640px) 380px, (max-width: 1120px) 92vw, 1200px" alt="${esc}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
  }

  function renderHarryWinstonCase() {
    return `<div class="page inner-page case-page case-nike case-hw">
      <a class="back-link" href="#/work">${L('← &nbsp; 全部作品', '← &nbsp; All work')}</a>

      <div class="case-top nike-top">
        <div>
          <h1>${L('HARRY WINSTON 官方精品小程序', 'HARRY WINSTON Official Boutique Mini Program')}</h1>
          <div class="orbit-top-prose nike-top-prose">
            <p class="orbit-body">${L(
              '作为顶奢高级珠宝与腕表品牌，海瑞温斯顿（Harry Winston）的核心成交高度依赖线下沙龙鉴赏与专属钻石顾问的一对一服务，而非纯线上电商下单。本项目跳出传统促销电商逻辑，在微信生态内构建集品牌叙事、全品类鉴赏、顾问建联与会员维护于一体的官方小程序，打通「线上种草探索 → 顾问沟通与到店预约 → 购后养护与长期留存」的完整 O2O 链路。',
              'As an ultra-luxury high jewellery and timepiece house, Harry Winston’s conversions rely on private salon viewings and one-to-one diamond advisor service rather than direct online checkout. Moving beyond promotional e-commerce patterns, this WeChat Mini Program brings brand storytelling, full-catalogue discovery, advisor outreach and client care together into an end-to-end O2O journey from online exploration to boutique appointments and post-purchase retention.'
            )}</p>
          </div>
        </div>
        <div class="case-details nike-meta">
          <div><span lang="en">PROJECT</span>Harry Winston China · Official Boutique Mini Program</div>
          <div><span lang="en">ROLE</span>UI Design Lead</div>
          <div><span lang="en">SCOPE</span>UI Design · Visual Direction · Design System</div>
          <div><span lang="en">PLATFORM</span>WeChat Mini Program</div>
        </div>
      </div>

      <div class="case-article nike-article">
        <div class="case-cover nike-cover">
          ${hwImg('hw-cover', 2676, 1365, L('HARRY WINSTON 官方精品小程序封面视觉', 'HARRY WINSTON Official Boutique Mini Program cover visual'), true)}
        </div>

        <section class="nike-section" id="hw-overview">
          <div class="nike-section-head">
            <p class="nike-section-copy hw-intro-copy">${L(
              '产品围绕「首页、作品、店铺、预约、我的」五大架构展开：首页首屏前置品牌大片与「查找品牌门店」「预约鉴赏」高意向入口，<br>并建立可灵活复用的节日活动企划规范（Campaign Guide）；<br>作品体系覆盖高级珠宝、婚嫁、珠宝与腕表四大品类，<br>结合多维筛选、明星同款、钻石 4C 与「温斯顿世界」中英双语工艺传承内容建立专业信任，<br>并在详情页将行动收束至「联系专属顾问」与「预约鉴赏」。在「我的」会员中心，<br>除心愿单（支持单品分享）、预约提醒与珠宝/腕表专业养护指南外，<br>还通过定制壁纸、红包封面、表情包与会员生日专属祝福卡等微信原生轻量资产，降低高奢互动门槛并维系日常触达。',
              'Structured around five core tabs (Home, Creations, Salons, Appointments, Profile), the home screen pairs high-jewellery campaigns with high-intent salon locator and viewing entries,<br>backed by a reusable seasonal Campaign Guide;<br>the catalogue spans High Jewellery, Bridal, Fine Jewellery and Timepieces,<br>combining multi-dimensional filtering, celebrity-worn stories, 4C diamond education and bilingual “World of Winston” heritage content to build craft trust,<br>while funnelling product detail actions to advisor contact and viewing bookings. Inside the member hub,<br>alongside wishlists with single-item sharing, appointment reminders and jewellery/timepiece care guides,<br>WeChat-native touchpoints — bespoke wallpapers, red-packet covers, stickers and personalised birthday cards — lower luxury interaction barriers and sustain everyday reach.'
            )}</p>
          </div>

          <div class="nike-plates">
            <figure class="nike-plate">
              ${hwImg('hw-plate-1', 2676, 1470, L('HARRY WINSTON 官方精品小程序首页与节日活动企划规范展示', 'HARRY WINSTON Mini Program home screen and Campaign Guide showcase'), false)}
            </figure>
            <figure class="nike-plate">
              ${hwImg('hw-plate-2', 2676, 1470, L('HARRY WINSTON 高级珠宝、婚嫁与腕表全品类鉴赏与筛选界面', 'HARRY WINSTON High Jewellery, Bridal and Timepieces catalogue and filtering screens'), false)}
            </figure>
            <figure class="nike-plate">
              ${hwImg('hw-plate-3', 2676, 1470, L('HARRY WINSTON 作品详情页、钻石 4C 与温斯顿世界工艺传承', 'HARRY WINSTON creation details, 4C diamond education and World of Winston heritage'), false)}
            </figure>
            <figure class="nike-plate">
              ${hwImg('hw-plate-4', 2676, 1470, L('HARRY WINSTON 品牌沙龙门店查询与一对一鉴赏预约流程', 'HARRY WINSTON salon locator and private viewing appointment flow'), false)}
            </figure>
            <figure class="nike-plate">
              ${hwImg('hw-plate-5', 2676, 1470, L('HARRY WINSTON 会员中心、心愿单、养护指南与微信原生定制资产', 'HARRY WINSTON member hub, wishlists, care guides and WeChat-native bespoke assets'), false)}
            </figure>
          </div>
        </section>

        ${typeof window.renderProjectPager === 'function' ? window.renderProjectPager('harry-winston') : `<div class="orbit-end-nav"><a class="orbit-back" href="#/work">${L('← 返回全部作品', '← Back to all work')}</a></div>`}
      </div>
    </div>`;
  }

  global.renderHarryWinstonCase = renderHarryWinstonCase;
})(window);
