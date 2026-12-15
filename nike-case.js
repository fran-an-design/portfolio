(function (global) {
  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);

  function nikeImg(name, w, h, alt, eager) {
    const sm = `assets/nike/${name}-sm.webp?v=1`;
    const full = `assets/nike/${name}.webp?v=1`;
    const esc = String(alt || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    return `<img src="${full}" srcset="${sm} 1200w, ${full} ${w}w" sizes="(max-width: 640px) 380px, (max-width: 1120px) 92vw, 1200px" alt="${esc}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
  }

  function renderNikeCase() {
    return `<div class="page inner-page case-page case-nike">
      <a class="back-link" href="#/work">${L('← &nbsp; 全部作品', '← &nbsp; All work')}</a>

      <div class="case-top nike-top">
        <div>
          <h1>${L('NIKE 数字互动体验精选', 'NIKE Selected Digital Interactive Experiences')}</h1>
          <div class="orbit-top-prose nike-top-prose">
            <p class="orbit-body">${L('长期参与 NIKE 中国数字营销与会员运营项目，围绕重点赛事、品类导购与 APP 内容专题，持续负责移动端互动与视觉设计。', 'Involved long-term in NIKE China’s digital marketing and member operation projects—spanning key tournaments, category shopping guides and App content features—continuously responsible for mobile interaction and visual design.')}</p>
            <p class="orbit-body">${L('以下选取 CHBL、星推官与 BTS 儿童装备速配助手作为代表案例，分别覆盖赛事互动游戏、人物穿搭专题与亲子双人选品互动，呈现不同业务场景下的视觉语言与互动机制设计。', 'Selected below are three representative projects—CHBL, Star Ambassadors and the BTS Kids’ Gear Matcher—covering tournament mini-games, styling features and two-player parent-child product matching, showcasing visual language and interaction mechanics across distinct business scenarios.')}</p>
          </div>
        </div>
        <div class="case-details nike-meta">
          <div><span lang="en">PROJECT</span>NIKE China · Selected Campaigns</div>
          <div><span lang="en">ROLE</span>Senior UI Designer</div>
          <div><span lang="en">SCOPE</span>Visual Direction · UI Design · Interactive Experience</div>
          <div><span lang="en">PLATFORM</span>NIKE App · WeChat Mini Program · H5</div>
        </div>
      </div>

      <div class="case-article nike-article">
        <div class="case-cover nike-cover">
          ${nikeImg('nike-cover', 2676, 1365, L('Nike 数字互动体验封面视觉', 'Nike digital interactive experiences cover visual'), true)}
        </div>

      <section class="nike-section" id="nike-chbl">
        <div class="nike-section-head">
          <h2>CHBL</h2>
          <p class="nike-section-copy">${L(
            '以「热血重燃，直达耐高主场」为主题，围绕赛事中心、耐高挑战、助威热区与球迷营地四大模块构建完整线上主场。<br>用户可追踪男女篮赛程、为心仪球队和球员助威投票，并在「耐高挑战」中通过 24 秒指尖篮球小游戏（将 G.T. CUT / JUMP / HUSTLE 三款战靴特性转化为狂欢模式 BUFF 与压哨机制）、篮球问答与识产品挑战赚取积分，<br>最终在球迷营地通过盲盒机积分抽奖、球迷活动与装备推荐承接后续互动与转化。',
            'Themed “Reignite the Passion, Straight to CHBL Home Court”, the experience builds a complete online home court around four modules: Game Centre, CHBL Challenge, Cheer Zone and Fan Camp.<br>Users can track boys’ and girls’ tournament schedules, vote to cheer for favourite teams and players, and earn points in CHBL Challenge through a 24-second fingertip basketball mini-game (translating G.T. CUT, JUMP and HUSTLE footwear traits into Frenzy Mode buffs and buzzer-beater mechanics), basketball trivia and product-spotting challenges—<br>before heading to Fan Camp for mystery-box point draws, fan events and gear recommendations that drive follow-on engagement and conversion.'
          )}</p>
        </div>

        <div class="nike-plates">
          <figure class="nike-plate">
            ${nikeImg('nike-chbl-1', 2676, 1620, L('CHBL 耐高主场首页与赛事视觉', 'CHBL Home Court home screen and tournament visuals'), false)}
          </figure>

          <figure class="nike-plate has-caption is-dark-band">
            ${nikeImg('nike-chbl-2', 2676, 1620, L('CHBL 立体篮球馆四大板块展示', 'CHBL 3D arena four core sections'), false)}
            <figcaption class="nike-plate-caption">${L(
              '首页直接是一座立体篮球馆，四个功能就在球场的不同位置里<br>抬头看吊顶大屏追赛程、进木地板球场做挑战、上观众席选主队敲加油棒助威，再去球迷营地用积分抽橙色鞋盒盲盒<br>顺着逛球馆的直觉，就能把四个板块全玩一遍',
              'The home screen opens straight into a 3D basketball arena, placing all four features in their natural spots around the venue:<br>look up at the centre-hung jumbotron to follow schedules, step onto the hardwood court for challenges, head into the stands to pick a home team and tap thundersticks, then visit Fan Camp to draw orange mystery shoeboxes with points.<br>Following the instinct of exploring an arena guides fans naturally through every module.'
            )}</figcaption>
          </figure>

          <figure class="nike-plate has-caption is-red-band">
            ${nikeImg('nike-chbl-3', 2676, 1620, L('CHBL 指尖篮球 24 秒投篮小游戏界面', 'CHBL 24-second shootout mini-game screens'), false)}
            <figcaption class="nike-plate-caption">${L(
              '用篮球 24 秒进攻倒计时，手指上滑就能连续投篮攒积分<br>倒数 8 秒进入狂欢模式，会随机触发战靴特性 BUFF 并切换更近的篮筐视角，配合连进 COMBO 拉满节奏感<br>最后 1 秒的压哨球还能大幅拉高整局得分，打完直接把积分带去助威或抽盲盒',
              'Built on basketball’s 24-second shot clock, players swipe up continuously to shoot and rack up points.<br>The final 8 seconds trigger Frenzy Mode with random shoe-trait buffs, a closer hoop camera angle and streak COMBO feedback that push the tempo.<br>A final-second buzzer-beater boosts the total score dramatically, sending points straight into team cheering or mystery-box draws.'
            )}</figcaption>
          </figure>
        </div>
      </section>

      <section class="nike-section" id="nike-star">
        <div class="nike-section-head">
          <h2>${L('星推官', 'Star Ambassadors')}</h2>
          <p class="nike-section-copy">${L(
            '「星推官」是 NIKE APP 内的周期性穿搭内容栏目，<br>每期邀请一位运动员或达人分享衣柜里的真实搭配。页面用三组故事化穿搭串联同款单品导购<br>并叠加了三层互动机制：<br>点赞分享降低日常参与门槛，小红书 #星推官 征集把站外 UGC 引入站内，<br>「星问答」用下期嘉宾语音预告和点赞提问把流量接力到下一期<br>再配合每日点赞/提问赢取优惠券与同款单品的抽奖激励。',
            'Star Ambassadors is a recurring styling series inside the NIKE App, inviting an athlete or creator each issue to share real outfits from their wardrobe.<br>Three story-led lookbooks connect directly to shoppable featured pieces and layer three interaction mechanics:<br>liking and sharing lower the barrier to everyday participation, a Xiaohongshu #StarAmbassadors callout brings off-platform community UGC into the app,<br>and Star Q&amp;A uses voice teasers from the next guest plus upvoted fan questions to carry traffic into the following issue—<br>backed by daily like-and-ask lucky draws for coupons and featured pieces.'
          )}</p>
        </div>

        <div class="nike-plates">
          <figure class="nike-plate is-transparent">
            ${nikeImg('nike-star', 2676, 1749, L('Nike 星推官四屏错落展示', 'Nike Star Ambassadors staggered four-screen showcase'), false)}
          </figure>
        </div>
      </section>

      <section class="nike-section" id="nike-bts">
        <div class="nike-section-head">
          <h2>BTS</h2>
          <p class="nike-section-copy">${L(
            '面向 NIKE APP 与微信小程序的儿童装备速配助手，让家长和孩子一起挑出都喜欢的运动装备<br>交互分为「和孩子组队」和「我帮小朋友挑」两种模式<br>（覆盖跑步、篮球、经典、滑板、街舞等场景）<br>组队模式下，家长在粉色界面选完后，<br>画面会 180° 翻转递给对面的孩子在蓝紫界面作答确认<br>最后生成专属鞋款推荐，直接串联科技卖点、购买、亲子款、穿搭与线下活动。',
            'A kids’ gear-matching assistant for the NIKE App and WeChat Mini Program that helps parents and children pick sports gear they both love.<br>It offers two modes—“Team Up with Your Kid” and “Pick for My Kid” (covering Running, Basketball, Classics, Skateboarding and Street Dance).<br>In Team Mode, once the parent finishes choosing on the pink interface, the screen flips 180° to hand across to the child sitting opposite to answer and confirm on the blue-violet interface—<br>generating tailored footwear recommendations linked directly to tech highlights, purchase, parent-child matching styles, outfit ideas and offline events.'
          )}</p>
        </div>

        <div class="nike-plates">
          <figure class="nike-plate is-transparent">
            ${nikeImg('nike-bts-1', 2676, 1620, L('BTS 天生一队主视觉与移动端界面', 'BTS “Born a Team” key visual and mobile interfaces'), false)}
          </figure>
          <figure class="nike-plate">
            ${nikeImg('nike-bts-2', 2676, 1620, L('BTS 亲子组队选鞋四屏交互流程', 'BTS four-screen parent-child team shoe-matching interaction flow'), false)}
          </figure>
        </div>
      </section>

        ${typeof window.renderProjectPager === 'function' ? window.renderProjectPager('nike') : `<div class="orbit-end-nav"><a class="orbit-back" href="#/work">${L('← 返回全部作品', '← Back to all work')}</a></div>`}
      </div>
    </div>`;
  }

  global.renderNikeCase = renderNikeCase;
})(window);
