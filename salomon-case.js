(function (global) {
  const L = (zh, en) => (String(document.documentElement.lang || '').toLowerCase().startsWith('en') ? en : zh);

  function salomonImg(name, w, h, alt, opts) {
    const o = opts || {};
    const sm = `assets/salomon/${name}-sm.webp?v=2`;
    const full = `assets/salomon/${name}.webp?v=2`;
    const esc = String(alt || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const eager = Boolean(o.eager);
    return `<img src="${full}" srcset="${sm} 1200w, ${full} ${w}w" sizes="(max-width: 640px) 380px, (max-width: 1120px) 92vw, 1200px" alt="${esc}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
  }

  function renderSalomonCase() {
    return `<div class="page inner-page case-page case-nike case-salomon">
      <a class="back-link" href="#/work">${L('← &nbsp; 全部作品', '← &nbsp; All work')}</a>

      <div class="case-top nike-top">
        <div>
          <h1>${L('SALOMON 品牌视觉与互动体验', 'SALOMON Visual &amp; Interactive Experience')}</h1>
          <div class="orbit-top-prose nike-top-prose">
            <p class="orbit-body">${L(
              '长期参与 SALOMON 中国数字营销与会员体验项目，围绕品牌企划、会员嘉年华与移动端互动体验，持续负责视觉方向与界面设计。以下选取「ROAD TO THE FUTURE 未来之路」、「S/PLUS 新版会员周」与「S/PLUS 会员嘉年华 · 越野大富翁」作为代表案例，呈现不同业务场景下的视觉语言与互动机制设计。',
              'Long-term involvement in SALOMON China’s digital marketing and member experience projects, leading visual direction and interface design across brand initiatives, member carnivals and mobile interactive experiences. Featured below are three representative projects — ROAD TO THE FUTURE, S/PLUS Member Week 2.0 and S/PLUS Member Carnival · Trail Monopoly — showcasing distinct visual languages and interaction mechanics across business scenarios.'
            )}</p>
          </div>
        </div>
        <div class="case-details nike-meta">
          <div><span lang="en">PROJECT</span>SALOMON China · Selected Works</div>
          <div><span lang="en">ROLE</span>UI Design Lead</div>
          <div><span lang="en">SCOPE</span>Visual Direction · UI Design · AI &amp; Interactive</div>
          <div><span lang="en">PLATFORM</span>WeChat Mini Program</div>
        </div>
      </div>

      <div class="case-article nike-article">
        <div class="case-cover nike-cover">
          ${salomonImg('salomon-cover', 2676, 1365, L('SALOMON 品牌视觉与互动体验封面视觉', 'SALOMON visual and interactive experience cover visual'), { eager: true })}
        </div>

        <section class="nike-section" id="salomon-rtf">
          <div class="nike-section-head">
            <h2>${L('ROAD TO THE FUTURE 未来之路', 'ROAD TO THE FUTURE')}</h2>
            <p class="nike-section-copy">${L(
              'SALOMON 2026「ROAD TO THE FUTURE」企划以「存档未来」为主题，<br>携手嘉宾设计师 UMA WANG 与 8 位中国新锐设计师，围绕 XT-RIDGE 与 ACS PRO 两双经典鞋款展开改制共创，<br>分「预热」与「投票」两阶段推进。预热期通过视频进场、背景弧线固定与图文速率视差、标题吸顶缩放等滚动交互，<br>呈现鞋款档案与设计师阵容并承接投票倒计时订阅；<br>投票期串联作品展示、评审团、排行榜、好友助力与扫码获票、线下预约及中奖积分，<br>最终票选优胜设计师以客座设计师身份量产获奖鞋款。',
              'Themed “Archiving the Future”, SALOMON’s 2026 ROAD TO THE FUTURE project brings together guest designer UMA WANG<br>and eight emerging Chinese designers to reimagine two classic silhouettes — XT-RIDGE and ACS PRO — across a Teaser phase and a Voting phase.<br>The teaser pairs an intro video, fixed background arc geometry, text-to-image scroll parallax and sticky-scaling headers<br>to present footwear archives, designer line-ups and voting countdown reminders;<br>the voting phase connects design showcases, the jury panel, rankings, friend-boost and QR scan voting, offline bookings and winning point rewards —<br>selecting the champion to produce their winning shoe as a SALOMON guest designer.'
            )}</p>
          </div>

          <div class="nike-plates">
            <figure class="nike-plate">
              ${salomonImg('salomon-rtf-1', 2676, 1470, L('ROAD TO THE FUTURE 未来之路主视觉与四屏界面展示', 'ROAD TO THE FUTURE key visual and four-screen interface showcase'))}
            </figure>

            <figure class="nike-plate is-transparent">
              ${salomonImg('salomon-rtf-2', 2676, 1776, L('ROAD TO THE FUTURE 鞋款档案、设计师阵容与互动投票界面', 'ROAD TO THE FUTURE footwear archive, designer line-up and voting screens'))}
            </figure>

            <figure class="nike-plate">
              ${salomonImg('salomon-rtf-3', 2676, 1776, L('ROAD TO THE FUTURE UMA WANG 嘉宾设计师专页视觉', 'ROAD TO THE FUTURE guest designer UMA WANG feature visual'))}
            </figure>
          </div>
        </section>

        <section class="nike-section" id="salomon-week">
          <div class="nike-section-head">
            <h2>${L('S/PLUS 新版会员周', 'S/PLUS Member Week 2.0')}</h2>
            <p class="nike-section-copy">${L(
              '面向 SALOMON S/PLUS 会员周 2.0 打造的月度集卡互动体验，<br>围绕 54 张定制户外扑克牌构建任务、收藏与社交链路。<br>用户通过签到、浏览、邀友与步数任务集卡，<br>在「山友大厅」使用 AI 基于品牌吉祥物「萨蒙蒙」及鞋款配色生成的自选头像并完成换卡，<br>最终凑齐指定牌型参与抽奖，串联尖货发售与会员限时福利。',
              'A monthly card-collecting experience for SALOMON S/PLUS Member Week 2.0,<br>built around 54 custom outdoor playing cards across task, collection and social flows.<br>Members earn cards through check-in, browsing, referral and step tasks,<br>select from AI-generated avatars of brand mascot Samengmeng styled after Salomon shoe colourways to trade in the Trail Hall,<br>and collect matching hands to enter prize draws connected with product drops and limited-time member perks.'
            )}</p>
          </div>

          <div class="nike-plates">
            <figure class="nike-plate">
              ${salomonImg('salomon-week-1', 2676, 1470, L('S/PLUS 新版会员周定制户外扑克牌集卡视觉', 'S/PLUS Member Week 2.0 custom outdoor playing card collection visual'))}
            </figure>
            <figure class="nike-plate">
              ${salomonImg('salomon-week-2', 2676, 1470, L('S/PLUS 新版会员周任务、卡册与抽奖核心界面', 'S/PLUS Member Week 2.0 tasks, card album and prize draw interfaces'))}
            </figure>
            <figure class="nike-plate">
              ${salomonImg('salomon-week-3', 2676, 1470, L('S/PLUS 新版会员周山友大厅换卡与社交互动', 'S/PLUS Member Week 2.0 Trail Hall card trading and social flow'))}
            </figure>
            <figure class="nike-plate is-light-plate">
              ${salomonImg('salomon-week-4', 2676, 1470, L('S/PLUS 新版会员周 AI 生成萨蒙蒙鞋款配色头像体系', 'S/PLUS Member Week 2.0 AI-generated Samengmeng shoe colourway avatars'))}
            </figure>
          </div>
        </section>

        <section class="nike-section" id="salomon-monopoly">
          <div class="nike-section-head">
            <h2>${L('S/PLUS 会员嘉年华 · 越野大富翁', 'S/PLUS Member Carnival · Trail Monopoly')}</h2>
            <p class="nike-section-copy">${L(
              '面向 SALOMON S/PLUS 会员嘉年华打造的微信小程序互动体验，<br>借助 AI 生成 3D 立体山野地图与微缩地形视觉，<br>以「野境探秘」立体地图与底部六边形轮盘串联六大会场板块。<br>核心玩法「越野大富翁」将全球六座真实越野赛道<br>（中国金山岭长城、日本神户、澳大利亚海岸攀登、美国断箭、西班牙塞加马-艾斯科里、瑞士齐纳尔峰）转译为 3D 地形浮岛，<br>支持最多 4 人组队 PK 与单人模式，结合步数/积分换骰子、红牛铃随机事件、CP 点策略道具（双倍、后退、回到原点）与赛事播报时间轴，<br>承接品牌盲盒、优惠券、线下赛事折扣与积分权益转化。',
              'A WeChat Mini Program experience for the SALOMON S/PLUS Member Carnival,<br>using AI-generated 3D alpine terrain maps and miniature topography<br>to connect six carnival zones via a “Wilderness Quest” 3D map and bottom hexagonal wheel.<br>Its core game, Trail Monopoly, transforms six real-world global trail races<br>(Jinshanling Great Wall, Kobe, Coastal Ascent, Broken Arrow, Zegama-Aizkorri and Sierre-Zinal) into floating 3D terrain islands,<br>supporting up to 4-player team PK and solo play with step/point dice exchanges, cowbell events, CP strategy cards and a live race feed<br>to drive blind-box rewards, vouchers, trail race discounts and points conversion.'
            )}</p>
          </div>

          <div class="nike-plates">
            <figure class="nike-plate is-transparent">
              ${salomonImg('salomon-monopoly-1', 2676, 1575, L('S/PLUS 会员嘉年华野境探秘 3D 立体山野地图与六边形轮盘主会场', 'S/PLUS Member Carnival 3D alpine terrain map and hexagonal wheel main hub'))}
            </figure>

            <figure class="nike-plate">
              ${salomonImg('salomon-monopoly-2', 2676, 1470, L('越野大富翁全球六座赛道 3D 地形浮岛与组队 PK 玩法界面', 'Trail Monopoly six global trail 3D floating islands and team PK screens'))}
            </figure>
          </div>
        </section>

        ${typeof window.renderProjectPager === 'function' ? window.renderProjectPager('salomon') : `<div class="orbit-end-nav"><a class="orbit-back" href="#/work">${L('← 返回全部作品', '← Back to all work')}</a></div>`}
      </div>
    </div>`;
  }

  global.renderSalomonCase = renderSalomonCase;
})(window);
