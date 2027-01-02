/* 口令军团：无需服务器。同学之间互发「战力名片码」「助威码」，在游戏里粘贴即可互相看到进度、比拼和互助。
   全部数据存在 S.lg（默认安全，不影响旧存档）。不含任何自由文本聊天，昵称由系统词库生成。 */
const LG_NAMES=['群雄军团','卧龙营','虎豹骑','锦帆军','白马义从','陷阵营','飞熊军','无当飞军'];
const LG_PRE=['虎将','飞将','卧龙','凤雏','银枪','铁骑','神射','霸王','锦帆','白马','青龙','玄武'];
const LG_SUF=['云长','翼德','子龙','孟起','汉升','仲谋','公瑾','伯符','子敬','奉先','孔明','孟德'];
const LG_GOALS=[30,100,250,500,1000,2000];   // 全军团累计通关数里程碑
const LG_MAX=30, LG_CHEER_OUT=3, LG_CHEER_IN=5;

function lgDay(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)}
function lgRid(n){let s='';const c='abcdefghjkmnpqrstuvwxyz23456789';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];return s}
function lgNick(){return LG_PRE[Math.floor(Math.random()*LG_PRE.length)]+'·'+LG_SUF[Math.floor(Math.random()*LG_SUF.length)]+Math.floor(Math.random()*90+10)}
function lg(){
  if(!S.lg||typeof S.lg!=='object')S.lg={};
  const L=S.lg;
  if(!L.id)L.id=lgRid(6);
  if(!L.nick)L.nick=lgNick();
  if(!L.name)L.name=LG_NAMES[0];
  if(!L.m||typeof L.m!=='object')L.m={};
  if(!L.goal||typeof L.goal!=='object')L.goal={};
  if(!L.sort)L.sort='st';
  const d=lgDay();
  if(!L.out||L.out.d!==d)L.out={d,ids:[]};
  if(!L.inn||L.inn.d!==d)L.inn={d,n:0,seen:{}};
  if(!L.used||typeof L.used!=='object')L.used={};   // 已使用过的助威码（去重）
  return L;
}
function lgHash(s){let h=2166136261;const k='sg-legion-7';s=k+s;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)}
function lgEnc(o){const j=JSON.stringify(o);return btoa(unescape(encodeURIComponent(j)))+'.'+lgHash(j)}
function lgDec(b){
  const p=b.split('.');if(p.length!==2)return null;
  try{const j=decodeURIComponent(escape(atob(p[0])));if(lgHash(j)!==p[1])return null;return JSON.parse(j)}catch(e){return null}
}
function lgClean(s,n){return String(s||'').replace(/[^\u4e00-\u9fa5·0-9A-Za-z]/g,'').slice(0,n)}
function lgNum(v,max){v=Math.floor(Number(v));return isFinite(v)&&v>0?Math.min(v,max||1e15):0}
function lgMine(){
  const L=lg();
  return{i:L.id,n:L.nick,g:L.name,s:S.stage,p:Math.floor(displayDps()),
    h:HEROES.filter(h=>S.heroes[h.id]).length,
    a:HEROES.filter(h=>S.awake[h.id]).length,
    w:WEAPONS.filter(w=>S.weapons[w.id]>0).length,
    m:MOUNTS.filter(m=>S.mounts&&S.mounts[m.id]>0).length,
    t:Math.floor(Date.now()/6e4)};
}
function lgCard(){return 'SGJ1.'+lgEnc(lgMine())}
function lgMembers(){
  const L=lg(),me=lgMine(),arr=Object.values(L.m).map(x=>Object.assign({},x));
  me.me=true;arr.push(me);return arr;
}
function lgActive(x){return x.me||(Math.floor(Date.now()/6e4)-x.t)<7*1440}
function lgBonus(){
  try{const n=lgMembers().filter(x=>!x.me&&lgActive(x)).length;return Math.min(10,n)*0.01}catch(e){return 0}
}
function lgTotal(){return lgMembers().reduce((s,x)=>s+Math.max(0,(x.s||1)-1),0)}
function lgClaimable(){
  try{const L=lg(),t=lgTotal();return LG_GOALS.filter((g,i)=>t>=g&&!L.goal[i]).length}catch(e){return 0}
}
function lgAge(x){
  if(x.me)return'刚刚';
  const m=Math.floor(Date.now()/6e4)-x.t;
  return m<60?'刚刚':m<1440?Math.floor(m/60)+'小时前':Math.floor(m/1440)+'天前';
}

/* ---------- 导入：名片码 / 助威码 ---------- */
function lgImport(){
  const el=$('lgIn');if(!el)return;
  const txt=el.value.trim();if(!txt)return toast('先粘贴同学发来的码哦');
  const L=lg();
  const lines=txt.split(/\s+/).filter(Boolean);
  let okCard=0,okCheer=0,bad=0,msgs=[];
  lines.forEach(s=>{
    const m=s.match(/(SG[JC]1)\.([A-Za-z0-9+/=]+\.[0-9a-z]+)/);
    if(!m){bad++;return}
    const o=lgDec(m[2]);if(!o){bad++;return}
    if(m[1]==='SGJ1'){
      const id=lgClean(o.i,8);if(!id||id===L.id){bad++;return}
      if(!L.m[id]&&Object.keys(L.m).length>=LG_MAX){msgs.push('军团已满 '+LG_MAX+' 人');return}
      const t=lgNum(o.t);
      if(L.m[id]&&L.m[id].t>t){return}
      L.m[id]={i:id,n:lgClean(o.n,12)||'无名勇士',g:lgClean(o.g,8),s:lgNum(o.s,9999)||1,p:lgNum(o.p),h:lgNum(o.h,40),a:lgNum(o.a,40),w:lgNum(o.w,40),m:lgNum(o.m,40),t:Math.min(t,Math.floor(Date.now()/6e4))};
      okCard++;
    }else{
      if(lgClean(o.to,8)!==L.id){msgs.push('这个助威码不是给你的');return}
      const from=lgClean(o.f,8),d=lgNum(o.d);
      const key=from+'-'+d;
      if(L.used[key]){msgs.push('这个助威码已经用过啦');return}
      if(d!==lgDay()){msgs.push('助威码只在发出当天有效');return}
      if(L.inn.n>=LG_CHEER_IN){msgs.push('今天收到的助威已达上限');return}
      L.used[key]=1;
      const keys=Object.keys(L.used);if(keys.length>120)keys.slice(0,keys.length-120).forEach(k=>delete L.used[k]);
      L.inn.n++;
      const g=mgold(S.stage)*15;S.gold+=g;okCheer++;
      msgs.push('收到 '+lgClean(o.fn,12)+' 的助威！+'+fmt(g)+' 金币');
    }
  });
  save();
  if(okCard||okCheer)sfx('up');
  toast(msgs.length?msgs[0]:okCard?('已添加/更新 '+okCard+' 位同学'):bad?'码不对，请检查是否复制完整':'已处理');
  if(!msgs.length&&!okCard&&!okCheer&&bad)return;
  openHelp(2);refresh();
}
function lgCopy(text,ok){
  const f=()=>{const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast(ok)}catch(e){toast('请长按手动复制')}t.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(()=>toast(ok)).catch(f);else f();
}
function lgCopyCard(){lgCopy(lgCard(),'名片码已复制！发给同学吧')}
function lgCheer(id){
  const L=lg(),x=L.m[id];if(!x)return;
  if(L.out.ids.includes(id)){return lgCopy(lgEnc0(id),'今天已经助威过 TA，助威码已重新复制')}
  if(L.out.ids.length>=LG_CHEER_OUT)return toast('今天最多助威 '+LG_CHEER_OUT+' 位同学，明天再来！');
  L.out.ids.push(id);
  const g=mgold(S.stage)*8;S.gold+=g;save();
  lgCopy(lgEnc0(id),'助威码已复制！发给 TA，你也得 '+fmt(g)+' 金币');
  sfx('up');openHelp(2);refresh();
}
function lgEnc0(id){return 'SGC1.'+lgEnc({f:lg().id,fn:lg().nick,to:id,d:lgDay()})}
function lgRemove(id){if(!confirm('要把这位同学移出名册吗？'))return;delete lg().m[id];save();openHelp(2)}
function lgReroll(){const L=lg();L.nick=lgNick();save();openHelp(2)}
function lgRename(){const L=lg();const i=LG_NAMES.indexOf(L.name);L.name=LG_NAMES[(i+1)%LG_NAMES.length];save();openHelp(2)}
function lgSort(k){lg().sort=k;save();openHelp(2)}
function lgClaim(i){
  const L=lg();if(L.goal[i]||lgTotal()<LG_GOALS[i])return;
  L.goal[i]=1;const g=mgold(S.stage)*60*(i+1);S.gold+=g;S.iron+=10*(i+1);save();sfx('awake');
  toast('🎁 军团里程碑达成！+'+fmt(g)+' 金币 +'+10*(i+1)+' 精铁');
  openHelp(2);refresh();
}

/* ---------- 界面 ---------- */
function lgRender(tabs){
  const L=lg(),arr=lgMembers(),tot=lgTotal(),bonus=lgBonus();
  const sk=L.sort;
  const key=x=>sk==='pw'?x.p:sk==='col'?(x.h*3+x.w*2+x.m*2+x.a*3):x.s;
  arr.sort((a,b)=>key(b)-key(a)||b.s-a.s);
  const medal=['🥇','🥈','🥉'];
  const rows=arr.map((x,i)=>{
    const act=!x.me&&!lgActive(x);
    const cheerDone=L.out.ids.includes(x.i);
    const btns=x.me?'<span class="tag jade">我</span>':`<button class="btn sm lg-b" onclick="lgCheer('${x.i}')">${cheerDone?'再复制':'📣助威'}</button><button class="lg-x" onclick="lgRemove('${x.i}')" aria-label="移除">✕</button>`;
    return `<div class="lg-row ${x.me?'me':''} ${act?'cold':''}"><div class="lg-rk">${medal[i]||(i+1)}</div>
      <div class="lg-mid"><b>${x.n}</b>${x.g&&x.g!==L.name?` <span class="small">[${x.g}]</span>`:''}<br>
      <span class="small">第 <b>${x.s}</b> 关 · 战力 ${fmt(x.p)} · ${lgAge(x)}</span><br>
      <span class="small">武将 ${x.h}/${HEROES.length} · 觉醒 ${x.a} · 神兵 ${x.w} · 名马 ${x.m}</span></div>
      <div class="lg-act">${btns}</div></div>`;
  }).join('');
  const goals=LG_GOALS.map((g,i)=>{
    const done=!!L.goal[i],can=!done&&tot>=g;
    return `<button class="lg-goal ${done?'done':can?'can':''}" ${can?`onclick="lgClaim(${i})"`:''}>${done?'✅':can?'🎁':'🔒'}<br>${g}</button>`;
  }).join('');
  const pct=Math.min(100,Math.floor(tot/LG_GOALS[LG_GOALS.length-1]*100));
  modal(`<h3>🏯 ${L.name}</h3>${tabs}
  <div class="lg-me">我的称号：<b>${L.nick}</b>
    <button class="btn sm off lg-mini" onclick="lgReroll()">换称号</button><button class="btn sm off lg-mini" onclick="lgRename()">换军团名</button></div>
  <div class="lg-how small">① 点「复制我的名片」发给同学（微信/QQ 都行）　② 把同学的码粘贴到下面，点「添加」，就能看到彼此进度　③ 点同学的「助威」复制助威码发给 TA，双方都得金币！</div>
  <div style="display:flex;gap:8px;margin:6px 0"><button class="btn sm" style="flex:1" onclick="lgCopyCard()">📋 复制我的名片</button></div>
  <textarea class="save-box" id="lgIn" placeholder="在这里粘贴同学的名片码或助威码（可一次粘贴多个，用空格隔开）" style="height:54px"></textarea>
  <button class="btn alt2 sm" style="width:100%;margin-top:6px" onclick="lgImport()">➕ 添加 / 使用</button>
  <div class="ach-banner">军团 <b>${arr.length}</b> 人 · 全军团累计通关 <b>${tot}</b> 关<br>
    军团加成：全军攻击 <b>+${Math.round(bonus*100)}%</b> <span class="small">（每位近 7 天更新过的同学 +1%，最多 +10%）</span>
    <div class="lg-bar"><i style="width:${pct}%"></i></div><div class="lg-goals">${goals}</div></div>
  <div class="sub lg-sort"><button class="btn sm ${sk==='st'?'':'off'}" onclick="lgSort('st')">关卡榜</button><button class="btn sm ${sk==='pw'?'':'off'}" onclick="lgSort('pw')">战力榜</button><button class="btn sm ${sk==='col'?'':'off'}" onclick="lgSort('col')">收藏榜</button></div>
  ${rows}
  <div class="small" style="margin:6px 0;text-align:center">每天可助威 ${LG_CHEER_OUT} 位（今日 ${L.out.ids.length}/${LG_CHEER_OUT}），可收 ${LG_CHEER_IN} 次（今日 ${L.inn.n}/${LG_CHEER_IN}）。名片要隔几天重新发一次，好友才能看到你的新进度。</div>
  <button class="btn off" style="width:100%" onclick="closeM()">关闭</button>`);
  updateDots();
}
