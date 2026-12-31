/* ===== 三国放置：群雄闯关 — 视觉与矢量插画模块 (art.js) ===== */
(function(){
'use strict';

const RASTER_HEROES = new Set([
  'liubei','sunquan','caocao','xiahoudun','jiangwei','zhangliao',
  'weiyan','ganning','taishici','huangzhong','zhaoyun','sunce',
  'xuchu','dianwei','machao','guanyu','zhangfei','lvbu',
  'luxun','zhouyu','simayi','pangtong','guojia','zhuge'
]);

const FACTION_META = {
  '蜀': { cls: 'f-shu', bg: 'url(#g-shu)', col: '#2e9e4f' },
  '魏': { cls: 'f-wei', bg: 'url(#g-wei)', col: '#3a5d8c' },
  '吴': { cls: 'f-wu',  bg: 'url(#g-wu)',  col: '#2a7ea8' },
  '群': { cls: 'f-qun', bg: 'url(#g-qun)', col: '#b84327' }
};

// 全局共享渐变/滤镜，启动时只注入一次，避免内联 SVG id 重复冲突
function ensureSvgDefs(){
  if(document.getElementById('sgDefs')) return;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none';
  wrap.setAttribute('aria-hidden','true');
  wrap.innerHTML = `<svg id="sgDefs" xmlns="http://www.w3.org/2000/svg"><defs>
    <radialGradient id="g-shu" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#6cc293"/><stop offset="65%" stop-color="#2e7f5a"/><stop offset="100%" stop-color="#194a36"/></radialGradient>
    <radialGradient id="g-wei" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#587ca0"/><stop offset="65%" stop-color="#2c435c"/><stop offset="100%" stop-color="#162333"/></radialGradient>
    <radialGradient id="g-wu" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#5ab4c9"/><stop offset="65%" stop-color="#286c8c"/><stop offset="100%" stop-color="#143a4f"/></radialGradient>
    <radialGradient id="g-qun" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#f0923b"/><stop offset="60%" stop-color="#a8321e"/><stop offset="100%" stop-color="#3f0f0a"/></radialGradient>
    <radialGradient id="g-enemy" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#9e3326"/><stop offset="65%" stop-color="#4e1513"/><stop offset="100%" stop-color="#200808"/></radialGradient>
    <radialGradient id="g-demon" cx="50%" cy="42%" r="65%"><stop offset="0%" stop-color="#d64a22"/><stop offset="48%" stop-color="#5e162e"/><stop offset="100%" stop-color="#1b0714"/></radialGradient>
    <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff0a6"/><stop offset="40%" stop-color="#e5b13a"/><stop offset="100%" stop-color="#966111"/></linearGradient>
    <linearGradient id="g-gold-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#8c5812"/><stop offset="45%" stop-color="#ffe88a"/><stop offset="100%" stop-color="#a96e14"/></linearGradient>
    <linearGradient id="g-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f5fbff"/><stop offset="45%" stop-color="#a8b8c9"/><stop offset="100%" stop-color="#4b5868"/></linearGradient>
    <linearGradient id="g-blade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#bfd0df"/><stop offset="100%" stop-color="#516173"/></linearGradient>
    <linearGradient id="g-iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#757d8a"/><stop offset="50%" stop-color="#3c414d"/><stop offset="100%" stop-color="#1d2028"/></linearGradient>
    <linearGradient id="g-jade" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ae09e"/><stop offset="50%" stop-color="#288d59"/><stop offset="100%" stop-color="#12472e"/></linearGradient>
    <linearGradient id="g-crimson" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f05a42"/><stop offset="50%" stop-color="#b8291d"/><stop offset="100%" stop-color="#5f100b"/></linearGradient>
    <linearGradient id="g-blue-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5fb8d9"/><stop offset="55%" stop-color="#26648b"/><stop offset="100%" stop-color="#12314a"/></linearGradient>
    <linearGradient id="g-dark-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#465872"/><stop offset="55%" stop-color="#232f42"/><stop offset="100%" stop-color="#0f1520"/></linearGradient>
    <linearGradient id="g-white-robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fafcf8"/><stop offset="60%" stop-color="#cddde0"/><stop offset="100%" stop-color="#85a6ac"/></linearGradient>
    <linearGradient id="g-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe2c2"/><stop offset="100%" stop-color="#e5b084"/></linearGradient>
    <linearGradient id="g-skin-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d85b42"/><stop offset="100%" stop-color="#9e2a1b"/></linearGradient>
    <linearGradient id="g-skin-tan" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d79b6f"/><stop offset="100%" stop-color="#9e633c"/></linearGradient>
    <linearGradient id="g-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c98b4a"/><stop offset="55%" stop-color="#8c5424"/><stop offset="100%" stop-color="#4e2b10"/></linearGradient>
    <linearGradient id="g-roof-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d84b34"/><stop offset="55%" stop-color="#9a2519"/><stop offset="100%" stop-color="#5a130b"/></linearGradient>
    <linearGradient id="g-roof-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#548c8a"/><stop offset="60%" stop-color="#2c595b"/><stop offset="100%" stop-color="#183236"/></linearGradient>
    <linearGradient id="g-roof-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7ca59"/><stop offset="60%" stop-color="#c07f1a"/><stop offset="100%" stop-color="#6f4408"/></linearGradient>
    <linearGradient id="g-fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#c81e0e"/><stop offset="45%" stop-color="#ff7a18"/><stop offset="85%" stop-color="#ffe56e"/><stop offset="100%" stop-color="#ffffff"/></linearGradient>
    <linearGradient id="g-cyan" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d9ffff"/><stop offset="50%" stop-color="#56c7e8"/><stop offset="100%" stop-color="#1b6f94"/></linearGradient>
    <linearGradient id="g-purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c79bff"/><stop offset="50%" stop-color="#7c3fd1"/><stop offset="100%" stop-color="#351661"/></linearGradient>
    <linearGradient id="g-water" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#72ced1"/><stop offset="50%" stop-color="#358d9f"/><stop offset="100%" stop-color="#1c566b"/></linearGradient>
    <linearGradient id="g-field" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f5d15f"/><stop offset="55%" stop-color="#c9932c"/><stop offset="100%" stop-color="#7c5312"/></linearGradient>
    <linearGradient id="g-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#72aa57"/><stop offset="50%" stop-color="#45783a"/><stop offset="100%" stop-color="#274723"/></linearGradient>
    <linearGradient id="g-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b7b3a8"/><stop offset="55%" stop-color="#7e796e"/><stop offset="100%" stop-color="#4e4940"/></linearGradient>
    <linearGradient id="g-sky-plains" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b2c3a"/><stop offset="40%" stop-color="#b66335"/><stop offset="76%" stop-color="#f3b868"/><stop offset="100%" stop-color="#ffe49c"/></linearGradient>
    <linearGradient id="g-sky-fire" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#160f1d"/><stop offset="45%" stop-color="#5c1a16"/><stop offset="78%" stop-color="#c94b1c"/><stop offset="100%" stop-color="#ff9d3b"/></linearGradient>
    <linearGradient id="g-sky-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#234857"/><stop offset="45%" stop-color="#5d9498"/><stop offset="80%" stop-color="#bdd4c8"/><stop offset="100%" stop-color="#e4efe5"/></linearGradient>
    <linearGradient id="g-sky-palace" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1c1933"/><stop offset="42%" stop-color="#4a2b3f"/><stop offset="76%" stop-color="#a8553b"/><stop offset="100%" stop-color="#eb9f5c"/></linearGradient>
    <linearGradient id="g-horse-black" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4b4e5c"/><stop offset="50%" stop-color="#20222b"/><stop offset="100%" stop-color="#0d0e14"/></linearGradient>
    <linearGradient id="g-horse-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#dfe9f0"/><stop offset="100%" stop-color="#9fb4c4"/></linearGradient>
    <linearGradient id="g-horse-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f2c06b"/><stop offset="52%" stop-color="#c47a2e"/><stop offset="100%" stop-color="#6e3911"/></linearGradient>
    <linearGradient id="g-horse-cyan" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#6ac4d9"/><stop offset="52%" stop-color="#2b6b88"/><stop offset="100%" stop-color="#123045"/></linearGradient>
  </defs></svg>`;
  document.body.insertBefore(wrap, document.body.firstChild);
}

// 通用云纹背景层（用于矢量头像）
function cloudBg(grad){
  return `<rect width="100" height="100" fill="url(#${grad})"/>
  <g fill="#ffffff" opacity="0.16">
    <path d="M-4 32c8-6 18-3 22 4 6-3 14 1 14 8H-4z"/>
    <path d="M68 20c5-5 15-4 19 2 6-2 13 2 15 8H62c0-4 2-8 6-10z"/>
    <circle cx="22" cy="18" r="1.4"/><circle cx="78" cy="40" r="1.2"/><circle cx="64" cy="14" r="1"/>
  </g>
  <g fill="none" stroke="#ffeab0" stroke-width="1.2" opacity="0.22">
    <path d="M6 52c8-5 14 3 22-2"/>
    <path d="M72 48c7-4 13 3 22-2"/>
  </g>`;
}

// 10 位矢量角色半身像（与 AI 原画同画风：粗墨线、暖赛璐璐阴影、云纹阵营背景、高辨识特征）
function charVectorSVG(id){
  const ink = '#24150e';
  const bodies = {
    // 关羽：枣红脸、丹凤眼、长美髯、绿头巾、绿袍鎏金龙肩甲
    guanyu: `${cloudBg('g-shu')}
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L18 74 Q32 64 50 66 Q68 64 82 74 L88 100 Z" fill="url(#g-jade)"/>
        <path d="M14 78 Q22 65 34 72 L30 88 L12 90 Z" fill="url(#g-gold)"/>
        <path d="M86 78 Q78 65 66 72 L70 88 L88 90 Z" fill="url(#g-gold)"/>
        <path d="M36 68 L50 84 L64 68 L58 65 L50 74 L42 65 Z" fill="#fff3d6"/>
        <path d="M39 73 L50 96 L61 73" fill="none" stroke="#e8b849" stroke-width="2.4"/>
        <rect x="43" y="57" width="14" height="12" rx="4" fill="url(#g-skin-red)"/>
        <path d="M31 36 C30 22 70 22 69 36 L67 52 C65 61 58 65 50 65 C42 65 35 61 33 52 Z" fill="url(#g-skin-red)"/>
        <path d="M27 34 C28 18 72 18 73 34 L71 39 Q50 30 29 39 Z" fill="url(#g-jade)"/>
        <path d="M29 32 Q50 23 71 32" fill="none" stroke="#85e8ae" stroke-width="1.8" opacity=".6"/>
        <path d="M68 29 Q78 26 84 36 Q78 40 70 35 Z" fill="url(#g-jade)"/>
        <path d="M46 21 L50 15 L54 21 Z" fill="url(#g-gold)"/>
        <circle cx="50" cy="24" r="3" fill="url(#g-gold)"/>
        <path d="M34 40 Q41 36 46 41" fill="none" stroke="#1b1210" stroke-width="2.8"/>
        <path d="M66 40 Q59 36 54 41" fill="none" stroke="#1b1210" stroke-width="2.8"/>
        <path d="M36 44 Q42 42 46 45 Q41 47 36 44 Z" fill="#fffdf7"/>
        <path d="M64 44 Q58 42 54 45 Q59 47 64 44 Z" fill="#fffdf7"/>
        <circle cx="41.5" cy="44.5" r="1.8" fill="#1e110c"/><circle cx="58.5" cy="44.5" r="1.8" fill="#1e110c"/>
        <path d="M48 48 L50 53 L52 48" fill="none" stroke="#6c1c12" stroke-width="1.5"/>
        <path d="M37 54 Q43 51 50 55 Q57 51 63 54 Q57 59 50 57 Q43 59 37 54 Z" fill="#1f1614"/>
        <path d="M39 56 Q38 82 50 96 Q62 82 61 56 Q55 64 50 64 Q45 64 39 56 Z" fill="#1d1412"/>
        <path d="M46 66 Q45 80 48 91 M54 66 Q55 80 52 91" fill="none" stroke="#473832" stroke-width="1.2"/>
        <path d="M29 44 C26 44 26 50 30 51" fill="url(#g-skin-red)"/>
        <path d="M71 44 C74 44 74 50 70 51" fill="url(#g-skin-red)"/>
      </g>`,

    // 张飞：豹头环眼、燕颔虎须、古铜脸、豪迈怒笑、黑铁翠绿战甲红巾
    zhangfei: `${cloudBg('g-shu')}
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <path d="M8 100 L14 71 Q32 62 50 65 Q68 62 86 71 L92 100 Z" fill="url(#g-iron)"/>
        <path d="M12 75 Q24 61 36 72 L31 87 L10 89 Z" fill="#2c333f"/>
        <path d="M88 75 Q76 61 64 72 L69 87 L90 89 Z" fill="#2c333f"/>
        <path d="M16 74 Q24 67 31 73 M84 74 Q76 67 69 73" fill="none" stroke="url(#g-gold)" stroke-width="2"/>
        <path d="M29 66 Q50 78 71 66 L67 78 Q50 86 33 78 Z" fill="url(#g-crimson)"/>
        <path d="M22 36 C17 20 34 10 50 12 C66 10 83 20 78 36 L82 48 L70 46 L30 46 L18 48 Z" fill="#1d1715"/>
        <path d="M40 16 L46 6 L50 14 L55 5 L60 16 Z" fill="#1d1715"/>
        <path d="M31 35 C31 23 69 23 69 35 L68 54 C66 64 59 68 50 68 C41 68 34 64 32 54 Z" fill="url(#g-skin-tan)"/>
        <path d="M30 31 Q50 25 70 31 L71 36 Q50 30 29 36 Z" fill="url(#g-jade)"/>
        <circle cx="50" cy="30" r="3.4" fill="url(#g-gold)"/>
        <path d="M32 37 L45 43 L44 38 Z" fill="#1b1412"/>
        <path d="M68 37 L55 43 L56 38 Z" fill="#1b1412"/>
        <circle cx="41" cy="46" r="4.4" fill="#fffdf5"/><circle cx="59" cy="46" r="4.4" fill="#fffdf5"/>
        <circle cx="41.5" cy="46" r="2.1" fill="#1c110c"/><circle cx="58.5" cy="46" r="2.1" fill="#1c110c"/>
        <path d="M46 50 Q50 53 54 50" fill="none" stroke="#6c391d" stroke-width="1.6"/>
        <path d="M41 56 Q50 52 59 56 Q56 64 50 64 Q44 64 41 56 Z" fill="#631b16"/>
        <path d="M42 56 Q50 54 58 56 L57 59 Q50 57 43 59 Z" fill="#fffdf5"/>
        <path d="M29 50 Q23 58 28 70 L37 64 Q43 72 50 76 Q57 72 63 64 L72 70 Q77 58 71 50 L64 56 L61 60 L50 65 L39 60 L36 56 Z" fill="#1f1715"/>
        <path d="M35 55 Q27 52 22 57 Q30 57 38 58 Z" fill="#1f1715"/>
        <path d="M65 55 Q73 52 78 57 Q70 57 62 58 Z" fill="#1f1715"/>
        <path d="M31 44 C26 44 26 51 31 52" fill="url(#g-skin-tan)"/>
        <path d="M69 44 C74 44 74 51 69 52" fill="url(#g-skin-tan)"/>
      </g>`,

    // 吕布：紫金冠、双长雉鸡翎、黑红鎏金魔神甲、火焰赤铜背景
    lvbu: `${cloudBg('g-qun')}
      <g fill="none" stroke="#ffbd59" stroke-width="2.4" opacity=".6">
        <path d="M42 26 Q18 10 6 3"/>
        <path d="M58 26 Q82 10 94 3"/>
      </g>
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <path d="M38 22 Q16 5 4 2 Q18 14 35 26 Z" fill="url(#g-gold)"/>
        <path d="M62 22 Q84 5 96 2 Q82 14 65 26 Z" fill="url(#g-gold)"/>
        <path d="M34 19 Q18 9 7 4 M66 19 Q82 9 93 4" fill="none" stroke="#b8291d" stroke-width="1.6"/>
        <path d="M6 100 L14 70 Q32 62 50 64 Q68 62 86 70 L94 100 Z" fill="url(#g-iron)"/>
        <path d="M12 75 L4 66 L26 60 L34 78 L14 88 Z" fill="url(#g-crimson)"/>
        <path d="M88 75 L96 66 L74 60 L66 78 L86 88 Z" fill="url(#g-crimson)"/>
        <path d="M22 68 L30 74 M78 68 L70 74 M14 78 L26 80 M86 78 L74 80" stroke="url(#g-gold)" stroke-width="2"/>
        <path d="M38 66 L50 86 L62 66 L56 64 L50 74 L44 64 Z" fill="url(#g-crimson)"/>
        <path d="M38 78 L50 96 L62 78" fill="none" stroke="url(#g-gold)" stroke-width="2.6"/>
        <rect x="43" y="56" width="14" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M29 36 C25 22 40 20 50 20 C60 20 75 22 71 36 L67 52 C64 62 57 66 50 66 C43 66 36 62 33 52 Z" fill="url(#g-skin)"/>
        <path d="M30 28 C33 17 67 17 70 28 L69 36 L62 30 L57 38 L50 29 L43 38 L38 30 L31 36 Z" fill="#1e1518"/>
        <path d="M39 27 L42 15 L50 20 L58 15 L61 27 Z" fill="url(#g-gold)"/>
        <path d="M44 19 L50 11 L56 19 Z" fill="url(#g-purple)"/>
        <circle cx="50" cy="24" r="3" fill="#ff3c2a"/>
        <path d="M34 40 L46 43" fill="none" stroke="#1e1518" stroke-width="2.8"/>
        <path d="M66 40 L54 43" fill="none" stroke="#1e1518" stroke-width="2.8"/>
        <path d="M35 45 L45 45 Q41 49 35 45 Z" fill="#fffdf7"/>
        <path d="M65 45 L55 45 Q59 49 65 45 Z" fill="#fffdf7"/>
        <circle cx="41" cy="45.5" r="2" fill="#9c1810"/><circle cx="59" cy="45.5" r="2" fill="#9c1810"/>
        <path d="M48 49 L50 53 L52 49" fill="none" stroke="#9a6440" stroke-width="1.4"/>
        <path d="M44 58 Q50 60 57 56" fill="none" stroke="#6c2a1f" stroke-width="2"/>
        <path d="M30 44 C26 44 26 51 30 52" fill="url(#g-skin)"/>
        <path d="M70 44 C74 44 74 51 70 52" fill="url(#g-skin)"/>
      </g>`,

    // 典韦：光头怒目、古之恶来、粗犷凶悍、玄铁尖刺重肩甲
    dianwei: `${cloudBg('g-wei')}
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">
        <path d="M6 100 L14 68 Q32 59 50 62 Q68 59 86 68 L94 100 Z" fill="url(#g-iron)"/>
        <path d="M12 72 L4 58 L20 62 L32 76 L14 88 Z" fill="#2c323d"/>
        <path d="M88 72 L96 58 L80 62 L68 76 L86 88 Z" fill="#2c323d"/>
        <path d="M22 65 L24 56 L30 67 M78 65 L76 56 L70 67" fill="url(#g-steel)"/>
        <circle cx="22" cy="76" r="2.2" fill="url(#g-gold)"/><circle cx="78" cy="76" r="2.2" fill="url(#g-gold)"/>
        <path d="M36 68 L50 82 L64 68" fill="none" stroke="url(#g-gold)" stroke-width="2.5"/>
        <rect x="40" y="56" width="20" height="14" rx="4" fill="url(#g-skin-tan)"/>
        <path d="M30 41 C28 19 72 19 70 41 L68 56 C66 64 58 67 50 67 C42 67 34 64 32 56 Z" fill="url(#g-skin-tan)"/>
        <path d="M41 26 Q50 22 59 26" fill="none" stroke="#fff3d6" stroke-width="2" opacity=".4"/>
        <path d="M33 34 L38 40 M67 34 L62 40" stroke="#7d4a2c" stroke-width="1.4"/>
        <path d="M33 38 L46 44" stroke="#1b1412" stroke-width="3.6"/>
        <path d="M67 38 L54 44" stroke="#1b1412" stroke-width="3.6"/>
        <path d="M36 45 L45 46 Q41 50 36 45 Z" fill="#fffdf5"/>
        <path d="M64 45 L55 46 Q59 50 64 45 Z" fill="#fffdf5"/>
        <circle cx="41.5" cy="46" r="1.9" fill="#18100d"/><circle cx="58.5" cy="46" r="1.9" fill="#18100d"/>
        <path d="M41 56 Q50 53 59 56 Q57 62 50 62 Q43 62 41 56 Z" fill="#4f1410"/>
        <path d="M42 56 L58 56 L57 59 L43 59 Z" fill="#fffdf5"/>
        <path d="M30 43 C25 43 25 52 31 53" fill="url(#g-skin-tan)"/>
        <path d="M70 43 C75 43 75 52 69 53" fill="url(#g-skin-tan)"/>
      </g>`,

    // 诸葛亮：卧龙、黑丝纶巾、白青仙鹤道袍、手持白羽扇
    zhuge: `${cloudBg('g-shu')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L20 74 Q36 66 50 66 Q64 66 80 74 L88 100 Z" fill="url(#g-white-robe)"/>
        <path d="M22 76 L50 96 L78 76 L72 72 L50 86 L28 72 Z" fill="url(#g-jade)"/>
        <path d="M38 69 L50 82 L62 69" fill="none" stroke="#1c3528" stroke-width="2"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M33 37 C33 23 67 23 67 37 L65 53 C63 61 57 65 50 65 C43 65 37 61 35 53 Z" fill="url(#g-skin)"/>
        <path d="M31 35 C30 16 70 16 69 35 L70 30 Q50 22 30 30 Z" fill="#1e242a"/>
        <path d="M32 22 C35 12 65 12 68 22 L66 30 L34 30 Z" fill="#252c35"/>
        <path d="M32 30 Q50 24 68 30" fill="none" stroke="url(#g-gold)" stroke-width="2"/>
        <circle cx="50" cy="24" r="3" fill="url(#g-jade)"/>
        <path d="M68 28 Q78 36 80 48 Q75 44 68 34 Z" fill="#1e242a"/>
        <path d="M36 40 Q42 37 46 40" fill="none" stroke="#221916" stroke-width="2"/>
        <path d="M64 40 Q58 37 54 40" fill="none" stroke="#221916" stroke-width="2"/>
        <ellipse cx="41.5" cy="44.5" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <ellipse cx="58.5" cy="44.5" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <circle cx="42" cy="44.5" r="1.6" fill="#231814"/><circle cx="58" cy="44.5" r="1.6" fill="#231814"/>
        <path d="M49 48 L50 52 L51 48" fill="none" stroke="#aa7c56" stroke-width="1.3"/>
        <path d="M40 55 Q45 53 50 55 Q55 53 60 55 Q55 58 50 57 Q45 58 40 55 Z" fill="#231b18"/>
        <path d="M46 60 Q45 72 50 76 Q55 72 54 60 Q50 63 46 60 Z" fill="#231b18"/>
        <!-- 羽扇 -->
        <path d="M64 98 L72 78" stroke="url(#g-wood)" stroke-width="3.2"/>
        <path d="M66 80 C62 66 78 58 92 68 C89 83 78 88 66 80 Z" fill="#fffdf8"/>
        <path d="M72 80 Q80 72 88 70 M69 75 Q75 68 82 65 M75 83 Q82 78 89 75" fill="none" stroke="#b9cad0" stroke-width="1.2"/>
      </g>`,

    // 周瑜：美周郎、白蓝锦袍、红绶带、潇洒俊朗
    zhouyu: `${cloudBg('g-wu')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L19 74 Q35 66 50 67 Q65 66 81 74 L88 100 Z" fill="url(#g-white-robe)"/>
        <path d="M17 77 Q30 68 42 74 L38 98 L13 98 Z" fill="url(#g-blue-robe)"/>
        <path d="M83 77 Q70 68 58 74 L62 98 L87 98 Z" fill="url(#g-blue-robe)"/>
        <path d="M31 73 L69 94 L62 99 L26 78 Z" fill="url(#g-crimson)"/>
        <path d="M38 69 L50 82 L62 69" fill="none" stroke="url(#g-gold)" stroke-width="2.2"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M32 37 C30 22 70 22 68 37 L65 53 C63 61 57 65 50 65 C43 65 37 61 35 53 Z" fill="url(#g-skin)"/>
        <path d="M31 35 C30 16 70 16 69 35 L65 30 L56 35 L48 28 L39 36 L34 30 Z" fill="#231a18"/>
        <path d="M41 21 L44 12 L56 12 L59 21 Z" fill="url(#g-gold)"/>
        <circle cx="50" cy="17" r="2.6" fill="#f05a42"/>
        <path d="M58 17 Q72 22 78 36" fill="none" stroke="url(#g-crimson)" stroke-width="2.6"/>
        <path d="M36 40 Q42 37 46 40" fill="none" stroke="#221916" stroke-width="2.2"/>
        <path d="M64 40 Q58 37 54 40" fill="none" stroke="#221916" stroke-width="2.2"/>
        <ellipse cx="41.5" cy="44.5" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <ellipse cx="58.5" cy="44.5" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <circle cx="42" cy="44.5" r="1.7" fill="#1e3c4f"/><circle cx="58" cy="44.5" r="1.7" fill="#1e3c4f"/>
        <path d="M44 56 Q50 59 56 55" fill="none" stroke="#8b4d38" stroke-width="1.8"/>
      </g>`,

    // 司马懿：冢虎、鹰眼细须、玄青银纹官袍黑帽
    simayi: `${cloudBg('g-wei')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L18 74 Q35 66 50 67 Q65 66 82 74 L88 100 Z" fill="url(#g-dark-robe)"/>
        <path d="M22 72 L50 94 L78 72" fill="none" stroke="url(#g-steel)" stroke-width="3"/>
        <path d="M39 69 L50 81 L61 69" fill="url(#g-purple)" opacity=".85"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M33 38 C32 23 68 23 67 38 L64 53 C62 61 57 65 50 65 C43 65 38 61 36 53 Z" fill="url(#g-skin)"/>
        <path d="M29 31 C28 19 72 19 71 31 L68 35 Q50 28 32 35 Z" fill="#1a1d26"/>
        <path d="M37 22 L40 12 L60 12 L63 22 Z" fill="#1a1d26"/>
        <rect x="42" y="18" width="16" height="4" rx="1.5" fill="url(#g-steel)"/>
        <path d="M29 29 Q18 26 14 34 M71 29 Q82 26 86 34" fill="none" stroke="#1a1d26" stroke-width="3"/>
        <path d="M35 39 L46 42" stroke="#22191c" stroke-width="2.3"/>
        <path d="M65 39 L54 42" stroke="#22191c" stroke-width="2.3"/>
        <path d="M36 44 L45 45 Q40 47 36 44 Z" fill="#fffdf7"/>
        <path d="M64 44 L55 45 Q60 47 64 44 Z" fill="#fffdf7"/>
        <circle cx="42" cy="44.8" r="1.5" fill="#4b1e63"/><circle cx="58" cy="44.8" r="1.5" fill="#4b1e63"/>
        <path d="M40 55 Q46 53 50 55 Q54 53 60 55" fill="none" stroke="#302b33" stroke-width="1.8"/>
        <path d="M47 60 L50 71 L53 60 Z" fill="#302b33"/>
        <path d="M44 57 Q50 59 56 56" fill="none" stroke="#6c3932" stroke-width="1.5"/>
      </g>`,

    // 庞统：凤雏、浓眉狡黠微笑、翠金凤羽布衣头巾
    pangtong: `${cloudBg('g-shu')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L19 74 Q36 66 50 67 Q64 66 81 74 L88 100 Z" fill="#4a5d3b"/>
        <path d="M22 76 L50 96 L78 76 L72 72 L50 86 L28 72 Z" fill="url(#g-gold)"/>
        <path d="M38 69 L50 82 L62 69" fill="none" stroke="#2c3921" stroke-width="2"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin-tan)"/>
        <path d="M32 37 C30 22 70 22 68 37 L66 54 C64 62 57 65 50 65 C43 65 36 62 34 54 Z" fill="url(#g-skin-tan)"/>
        <path d="M29 33 C27 18 73 18 71 33 Q50 25 29 33 Z" fill="url(#g-crimson)"/>
        <path d="M31 28 Q50 18 69 28" fill="none" stroke="url(#g-gold)" stroke-width="2.2"/>
        <path d="M62 24 Q74 10 86 14 Q77 24 66 28 Z" fill="url(#g-gold)"/>
        <path d="M66 22 Q78 8 88 8 Q81 18 68 25 Z" fill="url(#g-crimson)"/>
        <path d="M34 39 Q41 34 47 41" fill="none" stroke="#1b1412" stroke-width="3.2"/>
        <path d="M66 39 Q59 34 53 41" fill="none" stroke="#1b1412" stroke-width="3.2"/>
        <circle cx="41.5" cy="44.5" r="2.6" fill="#fffdf5"/><circle cx="58.5" cy="44.5" r="2.6" fill="#fffdf5"/>
        <circle cx="42" cy="44.5" r="1.5" fill="#1e110c"/><circle cx="58" cy="44.5" r="1.5" fill="#1e110c"/>
        <path d="M48 49 Q50 53 52 49" fill="none" stroke="#7d4a2c" stroke-width="1.5"/>
        <path d="M41 56 Q50 62 59 54" fill="none" stroke="#5d2515" stroke-width="2"/>
        <path d="M45 62 Q50 68 55 62 Z" fill="#231916"/>
      </g>`,

    // 郭嘉：鬼才、清俊微笑、玄蓝金纹文士袍、手持竹简书卷
    guojia: `${cloudBg('g-wei')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L18 74 Q36 66 50 67 Q64 66 82 74 L88 100 Z" fill="url(#g-blue-robe)"/>
        <path d="M22 74 L50 95 L78 74 L72 70 L50 85 L28 70 Z" fill="url(#g-dark-robe)"/>
        <path d="M36 72 L50 86 L64 72" fill="none" stroke="url(#g-gold)" stroke-width="2"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M33 37 C32 22 68 22 67 37 L65 53 C63 61 57 65 50 65 C43 65 37 61 35 53 Z" fill="url(#g-skin)"/>
        <path d="M32 34 C31 18 69 18 68 34 L63 29 L52 34 L42 28 L35 33 Z" fill="#211c24"/>
        <path d="M43 22 L45 12 L55 12 L57 22 Z" fill="url(#g-gold)"/>
        <path d="M36 16 L64 16" stroke="url(#g-gold)" stroke-width="2"/>
        <path d="M36 40 Q42 37 46 40" fill="none" stroke="#221916" stroke-width="2"/>
        <path d="M64 40 Q58 37 54 40" fill="none" stroke="#221916" stroke-width="2"/>
        <ellipse cx="41.5" cy="44.5" rx="3.3" ry="2.2" fill="#fffdf7"/>
        <ellipse cx="58.5" cy="44.5" rx="3.3" ry="2.2" fill="#fffdf7"/>
        <circle cx="42" cy="44.5" r="1.6" fill="#231814"/><circle cx="58" cy="44.5" r="1.6" fill="#231814"/>
        <path d="M44 56 Q50 59 57 54" fill="none" stroke="#8b4d38" stroke-width="1.8"/>
        <!-- 书卷 -->
        <rect x="64" y="72" width="18" height="24" rx="2" fill="#f3d89b" transform="rotate(-12 73 84)"/>
        <path d="M68 78 L78 76 M69 83 L79 81 M70 88 L80 86" stroke="#8e5d28" stroke-width="1.3"/>
      </g>`,

    // 陆逊：东吴儒帅、清秀年轻、青白焰纹儒帅长袍
    luxun: `${cloudBg('g-wu')}
      <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
        <path d="M12 100 L18 74 Q36 66 50 67 Q64 66 82 74 L88 100 Z" fill="url(#g-white-robe)"/>
        <path d="M20 75 L50 96 L80 75 L74 71 L50 86 L26 71 Z" fill="url(#g-crimson)"/>
        <path d="M22 92 Q26 84 32 89 M78 92 Q74 84 68 89" fill="none" stroke="#ff9d3b" stroke-width="2"/>
        <rect x="44" y="57" width="12" height="12" rx="4" fill="url(#g-skin)"/>
        <path d="M33 38 C32 23 68 23 67 38 L65 53 C63 61 57 65 50 65 C43 65 37 61 35 53 Z" fill="url(#g-skin)"/>
        <path d="M32 34 C31 18 69 18 68 34 L63 30 L55 34 L45 29 L36 33 Z" fill="#231c18"/>
        <path d="M40 23 L43 13 L57 13 L60 23 Z" fill="url(#g-blue-robe)"/>
        <circle cx="50" cy="18" r="2.6" fill="url(#g-gold)"/>
        <path d="M36 40 Q42 38 46 41" fill="none" stroke="#221916" stroke-width="2"/>
        <path d="M64 40 Q58 38 54 41" fill="none" stroke="#221916" stroke-width="2"/>
        <ellipse cx="41.5" cy="44.8" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <ellipse cx="58.5" cy="44.8" rx="3.4" ry="2.2" fill="#fffdf7"/>
        <circle cx="42" cy="44.8" r="1.6" fill="#183245"/><circle cx="58" cy="44.8" r="1.6" fill="#183245"/>
        <path d="M45 56 Q50 58 55 56" fill="none" stroke="#8b4d38" stroke-width="1.7"/>
      </g>`
  };
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${bodies[id]||bodies.guanyu}</svg>`;
}

// 4 种敌军/首领矢量头像
function enemySVG(kind){
  const ink = '#1a0c0a';
  if(kind === 'demon'){
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      ${cloudBg('g-demon')}
      <g stroke="${ink}" stroke-width="2.2" stroke-linejoin="round">
        <path d="M6 100 L14 68 Q32 60 50 62 Q68 60 86 68 L94 100 Z" fill="url(#g-iron)"/>
        <path d="M10 74 L2 52 L22 60 L34 78 L12 88 Z" fill="#2c1222"/>
        <path d="M90 74 L98 52 L78 60 L66 78 L88 88 Z" fill="#2c1222"/>
        <path d="M26 70 L50 88 L74 70" fill="none" stroke="url(#g-fire)" stroke-width="2.6"/>
        <path d="M30 40 C28 18 72 18 70 40 L66 57 C60 66 40 66 34 57 Z" fill="#261722"/>
        <path d="M28 28 L12 6 L36 22 Z" fill="url(#g-gold)"/>
        <path d="M72 28 L88 6 L64 22 Z" fill="url(#g-gold)"/>
        <path d="M38 24 L50 10 L62 24 Z" fill="url(#g-fire)"/>
        <path d="M35 44 L47 47 L42 50 Z" fill="#ffcf4a"/>
        <path d="M65 44 L53 47 L58 50 Z" fill="#ffcf4a"/>
        <path d="M40 57 L45 53 L50 58 L55 53 L60 57" fill="none" stroke="#ff6c2b" stroke-width="2.4"/>
      </g></svg>`;
  }
  if(kind === 'warlord'){
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      ${cloudBg('g-enemy')}
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round">
        <path d="M6 100 L14 69 Q32 61 50 63 Q68 61 86 69 L94 100 Z" fill="url(#g-iron)"/>
        <path d="M10 73 L4 62 L24 62 L32 80 L14 88 Z" fill="url(#g-crimson)"/>
        <path d="M90 73 L96 62 L76 62 L68 80 L86 88 Z" fill="url(#g-crimson)"/>
        <path d="M34 68 L50 86 L66 68" fill="none" stroke="url(#g-gold)" stroke-width="2.6"/>
        <path d="M31 39 C30 22 70 22 69 39 L67 54 C64 62 57 66 50 66 C43 66 36 62 33 54 Z" fill="url(#g-skin-tan)"/>
        <path d="M26 36 C25 14 75 14 74 36 L68 31 L50 38 L32 31 Z" fill="url(#g-iron)"/>
        <path d="M44 17 L50 5 L56 17 Z" fill="url(#g-gold)"/>
        <path d="M32 28 L18 16 L34 21 Z M68 28 L82 16 L66 21 Z" fill="url(#g-gold)"/>
        <path d="M34 41 L46 44 M66 41 L54 44" stroke="#1e1210" stroke-width="3"/>
        <circle cx="41" cy="46.5" r="2.1" fill="#ff3c2a"/><circle cx="59" cy="46.5" r="2.1" fill="#ff3c2a"/>
        <path d="M38 56 Q50 53 62 56 Q57 64 50 64 Q43 64 38 56 Z" fill="#1e1414"/>
      </g></svg>`;
  }
  if(kind === 'cavalry'){
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      ${cloudBg('g-enemy')}
      <g stroke="${ink}" stroke-width="2.1" stroke-linejoin="round">
        <path d="M12 100 L18 71 Q34 64 50 65 Q66 64 82 71 L88 100 Z" fill="url(#g-iron)"/>
        <path d="M14 74 L32 70 L28 88 L12 88 Z M86 74 L68 70 L72 88 L88 88 Z" fill="url(#g-steel)"/>
        <path d="M32 40 C30 22 70 22 68 40 L66 56 L50 65 L34 56 Z" fill="url(#g-steel)"/>
        <path d="M27 36 C28 16 72 16 73 36 L50 31 Z" fill="url(#g-iron)"/>
        <path d="M47 16 L50 6 L53 16 Z" fill="url(#g-crimson)"/>
        <path d="M34 42 L47 45 L46 48 L34 47 Z M66 42 L53 45 L54 48 L66 47 Z" fill="#1d1414"/>
        <rect x="38" y="45" width="7" height="2.4" fill="#ff8f4a"/>
        <rect x="55" y="45" width="7" height="2.4" fill="#ff8f4a"/>
        <path d="M36 53 L50 58 L64 53 L62 62 L50 67 L38 62 Z" fill="url(#g-iron)"/>
      </g></svg>`;
  }
  // soldier
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    ${cloudBg('g-enemy')}
    <g stroke="${ink}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M10 100 L18 71 Q34 62 50 64 Q66 62 82 71 L90 100 Z" fill="#4f3626"/>
      <path d="M36 66 L50 86 L64 66" fill="#2d1f16"/>
      <path d="M38 69 L50 84 L62 69" fill="none" stroke="#c99b49" stroke-width="2"/>
      <path d="M12 75 Q28 65 40 76 L35 94 L10 96 Z M88 75 Q72 65 60 76 L65 94 L90 96 Z" fill="url(#g-iron)"/>
      <path d="M16 74 Q26 69 34 75 M84 74 Q74 69 66 75" fill="none" stroke="#b9c6d4" stroke-width="1.6" opacity=".65"/>
      <rect x="43" y="56" width="14" height="12" rx="4" fill="url(#g-skin-tan)"/>
      <path d="M32 39 C30 22 70 22 68 39 L66 54 C63 62 57 66 50 66 C43 66 37 62 34 54 Z" fill="url(#g-skin-tan)"/>
      <!-- 盔缨与铁盔 -->
      <path d="M46 18 Q54 4 69 9 Q59 18 53 22 Z" fill="url(#g-crimson)"/>
      <path d="M26 38 C27 16 73 16 74 38 L66 33 Q50 28 34 33 Z" fill="url(#g-steel)"/>
      <path d="M29 33 Q50 26 71 33 L73 38 Q50 31 27 38 Z" fill="url(#g-gold)"/>
      <path d="M47 16 L50 29 L53 16 Z" fill="url(#g-gold)"/>
      <path d="M30 37 L26 52 L34 50 Z M70 37 L74 52 L66 50 Z" fill="url(#g-iron)"/>
      <!-- 五官 -->
      <path d="M35 41 L46 44 M65 41 L54 44" stroke="#1f1410" stroke-width="2.8"/>
      <path d="M37 45 L45 45.5 Q41 49 37 45 Z M63 45 L55 45.5 Q59 49 63 45 Z" fill="#fffdf7"/>
      <circle cx="41.5" cy="46" r="1.8" fill="#1c110c"/><circle cx="58.5" cy="46" r="1.8" fill="#1c110c"/>
      <path d="M48 49 L50 53 L52 49" fill="none" stroke="#6f3f21" stroke-width="1.5"/>
      <path d="M43 57 Q50 54 57 57" fill="none" stroke="#4f2214" stroke-width="2.2"/>
    </g></svg>`;
}

// 统一头像 HTML 生成器
function avatarHTML(id, opts){
  opts = opts || {};
  const size = opts.size || 'md';
  const info = (typeof who === 'function' ? who(id) : null) || { n: id, f: '蜀', c: '#2e9e4f' };
  const f = FACTION_META[info.f] || FACTION_META['蜀'];
  const lbl = info.ab || (info.n ? info.n[0] : '?');
  const cls = [
    'av', 'av-' + size, f.cls,
    opts.awake ? 'is-awake' : '',
    opts.advisor ? 'is-adv' : '',
    opts.dim ? 'is-dim' : '',
    opts.boss ? 'is-boss' : '',
    opts.cls || ''
  ].filter(Boolean).join(' ');
  const attrs = opts.attrs || '';
  if(RASTER_HEROES.has(id)){
    return `<div class="${cls}" style="background:${info.c}" ${attrs}><img src="assets/heroes/${id}.webp" alt="${info.n}" loading="lazy" onerror="this.remove()"><span class="av-fb">${lbl}</span>${opts.awake?'<span class="av-crown"></span>':''}</div>`;
  }
  return `<div class="${cls}" style="background:${info.c}" ${attrs}>${charVectorSVG(id)}${opts.awake?'<span class="av-crown"></span>':''}</div>`;
}

// 敌方头像（指定著名人物首领直接复用真头像）
const BOSS_CHAR_MAP = { 6: 'zhangliao', 9: 'luxun', 12: 'simayi', 16: 'caocao', 18: 'lvbu' };
function enemyAvatarHTML(areaIdx, boss){
  if(boss && BOSS_CHAR_MAP[areaIdx]){
    return avatarHTML(BOSS_CHAR_MAP[areaIdx], { size:'lg', boss:true });
  }
  const kind = boss ? (areaIdx === 19 ? 'demon' : 'warlord') : (areaIdx % 2 === 1 ? 'cavalry' : 'soldier');
  return `<div class="av av-enemy ${boss?'is-boss':''}">${enemySVG(kind)}</div>`;
}

const OPP_CHAR_MAP = {
  '马超':'machao','许褚':'xuchu','太史慈':'taishici','张辽':'zhangliao',
  '吕布':'lvbu','诸葛亮':'zhuge','曹操':'caocao','刘备':'liubei'
};
function duelOppAvatarHTML(oppName){
  if(OPP_CHAR_MAP[oppName]) return avatarHTML(OPP_CHAR_MAP[oppName], { size:'xl', boss:true });
  let kind = 'warlord';
  if(/伏兵|曹性|韩玄/.test(oppName)) kind = 'soldier';
  else if(/邓艾|凌统|先锋/.test(oppName)) kind = 'cavalry';
  return `<div class="av av-xl is-boss">${enemySVG(kind)}</div>`;
}

// 19 件三国史实兵器高精度 SVG
function weaponSVG(id){
  const ink = '#1e120a';
  const map = {
    // 青龙偃月刀：修长朱杆+弯月龙吞厚刃+红缨
    qinglong: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <line x1="16" y1="68" x2="54" y2="26" stroke="url(#g-wood)" stroke-width="4"/>
      <path d="M40 34 Q49 36 53 45 L46 43 Z" fill="url(#g-crimson)"/>
      <circle cx="48" cy="33" r="4.2" fill="url(#g-gold)"/>
      <path d="M49 30 C59 10 74 14 70 28 C66 39 58 43 52 38 Z" fill="url(#g-blade)"/>
      <path d="M56 17 C62 15 67 20 65 26" fill="none" stroke="#3aa86b" stroke-width="1.8"/>
      <path d="M13 71 L19 65" stroke="url(#g-gold)" stroke-width="4"/>
    </g>`,
    // 丈八蛇矛：波浪蛇形长矛+赤缨
    bashe: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <line x1="14" y1="70" x2="45" y2="39" stroke="url(#g-iron)" stroke-width="3.6"/>
      <path d="M39 45 Q42 52 35 55 Q46 53 46 43 Z" fill="url(#g-crimson)"/>
      <rect x="41" y="34" width="8" height="8" rx="2" transform="rotate(-45 45 38)" fill="url(#g-gold)"/>
      <path d="M45 35 C48 28 56 32 58 24 C60 17 67 20 71 9 C65 13 59 11 56 18 C54 25 46 22 42 32 Z" fill="url(#g-blade)"/>
      <path d="M12 72 L17 67" stroke="url(#g-gold)" stroke-width="4"/>
    </g>`,
    // 方天画戟：长杆+锐枪头+两侧双月牙刃+长缨
    fangtian: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="15" y1="70" x2="55" y2="26" stroke="url(#g-crimson)" stroke-width="3.8"/>
      <path d="M51 29 L67 11 L60 33 Z" fill="url(#g-blade)"/>
      <path d="M52 28 C41 18 33 24 38 35 C40 28 46 26 50 32 Z" fill="url(#g-blade)"/>
      <path d="M54 31 C64 41 59 50 48 45 C54 43 57 37 51 33 Z" fill="url(#g-blade)"/>
      <circle cx="52" cy="30" r="3.6" fill="url(#g-gold)"/>
      <path d="M42 40 Q32 45 28 56 Q37 50 45 43 Z" fill="url(#g-gold)"/>
      <path d="M12 72 L18 66" stroke="url(#g-gold)" stroke-width="4"/>
    </g>`,
    // 双股剑：两柄对称青钢汉剑交叉
    shuanggu: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <g transform="rotate(-12 40 40)">
        <path d="M22 64 L56 14 L60 18 L26 66 Z" fill="url(#g-blade)"/>
        <path d="M20 55 L34 65 L31 68 L17 58 Z" fill="url(#g-gold)"/>
        <line x1="25" y1="62" x2="17" y2="73" stroke="url(#g-wood)" stroke-width="4"/>
      </g>
      <g transform="rotate(12 40 40)">
        <path d="M58 64 L24 14 L20 18 L54 66 Z" fill="url(#g-blade)"/>
        <path d="M60 55 L46 65 L49 68 L63 58 Z" fill="url(#g-gold)"/>
        <line x1="55" y1="62" x2="63" y2="73" stroke="url(#g-wood)" stroke-width="4"/>
      </g>
    </g>`,
    // 龙胆亮银枪：银亮细长矛+龙纹套+雪白红心缨
    longdan: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="12" y1="70" x2="52" y2="30" stroke="url(#g-steel)" stroke-width="3.2"/>
      <path d="M47 33 Q40 43 32 44 Q43 46 50 38 Z" fill="#f7fbff"/>
      <path d="M45 35 Q40 41 37 42" fill="none" stroke="#c82920" stroke-width="1.6"/>
      <rect x="48" y="25" width="7" height="7" rx="1.5" transform="rotate(-45 51.5 28.5)" fill="url(#g-gold)"/>
      <path d="M51 28 L71 8 L58 32 L54 31 Z" fill="url(#g-cyan)"/>
    </g>`,
    // 青釭剑：削铁如泥青玉寒光宝剑
    qinggang: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <path d="M22 57 L64 10 L68 14 L27 60 Z" fill="url(#g-cyan)"/>
      <line x1="25" y1="56" x2="64" y2="14" stroke="#fff" stroke-width="1" opacity=".8"/>
      <path d="M18 49 L33 63 L29 66 L15 53 Z" fill="url(#g-gold)"/>
      <line x1="22" y1="59" x2="12" y2="70" stroke="url(#g-jade)" stroke-width="4.2"/>
      <circle cx="11" cy="71" r="2.8" fill="url(#g-gold)"/>
    </g>`,
    // 倚天剑：玄金帝王剑，锋芒霸气
    yitian: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M21 57 L65 8 L69 15 L29 61 Z" fill="url(#g-steel)"/>
      <path d="M26 55 L64 13" stroke="url(#g-gold)" stroke-width="1.4"/>
      <path d="M16 48 L27 53 L35 63 L28 67 L22 59 L14 54 Z" fill="url(#g-gold)"/>
      <line x1="22" y1="59" x2="12" y2="70" stroke="#1e2433" stroke-width="4.4"/>
      <circle cx="11" cy="71" r="3" fill="url(#g-crimson)"/>
    </g>`,
    // 紫电宝剑：紫晶雷纹宝剑
    ziwei: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <path d="M22 57 L66 10 L69 15 L28 61 Z" fill="url(#g-purple)"/>
      <path d="M36 45 L44 34 L40 33 L56 18 L51 30 L55 31 Z" fill="#fff2a6" stroke="none"/>
      <path d="M17 49 L34 62 L30 66 L14 53 Z" fill="url(#g-gold)"/>
      <line x1="22" y1="59" x2="12" y2="70" stroke="#22364d" stroke-width="4.2"/>
      <circle cx="11" cy="71" r="2.8" fill="url(#g-gold)"/>
    </g>`,
    // 虎头湛金枪：金虎枪箍+白金阔枪头
    hutou: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="12" y1="70" x2="50" y2="32" stroke="url(#g-wood)" stroke-width="3.6"/>
      <path d="M44 32 L52 24 L58 30 L50 38 Z" fill="url(#g-gold)"/>
      <circle cx="51" cy="31" r="2.2" fill="#b8291d"/>
      <path d="M44 38 Q35 44 32 52 Q43 49 49 41 Z" fill="url(#g-crimson)"/>
      <path d="M51 27 L72 8 L56 32 Z" fill="url(#g-gold-h)"/>
    </g>`,
    // 宝雕弓：金雕弯弧神弓+搭箭
    baodiao: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M24 14 C56 16 64 38 62 66" fill="none" stroke="url(#g-gold)" stroke-width="5"/>
      <path d="M24 14 C56 16 64 38 62 66" fill="none" stroke="#fff3b5" stroke-width="1.2"/>
      <line x1="25" y1="15" x2="61" y2="65" stroke="#fff3d6" stroke-width="1.2"/>
      <line x1="18" y1="54" x2="62" y2="20" stroke="url(#g-wood)" stroke-width="2.4"/>
      <path d="M65 17 L57 20 L61 25 Z" fill="url(#g-blade)"/>
      <path d="M18 54 L13 51 M18 54 L22 59" stroke="url(#g-crimson)" stroke-width="2.4"/>
    </g>`,
    // 铁胎弓：厚重铁蓝硬弓+钢箭
    tiegong: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M22 14 C54 14 66 36 62 66" fill="none" stroke="url(#g-iron)" stroke-width="5.6"/>
      <path d="M36 18 L48 25 M57 42 L61 52" stroke="url(#g-steel)" stroke-width="2.2"/>
      <line x1="23" y1="15" x2="61" y2="65" stroke="#dde7ee" stroke-width="1.3"/>
      <line x1="16" y1="52" x2="64" y2="19" stroke="#3c414d" stroke-width="2.4"/>
      <path d="M67 17 L59 19 L62 24 Z" fill="url(#g-cyan)"/>
      <path d="M16 52 L11 49 M16 52 L20 57" stroke="#5fb8d9" stroke-width="2.4"/>
    </g>`,
    // 霸王长枪：金龙护手+烈焰红缨长枪
    baqiang: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="12" y1="70" x2="52" y2="30" stroke="url(#g-crimson)" stroke-width="3.6"/>
      <path d="M46 34 Q36 42 35 53 Q47 47 52 38 Z" fill="url(#g-fire)"/>
      <circle cx="51" cy="30" r="4" fill="url(#g-gold)"/>
      <path d="M51 28 L72 7 L56 33 Z" fill="url(#g-blade)"/>
      <path d="M50 24 L56 30" stroke="url(#g-gold)" stroke-width="2"/>
    </g>`,
    // 虎痴大刀：厚背宽大鬼头斩马刀
    huchi: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <line x1="13" y1="68" x2="29" y2="52" stroke="url(#g-wood)" stroke-width="4.4"/>
      <path d="M25 54 C35 38 49 20 67 12 C72 24 62 39 36 58 Z" fill="url(#g-blade)"/>
      <path d="M29 48 C40 34 52 20 64 14" stroke="#6c4b22" stroke-width="2.4" fill="none"/>
      <circle cx="30" cy="54" r="4.2" fill="url(#g-gold)"/>
      <circle cx="12" cy="69" r="3.4" fill="url(#g-gold)"/>
    </g>`,
    // 双铁戟：交叉厚重黑铁短戟
    shuangji: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <g transform="rotate(-14 40 40)">
        <line x1="25" y1="68" x2="53" y2="16" stroke="url(#g-iron)" stroke-width="3.8"/>
        <path d="M48 25 C40 19 36 27 42 33 Z" fill="url(#g-steel)"/>
        <path d="M51 19 L57 10 L55 24 Z" fill="url(#g-steel)"/>
      </g>
      <g transform="rotate(14 40 40)">
        <line x1="55" y1="68" x2="27" y2="16" stroke="url(#g-iron)" stroke-width="3.8"/>
        <path d="M32 25 C40 19 44 27 38 33 Z" fill="url(#g-steel)"/>
        <path d="M29 19 L23 10 L25 24 Z" fill="url(#g-steel)"/>
      </g>
    </g>`,
    // 破阵戟：突阵重锋战戟+蓝金缨
    pozhen: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="14" y1="70" x2="54" y2="28" stroke="url(#g-iron)" stroke-width="3.6"/>
      <path d="M49 30 L70 9 L58 34 Z" fill="url(#g-steel)"/>
      <path d="M51 32 C41 21 31 24 34 38 C39 32 45 31 48 36 Z" fill="url(#g-blade)"/>
      <path d="M44 39 Q38 49 30 50 Q41 51 48 43 Z" fill="url(#g-blue-robe)"/>
      <circle cx="52" cy="31" r="3.4" fill="url(#g-gold)"/>
    </g>`,
    // 拔矢刀：豪迈九环弯刀
    bashi: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <line x1="14" y1="68" x2="29" y2="53" stroke="url(#g-iron)" stroke-width="4.2"/>
      <path d="M25 55 C33 34 48 16 68 14 C69 27 56 44 35 58 Z" fill="url(#g-steel)"/>
      <circle cx="44" cy="24" r="2.2" fill="url(#g-gold)"/>
      <circle cx="50" cy="20" r="2.2" fill="url(#g-gold)"/>
      <circle cx="56" cy="18" r="2.2" fill="url(#g-gold)"/>
      <path d="M22 48 L35 61" stroke="url(#g-gold)" stroke-width="4"/>
    </g>`,
    // 麒麟枪：翡翠银角长枪
    qilin: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="13" y1="70" x2="52" y2="30" stroke="url(#g-jade)" stroke-width="3.5"/>
      <path d="M46 34 Q38 40 36 49 Q45 45 50 38 Z" fill="url(#g-jade)"/>
      <path d="M46 32 L54 24 L59 29 L51 37 Z" fill="url(#g-gold)"/>
      <path d="M51 28 L72 7 L56 32 Z" fill="url(#g-steel)"/>
      <path d="M52 24 C50 18 55 15 58 17" fill="none" stroke="url(#g-jade)" stroke-width="2"/>
    </g>`,
    // 镇岳刀：阔刃青铜重山刀
    zhenyue: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <line x1="14" y1="68" x2="31" y2="51" stroke="url(#g-wood)" stroke-width="4.4"/>
      <path d="M27 52 L58 12 L71 21 L40 58 Z" fill="url(#g-blade)"/>
      <path d="M35 47 L60 17" stroke="url(#g-jade)" stroke-width="2"/>
      <rect x="24" y="47" width="14" height="5" rx="1.5" transform="rotate(45 31 49.5)" fill="url(#g-gold)"/>
    </g>`,
    // 分水刀：灵动波浪弯刃水战刀
    fenshui: `<g stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
      <line x1="15" y1="66" x2="29" y2="52" stroke="url(#g-wood)" stroke-width="3.8"/>
      <path d="M27 54 C30 37 47 34 52 22 C56 13 64 13 69 18 C62 24 58 37 46 47 C40 52 34 56 31 58 Z" fill="url(#g-cyan)"/>
      <path d="M24 48 L35 58" stroke="url(#g-gold)" stroke-width="3.6"/>
      <path d="M14 66 Q9 61 12 56" fill="none" stroke="url(#g-crimson)" stroke-width="2.6"/>
    </g>`
  };
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${map[id]||map.qinglong}</svg>`;
}

// 自定义资源/功能 SVG 图标
function resIcon(k, cls){
  const c = cls || 'ri';
  const icons = {
    gold: `<svg class="${c}" viewBox="0 0 24 24"><path d="M3 14c0 4 4.2 6.5 9 6.5s9-2.5 9-6.5l-2.5-5H5.5L3 14z" fill="url(#g-gold)" stroke="#5c3608" stroke-width="1.4"/><ellipse cx="12" cy="9" rx="5.5" ry="2.8" fill="#fff0a6" stroke="#8a560f" stroke-width="1.2"/></svg>`,
    iron: `<svg class="${c}" viewBox="0 0 24 24"><path d="M4 17l3-9 5-3 6 2 3 8-5 4H7z" fill="url(#g-steel)" stroke="#242c38" stroke-width="1.4"/><path d="M7 8l5 3 6-4M12 11v8" stroke="#e9f3fb" stroke-width="1.2" opacity=".7" fill="none"/></svg>`,
    dps:  `<svg class="${c}" viewBox="0 0 24 24"><path d="M5 19l11-11 2 2-11 11z" fill="url(#g-blade)" stroke="#2f2318" stroke-width="1.2"/><path d="M19 19L8 8l-2 2 11 11z" fill="url(#g-gold)" stroke="#4c2d08" stroke-width="1.2"/></svg>`,
    food: `<svg class="${c}" viewBox="0 0 24 24"><path d="M12 21V6" stroke="#7c5012" stroke-width="2" stroke-linecap="round"/><ellipse cx="8.5" cy="14" rx="2.6" ry="4" transform="rotate(-35 8.5 14)" fill="url(#g-field)" stroke="#63400a" stroke-width="1"/><ellipse cx="15.5" cy="14" rx="2.6" ry="4" transform="rotate(35 15.5 14)" fill="url(#g-field)" stroke="#63400a" stroke-width="1"/><ellipse cx="9" cy="8.5" rx="2.4" ry="3.5" transform="rotate(-28 9 8.5)" fill="url(#g-field)" stroke="#63400a" stroke-width="1"/><ellipse cx="15" cy="8.5" rx="2.4" ry="3.5" transform="rotate(28 15 8.5)" fill="url(#g-field)" stroke="#63400a" stroke-width="1"/><ellipse cx="12" cy="4.5" rx="2" ry="3" fill="#ffe98f" stroke="#63400a" stroke-width="1"/></svg>`,
    wood: `<svg class="${c}" viewBox="0 0 24 24"><rect x="3" y="8" width="16" height="9" rx="4" fill="url(#g-wood)" stroke="#3c1e09" stroke-width="1.4"/><ellipse cx="18" cy="12.5" rx="3" ry="4.5" fill="#e5b880" stroke="#3c1e09" stroke-width="1.3"/><circle cx="18" cy="12.5" r="1.2" fill="#8c5424"/></svg>`,
    stone:`<svg class="${c}" viewBox="0 0 24 24"><path d="M3 16l3-8 6-4 7 4 2 8-6 4H8z" fill="url(#g-stone)" stroke="#2e2a24" stroke-width="1.4"/><path d="M6 8l6 3 7-3M12 11v9" stroke="#e8e2d5" stroke-width="1" fill="none" opacity=".6"/></svg>`,
    scroll:`<svg class="${c}" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="16" rx="2" fill="#f3d89b" stroke="#6c4212" stroke-width="1.4"/><path d="M9 4v16M13 4v16M17 4v16" stroke="#b5833e" stroke-width="1"/><line x1="5" y1="8.5" x2="19" y2="8.5" stroke="#a8281c" stroke-width="1.4"/><line x1="5" y1="15.5" x2="19" y2="15.5" stroke="#a8281c" stroke-width="1.4"/></svg>`,
    bond: `<svg class="${c}" viewBox="0 0 24 24"><circle cx="9" cy="12" r="5" fill="none" stroke="url(#g-gold)" stroke-width="2.4"/><circle cx="15" cy="12" r="5" fill="none" stroke="#ffd870" stroke-width="2.4"/></svg>`,
    book: `<svg class="${c}" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" fill="#c73d2e" stroke="#f7d378" stroke-width="1.4"/><line x1="8" y1="7" x2="15" y2="7" stroke="#ffe599" stroke-width="1.5"/><line x1="8" y1="11" x2="15" y2="11" stroke="#ffe599" stroke-width="1.5"/></svg>`
  };
  return icons[k] || icons.gold;
}

// 底部 6 页签线性图标
function tabIcon(i){
  const p = [
    `<path d="M12 3l6 4v5c0 4-2.6 7-6 9-3.4-2-6-5-6-9V7l6-4z"/><path d="M12 7v8M9 11h6"/>`, // 武将
    `<path d="M6 18L18 6M14 5l5 5M5 14l5 5"/>`, // 兵器
    `<path d="M4 20l7-7M10 6l8 8M20 20l-7-7M14 6L6 14"/>`, // 单挑
    `<circle cx="9" cy="12" r="4.5"/><circle cx="15" cy="12" r="4.5"/>`, // 羁绊
    `<path d="M12 20c5-1 8-5 8-10a8 8 0 0 0-16 0c0 5 3 9 8 10zM12 20V9M8 12l4 3 4-3"/>`, // 军师(羽扇)
    `<path d="M3 10l9-6 9 6M5 10v10h14V10M9 20v-6h6v6"/>` // 大本营
  ][i] || '';
  return `<svg class="ti" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

// 科技青铜玉石徽章
function techBadgeHTML(t){
  const isMil = t.b === 'barracks';
  const rim = isMil ? 'tb-mil' : 'tb-civ';
  const sym = {
    farming:`<path d="M12 19V7M8 13c-2-2-2-5 4-6 6 1 6 4 4 6M12 10l-3 2M12 13l3 2" stroke="#ffe599" stroke-width="2" fill="none"/>`,
    store:  `<rect x="5" y="7" width="14" height="12" rx="2" fill="none" stroke="#ffe599" stroke-width="2"/><path d="M5 11h14M12 7v12" stroke="#ffe599" stroke-width="1.6"/>`,
    trade:  `<circle cx="8" cy="17" r="2" fill="#ffe599"/><circle cx="16" cy="17" r="2" fill="#ffe599"/><path d="M4 13h16l-2-5H7l-3 5z" fill="none" stroke="#ffe599" stroke-width="1.8"/>`,
    commerce:`<path d="M4 19h16M6 19v-7h12v7M4 12l8-6 8 6" fill="none" stroke="#ffe599" stroke-width="1.8"/>`,
    offline:`<path d="M3 19l9-14 9 14H3zM12 5v14" fill="none" stroke="#ffe599" stroke-width="1.8"/>`,
    discount:`<rect x="4" y="12" width="7" height="5" fill="#ffe599" opacity=".85"/><rect x="13" y="12" width="7" height="5" fill="#ffe599" opacity=".85"/><rect x="8.5" y="6" width="7" height="5" fill="#ffe599"/>`,
    drum:   `<ellipse cx="12" cy="12" rx="7" ry="6" fill="none" stroke="#ffe599" stroke-width="2"/><ellipse cx="12" cy="12" rx="3" ry="2.5" fill="#ffe599"/><path d="M5 16l-2 3M19 16l2 3" stroke="#ffe599" stroke-width="1.8"/>`,
    forge:  `<path d="M6 17h12M8 14h8l2-3H6l2 3zM10 11L15 5" stroke="#ffe599" stroke-width="2" fill="none"/>`,
    auto:   `<circle cx="12" cy="12" r="6" fill="none" stroke="#ffe599" stroke-width="1.8"/><path d="M12 8v4l3 2" stroke="#ffe599" stroke-width="2" fill="none"/>`,
    strategy:`<path d="M5 5h10l4 4v10H5zM9 10h6M9 14h6" fill="none" stroke="#ffe599" stroke-width="1.8"/>`,
    duelhp: `<path d="M12 19s-7-4.4-7-9.5A4 4 0 0 1 12 7a4 4 0 0 1 7 2.5C19 14.6 12 19 12 19z" fill="#ffcf6b"/>`,
    recruit:`<path d="M7 20V5M7 5h11l-3 4 3 4H7" fill="none" stroke="#ffe599" stroke-width="2" stroke-linejoin="round"/>`,
    ultdmg: `<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" fill="#ffe599"/>`,
    bosstime:`<path d="M7 4h10M7 20h10M8 4c0 5 8 5 8 8s-8 3-8 8M16 4c0 5-8 5-8 8s8 3 8 8" fill="none" stroke="#ffe599" stroke-width="1.7"/>`
  }[t.id] || `<circle cx="12" cy="12" r="5" fill="#ffe599"/>`;
  return `<div class="tbadge ${rim}"><svg viewBox="0 0 24 24">${sym}</svg></div>`;
}

// 4 套战斗全景 SVG 背景，映射到 20 个战役章节（200关后循环轮换）
const CHAPTER_THEME = [
  'plains','plains','palace','plains',
  'mountain','fire','palace','mountain',
  'mountain','fire','mountain','plains',
  'palace','mountain','palace','mountain',
  'fire','mountain','palace','fire'
];
const CHAPTER_TINT = [
  'rgba(180,145,45,.16)','rgba(110,70,50,.18)','rgba(90,50,25,.20)','rgba(65,110,55,.16)',
  'rgba(80,115,145,.18)','rgba(210,70,25,.20)','rgba(45,105,120,.20)','rgba(115,60,40,.18)',
  'rgba(45,95,125,.20)','rgba(195,85,25,.20)','rgba(50,120,65,.20)','rgba(115,110,60,.16)',
  'rgba(70,60,110,.20)','rgba(60,70,105,.20)','rgba(140,105,35,.18)','rgba(45,110,145,.20)',
  'rgba(180,85,35,.20)','rgba(120,85,45,.20)','rgba(165,45,35,.22)','rgba(135,35,70,.24)'
];
function chapterTint(areaIdx){ return CHAPTER_TINT[areaIdx] || 'transparent'; }
function battleBgSVG(areaIdx){
  const th = CHAPTER_THEME[areaIdx] || 'plains';
  if(th === 'fire'){
    return `<svg class="sbg" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="320" fill="url(#g-sky-fire)"/>
      <circle cx="540" cy="86" r="46" fill="#ffd885" opacity=".25"/><circle cx="540" cy="86" r="26" fill="#ffecb3" opacity=".65"/>
      <path d="M0 155 Q120 110 260 148 Q420 105 560 140 Q690 98 800 135 L800 210 L0 210 Z" fill="#2c1212"/>
      <!-- 燃烧战船 -->
      <g>
        <path d="M120 185 L220 185 L205 202 L135 202 Z" fill="#1e0d0b"/>
        <path d="M150 185 L150 138 M185 185 L185 148" stroke="#1e0d0b" stroke-width="4"/>
        <path d="M148 158 C140 132 165 112 162 142 C170 118 192 135 178 164 Z" fill="url(#g-fire)" opacity=".92" class="anim-flicker"/>
      </g>
      <g>
        <path d="M510 188 L645 188 L628 206 L528 206 Z" fill="#1a0b09"/>
        <path d="M552 188 L552 130 M596 188 L596 142" stroke="#1a0b09" stroke-width="4"/>
        <path d="M542 168 C535 126 575 94 574 134 C584 104 615 126 600 166 Z" fill="url(#g-fire)" opacity=".95" class="anim-flicker"/>
      </g>
      <rect y="198" width="800" height="122" fill="#221010"/>
      <ellipse cx="170" cy="212" rx="70" ry="7" fill="#ff7d26" opacity=".45"/>
      <ellipse cx="578" cy="215" rx="95" ry="9" fill="#ff9436" opacity=".48"/>
      <path d="M0 245 Q200 232 400 246 Q600 260 800 240 L800 320 L0 320 Z" fill="#3a2117"/>
      <path d="M0 245 Q200 232 400 246 Q600 260 800 240" fill="none" stroke="#8a4b2b" stroke-width="3"/>
      <g fill="#ffcf6b" opacity=".8">
        <circle cx="190" cy="120" r="2.2"/><circle cx="320" cy="90" r="1.8"/><circle cx="460" cy="130" r="2.5"/><circle cx="650" cy="100" r="2"/><circle cx="710" cy="160" r="1.6"/>
      </g>
    </svg>`;
  }
  if(th === 'mountain'){
    return `<svg class="sbg" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="320" fill="url(#g-sky-mtn)"/>
      <circle cx="660" cy="70" r="34" fill="#fff8dc" opacity=".7"/>
      <path d="M0 180 L110 85 L220 155 L340 60 L470 148 L590 78 L720 142 L800 110 L800 240 L0 240 Z" fill="#3c666d" opacity=".7"/>
      <path d="M0 205 L140 120 L290 190 L440 115 L580 185 L710 128 L800 175 L800 260 L0 260 Z" fill="#2a4c4b"/>
      <ellipse cx="260" cy="195" rx="220" ry="22" fill="#e5f2ea" opacity=".32"/>
      <ellipse cx="620" cy="188" rx="200" ry="20" fill="#e5f2ea" opacity=".28"/>
      <path d="M0 232 Q240 218 460 234 Q640 246 800 226 L800 320 L0 320 Z" fill="#3d4939"/>
      <path d="M0 236 Q240 222 460 238 Q640 250 800 230 L800 320 L0 320 Z" fill="#5c5342" opacity=".75"/>
      <!-- 松柏 -->
      <g fill="#1c3527"><path d="M62 232 l14-36 14 36z"/><path d="M64 214 l12-26 12 26z"/><path d="M720 226 l16-40 16 40z"/><path d="M722 206 l14-30 14 30z"/></g>
    </svg>`;
  }
  if(th === 'palace'){
    return `<svg class="sbg" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="320" fill="url(#g-sky-palace)"/>
      <path d="M0 175 L160 120 L310 162 L490 112 L680 158 L800 126 L800 240 L0 240 Z" fill="#352433" opacity=".65"/>
      <!-- 雄关城楼 -->
      <rect x="0" y="168" width="800" height="72" fill="#3c3230"/>
      <path d="M0 168 h40v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h30v14h30v-14h40" fill="none" stroke="#241c1a" stroke-width="5"/>
      <rect x="330" y="114" width="140" height="54" fill="#63261d"/>
      <path d="M300 118 L400 72 L500 118 Z" fill="url(#g-roof-gold)" stroke="#24150e" stroke-width="2"/>
      <path d="M318 142 L400 108 L482 142 Z" fill="url(#g-roof-red)" stroke="#24150e" stroke-width="2"/>
      <circle cx="310" cy="166" r="6" fill="#ff9e3d" opacity=".9" class="anim-flicker"/>
      <circle cx="490" cy="166" r="6" fill="#ff9e3d" opacity=".9" class="anim-flicker"/>
      <rect y="232" width="800" height="88" fill="#4f433b"/>
      <path d="M0 232 L800 232 M0 264 L800 264 M0 296 L800 296" stroke="#2e2420" stroke-width="2" opacity=".6"/>
      <path d="M120 232 L70 320 M280 232 L250 320 M520 232 L550 320 M680 232 L730 320" stroke="#2e2420" stroke-width="2" opacity=".5"/>
    </svg>`;
  }
  // plains（落日黄土关隘战场）
  return `<svg class="sbg" viewBox="0 0 800 320" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="320" fill="url(#g-sky-plains)"/>
    <circle cx="410" cy="128" r="56" fill="#fff0ad" opacity=".32"/><circle cx="410" cy="128" r="34" fill="#fff6cc" opacity=".78"/>
    <path d="M0 178 Q160 120 330 165 Q520 112 670 156 Q750 132 800 148 L800 240 L0 240 Z" fill="#825134" opacity=".72"/>
    <path d="M0 202 Q200 168 410 198 Q610 166 800 194 L800 260 L0 260 Z" fill="#633b25"/>
    <!-- 远方旌旗 -->
    <g stroke="#2a160c" stroke-width="2.5">
      <line x1="150" y1="196" x2="150" y2="144"/><path d="M150 144 L178 152 L150 162 Z" fill="#c93827"/>
      <line x1="635" y1="192" x2="635" y2="138"/><path d="M635 138 L665 147 L635 157 Z" fill="#2e9e4f"/>
      <line x1="670" y1="196" x2="670" y2="152"/><path d="M670 152 L694 159 L670 168 Z" fill="#d9a21b"/>
    </g>
    <path d="M0 226 Q250 212 500 228 Q680 238 800 220 L800 320 L0 320 Z" fill="#7d5932"/>
    <path d="M0 242 Q260 228 520 245 Q690 255 800 238 L800 320 L0 320 Z" fill="#5e3f22"/>
    <g fill="#422914" opacity=".55"><ellipse cx="220" cy="272" rx="48" ry="6"/><ellipse cx="590" cy="285" rx="64" ry="8"/></g>
  </svg>`;
}

// 大本营 4-3-4 无重叠坐标（百分比）
const BASE_POS = {
  quarry:   { x: 14, y: 19 },
  academy:  { x: 38, y: 16 },
  barracks: { x: 62, y: 16 },
  workshop: { x: 86, y: 19 },
  lumber:   { x: 17, y: 50 },
  hq:       { x: 50, y: 49 },
  smith:    { x: 83, y: 50 },
  farm:     { x: 14, y: 81 },
  granary:  { x: 38, y: 83 },
  market:   { x: 62, y: 83 },
  dojo:     { x: 86, y: 81 }
};

function cityTitle(hqLv){
  if(hqLv >= 10) return '皇都帝城';
  if(hqLv >= 6)  return '雄伟王城';
  if(hqLv >= 3)  return '坚固郡城';
  return '初建营寨';
}

// 交互式大本营全景地形与石板道路 SVG（800x600）
function baseMapSVG(hqLv, builtMap){
  builtMap = builtMap || {};
  const cx = BASE_POS.hq.x * 8, cy = BASE_POS.hq.y * 6;
  // 从主公府辐射至各建筑的石板路
  let roads = '';
  for(const id in BASE_POS){
    if(id === 'hq') continue;
    const tx = BASE_POS[id].x * 8, ty = BASE_POS[id].y * 6;
    const on = builtMap[id] > 0;
    roads += on
      ? `<line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" stroke="#3e2a17" stroke-width="18" stroke-linecap="round" opacity=".55"/>
         <line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" stroke="#d9b478" stroke-width="11" stroke-linecap="round"/>
         <line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" stroke="#fff0c2" stroke-width="3" stroke-dasharray="6 10" stroke-linecap="round" opacity=".65"/>`
      : `<line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" stroke="#7d6a4c" stroke-width="6" stroke-dasharray="10 10" stroke-linecap="round" opacity=".5"/>`;
  }
  // 随主公府等级进化的内城城墙
  let wall = '';
  if(hqLv >= 10){
    wall = `<ellipse cx="400" cy="296" rx="140" ry="96" fill="#4f4338" stroke="url(#g-gold)" stroke-width="10"/>
            <ellipse cx="400" cy="296" rx="126" ry="84" fill="#c9ae7e" stroke="#6c4d27" stroke-width="3"/>`;
  } else if(hqLv >= 6){
    wall = `<ellipse cx="400" cy="296" rx="134" ry="92" fill="#5e241b" stroke="#e5b13a" stroke-width="8"/>
            <ellipse cx="400" cy="296" rx="122" ry="82" fill="#cbb287" stroke="#5c4020" stroke-width="2"/>`;
  } else if(hqLv >= 3){
    wall = `<ellipse cx="400" cy="296" rx="128" ry="88" fill="#635e54" stroke="#9b9487" stroke-width="7"/>
            <ellipse cx="400" cy="296" rx="116" ry="78" fill="#c9b28a" stroke="#6b5636" stroke-width="2"/>`;
  } else {
    wall = `<ellipse cx="400" cy="296" rx="122" ry="82" fill="none" stroke="#8a5a2c" stroke-width="6" stroke-dasharray="16 8"/>
            <ellipse cx="400" cy="296" rx="112" ry="74" fill="#cbb58e" opacity=".75"/>`;
  }
  return `<svg class="bm-bg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="800" height="600" fill="url(#g-grass)"/>
    <!-- 远山墨韵 -->
    <path d="M0 140 Q140 20 310 92 Q470 10 640 82 Q740 30 800 88 L800 0 L0 0 Z" fill="#2c594e" opacity=".55"/>
    <path d="M0 100 Q180 15 380 65 Q590 0 800 68 L800 0 L0 0 Z" fill="#1f4038" opacity=".4"/>
    <!-- 区域地形：左上采石山崖 -->
    <path d="M0 0 L240 0 Q200 130 95 165 L0 190 Z" fill="#6f6a60"/>
    <path d="M0 0 L190 0 Q155 100 60 125 L0 140 Z" fill="#8f897e"/>
    <!-- 右上翠竹高地 -->
    <ellipse cx="590" cy="95" rx="190" ry="75" fill="#3a6e42" opacity=".6"/>
    <!-- 左下金黄沃野 + 蜿蜒河流 -->
    <path d="M0 420 Q120 390 220 460 Q280 515 245 600 L0 600 Z" fill="#8aa849" opacity=".55"/>
    <path d="M0 540 Q130 480 260 530 Q410 585 520 600 L0 600 Z" fill="url(#g-water)"/>
    <path d="M20 552 Q140 500 265 544" fill="none" stroke="#c8ffff" stroke-width="3" opacity=".55" class="anim-water"/>
    <!-- 右下市集平坦黄土广场 -->
    <ellipse cx="600" cy="495" rx="185" ry="90" fill="#c7a774" opacity=".42"/>
    <!-- 辐射道路 -->
    ${roads}
    <!-- 中央进化城墙 -->
    ${wall}
    <!-- 点缀松树 -->
    <g>
      <circle cx="242" cy="242" r="14" fill="#1e4926"/><circle cx="232" cy="252" r="11" fill="#2d6636"/>
      <circle cx="60" cy="250" r="16" fill="#1e4926"/><circle cx="76" cy="264" r="12" fill="#2d6636"/>
      <circle cx="578" cy="222" r="13" fill="#20512a"/><circle cx="745" cy="225" r="15" fill="#1d4423"/>
      <circle cx="28" cy="368" r="15" fill="#1d4423"/><circle cx="760" cy="382" r="14" fill="#25542b"/>
      <circle cx="490" cy="540" r="11" fill="#2d6636"/><circle cx="308" cy="560" r="13" fill="#1d4423"/>
    </g>
    <!-- 浮云 -->
    <g fill="#fff8e0" opacity=".25">
      <ellipse cx="180" cy="44" rx="46" ry="12"/><ellipse cx="640" cy="40" rx="52" ry="13"/>
    </g>
  </svg>`;
}

// 11 座斜视角古风建筑插画 SVG（viewBox="0 0 80 80"）
function bldSVG(id){
  const ink = '#24140b';
  const m = {
    hq: `<g stroke="${ink}" stroke-width="1.8" stroke-linejoin="round">
      <rect x="14" y="58" width="52" height="11" rx="2" fill="url(#g-stone)"/>
      <rect x="20" y="39" width="40" height="20" fill="url(#g-crimson)"/>
      <rect x="33" y="45" width="14" height="14" fill="#2a160c"/>
      <rect x="36" y="48" width="8" height="11" fill="url(#g-gold)" opacity=".45"/>
      <path d="M10 42 L40 24 L70 42 Z" fill="url(#g-roof-red)"/>
      <rect x="26" y="21" width="28" height="12" fill="url(#g-crimson)"/>
      <path d="M17 24 L40 7 L63 24 Z" fill="url(#g-roof-gold)"/>
      <circle cx="40" cy="7" r="2.8" fill="#ffe98a"/>
      <line x1="17" y1="42" x2="17" y2="58" stroke="url(#g-gold)" stroke-width="2.2"/>
      <line x1="63" y1="42" x2="63" y2="58" stroke="url(#g-gold)" stroke-width="2.2"/>
    </g>`,
    farm: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <ellipse cx="40" cy="54" rx="31" ry="16" fill="url(#g-field)"/>
      <path d="M13 52 Q40 42 67 52 M15 58 Q40 48 65 58 M20 64 Q40 56 60 64" fill="none" stroke="#8a5a12" stroke-width="2"/>
      <rect x="12" y="30" width="22" height="14" fill="#d9c298"/>
      <path d="M8 31 L23 19 L38 31 Z" fill="url(#g-roof-gold)"/>
      <g transform="translate(55 40)">
        <g class="anim-spin-slow">
          <circle cx="0" cy="0" r="14" fill="none" stroke="url(#g-wood)" stroke-width="3.6"/>
          <line x1="-13" y1="0" x2="13" y2="0" stroke="url(#g-wood)" stroke-width="2"/>
          <line x1="0" y1="-13" x2="0" y2="13" stroke="url(#g-wood)" stroke-width="2"/>
          <line x1="-9" y1="-9" x2="9" y2="9" stroke="#6b3d17" stroke-width="1.6"/>
          <line x1="9" y1="-9" x2="-9" y2="9" stroke="#6b3d17" stroke-width="1.6"/>
        </g>
        <circle cx="0" cy="0" r="3" fill="url(#g-gold)"/>
      </g>
      <path d="M40 52 Q52 46 66 56 L66 64 L40 64 Z" fill="url(#g-water)" opacity=".85"/>
    </g>`,
    lumber: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M12 42 L24 14 L36 42 Z" fill="#235c31"/>
      <path d="M15 30 L24 10 L33 30 Z" fill="#357d42"/>
      <rect x="22" y="42" width="4" height="14" fill="#5c3518"/>
      <rect x="34" y="34" width="32" height="22" fill="url(#g-wood)"/>
      <path d="M29 36 L50 20 L71 36 Z" fill="#6b4423"/>
      <rect x="45" y="42" width="10" height="14" fill="#2a160c"/>
      <ellipse cx="22" cy="58" rx="9" ry="4" fill="#e5b880"/><ellipse cx="32" cy="61" rx="9" ry="4" fill="#d6a36b"/>
      <rect x="14" y="54" width="18" height="8" rx="3" fill="url(#g-wood)"/>
    </g>`,
    quarry: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M10 62 L18 22 L42 14 L68 28 L72 62 Z" fill="url(#g-stone)"/>
      <path d="M18 22 L38 38 L32 62 L10 62 Z" fill="#9a958b"/>
      <path d="M38 38 L68 28 L72 62 L32 62 Z" fill="#5d5850"/>
      <line x1="48" y1="22" x2="62" y2="56" stroke="url(#g-wood)" stroke-width="3.6"/>
      <line x1="62" y1="24" x2="36" y2="50" stroke="url(#g-wood)" stroke-width="3"/>
      <rect x="26" y="48" width="15" height="12" rx="2" fill="#d9d2c5"/>
      <path d="M48 22 L48 38" stroke="#2d1a0d" stroke-width="1.6"/>
    </g>`,
    granary: `<g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round">
      <rect x="12" y="58" width="56" height="10" rx="2" fill="url(#g-stone)"/>
      <rect x="17" y="34" width="46" height="26" fill="#dfd2b4"/>
      <path d="M11 36 L40 12 L69 36 Z" fill="url(#g-roof-teal)"/>
      <rect x="33" y="43" width="14" height="17" fill="url(#g-wood)"/>
      <ellipse cx="22" cy="56" rx="7" ry="6" fill="url(#g-field)"/>
      <ellipse cx="58" cy="56" rx="7" ry="6" fill="url(#g-field)"/>
      <circle cx="40" cy="24" r="3" fill="url(#g-gold)"/>
    </g>`,
    academy: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <line x1="12" y1="62" x2="12" y2="20" stroke="#2e7d47" stroke-width="3.2"/>
      <line x1="68" y1="62" x2="68" y2="24" stroke="#2e7d47" stroke-width="3.2"/>
      <rect x="16" y="58" width="48" height="8" rx="2" fill="url(#g-stone)"/>
      <rect x="21" y="34" width="38" height="24" fill="#f3e6ca"/>
      <rect x="33" y="42" width="14" height="16" fill="#5b3a22"/>
      <path d="M11 37 L40 15 L69 37 Z" fill="url(#g-roof-teal)"/>
      <path d="M11 37 Q40 28 69 37" fill="none" stroke="url(#g-gold)" stroke-width="1.8"/>
      <circle cx="20" cy="40" r="3.4" fill="#ff5a36"/><circle cx="60" cy="40" r="3.4" fill="#ff5a36"/>
      <circle cx="40" cy="27" r="3" fill="url(#g-gold)"/>
    </g>`,
    market: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <rect x="12" y="58" width="56" height="8" fill="#c9ae7e"/>
      <rect x="16" y="38" width="48" height="20" fill="#8a5a2c"/>
      <path d="M10 40 L18 20 L62 20 L70 40 Z" fill="url(#g-roof-red)"/>
      <path d="M26 20 L24 40 M40 20 L40 40 M54 20 L56 40" stroke="#fff3c2" stroke-width="5"/>
      <circle cx="26" cy="52" r="4.5" fill="url(#g-gold)"/><circle cx="40" cy="52" r="4.5" fill="url(#g-gold)"/><circle cx="54" cy="52" r="4.5" fill="url(#g-gold)"/>
      <circle cx="15" cy="43" r="3.5" fill="#ffcf4a"/><circle cx="65" cy="43" r="3.5" fill="#ffcf4a"/>
    </g>`,
    barracks: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <path d="M12 60 L26 24 L54 24 L68 60 Z" fill="#e8dcc0"/>
      <path d="M26 24 L40 16 L54 24 Z" fill="url(#g-crimson)"/>
      <path d="M32 60 L40 38 L48 60 Z" fill="#3a2315"/>
      <line x1="18" y1="62" x2="18" y2="10" stroke="url(#g-wood)" stroke-width="3"/>
      <path d="M18 10 L36 16 L18 24 Z" fill="url(#g-crimson)"/>
      <circle cx="63" cy="52" r="8" fill="#fff3d6" stroke="#b8291d" stroke-width="2.4"/>
      <circle cx="63" cy="52" r="3" fill="#b8291d"/>
    </g>`,
    smith: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <rect x="14" y="34" width="52" height="28" rx="3" fill="url(#g-stone)"/>
      <path d="M10 36 L34 18 L66 36 Z" fill="#4f2a1d"/>
      <rect x="52" y="10" width="12" height="24" fill="#3d3834"/>
      <path d="M24 62 L24 44 C24 38 40 38 40 44 L40 62 Z" fill="#1e100c"/>
      <path d="M27 60 C27 49 34 44 35 53 C38 48 39 55 37 60 Z" fill="url(#g-fire)" class="anim-flicker"/>
      <path d="M46 56 L62 56 L58 63 L50 63 Z M43 53 L64 53 L62 57 L45 57 Z" fill="url(#g-iron)"/>
    </g>`,
    dojo: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <rect x="10" y="56" width="60" height="10" rx="2" fill="url(#g-stone)"/>
      <rect x="18" y="32" width="44" height="24" fill="#dfd4b9"/>
      <path d="M10 34 L40 13 L70 34 Z" fill="url(#g-roof-red)"/>
      <rect x="31" y="38" width="18" height="18" fill="#5b3419"/>
      <!-- 木人桩 -->
      <line x1="20" y1="58" x2="20" y2="42" stroke="url(#g-wood)" stroke-width="4.5"/>
      <line x1="15" y1="47" x2="25" y2="47" stroke="url(#g-wood)" stroke-width="2.6"/>
      <!-- 兵器架 -->
      <line x1="59" y1="58" x2="59" y2="39" stroke="url(#g-steel)" stroke-width="2.4"/>
      <line x1="65" y1="58" x2="65" y2="41" stroke="url(#g-gold)" stroke-width="2.4"/>
    </g>`,
    workshop: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round">
      <rect x="14" y="32" width="52" height="30" rx="3" fill="#5e4938"/>
      <path d="M9 34 L40 12 L71 34 Z" fill="url(#g-iron)"/>
      <g transform="translate(30 46)">
        <circle cx="0" cy="0" r="12" fill="url(#g-gold)" class="anim-spin-slow" stroke="#3c2208" stroke-width="1.8" stroke-dasharray="5 3"/>
        <circle cx="0" cy="0" r="4" fill="#2a160c"/>
      </g>
      <path d="M46 58 L46 42 L60 42 L60 58 Z" fill="#1e100c"/>
      <path d="M49 56 C49 47 54 43 56 50 C59 46 59 53 57 56 Z" fill="url(#g-fire)" class="anim-flicker"/>
      <rect x="52" y="10" width="9" height="16" fill="url(#g-steel)"/>
    </g>`
  };
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${m[id]||m.hq}</svg>`;
}

// 主动军令图标（viewBox="0 0 24 24"）
function orderIcon(id){
  const m = {
    charge: `<g stroke="#2a1308" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
      <line x1="6" y1="21" x2="6" y2="3" stroke="url(#g-gold)" stroke-width="2.4"/>
      <path d="M6 4 C11 3 15 6 20 5 L17 9.5 L20 14 C15 15 11 12 6 13 Z" fill="url(#g-crimson)"/>
      <path d="M9 8.5 L14 8.5" stroke="#ffe599" stroke-width="1.4"/>
      <circle cx="6" cy="3" r="1.6" fill="url(#g-gold)"/>
    </g>`,
    fire: `<g stroke="#2a1308" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M4 17 L16 5 M9 20 L20 9 M3 11 L11 3" stroke="url(#g-gold)" stroke-width="1.8"/>
      <path d="M16 5 L19 4 L18 7 Z M20 9 L22 7 L21 11 Z M11 3 L14 2 L13 5 Z" fill="#fff2b2"/>
      <path d="M13 6 C14 3 18 2 18 6 C16 8 13 9 13 6 Z" fill="url(#g-fire)"/>
      <path d="M15 11 C17 7 21 6 21 11 C19 13 15 14 15 11 Z" fill="url(#g-fire)"/>
    </g>`,
    morale: `<g stroke="#2a1308" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="12" cy="12" rx="7.5" ry="6.5" fill="url(#g-crimson)"/>
      <ellipse cx="12" cy="12" rx="5.2" ry="4.5" fill="url(#g-gold)"/>
      <circle cx="12" cy="12" r="1.8" fill="#a8281c"/>
      <line x1="4" y1="19" x2="10" y2="14" stroke="#f0c24d" stroke-width="2"/>
      <line x1="20" y1="19" x2="14" y2="14" stroke="#f0c24d" stroke-width="2"/>
      <circle cx="4" cy="19" r="1.5" fill="#fff2a8"/><circle cx="20" cy="19" r="1.5" fill="#fff2a8"/>
    </g>`
  };
  return `<svg class="oi" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">${m[id]||m.charge}</svg>`;
}

// 6 种战场随机奇遇矢量插画（viewBox="0 0 64 64"）
function encounterSVG(type){
  const ink = '#24130a';
  const m = {
    // 运粮车：木车+金元宝+粮袋
    cart: `<g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
      <line x1="6" y1="36" x2="18" y2="36" stroke="url(#g-wood)" stroke-width="3.2"/>
      <rect x="16" y="28" width="38" height="16" rx="3" fill="url(#g-wood)"/>
      <path d="M19 28 C19 18 32 16 34 28 Z" fill="url(#g-field)"/>
      <path d="M32 28 C34 15 48 16 51 28 Z" fill="url(#g-gold)"/>
      <path d="M22 25 C22 20 29 20 29 25" fill="none" stroke="#fff3b2" stroke-width="1.4"/>
      <ellipse cx="42" cy="21" rx="7" ry="3.6" fill="#fff0a6"/>
      <rect x="18" y="34" width="34" height="3" fill="url(#g-gold)" stroke="none"/>
      <circle cx="24" cy="46" r="8" fill="#5e3618"/>
      <circle cx="24" cy="46" r="3" fill="url(#g-gold)"/>
      <circle cx="46" cy="46" r="8" fill="#5e3618"/>
      <circle cx="46" cy="46" r="3" fill="url(#g-gold)"/>
    </g>`,
    // 赤兔马：奔腾赤红烈马+金鬃流焰
    chitu: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M10 38 C4 34 6 24 16 26 C12 31 14 36 10 38 Z" fill="url(#g-fire)"/>
      <path d="M16 34 C19 26 30 24 41 26 L46 15 C51 11 56 15 58 21 L52 24 L47 34 L53 45 L47 47 L42 38 L29 38 L23 48 L17 46 L21 37 Z" fill="url(#g-crimson)"/>
      <path d="M40 24 C40 16 47 10 53 12 C49 16 46 21 46 26 Z" fill="url(#g-gold)"/>
      <path d="M47 17 L50 18" stroke="#fff" stroke-width="1.8"/>
      <circle cx="51" cy="18" r="1.4" fill="#1e0b08"/>
      <path d="M29 31 L39 31" stroke="url(#g-gold)" stroke-width="2.4"/>
      <path d="M22 47 L26 51 M48 46 L52 50" stroke="#ffe580" stroke-width="2.2"/>
    </g>`,
    // 南华仙卷：青金光芒古卷+祥云
    scroll: `<g stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="32" cy="32" r="23" fill="url(#g-cyan)" opacity=".28" stroke="none"/>
      <rect x="14" y="18" width="36" height="28" rx="4" fill="#f7e2a8" transform="rotate(-8 32 32)"/>
      <rect x="10" y="14" width="8" height="36" rx="4" fill="url(#g-gold)" transform="rotate(-8 14 32)"/>
      <rect x="46" y="14" width="8" height="36" rx="4" fill="url(#g-gold)" transform="rotate(-8 50 32)"/>
      <path d="M23 26 L40 24 M24 32 L41 30 M25 38 L37 37" stroke="#2c7a58" stroke-width="2"/>
      <path d="M18 52 C22 48 28 50 31 53 C36 49 44 50 47 54" fill="none" stroke="#a6f5ff" stroke-width="2.2"/>
    </g>`,
    // 陨铁宝匣：玄铁金边宝箱+电芒
    ironbox: `<g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
      <rect x="11" y="25" width="42" height="27" rx="4" fill="url(#g-iron)"/>
      <path d="M9 28 C9 16 20 12 32 12 C44 12 55 16 55 28 Z" fill="url(#g-steel)"/>
      <rect x="11" y="25" width="42" height="5" fill="url(#g-gold)"/>
      <rect x="28" y="24" width="8" height="12" rx="2" fill="url(#g-gold)"/>
      <circle cx="32" cy="30" r="1.8" fill="#2a160c"/>
      <path d="M18 14 L15 7 M32 10 L32 3 M46 14 L49 7" stroke="#9be7ff" stroke-width="2.4"/>
      <circle cx="20" cy="40" r="2.2" fill="url(#g-gold)"/><circle cx="44" cy="40" r="2.2" fill="url(#g-gold)"/>
    </g>`,
    // 财神锦囊：朱红金线锦囊+元宝
    goldbag: `<g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
      <path d="M24 18 L20 10 L29 14 L32 8 L35 14 L44 10 L40 18 Z" fill="url(#g-gold)"/>
      <path d="M22 19 C10 26 10 50 22 54 C28 56 36 56 42 54 C54 50 54 26 42 19 Z" fill="url(#g-crimson)"/>
      <path d="M21 20 Q32 25 43 20" fill="none" stroke="url(#g-gold)" stroke-width="3.2"/>
      <circle cx="32" cy="38" r="10" fill="url(#g-gold)"/>
      <rect x="28.5" y="34.5" width="7" height="7" fill="#9c2217" stroke="url(#g-gold)" stroke-width="1"/>
      <path d="M40 24 Q45 27 46 33" fill="none" stroke="#ff9a7a" stroke-width="1.6" opacity=".7"/>
    </g>`,
    // 三国小考官（孔明锦囊）：翠玉金边锦囊+羽扇+问号
    quiz: `<g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="32" cy="34" r="24" fill="url(#g-cyan)" opacity=".26" stroke="none"/>
      <path d="M42 22 C47 11 56 8 58 14 C55 20 50 25 44 27 Z" fill="url(#g-white-robe)"/>
      <path d="M45 24 L54 14" stroke="#6aa2ab" stroke-width="1.2"/>
      <path d="M23 19 L19 11 L28 15 L32 9 L36 15 L45 11 L41 19 Z" fill="url(#g-gold)"/>
      <path d="M21 20 C9 27 9 50 21 55 C28 57 36 57 43 55 C55 50 55 27 43 20 Z" fill="url(#g-jade)"/>
      <path d="M20 21 Q32 27 44 21" fill="none" stroke="url(#g-gold)" stroke-width="3.2"/>
      <circle cx="32" cy="39" r="11.5" fill="url(#g-gold)"/>
      <path d="M28.2 35.5 C28.2 32 35.8 32 35.8 35.8 C35.8 38.4 32 38.6 32 41.2" fill="none" stroke="#184730" stroke-width="2.6"/>
      <circle cx="32" cy="44.8" r="1.7" fill="#184730" stroke="none"/>
      <path d="M16 32 Q15 39 18 45" fill="none" stroke="#a6f5c9" stroke-width="1.5" opacity=".75"/>
    </g>`
  };
  return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${m[type]||m.goldbag}</svg>`;
}

// 8 匹三国名马坐骑插画 SVG（viewBox="0 0 80 80"，全部复用 #sgDefs 渐变）
function mountSVG(id){
  const ink = '#22120a';
  // 动态奔马基础轮廓辅助（面向右侧，四蹄腾空跃起，不同名马配独特姿态与特效）
  const baseHorse = (coat, mane, tail, saddle, trim, extra, hooves) => `
    <g stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
      ${extra || ''}
      <!-- 尾巴 -->
      ${tail}
      <!-- 后远腿 -->
      <path d="M23 43 L16 55 L11 63 L16 65 L23 56 L29 45 Z" fill="${coat}"/>
      <!-- 前远腿 -->
      <path d="M47 41 L55 52 L65 56 L67 51 L58 47 L52 38 Z" fill="${coat}"/>
      <!-- 躯干与胸颈 -->
      <path d="M18 39 C20 30 33 28 45 31 L53 16 C56 12 63 14 68 20 L65 25 L59 24 L55 34 C57 42 52 48 44 47 L28 47 C21 47 17 44 18 39 Z" fill="${coat}"/>
      <!-- 后近腿 -->
      <path d="M26 42 L21 56 L17 65 L23 66 L28 57 L33 43 Z" fill="${coat}"/>
      <!-- 前近腿 -->
      <path d="M46 40 L52 54 L60 63 L65 60 L57 50 L53 38 Z" fill="${coat}"/>
      <!-- 蹄部 -->
      ${hooves || ''}
      <!-- 鬃毛 -->
      ${mane}
      <!-- 鞍鞯与马具 -->
      <path d="M31 31 C36 28 43 29 47 32 L45 43 C40 45 34 44 30 42 Z" fill="${saddle}"/>
      <path d="M33 33 L45 34 M32 39 L44 40" stroke="${trim}" stroke-width="1.6" fill="none"/>
      <path d="M51 35 L58 31 M47 30 L56 26" stroke="${trim}" stroke-width="1.5" fill="none"/>
      <!-- 头部细节 -->
      <path d="M58 15 L60 11 L63 15" fill="${coat}"/>
      <path d="M62 20 L68 21" stroke="#1b0e08" stroke-width="1.2" opacity=".4"/>
      <circle cx="60.5" cy="18.5" r="1.6" fill="#1c0d09"/>
      <circle cx="61" cy="18" r="0.6" fill="#fff" stroke="none"/>
      <path d="M65 22 L66.5 23.2" stroke="#1c0d09" stroke-width="1.2"/>
      <path d="M56 22 Q61 24 65 24" stroke="${trim}" stroke-width="1.6" fill="none"/>
    </g>`;

  const m = {
    // 快航：青碧踏浪神驹，跃过江波，银鞍
    kuaihang: baseHorse(
      'url(#g-horse-cyan)',
      `<path d="M53 15 C46 15 44 23 48 29 C49 23 52 19 56 17 Z" fill="url(#g-white-robe)"/>`,
      `<path d="M19 37 C10 34 6 42 12 49 C12 44 15 41 20 40 Z" fill="url(#g-white-robe)"/>`,
      'url(#g-steel)', '#e0f7ff',
      `<path d="M4 66 Q16 56 28 65 T52 65 T76 64 L76 76 L4 76 Z" fill="url(#g-water)" stroke="none" opacity=".82"/>
       <path d="M8 65 Q18 59 29 66 Q41 59 53 66 Q64 59 74 65" fill="none" stroke="#d8ffff" stroke-width="2"/>`,
      `<path d="M11 63 L16 65 L14 68 L9 66 Z M17 65 L23 66 L22 69 L16 68 Z M60 63 L65 60 L67 63 L62 66 Z M65 56 L67 51 L70 53 L68 58 Z" fill="url(#g-steel)"/>`
    ),
    // 的卢：雪白跃溪骏马，额点金星，翠玉鞍鞯
    dilu: baseHorse(
      'url(#g-horse-white)',
      `<path d="M53 15 C46 14 43 22 47 29 C49 23 51 19 56 17 Z" fill="url(#g-cyan)"/>`,
      `<path d="M19 36 C10 31 5 40 12 48 C13 43 15 40 20 39 Z" fill="url(#g-cyan)"/>`,
      'url(#g-jade)', 'url(#g-gold)',
      `<circle cx="40" cy="40" r="32" fill="url(#g-jade)" opacity=".14" stroke="none"/>
       <path d="M62 12 L64 7 L66 12 L71 13 L66 15 L64 19 L62 15 L58 13 Z" fill="#fff09a" stroke="none"/>`,
      `<path d="M11 63 L16 65 L15 68 L10 66 Z M17 65 L23 66 L22 69 L16 68 Z M60 63 L65 60 L67 63 L62 66 Z M65 56 L67 51 L70 53 L68 58 Z" fill="url(#g-gold)"/>`
    ),
    // 绝影：乌夜疾影战马，紫蓝残影疾风纹
    jueying: baseHorse(
      'url(#g-horse-black)',
      `<path d="M53 15 C44 13 40 21 46 30 C48 23 51 19 56 17 Z" fill="url(#g-purple)"/>`,
      `<path d="M19 36 C7 31 3 41 11 49 C12 43 15 40 20 39 Z" fill="url(#g-purple)"/>`,
      'url(#g-dark-robe)', 'url(#g-cyan)',
      `<g stroke="#9d7bff" stroke-width="2.2" opacity=".75" fill="none">
         <path d="M4 28 L24 28"/><path d="M2 36 L16 36"/><path d="M6 45 L18 45"/>
       </g>
       <circle cx="40" cy="40" r="30" fill="url(#g-purple)" opacity=".16" stroke="none"/>`,
      `<path d="M11 63 L16 65 L15 68 L10 66 Z M17 65 L23 66 L22 69 L16 68 Z M60 63 L65 60 L67 63 L62 66 Z M65 56 L67 51 L70 53 L68 58 Z" fill="url(#g-purple)"/>`
    ),
    // 沙里飞：西凉金栗神驹，赤绸流带与黄沙弧光
    shalifei: baseHorse(
      'url(#g-horse-sand)',
      `<path d="M53 15 C45 14 42 22 47 30 C49 24 51 19 56 17 Z" fill="url(#g-wood)"/>`,
      `<path d="M19 36 C8 32 4 42 12 50 C13 44 15 40 20 39 Z" fill="url(#g-wood)"/>`,
      'url(#g-crimson)', 'url(#g-gold)',
      `<path d="M6 58 Q26 48 48 60 Q60 66 74 58" fill="none" stroke="url(#g-gold)" stroke-width="3" opacity=".6"/>
       <path d="M50 32 Q32 24 14 18 Q24 27 42 36 Z" fill="url(#g-crimson)" opacity=".92"/>`,
      `<path d="M11 63 L16 65 L15 68 L10 66 Z M17 65 L23 66 L22 69 L16 68 Z M60 63 L65 60 L67 63 L62 66 Z M65 56 L67 51 L70 53 L68 58 Z" fill="#4e2b10"/>`
    ),
    // 踏雪乌骓：墨黑虎躯四蹄雪白，青铜面甲与朱红马缨
    wuzhui: baseHorse(
      'url(#g-horse-black)',
      `<path d="M53 15 C46 13 43 22 47 30 C49 23 51 19 56 17 Z" fill="#2c323f"/>
       <path d="M55 15 L63 14 L67 22 L61 24 L57 20 Z" fill="url(#g-gold)"/>`,
      `<path d="M19 36 C9 32 5 41 12 50 C13 44 15 40 20 39 Z" fill="#2c323f"/>`,
      'url(#g-crimson)', 'url(#g-gold)',
      `<path d="M53 31 Q58 37 54 44 L50 38 Z" fill="url(#g-crimson)"/>
       <circle cx="40" cy="40" r="32" fill="url(#g-steel)" opacity=".12" stroke="none"/>`,
      `<path d="M11 60 L18 62 L15 68 L9 65 Z M17 62 L24 63 L22 69 L15 68 Z M58 60 L65 57 L68 62 L61 65 Z M63 54 L67 50 L71 54 L66 58 Z" fill="url(#g-white-robe)"/>`
    ),
    // 照夜玉狮子：冰白夜光神驹，银蓝狮鬃，星辰光环
    yushizi: baseHorse(
      'url(#g-horse-white)',
      `<path d="M54 14 C44 10 37 19 42 29 C45 27 46 31 48 31 C50 24 52 19 56 17 Z" fill="url(#g-cyan)"/>`,
      `<path d="M19 36 C8 29 3 40 10 51 C14 48 14 43 20 40 Z" fill="url(#g-cyan)"/>`,
      'url(#g-blue-robe)', '#fff4c2',
      `<circle cx="40" cy="39" r="34" fill="url(#g-cyan)" opacity=".22" stroke="none"/>
       <g fill="#fff8d6" stroke="none">
         <circle cx="15" cy="18" r="2.2"/><circle cx="70" cy="14" r="1.8"/><circle cx="69" cy="43" r="2"/><circle cx="12" cy="60" r="1.5"/>
       </g>`,
      `<path d="M11 63 L16 65 L15 68 L10 66 Z M17 65 L23 66 L22 69 L16 68 Z M60 63 L65 60 L67 63 L62 66 Z M65 56 L67 51 L70 53 L68 58 Z" fill="url(#g-cyan)"/>`
    ),
    // 爪黄飞电：御用象牙白宝马，四蹄金黄，帝王金鞍红缰
    zhaohuang: baseHorse(
      'url(#g-horse-white)',
      `<path d="M53 15 C45 12 40 21 46 30 C48 23 51 19 56 17 Z" fill="url(#g-gold)"/>`,
      `<path d="M19 36 C9 30 4 41 11 50 C13 44 15 40 20 39 Z" fill="url(#g-gold)"/>`,
      'url(#g-gold)', 'url(#g-crimson)',
      `<circle cx="40" cy="40" r="33" fill="url(#g-gold)" opacity=".2" stroke="none"/>
       <path d="M14 24 L20 14 L18 23 L26 17 L18 28 Z" fill="#fff2a6" stroke="none"/>`,
      `<path d="M10 61 L17 63 L14 69 L8 66 Z M16 63 L24 64 L22 70 L15 68 Z M59 61 L66 58 L69 63 L62 66 Z M63 54 L68 49 L71 54 L66 59 Z" fill="url(#g-gold)"/>`
    ),
    // 赤兔马：赤红烈焰无双神驹，金焰鬃尾，踏火而生
    chitu: baseHorse(
      'url(#g-crimson)',
      `<path d="M54 14 C44 8 38 18 44 30 C46 25 49 21 56 17 Z" fill="url(#g-fire)"/>`,
      `<path d="M19 36 C6 28 1 40 9 52 C14 48 13 42 20 39 Z" fill="url(#g-fire)"/>`,
      'url(#g-gold)', '#7c170e',
      `<circle cx="40" cy="40" r="35" fill="url(#g-fire)" opacity=".22" stroke="none"/>
       <path d="M9 65 Q14 58 19 65 Q23 59 27 66 Z" fill="url(#g-fire)" stroke="none" opacity=".9"/>
       <path d="M57 62 Q63 53 69 61 Q66 67 60 66 Z" fill="url(#g-fire)" stroke="none" opacity=".9"/>`,
      `<path d="M10 62 L17 64 L14 69 L9 66 Z M16 64 L23 65 L22 69 L15 68 Z M59 62 L66 59 L68 63 L62 66 Z M64 55 L68 50 L71 54 L67 59 Z" fill="url(#g-gold)"/>`
    )
  };
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${m[id]||m.chitu}</svg>`;
}

// 导出到全局
window.SGArt = {
  RASTER_HEROES,
  ensureSvgDefs,
  avatarHTML,
  enemyAvatarHTML,
  duelOppAvatarHTML,
  weaponSVG,
  mountSVG,
  resIcon,
  tabIcon,
  techBadgeHTML,
  orderIcon,
  encounterSVG,
  battleBgSVG,
  chapterTint,
  BASE_POS,
  cityTitle,
  baseMapSVG,
  bldSVG
};
})();
