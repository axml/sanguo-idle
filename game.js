/* ===== 三国放置：群雄闯关 — 核心逻辑与图形化交互 (game.js) ===== */
'use strict';

let HEROES=[
{id:'liubei',n:'刘备',f:'蜀',c:'#2e9e4f',p:0,a:5,sk:'仁德天下',ti:'仁君',s:'字玄德，汉室宗亲。与关羽、张飞桃园结义，以仁德著称，后来建立蜀汉。'},
{id:'guanyu',n:'关羽',f:'蜀',c:'#2e9e4f',p:120,a:14,sk:'青龙斩',ti:'武圣',s:'字云长，红脸长髯，使青龙偃月刀，人称“武圣”。温酒斩华雄、过五关斩六将都是他的名场面。'},
{id:'zhangfei',n:'张飞',f:'蜀',c:'#2e9e4f',p:600,a:35,sk:'怒吼震天',ti:'万人敌',s:'字翼德，嗓门洪亮，长坂坡一声怒吼，吓退曹军追兵。使一杆丈八蛇矛。'},
{id:'zhaoyun',n:'赵云',f:'蜀',c:'#2e9e4f',p:3000,a:90,sk:'七进七出',ti:'常胜将军',s:'字子龙，长坂坡七进七出，怀抱幼主阿斗杀出重围，浑身是胆。'},
{id:'zhuge',n:'诸葛亮',f:'蜀',c:'#2e9e4f',p:15000,a:230,sk:'借东风',ti:'卧龙',s:'字孔明，号卧龙。草船借箭、空城计、借东风，都是他的智慧。手持羽扇，运筹帷幄。'},
{id:'machao',n:'马超',f:'蜀',c:'#2e9e4f',p:70000,a:580,sk:'西凉铁骑',ti:'锦马超',s:'字孟起，西凉骑兵统领，人称“锦马超”，白袍银枪，冲锋如风。'},
{id:'huangzhong',n:'黄忠',f:'蜀',c:'#2e9e4f',p:300000,a:1500,sk:'百步穿杨',ti:'神射老将',s:'字汉升，老将不服老，百步穿杨，定军山一箭斩了夏侯渊。'},
{id:'zhouyu',n:'周瑜',f:'吴',c:'#2a6fb5',p:1.4e6,a:3800,sk:'火烧赤壁',ti:'美周郎',s:'字公瑾，东吴大都督，赤壁之战用火攻大破曹军，精通音律。'},
{id:'caocao',n:'曹操',f:'魏',c:'#6a5acd',p:7e6,a:9800,sk:'魏武挥鞭',ti:'魏武帝',s:'字孟德，乱世枭雄，擅长用兵，也是大诗人，写下“老骥伏枥，志在千里”。'},
{id:'lvbu',n:'吕布',f:'群',c:'#b5472a',p:4e7,a:26000,sk:'无双乱舞',ti:'飞将',s:'字奉先，“人中吕布，马中赤兔”。三英战吕布，要三位英雄才能抵挡他。'},
{id:'xuchu',n:'许褚',f:'魏',c:'#6a5acd',p:1.5e8,a:65000,sk:'虎痴怒斩',ti:'虎痴',s:'字仲康，力大如牛，人称“虎痴”。他曾赤膊大战马超，还在渭水边用马鞍替曹操挡箭。'},
{id:'dianwei',n:'典韦',f:'魏',c:'#6a5acd',p:6e8,a:170000,sk:'双戟旋风',ti:'古之恶来',s:'曹操的贴身卫士，使一对八十斤的双铁戟。宛城之战中为保护曹操，拼死断后，战到最后一刻。'},
{id:'zhangliao',n:'张辽',f:'魏',c:'#6a5acd',p:2.5e9,a:440000,sk:'逍遥津突围',ti:'威震逍遥津',s:'字文远，魏国名将。合肥之战，他只带八百人冲入十万吴军，吓得江东孩子夜里不敢哭。'},
{id:'xiahoudun',n:'夏侯惇',ab:'惇',f:'魏',c:'#6a5acd',p:1e10,a:1100000,sk:'拔矢啖睛',ti:'独眼将军',s:'字元让，曹操的大将。作战时左眼被箭射中，他拔出箭，连眼珠一起吃掉，大喊：“父精母血，不可弃也！”'},
{id:'simayi',n:'司马懿',ab:'懿',f:'魏',c:'#6a5acd',p:4e10,a:3000000,sk:'鹰视狼顾',ti:'冢虎',s:'字仲达，魏国重臣，擅长谋略和忍耐。诸葛亮多次北伐，都被他坚守不出拖垮了。'},
{id:'guojia',n:'郭嘉',ab:'嘉',f:'魏',c:'#6a5acd',p:1.6e11,a:7500000,sk:'遗计奇谋',ti:'鬼才',s:'字奉孝，曹操最爱的谋士，料事如神。官渡之战前，他提出“十胜十败”论，坚定了曹操的信心。'},
{id:'sunce',n:'孙策',ab:'策',f:'吴',c:'#2a6fb5',p:6e11,a:20000000,sk:'霸王破阵',ti:'小霸王',s:'字伯符，孙坚的长子，二十来岁就打下江东。因为勇猛无敌，人称“小霸王”。'},
{id:'taishici',n:'太史慈',ab:'慈',f:'吴',c:'#2a6fb5',p:2.5e12,a:50000000,sk:'神射连珠',ti:'信义无双',s:'字子义，东吴名将，擅长射箭。神亭岭与孙策单挑，打得难解难分，后来成为孙策的部下。'},
{id:'ganning',n:'甘宁',f:'吴',c:'#2a6fb5',p:1e13,a:130000000,sk:'锦帆突袭',ti:'锦帆贼',s:'字兴霸，身披锦帆、挂着铜铃的水上好汉。他曾带一百名骑兵夜袭曹营，一个人都没少地回来了。'},
{id:'luxun',n:'陆逊',f:'吴',c:'#2a6fb5',p:4e13,a:340000000,sk:'火烧连营',ti:'儒帅',s:'字伯言，东吴大都督，书生出身。夷陵之战中，他一把大火烧了刘备七百里连营。'},
{id:'sunquan',n:'孙权',ab:'权',f:'吴',c:'#2a6fb5',p:1.6e14,a:900000000,sk:'碧眼定江东',ti:'吴大帝',s:'字仲谋，孙策的弟弟，十九岁就继承江东基业，稳坐东吴几十年，后来称帝。'},
{id:'jiangwei',n:'姜维',f:'蜀',c:'#2e9e4f',p:6e14,a:2300000000,sk:'麒麟九伐',ti:'天水麒麟',s:'字伯约，原是魏国将领，被诸葛亮收服。他继承诸葛亮的遗志，多次北伐，是蜀汉最后的名将。'},
{id:'weiyan',n:'魏延',f:'蜀',c:'#2e9e4f',p:2.5e15,a:6000000000,sk:'奇谋子午谷',ti:'镇远将军',s:'字文长，蜀汉猛将，镇守汉中多年。他主张出兵子午谷奇袭长安，可惜没有被采纳。'},
{id:'pangtong',n:'庞统',ab:'统',f:'蜀',c:'#2e9e4f',p:1e16,a:15000000000,sk:'连环妙计',ti:'凤雏',s:'字士元，号凤雏，与卧龙诸葛亮齐名。赤壁之战中，他献上“连环计”，让曹军战船都连在了一起。'}
];
function ab(h){return h.ab||h.n[0]}

let WEAPONS=[
{id:'qinglong',n:'青龙偃月刀',fit:'guanyu',s:'关羽的兵器，相传重八十二斤，刀身刻有青龙，威风凛凛。'},
{id:'bashe',n:'丈八蛇矛',fit:'zhangfei',s:'张飞的长矛，矛长一丈八尺，矛头弯曲如蛇。'},
{id:'shuanggu',n:'双股剑',fit:'liubei',s:'刘备的佩剑，一对双剑，一剑在手不够，两剑护身。'},
{id:'longdan',n:'龙胆亮银枪',fit:'zhaoyun',s:'赵云的长枪，枪法如龙，七进七出无人能挡。'},
{id:'yushan',n:'羽扇',fit:'zhuge',s:'诸葛亮的羽毛扇，轻轻一挥，千军万马听他调遣。'},
{id:'qinggang',n:'青釭剑',fit:'zhaoyun',s:'曹操的宝剑，削铁如泥，后来被赵云在长坂坡夺得。'},
{id:'yitian',n:'倚天剑',fit:'caocao',s:'曹操的佩剑，传说锋利无比，能斩断一切。'},
{id:'fangtian',n:'方天画戟',fit:'lvbu',s:'吕布的兵器，戟头两侧有月牙刃，是最华丽的重兵器。'},
{id:'huchi',n:'虎痴大刀',fit:'xuchu',s:'许褚的兵器，一把厚重的大刀，一劈就能把战马劈成两半。'},
{id:'shuangji',n:'双铁戟',fit:'dianwei',s:'典韦的兵器，一对八十斤的铁戟，他一手一把，像拿筷子一样轻松。'},
{id:'pozhen',n:'破阵戟',fit:'zhangliao',s:'张辽的长戟，冲锋时锐不可当，能一口气破开敌人的军阵。'},
{id:'bashi',n:'拔矢刀',fit:'xiahoudun',s:'夏侯惇的大刀，刀光所到，一往无前，主人从不后退。'},
{id:'yinlong',n:'隐龙剑',fit:'simayi',s:'司马懿的佩剑，平时藏起锋芒，一旦出鞘，必定一击致命。'},
{id:'jinnang',n:'遗计锦囊',fit:'guojia',s:'郭嘉留给曹操的锦囊，里面是一条条妙计，关键时刻拆开就能转危为安。'},
{id:'baqiang',n:'霸王长枪',fit:'sunce',s:'孙策的长枪，枪出如龙，他靠它打下了整个江东。'},
{id:'tiegong',n:'铁胎弓',fit:'taishici',s:'太史慈的弓，弓身坚硬，要很大的力气才能拉开，百发百中。'},
{id:'fenshui',n:'分水刀',fit:'ganning',s:'甘宁的短刀，水战中一刀割断敌人的缆绳，战船立刻失控。'},
{id:'lieyan',n:'烈焰剑',fit:'luxun',s:'陆逊的宝剑，剑上仿佛有火焰在流动，象征他“火烧连营”的威名。'},
{id:'ziwei',n:'紫电宝剑',fit:'sunquan',s:'孙权的宝剑，剑光如紫色闪电。他曾拔剑砍断桌角，下决心联合刘备抗击曹操。'},
{id:'qilin',n:'麒麟枪',fit:'jiangwei',s:'姜维的长枪，枪头如麒麟的角，一生征战从未放下。'},
{id:'zhenyue',n:'镇岳刀',fit:'weiyan',s:'魏延的大刀，重如山岳，镇守汉中多年，敌人不敢越境。'},
{id:'fengyu',n:'凤羽扇',fit:'pangtong',s:'庞统的羽扇，用凤凰羽毛制成，轻轻一摇，妙计频出。'}
];

let DUELS=[
{id:'d1',h:'guanyu',t:'温酒斩华雄',o:'华雄',oe:'👹',req:5,hp:5,fav:0,tell:'华雄力大无穷，最爱猛攻！',s:'十八路诸侯讨伐董卓，华雄连斩数员大将。关羽主动请战，曹操斟了一杯热酒，关羽说：“酒先放着，我去去就回！”'},
{id:'d2',h:'zhangfei',t:'葭萌关夜战',o:'马超',oe:'🐴',req:5,hp:5,fav:2,tell:'马超骑术精湛，喜欢奇袭绕后！',s:'张飞与马超在葭萌关大战，从白天打到晚上，点起火把继续再战，打了三百回合不分胜负。'},
{id:'d3',h:'zhaoyun',t:'磐河战文丑',o:'文丑',oe:'🏹',req:10,hp:6,fav:1,tell:'文丑沉稳老练，常常先防守再反击。',s:'赵云初出茅庐，在磐河之战中单枪匹马迎战袁绍大将文丑，枪法凌厉，打得文丑落荒而逃。'},
{id:'d4',h:'zhuge',t:'舌战王朗',o:'王朗',oe:'🧓',req:12,hp:6,fav:1,tell:'王朗是老学究，爱“防守”，不断讲大道理。',s:'诸葛亮北伐时，在阵前与魏国老臣王朗对话，三言两语驳得他气急攻心，从马上摔下来。'},
{id:'d5',h:'machao',t:'裸衣斗马超',o:'许褚',oe:'💪',req:14,hp:7,fav:0,tell:'许褚绰号“虎痴”，勇猛，最爱猛攻！',s:'潼关之战，马超与许褚大战百余回合不分胜负。许褚脱掉战甲，赤膊上阵，继续再战。'},
{id:'d6',h:'huangzhong',t:'定军山斩夏侯渊',o:'夏侯渊',oe:'🏇',req:16,hp:7,fav:2,tell:'夏侯渊行军如飞，爱奇袭！',s:'老将黄忠在法正的指挥下，从山上居高临下冲杀，一刀砍死曹军大将夏侯渊，震惊天下。'},
{id:'d7',h:'zhouyu',t:'群英会斗蒋干',o:'蒋干',oe:'🤓',req:18,hp:7,fav:2,tell:'蒋干总想耍小聪明偷偷行动，爱奇袭！',s:'曹操派蒋干来劝降周瑜，周瑜假装大醉，让蒋干偷到一封假信。蒋干中计，曹操竟杀了自己的水军都督。'},
{id:'d8',h:'caocao',t:'宛城战张绣',o:'张绣',oe:'🗡️',req:20,hp:8,fav:1,tell:'张绣小心谨慎，爱防守，等待时机。',s:'曹操征讨张绣，一夜之间遭遇偷袭，险些丧命。他整顿兵马，带着大军再次出征，终于降服张绣。'},
{id:'d9',h:'lvbu',t:'辕门射戟',o:'纪灵',oe:'🏹',req:22,hp:8,fav:0,tell:'纪灵是袁术的大将，勇猛，最爱猛攻！',s:'吕布在辕门立一支画戟，说“我若一箭射中戟的小枝，你们就罢兵”。一箭射出，正中戟枝，两军都惊呆了。'},
{id:'d10',h:'liubei',t:'三英战吕布',o:'吕布',oe:'🔥',req:8,hp:9,fav:0,need:['liubei','guanyu','zhangfei'],tell:'吕布天下无敌，攻势猛烈。可谁说一个人不能挑战，有两位兄弟在！',s:'虎牢关前，吕布无人能敌。刘备、关羽、张飞三兄弟联手，把吕布围在中间大战。刘备双剑，关张齐上，最后逼退吕布。需要刘备、关羽、张飞都已招募。'},
{id:'d11',h:'xuchu',t:'渭水护驾',o:'马超',oe:'🐴',req:24,hp:8,fav:2,tell:'马超冲锋如风，爱奇袭！',s:'马超追杀曹操，箭像雨点一样射来。许褚一手举起马鞍替曹操挡箭，一手划船渡河，把曹操安全送到对岸。'},
{id:'d12',h:'dianwei',t:'宛城死战',o:'张绣伏兵',oe:'🪖',req:25,hp:8,fav:0,tell:'伏兵蜂拥而上，最爱猛攻！',s:'宛城之夜，张绣突然偷袭。典韦守住营门，双戟耍得密不透风，杀死了几十个敌人，战斗到最后一刻。'},
{id:'d13',h:'zhangliao',t:'威震逍遥津',o:'凌统',oe:'⚓',req:26,hp:8,fav:0,tell:'凌统是东吴猛将，攻势很凶！',s:'张辽带八百勇士冲入十万吴军，一路杀到孙权面前，吓得孙权躲到山上。从此江东人再也不敢小看他。'},
{id:'d14',h:'xiahoudun',t:'拔矢啖睛',o:'曹性',oe:'🏹',req:27,hp:8,fav:2,tell:'曹性擅长暗箭，喜欢奇袭！',s:'吕布手下的曹性冷箭射中夏侯惇的眼睛。夏侯惇拔出箭，连眼珠一起吞下，再冲上去一枪刺死了曹性。'},
{id:'d15',h:'simayi',t:'西城对弈',o:'诸葛亮',oe:'🪭',req:28,hp:9,fav:1,tell:'诸葛亮谨慎，擅长防守设局。',s:'司马懿带大军杀到西城，却见城门大开，诸葛亮在城楼上悠闲弹琴。他怀疑有埋伏，竟然退兵了。这就是“空城计”。'},
{id:'d16',h:'guojia',t:'十胜十败',o:'袁绍',oe:'👑',req:29,hp:9,fav:0,tell:'袁绍好面子，爱进攻。',s:'官渡之战前，曹操担心打不过袁绍。郭嘉列出“十胜十败”，说明袁绍的缺点，帮曹操坚定了信心。'},
{id:'d17',h:'sunce',t:'神亭岭酣战',o:'太史慈',oe:'🏹',req:30,hp:9,fav:2,tell:'太史慈身手灵活，爱奇袭！',s:'孙策与太史慈在神亭岭单挑，两人从马上打到地上，互相抢了对方的头盔和短戟，打得不分胜负。'},
{id:'d18',h:'taishici',t:'单骑救孔融',o:'管亥',oe:'👹',req:31,hp:9,fav:0,tell:'管亥是黄巾头目，力气大，爱猛攻。',s:'孔融被黄巾军围困。太史慈单人匹马冲出重围，搬来刘备的援兵，救了孔融一命。'},
{id:'d19',h:'ganning',t:'百骑劫魏营',o:'曹军先锋',oe:'🪖',req:32,hp:9,fav:1,tell:'曹军守夜警惕，爱防守。',s:'甘宁只带一百名骑兵，趁夜色冲入曹操大营，杀得曹军措手不及，全身而退。孙权高兴地说：“孟德有张辽，孤有甘兴霸！”'},
{id:'d20',h:'luxun',t:'火烧连营',o:'刘备',oe:'🔥',req:33,hp:10,fav:1,tell:'刘备大军阵势稳重，善于防守。',s:'刘备率大军东征，连营七百里。陆逊等到天气干燥，下令火攻，一把大火烧毁了蜀军营寨。'},
{id:'d21',h:'sunquan',t:'合肥之战',o:'张辽',oe:'⚔️',req:34,hp:10,fav:0,tell:'张辽冲击力极强，爱猛攻。',s:'孙权带十万大军围攻合肥，守城的张辽率八百勇士出城冲杀，孙权被吓得狼狈逃走。'},
{id:'d22',h:'jiangwei',t:'北伐斗邓艾',o:'邓艾',oe:'🏔️',req:35,hp:10,fav:2,tell:'邓艾爱用奇兵，偷袭是他的拿手好戏。',s:'姜维多次北伐，与魏国名将邓艾斗智斗勇，让魏军疲于奔命。'},
{id:'d23',h:'weiyan',t:'长沙斩韩玄',o:'韩玄',oe:'👴',req:36,hp:10,fav:1,tell:'韩玄胆小，只会防守。',s:'魏延不满韩玄不信任黄忠，斩了韩玄，带着长沙城投降刘备，后来成为蜀汉重将。'},
{id:'d24',h:'pangtong',t:'献连环计',o:'曹操',oe:'🐲',req:37,hp:10,fav:2,tell:'曹操多疑狡猾，爱用奇招。',s:'庞统假装投靠曹操，劝他把战船用铁链连起来，这样更稳。结果周瑜一场大火，曹军战船烧成一片。'}
];

const BONDS=[
{id:'taoyuan',n:'桃园结义',m:['liubei','guanyu','zhangfei'],need:3,pct:.6,s:'刘备、关羽、张飞在桃园结为兄弟，誓同生死。三人同时出战，攻击大幅提升！'},
{id:'yushui',n:'如鱼得水',m:['liubei','zhuge'],need:2,pct:.4,s:'刘备三顾茅庐请出诸葛亮，说：“我有孔明，如鱼得水。”'},
{id:'huzhu',n:'忠心护主',m:['liubei','zhaoyun'],need:2,pct:.3,s:'赵云在长坂坡救出刘备的儿子阿斗，一生忠心耿耿。'},
{id:'chibi',n:'赤壁联手',m:['zhouyu','zhuge'],need:2,pct:.4,s:'诸葛亮和周瑜联手，用火攻大败曹操。'},
{id:'jiameng',n:'惺惺相惜',m:['machao','zhangfei'],need:2,pct:.3,s:'张飞和马超在葭萌关大战，后来成为同朝的兄弟。'},
{id:'changsha',n:'长沙义举',m:['weiyan','huangzhong'],need:2,pct:.3,s:'魏延在长沙杀死太守，迎老将黄忠一同归降刘备，从此并肩作战。'},
{id:'beifa',n:'北伐双雄',m:['weiyan','jiangwei'],need:2,pct:.35,s:'魏延与姜维先后追随诸葛亮北伐，是蜀汉后期的前线双雄。'},
{id:'wuhu',n:'五虎之威',m:['guanyu','zhangfei','zhaoyun','machao','huangzhong'],need:2,pct:.25,s:'关羽、张飞、赵云、马超、黄忠是蜀汉最强的五位大将。任意两位同时出战就有加成。'},
{id:'luanshi',n:'乱世群雄',m:['caocao','lvbu'],need:2,pct:.3,s:'曹操和吕布都是乱世中最强的人物，他们互相交手过，对彼此知根知底。'},
{id:'wolong',n:'卧龙凤雏',m:['zhuge','pangtong'],need:2,pct:.5,s:'“卧龙、凤雏，得一可安天下。”两位顶级军师同时出战，计谋翻倍。'},
{id:'chuancheng',n:'师徒传承',m:['zhuge','jiangwei'],need:2,pct:.4,s:'诸葛亮将一生所学传给姜维，姜维继承遗志继续北伐。'},
{id:'duishou',n:'一生对手',m:['zhuge','simayi'],need:2,pct:.3,s:'诸葛亮和司马懿斗智斗勇多年，是最了解彼此的对手。'},
{id:'zhiyu',n:'知遇之恩',m:['caocao','guojia'],need:2,pct:.35,s:'郭嘉是曹操最信任的谋士，曹操曾说：“奉孝在，我就不会输。”'},
{id:'shuangbi',n:'江东双璧',m:['sunce','zhouyu'],need:2,pct:.4,s:'孙策和周瑜是好兄弟，一起打下江东，被称为“江东双璧”。'},
{id:'jiangdong',n:'江东基业',m:['sunce','sunquan'],need:2,pct:.35,s:'孙策打下江东，孙权接过基业，兄弟二人守护东吴。'},
{id:'shenting',n:'神亭惜英',m:['sunce','taishici'],need:2,pct:.35,s:'孙策和太史慈神亭岭一战，成为惺惺相惜的好朋友。'},
{id:'chuancheng2',n:'儒帅传承',m:['zhouyu','luxun'],need:2,pct:.35,s:'陆逊继承周瑜的衣钵，同样用火攻大破强敌。'},
{id:'caoying',n:'曹营猛将',m:['caocao','xuchu','dianwei','xiahoudun','zhangliao'],need:2,pct:.25,s:'曹操麾下猛将如云：许褚、典韦、夏侯惇、张辽，任意两位同时出战就有加成。'},
{id:'wuhu2',n:'东吴猛将',m:['sunce','taishici','ganning','luxun','sunquan'],need:2,pct:.25,s:'东吴也是人才济济：孙策、太史慈、甘宁、陆逊、孙权，任意两位同时出战有加成。'}
];

// ===== 武将按史实武力重排 / 文官(军师)分离 =====
const ORDER=['liubei','sunquan','caocao','xiahoudun','jiangwei','zhangliao','weiyan','ganning','taishici','huangzhong','zhaoyun','sunce','xuchu','dianwei','machao','guanyu','zhangfei','lvbu'];
function sig(x){return Number(x.toPrecision(2))}
function duelNeed(d){return d.need||[d.h]}
HEROES=ORDER.map(id=>HEROES.find(h=>h.id==id));
HEROES.forEach((h,i)=>{h.a=sig(5*Math.pow(3.42,i));h.p=i?sig(120*Math.pow(6.8,i-1)):0});
WEAPONS.push(
  {id:'hutou',n:'虎头湛金枪',fit:'machao',s:'马超的长枪，枪头是虎头形状，通体银白，冲锋时像闪电一样。'},
  {id:'baodiao',n:'宝雕弓',fit:'huangzhong',s:'黄忠的神弓，能百步穿杨。定军山一战，他一箭射杀了夏侯渊。'}
);
WEAPONS=WEAPONS.filter(w=>ORDER.includes(w.fit));
WEAPONS.sort((a,b)=>ORDER.indexOf(a.fit)-ORDER.indexOf(b.fit));
DUELS=DUELS.filter(d=>ORDER.includes(d.h));
DUELS.sort((a,b)=>Math.max(...duelNeed(a).map(i=>ORDER.indexOf(i)))-Math.max(...duelNeed(b).map(i=>ORDER.indexOf(i))));
DUELS.forEach((d,i)=>{d.req=Math.min(12,5+i);d.hp=Math.min(10,5+Math.floor(i/4))});
['chibi','wolong','duishou','chuancheng2'].forEach(id=>{BONDS.find(b=>b.id==id).all=true});

const ADV=[
{id:'luxun',n:'陆逊',ab:'陆',f:'吴',c:'#2a6fb5',iq:96,p:3e4,s:'字伯言，东吴大都督，书生出身。夷陵之战中，他一把大火烧了刘备七百里连营。',
 sch:{n:'火烧连营',cd:10,t:'burn',k:4,d:l=>'每10秒大火连营，伤害 全队攻击×'+(4+0.5*l)+'（对首领×1.5）'},fm:{n:'长蛇阵',t:'iron',k:.1,d:l=>'战斗铁矿收益 +'+l*10+'%'}},
{id:'zhouyu',n:'周瑜',ab:'周',f:'吴',c:'#2a6fb5',iq:96,p:3e6,s:'字公瑾，东吴大都督，赤壁之战用火攻大破曹军，精通音律。',
 sch:{n:'火烧赤壁',cd:8,t:'burn',k:5,d:l=>'每8秒放火，伤害 全队攻击×'+(5+0.5*l)+'（对首领×1.5）'},fm:{n:'鱼丽阵',t:'gold',k:.08,d:l=>'战斗金币收益 +'+l*8+'%'}},
{id:'simayi',n:'司马懿',ab:'懿',f:'魏',c:'#6a5acd',iq:97,p:2e8,s:'字仲达，魏国重臣，擅长谋略和忍耐。诸葛亮多次北伐，都被他坚守不出拖垮了。',
 sch:{n:'空城计',cd:12,t:'delay',k:0,d:l=>'每12秒拖延敌人：首领战倒计时 +'+(2+0.5*l)+' 秒（普通战斗造成 攻击×2 伤害）'},fm:{n:'鹤翼阵',t:'boss',k:2,d:l=>'挑战首领的时间 +'+l*2+' 秒'}},
{id:'pangtong',n:'庞统',ab:'统',f:'蜀',c:'#2e9e4f',iq:98,p:1e10,s:'字士元，号凤雏，与卧龙诸葛亮齐名。赤壁之战中，他献上“连环计”，让曹军战船都连在了一起。',
 sch:{n:'连环计',cd:9,t:'chain',k:0,d:l=>'每9秒连环三击，每击伤害 全队攻击×'+(0.8+0.1*l).toFixed(1)},fm:{n:'锋矢阵',t:'ult',k:.15,d:l=>'觉醒绝技伤害 +'+l*15+'%'}},
{id:'guojia',n:'郭嘉',ab:'嘉',f:'魏',c:'#6a5acd',iq:98,p:4e11,s:'字奉孝，曹操最爱的谋士，料事如神。官渡之战前，他提出“十胜十败”论，坚定了曹操的信心。',
 sch:{n:'遗计',cd:10,t:'coin',k:0,d:l=>'每10秒献计得金币，相当于 '+(5+2*l)+' 个敌人的金币'},fm:{n:'奇策阵',t:'crit',k:.02,d:l=>'暴击率 +'+l*2+'%'}},
{id:'zhuge',n:'诸葛亮',ab:'诸',f:'蜀',c:'#2e9e4f',iq:100,p:2e13,s:'字孔明，号卧龙。草船借箭、空城计、借东风，都是他的智慧。手持羽扇，运筹帷幄。',
 sch:{n:'借东风',cd:15,t:'wind',k:0,d:l=>'每15秒借来东风，6秒内全队攻击 ×'+(1.3+0.07*l).toFixed(2)},fm:{n:'八卦阵',t:'atk',k:.08,d:l=>'全体武将攻击 +'+l*8+'%'}}
];

const AREAS=['黄巾之乱','虎牢关','宛城之战','官渡之战','长坂坡','赤壁之战','合肥之战','定军山','荆州之战','夷陵之战','南征孟获','北伐祁山','五丈原','灭蜀之战','三国归晋','樊城水战','濡须口之战','汉中之战','白门楼终战','天下归心'];
const BOSSES=['张角','华雄','张绣','颜良文丑','曹纯','蔡瑁张允','张辽','夏侯渊','吕蒙','陆逊','孟获','曹真','司马懿','邓艾','司马炎','庞德','曹操','徐晃','吕布','乱世霸主'];
const MOBS=['黄巾兵','董卓军','张绣军','袁绍军','虎豹骑','水军','魏军','魏军弓手','吴军','蜀军','南蛮兵','魏军','魏军精锐','魏军','晋军','魏军水师','青州精兵','虎豹精骑','并州铁骑','霸王禁军'];
const MV=['猛攻','格挡','奇袭'],MI=['⚔️','🛡️','💨'];

const $=id=>document.getElementById(id);
const SG=()=>window.SGArt;
let S;

function def(){return{gold:0,iron:0,stage:1,kills:0,hold:false,heroes:{liubei:1},team:['liubei'],weapons:{},wTier:{},equip:{},mounts:{},mountEq:{},awake:{},adv:{},ach:{},stat:{quizOk:0,quizAll:0,perfCounter:0,encCatch:0},ver:2,base:{lv:{hq:1},res:{food:40,wood:40,stone:0,scroll:0},tech:{}},t:Date.now(),play:0}}
function load(){
  try{
    const raw=localStorage.getItem('sg_v1');
    const o=raw?JSON.parse(raw):null;
    const d=def();
    if(o&&typeof o==='object'){
      S=Object.assign(d,o);
      S.heroes=Object.assign({},o.heroes||{liubei:1});
      S.weapons=Object.assign({},o.weapons||{});
      S.wTier=Object.assign({},o.wTier||{});
      S.equip=Object.assign({},o.equip||{});
      S.mounts=Object.assign({},o.mounts||{});
      S.mountEq=Object.assign({},o.mountEq||{});
      S.awake=Object.assign({},o.awake||{});
      S.adv=Object.assign({},o.adv||{});
      S.ach=Object.assign({},o.ach||{});
      S.stat=Object.assign({quizOk:0,quizAll:0,perfCounter:0,encCatch:0},o.stat||{});
      const ob=o.base||{};
      S.base={
        lv:Object.assign({hq:1},ob.lv||{}),
        res:Object.assign({food:40,wood:40,stone:0,scroll:0},ob.res||{}),
        tech:Object.assign({},ob.tech||{})
      };
      if(o.heroes&&!o.ver)S.ver=1;
      if(!Array.isArray(S.team)||!S.team.length)S.team=['liubei'];
    }else{
      S=d;
    }
  }catch(e){S=def()}
}
function save(){if(savePaused)return;S.t=Date.now();try{localStorage.setItem('sg_v1',JSON.stringify(S))}catch(e){}}
function fmt(n){n=Math.floor(n||0);if(n<1e4)return''+n;const u=['','万','亿','兆','京','垓','秭'];let i=0,x=n;while(x>=1e4&&i<6){x/=1e4;i++}return(x>=100?x.toFixed(0):x.toFixed(1))+u[i]}
function H(id){return HEROES.find(h=>h.id==id)}
function W(id){return WEAPONS.find(w=>w.id==id)}
function who(id){return H(id)||ADV.find(a=>a.id==id)}

// ===== 神兵淬火升阶 =====
const W_TIER_NAME=['凡铁','精良','珍品','神品','传说'];
const W_TIER_MUL=[1,1.35,1.85,2.6,3.8];
const W_TIER_REQ=[5,10,15,20];
const W_TIER_IRON=[120,600,1800,4500];
const W_PERK_VAL={
  critDmg:[0,.25,.55,.95,1.50],
  bossDmg:[0,.20,.45,.80,1.30],
  spd:[0,.12,.24,.38,.55],
  crit:[0,.06,.12,.20,.30],
  double:[0,.15,.28,.42,.60],
  gold:[0,.15,.35,.60,1.00]
};
const W_PERK_MAP={
  qinglong:'critDmg',huchi:'critDmg',bashi:'critDmg',zhenyue:'critDmg',
  fangtian:'bossDmg',yitian:'bossDmg',pozhen:'bossDmg',
  baodiao:'spd',tiegong:'spd',fenshui:'spd',shuangji:'spd',
  longdan:'crit',qinggang:'bossDmg',qilin:'crit',
  bashe:'double',hutou:'double',baqiang:'double',
  shuanggu:'gold',ziwei:'gold'
};
function wTier(wid){return Math.max(0,Math.min(4,(S.wTier&&S.wTier[wid])||0))}
function wTemperCost(wid){
  const t=wTier(wid);
  if(t>=4)return Infinity;
  return Math.ceil(W_TIER_IRON[t]*Math.max(.4,1-0.02*bl('workshop')));
}
function canTemperW(wid){
  const lv=S.weapons[wid]||0,t=wTier(wid);
  return lv>0&&t<4&&lv>=W_TIER_REQ[t]&&S.iron>=wTemperCost(wid);
}
function wPerkType(wid){return W_PERK_MAP[wid]||'critDmg'}
function wPerkVal(wid,type){
  if(!wid||!S.weapons[wid])return 0;
  const pt=wPerkType(wid);
  if(pt!==type)return 0;
  return W_PERK_VAL[pt][wTier(wid)]||0;
}
function wPerkText(wid,tier){
  const pt=wPerkType(wid),v=W_PERK_VAL[pt][tier]||0,pct=Math.round(v*100);
  if(pt==='critDmg')return'暴击伤害 +'+pct+'%';
  if(pt==='bossDmg')return'对首领伤害 +'+pct+'%';
  if(pt==='spd')return'攻速 +'+pct+'%';
  if(pt==='crit')return'暴击率 +'+pct+'%';
  if(pt==='double')return'普攻连击 '+pct+'%';
  return'杀敌金币 +'+pct+'%';
}
function temperW(id){
  if(!canTemperW(id))return;
  const w=W(id),t=wTier(id),c=wTemperCost(id);
  S.iron=Math.round((S.iron-c)*10)/10;
  S.wTier[id]=t+1;
  sfx('temper');
  render();
  const wb=$('wb_'+id);
  if(wb){wb.classList.remove('temper-pop');void wb.offsetWidth;wb.classList.add('temper-pop')}
  if(t+1===4){
    modal(`<h3>👑 传说神兵诞生！</h3><div style="display:flex;justify-content:center;margin:10px 0"><div class="wbox tier-4" style="width:94px;height:94px">${SG().weaponSVG(w.id)}</div></div><div style="text-align:center"><b style="font-size:19px;color:#ffe48a">${w.n}</b> <span class="tag ttag-4">传说</span></div><p style="text-align:center;margin:8px 0">兵器威力 ×<b>${W_TIER_MUL[4]}</b><br>特性觉醒：<b style="color:#85e8ae">${wPerkText(w.id,4)}</b></p><button class="btn" style="width:100%" onclick="closeM()">威震天下！</button>`);
  }else{
    toast('🔥 '+w.n+'淬火升阶为【'+W_TIER_NAME[t+1]+'】！特效强化！');
  }
}

// ===== 名马坐骑系统 =====
const MOUNT_MAX=20;
const MOUNTS=[
  {id:'kuaihang',n:'快航',st:15,fit:['sunquan'],atk:[.15,.05],spd:[.12,.015],ex:{t:'gold',v:.15,d:'金币+15%'},s:'逍遥津飞跃断桥，救下孙权脱离险境的江东宝马。'},
  {id:'dilu',n:'的卢',st:25,fit:['liubei'],atk:[.20,.06],crit:[.06,.008],ex:{t:'gold',v:.25,d:'金币+25%'},s:'额头生有白斑，曾在檀溪一跃三丈，救主刘备脱险。'},
  {id:'jueying',n:'绝影',st:45,fit:['caocao'],atk:[.25,.07],spd:[.20,.02],ex:{t:'crit',v:.08,d:'暴击+8%'},s:'奔跑如风，连影子都追不上！宛城之战拼死救曹操突围。'},
  {id:'shalifei',n:'沙里飞',st:55,fit:['machao'],atk:[.30,.08],spd:[.18,.02],cdmg:[.25,.04],ex:{t:'cdmg',v:.30,d:'暴伤+30%'},s:'西凉神驹，奔行黄沙如飞鸟掠空，最契合锦马超冲阵。'},
  {id:'wuzhui',n:'踏雪乌骓',st:75,fit:['zhangfei'],atk:[.45,.12],cdmg:[.30,.05],ex:{t:'boss',v:.20,d:'首领伤+20%'},s:'通体乌黑、四蹄雪白，气势如虹，陪伴猛将张飞驰骋疆场。'},
  {id:'yushizi',n:'照夜玉狮子',st:85,fit:['zhaoyun'],atk:[.50,.12],spd:[.25,.025],crit:[.10,.01],ex:{t:'spd',v:.15,d:'攻速+15%'},s:'雪白神驹夜里生辉，载着赵云在长坂坡七进七出。'},
  {id:'zhaohuang',n:'爪黄飞电',st:105,fit:['caocao'],atk:[.65,.15],spd:[.18,.02],cdmg:[.45,.06],ex:{t:'gold',v:.35,d:'金币+35%'},s:'曹操御用名驹，通体雪白、四蹄金黄，宛如闪电腾云。'},
  {id:'chitu',n:'赤兔马',st:125,fit:['lvbu','guanyu'],atk:[.90,.20],spd:[.35,.03],crit:[.12,.012],cdmg:[.50,.08],ex:{t:'boss',v:.25,d:'首领伤+25%'},s:'“人中吕布，马中赤兔！”天下第一神驹，先后追随吕布与武圣关羽。'}
];
function M(id){return MOUNTS.find(m=>m.id==id)}
function isMountFit(m,hid){return !!(m&&hid&&m.fit.includes(hid))}
function mountOwner(mid){for(const hid in S.mountEq)if(S.mountEq[hid]===mid)return hid;return''}
function mountStats(mid,hid){
  const z={atk:0,spd:0,crit:0,cdmg:0,gold:0,boss:0,fit:false};
  const m=M(mid),lv=(S.mounts&&S.mounts[mid])||0;
  if(!m||!lv)return z;
  const fit=isMountFit(m,hid),mul=fit?1.5:1;
  const val=arr=>arr?(arr[0]+arr[1]*(lv-1))*mul:0;
  z.atk=val(m.atk);z.spd=val(m.spd);z.crit=val(m.crit);z.cdmg=val(m.cdmg);z.fit=fit;
  if(fit&&m.ex&&m.ex.t){z[m.ex.t]=(z[m.ex.t]||0)+m.ex.v}
  return z;
}
function heroMountStats(hid){
  const mid=S.mountEq&&S.mountEq[hid];
  if(!mid||!S.mounts||!S.mounts[mid])return{atk:0,spd:0,crit:0,cdmg:0,gold:0,boss:0,fit:false};
  return mountStats(mid,hid);
}
function mountStatSummary(m,lv,fit){
  const mul=fit?1.5:1,p=arr=>Math.round((arr[0]+arr[1]*(lv-1))*mul*100);
  const parts=[];
  if(m.atk)parts.push('攻击+'+p(m.atk)+'%');
  if(m.spd)parts.push('攻速+'+p(m.spd)+'%');
  if(m.crit)parts.push('暴击+'+p(m.crit)+'%');
  if(m.cdmg)parts.push('暴伤+'+p(m.cdmg)+'%');
  if(fit&&m.ex)parts.push('共鸣'+m.ex.d);
  return parts.join(' · ');
}
function mCostAt(id,lv){const m=M(id);return Math.ceil(mgold(m.st)*20*Math.pow(1.55,lv-1))}
function mPlan(id,mode){
  const lv=(S.mounts&&S.mounts[id])||0;
  if(!lv||lv>=MOUNT_MAX)return{n:0,cost:Infinity,ok:false};
  const rem=MOUNT_MAX-lv;
  if(mode===1){const c=mCostAt(id,lv);return{n:1,cost:c,ok:S.gold>=c}}
  if(mode===10){
    const step=Math.min(10,rem);
    let sum=0;
    for(let i=0;i<step;i++){const c=mCostAt(id,lv+i);if(!Number.isFinite(c)||!Number.isFinite(sum+c))return{n:step,cost:Infinity,ok:false};sum+=c}
    return{n:step,cost:sum,ok:S.gold>=sum};
  }
  let sum=0,n=0;
  for(let i=0;i<rem;i++){const c=mCostAt(id,lv+i);if(!Number.isFinite(c)||!Number.isFinite(sum+c)||sum+c>S.gold)break;sum+=c;n++}
  if(n>0)return{n,cost:sum,ok:true};
  return{n:1,cost:mCostAt(id,lv),ok:false};
}
function upM(id){
  if(!S.mounts[id]||S.mounts[id]>=MOUNT_MAX)return;
  const p=mPlan(id,buyMode);if(!p.ok||!p.n)return;
  S.gold-=p.cost;S.mounts[id]+=p.n;sfx('up');
  if(S.mounts[id]>=MOUNT_MAX)toast('👑 '+M(id).n+' 已培育至满级！');
  else if(p.n>1)toast('🐎 '+M(id).n+' 连升 '+p.n+' 级！');
  render();
}
function showMount(m){
  const owners=m.fit.map(id=>H(id).n).join(' / ');
  sfx('luck');
  modal(`<h3>🐎 收服名马！</h3><div style="display:flex;justify-content:center;margin:8px 0"><div class="mbox ${m.id==='chitu'?'is-legend':''}" style="width:94px;height:94px">${SG().mountSVG(m.id)}</div></div><div style="text-align:center"><b style="font-size:19px;color:#ffe48a">${m.n}</b></div><p>${m.s}</p><p class="small" style="text-align:center;color:#85e8ae">${mountStatSummary(m,1,false)}<br>专属共鸣：<b>${owners}</b>（属性×1.5，额外${m.ex.d}）</p><button class="btn" style="width:100%" onclick="closeM()">牵入马厩</button>`);
}

// ===== 羁绊 =====
function activeBonds(){return BONDS.filter(b=>b.m.filter(i=>S.team.includes(i)||(S.adv&&S.adv[i])).length>=b.need)}
function bondPct(id){return activeBonds().filter(b=>b.m.includes(id)||b.all).reduce((s,b)=>s+b.pct,0)}

// ===== 战斗数值 =====
function advFm(t){let v=0;ADV.forEach(a=>{const st=S.adv&&S.adv[a.id];if(st&&a.fm.t==t)v+=st.fm*a.fm.k});return v}
function atk(id){
  const h=H(id),lv=S.heroes[id]||1;
  let a=h.a*Math.pow(1.09,lv-1);
  const wid=S.equip[id];
  if(wid&&S.weapons[wid]){const w=W(wid);if(w)a*=(1+0.5*S.weapons[wid]*(w.fit==id?2:1))*W_TIER_MUL[wTier(wid)]}
  const ms=heroMountStats(id);
  if(ms.atk)a*=1+ms.atk;
  if(S.awake[id])a*=3;
  a*=1+achAtkBonus()+(typeof lgBonus==='function'?lgBonus():0);
  a*=1+bondPct(id);
  a*=1+0.15*tl('forge');
  a*=1+advFm('atk');
  if(E.wind>0)a*=1.3+0.07*((S.adv.zhuge||{}).sc||0);
  if(E.ordDur&&E.ordDur.morale>0)a*=1.8;
  if(E.frenzy>0)a*=2;
  return a;
}
function heroSpdBase(id){return 1+wPerkVal(S.equip[id],'spd')+heroMountStats(id).spd}
function heroSpd(id){return heroSpdBase(id)*(E.ordDur&&E.ordDur.charge>0?2:1)}
function heroCrit(id){return Math.min(0.95,0.15+0.03*tl('strategy')+advFm('crit')+(E.ordDur&&E.ordDur.morale>0?0.35:0)+wPerkVal(S.equip[id],'crit')+heroMountStats(id).crit)}
function heroCritMul(id){return 2+wPerkVal(S.equip[id],'critDmg')+heroMountStats(id).cdmg}
function heroBossMul(id){return 1+wPerkVal(S.equip[id],'bossDmg')+heroMountStats(id).boss}
function teamGoldBonus(){return S.team.reduce((s,i)=>H(i)?s+wPerkVal(S.equip[i],'gold')+heroMountStats(i).gold:s,0)}
function dps(){return S.team.reduce((s,i)=>H(i)?s+atk(i):s,0)}
function displayDps(){return S.team.reduce((s,i)=>H(i)?s+atk(i)*heroSpd(i):s,0)}
function isBoss(st){return st%10==0}
function area(st){const idx=Math.floor((st-1)/10);return idx<AREAS.length?idx:idx%AREAS.length}
function mhp(st){return 12*Math.pow(1.2,st-1)*(isBoss(st)?10:1)}
function mgold(st){return Math.ceil(2*Math.pow(1.17,st-1))*(isBoss(st)?5:1)}
const MAX_STEP=500;
let buyMode=(()=>{const m=localStorage.getItem('sg_buy');return m==='10'?10:m==='max'?'max':1})();
function setBuyMode(m){buyMode=(m===10||m==='max')?m:1;try{localStorage.setItem('sg_buy',String(buyMode))}catch(e){}sfx('click');render()}
function buyBarHTML(label){
  const btn=(m,txt)=>`<button class="${buyMode===m?'on':''}" onclick="setBuyMode(${m==='max'?"'max'":m})">${txt}</button>`;
  return `<div class="buybar"><span>${label}</span><div class="buy-seg">${btn(1,'×1')}${btn(10,'×10')}${btn('max','最大')}</div></div>`;
}
function heroCostAt(id,lv){const h=H(id);return Math.ceil((h.p?h.p*0.25:8)*Math.pow(1.15,lv-1)*Math.max(.4,1-0.02*bl('dojo')))}
function heroCost(id){return heroCostAt(id,S.heroes[id])}
function wCostAt(id,lv){return Math.ceil(6*lv*lv*Math.max(.4,1-0.02*bl('workshop')))}
function wCost(id){return wCostAt(id,S.weapons[id])}
function calcPlan(lv,budget,mode,costFn){
  if(mode===1){const c=costFn(lv);return{n:1,cost:c,ok:budget>=c}}
  if(mode===10){
    let sum=0;
    for(let i=0;i<10;i++){
      const c=costFn(lv+i);
      if(!Number.isFinite(c)||!Number.isFinite(sum+c))return{n:10,cost:Infinity,ok:false};
      sum+=c;
    }
    return{n:10,cost:sum,ok:budget>=sum};
  }
  let sum=0,n=0;
  for(let i=0;i<MAX_STEP;i++){
    const c=costFn(lv+i);
    if(!Number.isFinite(c)||!Number.isFinite(sum+c)||sum+c>budget)break;
    sum+=c;n++;
  }
  if(n>0)return{n,cost:sum,ok:true};
  return{n:1,cost:costFn(lv),ok:false};
}
function heroPlan(id,mode){return calcPlan(S.heroes[id]||1,S.gold,mode,lv=>heroCostAt(id,lv))}
function wPlan(id,mode){return calcPlan(S.weapons[id]||1,S.iron,mode,lv=>wCostAt(id,lv))}
function planLabel(verb,p){return p.n>1?`${verb}${p.n}级`:(verb==='升'?'升级':verb==='育'?'培育':'强化')}

// ===== 军师系统 =====
function advCap(){return Math.min(10,2*bl('academy'))}
function advCost(l){return Math.ceil(8*Math.pow(1.6,l))}
function renderAdvStrip(){
  const d=$('advStrip');if(!d)return;
  d.innerHTML=ADV.filter(a=>S.adv[a.id]).map(a=>SG().avatarHTML(a.id,{size:'xs',advisor:true,attrs:`id="asv_${a.id}"`})).join('');
}
function pulseAdv(id){const el=$('asv_'+id);if(!el)return;el.classList.remove('casting');void el.offsetWidth;el.classList.add('casting')}
function advTick(dt){
  if(E.wind>0)E.wind-=dt;
  E.at=E.at||{};
  ADV.forEach(a=>{
    const st=S.adv[a.id];if(!st||!st.sc)return;
    E.at[a.id]=(E.at[a.id]||0)+dt;
    if(E.at[a.id]<a.sch.cd)return;
    E.at[a.id]=0;
    castScheme(a,st.sc);
  });
}
function castScheme(a,l){
  const t=a.sch.t,d=dps();
  sfx('ult');pulseAdv(a.id);showCutIn(a.id,a.sch.n,'军师计谋 · '+a.n);
  if(t=='burn'){spawnSlash('#ff8f32');damage(d*(a.sch.k+0.5*l)*(E.boss?1.5:1),true,'#ff9a3c','🔥'+a.sch.n)}
  else if(t=='chain'){for(let i=0;i<3;i++)setTimeout(()=>{if(E.hp>0&&!battleLocked()){spawnSlash('#c78cff');damage(d*(0.8+0.1*l),true,'#d1a3ff',i==0?'⛓'+a.sch.n:'')}},i*250)}
  else if(t=='coin'){const g=mgold(S.stage)*(5+2*l);S.gold+=g;fl('+'+fmt(g)+' 金币',60,115,'#ffe08a','ult')}
  else if(t=='delay'){if(E.boss){E.time+=2+0.5*l;fl('时间+'+(2+0.5*l)+'秒',50,115,'#9be7ff','ult')}else{spawnSlash('#7ad6ff');damage(d*2,true,'#9be7ff','🏯'+a.sch.n)}}
  else if(t=='wind'){E.wind=6;fl('全军攻击飙升！',50,115,'#9be7ff','ult')}
}
function advRecruit(id){
  const a=ADV.find(x=>x.id==id);if(S.adv[id]||S.gold<a.p)return;
  S.gold-=a.p;S.adv[id]={sc:0,fm:0};sfx('recruit');updBond();renderAdvStrip();render();
  modal(`<h3>🎉 军师${a.n}加入！</h3><div style="display:flex;justify-content:center;margin:8px 0">${SG().avatarHTML(id,{size:'xl',advisor:true})}</div><p>${a.s}</p><p class="small">前往学习计谋与阵法吧（需要书院产出的竹简）。</p><button class="btn" style="width:100%" onclick="closeM()">欢迎入幕！</button>`);
}
function advUp(id,w){
  const st=S.adv[id];if(!st)return;const l=st[w];if(l>=10)return;
  if(l>=advCap())return toast('先去大本营升级书院！');
  const c=advCost(l);if(S.base.res.scroll<c)return toast('竹简不够，去大本营多升书院！');
  S.base.res.scroll-=c;st[w]=l+1;sfx('up');render();
}
function advStory(id){
  const a=ADV.find(x=>x.id==id);
  modal(`<h3>${a.n} <span class="fchip ${a.f}">${a.f}</span> · 智力 ${a.iq}</h3><div style="display:flex;justify-content:center;margin:8px 0">${SG().avatarHTML(id,{size:'xl',advisor:true})}</div><p>${a.s}</p><button class="btn" style="width:100%" onclick="closeM()">关闭</button>`);
}
function advHTML(){
  let h=`<div class="hint-top">军师（文官）不上阵，但在战场左下运筹帷幄，以<b>计谋</b>辅助战斗、以<b>阵法</b>强化全军（按智力排列）。</div>
  <div class="card" style="display:flex;justify-content:space-between;align-items:center">
    <span class="rp">${SG().resIcon('scroll')} <b>竹简 <span id="a_scroll"></span></b></span>
    <span class="small">书院 Lv.${bl('academy')} · 上限 Lv.${advCap()}</span>
  </div>`;
  ADV.forEach(a=>{
    const st=S.adv[a.id];
    const av=SG().avatarHTML(a.id,{size:'md',advisor:true,dim:!st,attrs:`onclick="advStory('${a.id}')"`});
    if(!st){
      h+=`<div class="card locked">${av}<div class="info"><b>${a.n}</b><span class="fchip ${a.f}">${a.f}</span> <span class="small">智力 ${a.iq}</span><br><span class="small">计谋「${a.sch.n}」· 阵法「${a.fm.n}」</span></div><button class="btn" id="ar_${a.id}" onclick="advRecruit('${a.id}')">招募<br><span class="cost">${SG().resIcon('gold')}${fmt(a.p)}</span></button></div>`;
      return;
    }
    const row=(w,nm,o)=>{const l=st[w];return `<div style="margin-top:3px"><b>${nm}</b>「${o.n}」<span class="tag ${l?'jade':''}">Lv.${l}/10</span><br><span class="small">${l?o.d(l):'未习得：'+o.d(1)}</span></div>`};
    h+=`<div class="card ${st.sc&&st.fm?'on':''}">${av}<div class="info"><b>${a.n}</b><span class="fchip ${a.f}">${a.f}</span> <span class="small">智力 ${a.iq}</span>${row('sc','计谋',a.sch)}${row('fm','阵法',a.fm)}</div>
    <div class="col"><button class="btn sm" id="as_${a.id}" onclick="advUp('${a.id}','sc')">${st.sc?'升级':'学习'}计谋<br><span class="cost">${SG().resIcon('scroll')}${st.sc>=10?'满':advCost(st.sc)}</span></button><button class="btn alt2 sm" id="af_${a.id}" onclick="advUp('${a.id}','fm')">${st.fm?'升级':'学习'}阵法<br><span class="cost">${SG().resIcon('scroll')}${st.fm>=10?'满':advCost(st.fm)}</span></button></div></div>`;
  });
  return h;
}
function advRefresh(){
  const e=$('a_scroll');if(e)e.textContent=fmt(S.base.res.scroll)+'/'+fmt(capRes());
  ADV.forEach(a=>{
    const st=S.adv[a.id];
    const r=$('ar_'+a.id);if(r)r.classList.toggle('off',S.gold<a.p);
    if(!st)return;
    [['as_','sc'],['af_','fm']].forEach(([pf,w])=>{
      const b=$(pf+a.id);
      if(b)b.classList.toggle('off',st[w]>=10||st[w]>=advCap()||S.base.res.scroll<advCost(st[w]));
    });
  });
}

// ===== 旧存档迁移（v1→v2 保留不变）=====
const MIGH={liubei:'liubei',guanyu:'sunquan',zhangfei:'caocao',zhaoyun:'xiahoudun',machao:'jiangwei',huangzhong:'zhangliao',caocao:'weiyan',lvbu:'ganning',xuchu:'taishici',dianwei:'huangzhong',zhangliao:'zhaoyun',xiahoudun:'sunce',sunce:'xuchu',taishici:'dianwei',ganning:'machao',sunquan:'guanyu',jiangwei:'zhangfei',weiyan:'lvbu'};
const OLDW=['qinglong','bashe','shuanggu','longdan','yushan','qinggang','yitian','fangtian','huchi','shuangji','pozhen','bashi','yinlong','jinnang','baqiang','tiegong','fenshui','lieyan','ziwei','qilin','zhenyue','fengyu'];
function migrate(){
  if(S.ver>=2)return;
  const H2={},aw={},ADVID=['zhuge','zhouyu','simayi','guojia','luxun','pangtong'];
  for(const id in S.heroes){
    if(ADVID.includes(id)){const l=Math.min(5,1+Math.floor(S.heroes[id]/5));S.adv[id]={sc:l,fm:l}}
    else if(MIGH[id])H2[MIGH[id]]=S.heroes[id];
  }
  for(const id in S.awake)if(MIGH[id]&&S.awake[id])aw[MIGH[id]]=true;
  let team=(S.team||[]).map(i=>MIGH[i]).filter(Boolean);
  const W2={};OLDW.forEach((o,j)=>{if(S.weapons[o]&&WEAPONS[j])W2[WEAPONS[j].id]=S.weapons[o]});
  const eq={};for(const h in S.equip){const nh=MIGH[h],o=OLDW.indexOf(S.equip[h]);if(nh&&o>=0&&WEAPONS[o])eq[nh]=WEAPONS[o].id}
  S.heroes=H2;S.awake=aw;S.team=team.length?team:['liubei'];S.weapons=W2;S.equip=eq;S.ver=2;
  if(!S.heroes.liubei)S.heroes.liubei=1;
  setTimeout(()=>modal('<h3>📢 武将大调整</h3><p>武将和兵器已按<b>史实武力</b>重排：吕布、张飞、关羽最强。进度和等级均已保留。</p><p>诸葛亮、周瑜等<b>文官</b>已移至「军师」页，不上阵也能施展计谋与阵法辅助全军！</p><button class="btn" style="width:100%" onclick="closeM()">知道了</button>'),900);
}

// ===== 大本营：建造-资源-科技 =====
const BUILD=[
{id:'hq',n:'主公府',d:'主公大本营。等级决定其他建筑最高等级（府等级×3）并解锁新建筑。',max:15,fn:lv=>{const c={food:100*Math.pow(2,lv),wood:100*Math.pow(2,lv)};if(lv>=2)c.stone=30*Math.pow(2,lv-2);return c}},
{id:'farm',n:'农田',d:'开垦梯田，持续生产粮草。',out:'food',rate:2,c:{food:10,wood:10},g:1.45,req:[['hq',1]]},
{id:'lumber',n:'伐木场',d:'采伐松林，持续生产木材。',out:'wood',rate:1.5,c:{food:10,wood:10},g:1.45,req:[['hq',1]]},
{id:'quarry',n:'采石场',d:'开凿山崖，持续生产石料。',out:'stone',rate:1,c:{food:40,wood:60},g:1.5,req:[['hq',2],['lumber',3]]},
{id:'granary',n:'粮仓',d:'囤积物资，提高资源存放上限。',c:{wood:120,stone:60},g:1.5,req:[['hq',2],['farm',3]]},
{id:'academy',n:'书院',d:'编撰竹简，解锁【内政科技】并提高军师技能上限。',out:'scroll',rate:.25,c:{food:60,wood:100,stone:40},g:1.55,req:[['hq',2],['farm',4]]},
{id:'market',n:'市集',d:'繁华商铺，每秒产出金币（直接进入战斗）。',out:'gold',c:{food:300,wood:300,stone:150},g:1.6,req:[['hq',3],['granary',2]]},
{id:'barracks',n:'兵营',d:'操练士卒，开启【军事科技】。',c:{food:300,wood:400,stone:300},g:1.6,req:[['hq',3],['academy',2],['quarry',3]]},
{id:'smith',n:'铁匠铺',d:'熔炼精铁，每秒产出铁矿（强化兵器用）。',out:'iron',c:{food:400,wood:600,stone:400},g:1.6,req:[['hq',4],['barracks',2],['quarry',4]]},
{id:'dojo',n:'武馆',d:'切磋武艺，武将升级费用 -2%/级（最多 -60%）。',c:{food:1500,wood:2000,stone:1500},g:1.6,req:[['hq',5],['barracks',4]]},
{id:'workshop',n:'兵器工坊',d:'精工锻造，兵器强化铁矿费用 -2%/级（最多 -60%）。',c:{food:2500,wood:3000,stone:3000},g:1.6,req:[['hq',6],['smith',3],['dojo',2]]}
];
const P=(a,g,l)=>a*Math.pow(g,l);
const TECH=[
{id:'farming',n:'农耕术',b:'academy',bl:1,max:10,c:l=>({scroll:P(5,1.7,l),food:P(50,1.7,l)}),d:l=>'粮草、木材、石料、竹简产出 +'+l*20+'%'},
{id:'store',n:'仓储术',b:'academy',bl:2,max:5,c:l=>({scroll:P(8,1.8,l),wood:P(80,1.8,l)}),d:l=>'资源存放上限 +'+l*30+'%'},
{id:'trade',n:'商路',b:'academy',bl:2,max:10,c:l=>({scroll:P(30,1.7,l),stone:P(60,1.7,l)}),d:l=>'战斗中金币收益 +'+l*20+'%'},
{id:'commerce',n:'货殖',b:'academy',bl:3,max:10,c:l=>({scroll:P(20,1.7,l),food:P(200,1.7,l)}),d:l=>'市集、铁匠铺产出 +'+l*25+'%'},
{id:'offline',n:'远征粮道',b:'academy',bl:4,max:8,c:l=>({scroll:P(40,1.8,l),food:P(400,1.8,l)}),d:l=>'离线收益时间上限 '+(8+l)+' 小时'},
{id:'drum',n:'战鼓术',b:'barracks',bl:1,max:10,c:l=>({scroll:P(6,1.7,l),wood:P(60,1.7,l)}),d:l=>'点击战鼓的伤害 +'+l*50+'%'},
{id:'forge',n:'锻造术',b:'barracks',bl:1,max:30,c:l=>({scroll:P(10,1.5,l),stone:P(100,1.5,l)}),d:l=>'全体武将攻击力 +'+l*15+'%'},
{id:'auto',n:'自动擂鼓',b:'barracks',bl:2,max:6,c:l=>({scroll:P(15,1.9,l),wood:P(150,1.9,l)}),d:l=>l?'每 '+Math.max(.5,3.5-.5*l).toFixed(1)+' 秒自动擂一次战鼓':'还没有自动擂鼓'},
{id:'strategy',n:'兵法',b:'barracks',bl:3,max:5,c:l=>({scroll:P(25,1.8,l),food:P(300,1.8,l)}),d:l=>'暴击率 +'+l*3+'%'},
{id:'duelhp',n:'单挑心得',b:'barracks',bl:4,max:3,c:l=>({scroll:P(100,2.5,l),stone:P(500,2.5,l)}),d:l=>'单挑时武将生命 +'+l},
{id:'recruit',n:'募兵令',b:'barracks',bl:4,max:2,req:l=>4+l*3,c:l=>({scroll:[300,4000][l],food:[3000,40000][l],wood:[3000,40000][l]}),d:l=>'最多同时出战 '+(3+l)+' 人'},
{id:'ultdmg',n:'绝技强化',b:'barracks',bl:5,max:10,c:l=>({scroll:P(200,1.8,l),stone:P(2000,1.8,l)}),d:l=>'觉醒绝技伤害 ×'+(4+0.5*l)},
{id:'bosstime',n:'破阵',b:'barracks',bl:6,max:5,c:l=>({scroll:P(400,2,l),wood:P(4000,2,l)}),d:l=>'挑战首领的时间 '+(30+3*l)+' 秒'},
{id:'discount',n:'筑城术',b:'academy',bl:5,max:10,c:l=>({scroll:P(150,1.8,l),stone:P(1500,1.8,l)}),d:l=>'建筑升级费用 -'+l*3+'%'}
];
function bl(id){return (S.base.lv&&S.base.lv[id])||0}
function tl(id){return (S.base.tech&&S.base.tech[id])||0}
function maxTeam(){return 3+tl('recruit')}
function capRes(){return Math.floor(500*Math.pow(1.7,bl('granary'))*(1+0.3*tl('store')))}
function rates(){
  const r={food:0,wood:0,stone:0,scroll:0,gold:0,iron:0},m=1+0.2*tl('farming'),m2=1+0.25*tl('commerce'),st=Math.max(1,isBoss(S.stage)?S.stage-1:S.stage);
  BUILD.forEach(b=>{const lv=bl(b.id);if(!lv||!b.out)return;if(b.out=='gold')r.gold+=mgold(st)*0.2*lv*m2;else if(b.out=='iron')r.iron+=0.04*lv*(1+st/10)*m2;else r[b.out]+=b.rate*lv*m});
  return r;
}
function produce(dt){const r=rates(),cap=capRes(),R=S.base.res;['food','wood','stone','scroll'].forEach(k=>{if(R[k]<cap)R[k]=Math.min(cap,R[k]+r[k]*dt)});S.gold+=r.gold*dt;S.iron+=r.iron*dt}
function offlineBase(sec){const r=rates(),cap=capRes(),R=S.base.res,o={};['food','wood','stone','scroll'].forEach(k=>{const g=Math.max(0,Math.min(cap-R[k],r[k]*sec));R[k]+=g;o[k]=g});o.gold=r.gold*sec;o.iron=r.iron*sec;S.gold+=o.gold;S.iron+=o.iron;return o}
function drumHit(auto,px,py){
  if(!auto&&px!=null)spawnDrumRing(px,py);
  damage(Math.max(1,dps()*0.6*(1+0.5*tl('drum'))),false,'#7fd6ff');
  if(!auto)sfx('drum');
}
function autoDrum(dt){const l=tl('auto');if(!l)return;E.autoT=(E.autoT||0)+dt;if(E.autoT>=Math.max(.5,3.5-.5*l)){E.autoT=0;drumHit(true)}}
function costOf(b,lv){const c=b.fn?b.fn(lv):Object.fromEntries(Object.entries(b.c).map(([k,v])=>[k,v*Math.pow(b.g,lv)]));for(const k in c)c[k]=Math.ceil(c[k]*(1-0.03*tl('discount')));return c}
function canPay(c){return Object.keys(c).every(k=>S.base.res[k]>=c[k])}
function costHTML(c){return Object.keys(c).map(k=>`<span class="${S.base.res[k]>=c[k]?'':'bad'}">${SG().resIcon(k)}${fmt(c[k])}</span>`).join(' ')}
function tooBig(c){const cap=capRes();return Object.keys(c).some(k=>c[k]>cap)}
function buildLock(b){
  const lv=bl(b.id);
  if(lv==0){const miss=(b.req||[]).filter(([i,l])=>bl(i)<l);if(miss.length)return'需要 '+miss.map(([i,l])=>BUILD.find(x=>x.id==i).n+' Lv.'+l).join('、')}
  if(b.id=='hq'){if(lv>=b.max)return'已满级';const need=2*lv+1;if(bl('farm')<need||bl('lumber')<need)return'升级需要 农田、伐木场 Lv.'+need}
  else if(lv>=3*bl('hq'))return'已到上限，先升级主公府';
  return'';
}
let selectedBld='hq';
let bsub=0;
function selectBld(id){
  selectedBld=id;
  document.querySelectorAll('.bnode').forEach(n=>n.classList.toggle('sel',n.dataset.id===id));
  updateBldDetail();
  sfx('click');
}
function buildUp(id){
  const b=BUILD.find(x=>x.id==id);if(!b||buildLock(b))return;
  const lv=bl(id),c=costOf(b,lv);if(!canPay(c))return toast('资源不够，再等等！');
  const lockSnap=BUILD.map(x=>buildLock(x)?1:0).join('');
  for(const k in c)S.base.res[k]-=c[k];
  S.base.lv[id]=lv+1;
  selectedBld=id;
  sfx(lv==0?'recruit':'up');
  toast(lv==0?'🏗 '+b.n+' 建成！':b.n+' 升到 Lv.'+(lv+1));
  if(tab==5&&bsub==0){
    if(lv==0||id==='hq'){
      render();
      const nd=$('bn_'+id);
      if(nd){nd.classList.remove('build-pop');void nd.offsetWidth;nd.classList.add('build-pop')}
    }else if(lockSnap!==BUILD.map(x=>buildLock(x)?1:0).join('')){
      render();
      const nd=$('bn_'+id);
      if(nd){nd.classList.remove('build-pop');void nd.offsetWidth;nd.classList.add('build-pop')}
    }else{
      const nd=$('bn_'+id);
      if(nd){nd.classList.remove('build-pop');void nd.offsetWidth;nd.classList.add('build-pop');const lb=nd.querySelector('.bnode-lbl');if(lb)lb.textContent=b.n+' '+(lv+1)}
      updateBldDetail();
      baseRefresh();
    }
  }else{
    render();
  }
}
function techNeed(t,l){return t.req?t.req(l):t.bl+Math.floor(l/3)}
function techLock(t){const l=tl(t.id);if(l>=t.max)return'已满级';const n=techNeed(t,l);if(bl(t.b)<n)return'需要 '+BUILD.find(x=>x.id==t.b).n+' Lv.'+n;return''}
function techUp(id){
  const t=TECH.find(x=>x.id==id);if(!t||techLock(t))return;
  const l=tl(id),c=t.c(l);for(const k in c)c[k]=Math.ceil(c[k]);
  if(!canPay(c))return toast('资源不够，再等等！');
  for(const k in c)S.base.res[k]-=c[k];
  S.base.tech[id]=l+1;sfx('up');
  toast('🔬 '+t.n+' 升到 Lv.'+(l+1));
  if(id=='recruit')toast('🚩 现在最多可出战 '+maxTeam()+' 人！');
  render();
}
function f1(n){return n<100?n.toFixed(1):fmt(n)}
function bldProdText(b,r){
  const lv=bl(b.id);if(!lv)return'';
  if(b.out){const v=b.out=='gold'?r.gold:b.out=='iron'?r.iron:r[b.out];return '产出每秒 +'+f1(v)+' '+SG().resIcon(b.out)}
  if(b.id=='granary')return '资源上限 '+fmt(capRes());
  return'';
}
function updateBldDetail(){
  const box=$('bldDetail');if(!box)return;
  const b=BUILD.find(x=>x.id==selectedBld)||BUILD[0];
  const r=rates(),lv=bl(b.id),lock=buildLock(b),cap=b.id=='hq'?b.max:3*bl('hq'),c=costOf(b,lv);
  const pr=bldProdText(b,r);
  box.innerHTML=`<div class="bdet-art">${SG().bldSVG(b.id,lv)}</div>
    <div class="info">
      <b>${b.n}</b> <span class="tag ${lv?'jade':''}">${lv?'Lv.'+lv+'/'+cap:'未建造'}</span><br>
      <span class="small">${b.d}</span>
      ${pr?'<br>'+pr:''}
      ${lock?'<br><span class="bad">🔒 '+lock+'</span>':(tooBig(c)?'<br><span class="bad">⚠️ 超过粮仓上限，先升粮仓</span>':'')}
    </div>
    ${lock?'':`<button class="btn ${canPay(c)?'':'off'}" id="bd_btn" onclick="buildUp('${b.id}')">${lv?'升级':'建造'}<br><span class="cost" id="bd_cost">${costHTML(c)}</span></button>`}`;
}
function baseHTML(){
  let h=`<div class="card" style="display:block">
    <div class="res">${['food','wood','stone','scroll'].map(k=>`<span class="res-item">${SG().resIcon(k)} <span id="r_${k}"></span></span>`).join('')}</div>
    <div class="small" id="r_ex" style="margin-top:5px"></div>
  </div>
  <div class="sub">
    <button class="btn ${bsub==0?'':'off'}" onclick="bsub=0;render()">城池建造<span class="dot" id="dot_bld"></span></button>
    <button class="btn ${bsub==1?'':'off'}" onclick="bsub=1;render()">科技研究<span class="dot" id="dot_tech"></span></button>
  </div>`;
  if(bsub==0){
    const r=rates();
    // 互动式大本营地图
    h+=`<div id="cityPlaque">${SG().cityTitle(bl('hq'))} · 主公府 Lv.${bl('hq')}</div><div id="baseMap"><div id="bmBgWrap">${SG().baseMapSVG(bl('hq'),S.base.lv)}</div>`;
    BUILD.forEach(b=>{
      const pos=SG().BASE_POS[b.id]||{x:50,y:50};
      const lv=bl(b.id),lock=buildLock(b),c=costOf(b,lv);
      const canUp=!lock&&canPay(c);
      h+=`<div class="bnode ${b.id==='hq'?'is-hq':''} ${lv?'':'is-locked'} ${selectedBld===b.id?'sel':''}" id="bn_${b.id}" data-id="${b.id}" style="left:${pos.x}%;top:${pos.y}%" onclick="selectBld('${b.id}')">
        <div class="bnode-box">${SG().bldSVG(b.id,lv)}${lv==0&&lock?'<div class="bnode-lock">🔒</div>':''}<span class="bnode-up ${canUp?'show':''} ${lv==0?'build':''}" id="bu_${b.id}">${lv==0?'可建':'⬆'}</span></div>
        <div class="bnode-lbl">${b.n}${lv?' '+lv:''}</div>
      </div>`;
    });
    h+=`</div><div class="card on" id="bldDetail"></div>`;
    h+=`<div class="gh">全部建筑一览（点击上方城池或下方升级）</div>`;
    BUILD.forEach(b=>{
      const lv=bl(b.id),lock=buildLock(b),cap=b.id=='hq'?b.max:3*bl('hq'),c=costOf(b,lv);
      const pr=bldProdText(b,r);
      h+=`<div class="card ${lv?'':'locked'}" onclick="selectBld('${b.id}')"><div class="bld-list-art">${SG().bldSVG(b.id,lv)}</div><div class="info"><b>${b.n}</b> ${lv?'Lv.'+lv+'/'+cap:'未建造'}<br><span class="small">${b.d}</span>${pr?'<br>'+pr:''}${lock?'<br><span class="bad">🔒 '+lock+'</span>':(tooBig(c)?'<br><span class="bad">⚠️ 超过仓库上限，先升粮仓</span>':'')}</div>${lock?'':`<button class="btn sm" id="bb_${b.id}" onclick="event.stopPropagation();buildUp('${b.id}')">${lv?'升级':'建造'}<br><span class="cost" id="bc_${b.id}">${costHTML(c)}</span></button>`}</div>`;
    });
  }else{
    [['academy','内政科技（书院）'],['barracks','军事科技（兵营）']].forEach(([bid,title])=>{
      h+=`<div class="gh">${title}${bl(bid)?'':'　<span class="bad">未建造</span>'}</div>`;
      TECH.filter(t=>t.b==bid).forEach(t=>{
        const l=tl(t.id),lock=techLock(t),c=l<t.max?t.c(l):{};
        for(const k in c)c[k]=Math.ceil(c[k]);
        h+=`<div class="card ${l?'on':lock&&l<t.max?'locked':''}">${SG().techBadgeHTML(t)}<div class="info"><b>${t.n}</b> Lv.${l}/${t.max}<br>${l?t.d(l):'<span class="small">未研究</span>'}${l<t.max?'<br><span class="small">下一级：'+t.d(l+1)+'</span>':''}${lock&&l<t.max?'<br><span class="bad">🔒 '+lock+'</span>':(l<t.max&&tooBig(c)?'<br><span class="bad">⚠️ 超过仓库上限，先升粮仓</span>':'')}</div>${lock?(l>=t.max?'<span class="tag">满级</span>':''):`<button class="btn sm" id="tb_${t.id}" onclick="techUp('${t.id}')">研究<br><span class="cost" id="tc_${t.id}">${costHTML(c)}</span></button>`}</div>`;
      });
    });
  }
  return h;
}
function baseRefresh(){
  const r=rates(),cap=capRes();
  ['food','wood','stone','scroll'].forEach(k=>{const e=$('r_'+k);if(e)e.textContent=fmt(S.base.res[k])+'/'+fmt(cap)+' (+'+f1(r[k])+'/秒)'});
  const x=$('r_ex');if(x)x.innerHTML=`${SG().resIcon('gold')} +${f1(r.gold)}/秒　${SG().resIcon('iron')} +${f1(r.iron)}/秒　（市集、铁匠铺直接供应战斗）`;
  BUILD.forEach(b=>{
    const lv=bl(b.id),lock=buildLock(b),c=costOf(b,lv),ok=!lock&&canPay(c);
    const el=$('bb_'+b.id);if(el){el.classList.toggle('off',!ok);const bc=$('bc_'+b.id);if(bc)bc.innerHTML=costHTML(c)}
    const up=$('bu_'+b.id);if(up)up.classList.toggle('show',ok);
    if(b.id===selectedBld){
      const bd=$('bd_btn');if(bd){bd.classList.toggle('off',!ok);const bdc=$('bd_cost');if(bdc)bdc.innerHTML=costHTML(c)}
    }
  });
  TECH.forEach(t=>{
    const el=$('tb_'+t.id);if(!el)return;
    const c=t.c(tl(t.id));for(const k in c)c[k]=Math.ceil(c[k]);
    el.classList.toggle('off',!canPay(c));
    const tc=$('tc_'+t.id);if(tc)tc.innerHTML=costHTML(c);
  });
}

// ===== 音乐与音效（WebAudio合成）=====
let AC=null,master,bgmG,sfxG,musicOn=localStorage.getItem('sg_mus')!=='0',sfxOn=localStorage.getItem('sg_sfx')!=='0',bgmTimer=null,bstep=0,nextT=0;
const PENT=[293.66,329.63,369.99,440,493.88,587.33,659.25,739.99];
const PAT=[[3,-1,4,5,4,3,2,-1,0,-1,1,2,1,0,-1,-1,3,4,5,-1,6,5,4,3,4,-1,2,1,0,-1,-1,-1],
           [5,-1,6,7,6,5,4,-1,3,-1,4,5,4,2,3,-1,5,6,7,-1,6,5,4,3,2,-1,3,4,3,1,0,-1]];
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();master=AC.createGain();master.gain.value=.6;master.connect(AC.destination);bgmG=AC.createGain();bgmG.gain.value=.16;bgmG.connect(master);sfxG=AC.createGain();sfxG.gain.value=.7;sfxG.connect(master)}if(AC.state==='suspended')AC.resume();return AC}
function tone(f,t,d,type,vol,dest,slide){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(dest||sfxG);o.start(t);o.stop(t+d+.05)}
function noise(t,d,vol,f,dest){const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;const s=AC.createBufferSource();s.buffer=b;const fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(dest||sfxG);s.start(t)}
function bgmSchedule(){if(!AC||!musicOn)return;const sd=.34;while(nextT<AC.currentTime+.4){const p=PAT[Math.floor(bstep/32)%2],i=bstep%32,n=p[i],t=nextT;
 if(n>=0){tone(PENT[n],t,1.0,'triangle',.5,bgmG);tone(PENT[n]*2,t,.4,'sine',.12,bgmG)}
 if(i%16==0)tone(73.42,t,2.4,'sine',.5,bgmG);
 if(i%16==8)tone(110,t,1.6,'sine',.35,bgmG);
 if(i%8==0){tone(130,t,.4,'sine',.9,bgmG,45);noise(t,.15,.25,300,bgmG)}
 if(i%8==4)tone(110,t,.25,'sine',.45,bgmG,50);
 bstep++;nextT+=sd}}
function startBgm(){if(!ac())return;if(!bgmTimer){nextT=AC.currentTime+.1;bgmTimer=setInterval(bgmSchedule,120)}}
function stopBgm(){clearInterval(bgmTimer);bgmTimer=null}
function sfx(n){if(!sfxOn||!AC||AC.state!=='running')return;const t=AC.currentTime;
 switch(n){
 case'click':tone(700,t,.07,'triangle',.25);break;
 case'hit':noise(t,.08,.3,1800);tone(220,t,.1,'square',.12,0,80);break;
 case'crit':noise(t,.12,.45,2500);tone(900,t,.15,'square',.18,0,400);break;
 case'drum':tone(150,t,.35,'sine',1,0,45);noise(t,.12,.4,400);break;
 case'coin':tone(988,t,.08,'square',.07);tone(1319,t+.07,.12,'square',.07);break;
 case'up':[523,659,784].forEach((f,i)=>tone(f,t+i*.09,.2,'triangle',.35));break;
 case'recruit':[392,523,659,784,1047].forEach((f,i)=>tone(f,t+i*.12,i==4?.7:.2,'triangle',.4));noise(t,.3,.3,500);break;
 case'weapon':tone(1200,t,.8,'sine',.3);tone(1800,t+.05,.6,'sine',.2);noise(t,.2,.4,3500);break;
 case'win':[523,659,784,1047,1319].forEach((f,i)=>tone(f,t+i*.11,.3,'triangle',.4));break;
 case'lose':[400,330,260].forEach((f,i)=>tone(f,t+i*.18,.3,'sawtooth',.2));break;
 case'awake':[262,330,392,523,659,784,1047].forEach((f,i)=>tone(f,t+i*.1,.5,'triangle',.4));tone(65,t,1.5,'sine',.8,0,30);noise(t+.6,.6,.4,3000);break;
 case'bond':[659,784,988].forEach((f,i)=>tone(f,t+i*.08,.3,'sine',.35));break;
 case'ult':tone(100,t,.6,'sawtooth',.4,0,400);noise(t,.4,.6,1000);tone(1200,t+.1,.4,'square',.2);break;
 case'pick':tone(500,t,.1,'triangle',.3);break;
 case'fail':[330,262].forEach((f,i)=>tone(f,t+i*.2,.3,'sawtooth',.2));break;
 case'order':tone(196,t,.5,'sawtooth',.28,0,262);tone(130,t,.4,'sine',.9,0,50);noise(t,.2,.35,420);tone(294,t+.18,.45,'triangle',.3);break;
 case'luck':[523,659,784,988,1047,1319].forEach((f,i)=>tone(f,t+i*.065,.22,'triangle',.32));break;
 case'temper':noise(t,.16,.42,3200);[659,880,1175,1568].forEach((f,i)=>tone(f,t+i*.07,.28,'triangle',.32));break;
 case'counter':noise(t,.14,.5,3600);tone(1400,t,.25,'square',.2,0,900);[523,784,1047,1319].forEach((f,i)=>tone(f,t+.08+i*.06,.26,'triangle',.36));break;
 }}
function updAudioBtn(){$('musBtn').textContent=musicOn?'🎵':'🔇';$('sfxBtn').textContent=sfxOn?'🔊':'🔈';$('musBtn').style.opacity=musicOn?1:.5;$('sfxBtn').style.opacity=sfxOn?1:.5}
function startAudio(){if(!ac())return;if(musicOn)startBgm()}

// ===== 战斗与特效 =====
let E={hp:1,max:1,boss:false,time:0,cd:{},cnt:{},wind:0,lastArea:-1,ordCd:{},ordDur:{},frenzy:0,goldRush:0,enc:null,encNext:25+Math.random()*13};
let lastCutIn=0,lastBuffHTML='';

// ===== 主动军令 =====
const ORDERS=[
  {id:'charge',n:'全军冲锋',dur:10,cd:45,req:()=>true,lock:''},
  {id:'fire',n:'火攻齐射',dur:0,cd:60,req:()=>S.stage>=10||Object.keys(S.weapons).length>0,lock:'第10关解锁'},
  {id:'morale',n:'鼓舞士气',dur:12,cd:75,req:()=>bl('hq')>=2||S.stage>=20,lock:'府2级/20关'}
];
function initCmdBar(){
  const bar=$('cmdBar');if(!bar)return;
  bar.innerHTML=ORDERS.map(o=>`<button class="ord-btn" id="ord_${o.id}" onclick="useOrder('${o.id}')">${SG().orderIcon(o.id)}<span class="ord-txt"><span class="ord-nm">${o.n}</span><span class="ord-st" id="osts_${o.id}"></span></span><span class="ord-prog" id="oprg_${o.id}"></span></button>`).join('');
}
function useOrder(id){
  const o=ORDERS.find(x=>x.id===id);if(!o)return;
  if(!o.req())return toast('未解锁：'+o.lock);
  if(E.ordCd[id]>0)return toast(o.n+' 冷却中（'+Math.ceil(E.ordCd[id])+'秒）');
  if(battleLocked())return toast(D?'单挑结束后再下军令吧！':'先答完三国小考官的问题吧！');
  E.ordCd[id]=o.cd;
  sfx('order');shakeScene();
  if(id==='charge'){
    E.ordDur.charge=o.dur;
    fl('🚩 全军冲锋！攻速×2',42,108,'#ffe066','ult');
    toast('🚩 全军冲锋！10秒内全军攻速翻倍！');
  }else if(id==='fire'){
    toast('🔥 火攻齐射！万箭齐发！');
    const waveDmg=Math.max(5,dps()*3);
    for(let i=0;i<5;i++){
      setTimeout(()=>{
        if(E.hp<=0||battleLocked())return;
        spawnSlash('#ff8830');
        damage(waveDmg,true,'#ff9b3d',i===0?'🔥火攻齐射':'');
      },i*110);
    }
  }else if(id==='morale'){
    E.ordDur.morale=o.dur;
    fl('🥁 鼓舞士气！战力暴涨',34,108,'#ffe066','ult');
    toast('🥁 鼓舞士气！12秒攻击×1.8、暴击+35%、金币×2！');
  }
  refreshOrders();refreshBuffs();refresh();
}
function orderTick(dt){
  ORDERS.forEach(o=>{
    if(E.ordDur[o.id]>0)E.ordDur[o.id]=Math.max(0,E.ordDur[o.id]-dt);
    if(E.ordCd[o.id]>0)E.ordCd[o.id]=Math.max(0,E.ordCd[o.id]-dt);
  });
}
function refreshOrders(){
  ORDERS.forEach(o=>{
    const el=$('ord_'+o.id),st=$('osts_'+o.id),pr=$('oprg_'+o.id);
    if(!el||!st||!pr)return;
    const unl=o.req(),dur=E.ordDur[o.id]||0,cd=E.ordCd[o.id]||0;
    if(!unl){el.className='ord-btn locked';st.textContent=o.lock;pr.style.width='0%';return}
    if(dur>0){el.className='ord-btn active';st.textContent='生效 '+Math.ceil(dur)+'s';pr.style.width=(dur/o.dur*100)+'%';return}
    if(cd>0){el.className='ord-btn cd';st.textContent='冷却 '+Math.ceil(cd)+'s';pr.style.width=((1-cd/o.cd)*100)+'%';return}
    el.className='ord-btn ready';st.textContent='可释放';pr.style.width='100%';
  });
}

// ===== 战场随机奇遇 =====
const ENCOUNTERS=[
  {id:'cart',n:'运粮车',w:24},
  {id:'chitu',n:'赤兔助阵',w:20},
  {id:'scroll',n:'南华仙卷',w:16},
  {id:'ironbox',n:'陨铁宝匣',w:12},
  {id:'goldbag',n:'财神锦囊',w:10},
  {id:'quiz',n:'三国小考官',w:18}
];
const QUIZ=[
  {q:'刘备、关羽、张飞在哪里结拜成为兄弟？',opts:['桃园','赤壁','官渡'],ans:0,fact:'三人意气相投，在桃园结为异姓兄弟，誓同生死。'},
  {q:'“温酒斩华雄”是哪位猛将的成名战？',opts:['赵云','关羽','黄忠'],ans:1,fact:'关羽请战时曹操斟了一杯热酒，回来时酒还是温的！'},
  {q:'“人中吕布，马中赤兔”中的赤兔马，后来还追随过谁？',opts:['关羽','张飞','曹操'],ans:0,fact:'赤兔马天下第一，先后成为吕布和武圣关羽的坐骑。'},
  {q:'长坂坡一声怒吼吓退追兵的是哪位武将？',opts:['马超','典韦','张飞'],ans:2,fact:'张飞立于当阳桥头横矛大喝，震得曹军不敢上前。'},
  {q:'长坂坡“七进七出”怀抱幼主阿斗杀出重围的是？',opts:['赵云','姜维','魏延'],ans:0,fact:'赵云一身是胆，救回幼主后还夺得了曹操的青釭剑。'},
  {q:'定军山一箭斩杀夏侯渊的蜀汉老将是谁？',opts:['黄忠','严颜','太史慈'],ans:0,fact:'老将黄忠百步穿杨，定军山之战震惊天下。'},
  {q:'哪两位顶级军师被称为“卧龙、凤雏”？',opts:['诸葛亮和周瑜','诸葛亮和庞统','司马懿和郭嘉'],ans:1,fact:'江湖盛传“卧龙、凤雏，得一可安天下”。'},
  {q:'赤壁之战中，是谁献上“连环计”让曹军战船连在一起？',opts:['庞统','陆逊','司马懿'],ans:0,fact:'战船被铁链锁住后，周瑜与诸葛亮用火攻大破曹军。'},
  {q:'“既生瑜，何生亮”里的“瑜”指的是哪位东吴大都督？',opts:['周瑜','陆逊','吕蒙'],ans:0,fact:'周瑜文武双全、精通音律，赤壁之战指挥若定。'},
  {q:'夷陵之战一把大火烧毁刘备七百里连营的东吴儒帅是？',opts:['甘宁','陆逊','孙策'],ans:1,fact:'陆逊书生出身，沉着冷静，抓住时机以火攻大胜。'},
  {q:'“草船借箭”和“空城计”都体现了哪位军师的智慧？',opts:['诸葛亮','郭嘉','荀彧'],ans:0,fact:'诸葛亮羽扇纶巾，运筹帷幄，被尊称为“卧龙”。'},
  {q:'合肥之战只带八百勇士冲入十万吴军的是哪位魏国名将？',opts:['夏侯惇','张辽','许褚'],ans:1,fact:'张辽威震逍遥津，连江东小孩夜里听到他的名字都不敢哭。'},
  {q:'左眼被冷箭射中后“拔矢啖睛”的猛将是谁？',opts:['夏侯惇','典韦','曹仁'],ans:0,fact:'夏侯惇大喊“父精母血，不可弃也”，勇猛非凡。'},
  {q:'宛城之战拼死保护曹操、使一对八十斤双铁戟的是？',opts:['许褚','典韦','徐晃'],ans:1,fact:'典韦被称为“古之恶来”，是曹操最忠诚的贴身卫士。'},
  {q:'绰号“虎痴”、曾在渭水举马鞍替曹操挡箭的是谁？',opts:['许褚','张辽','庞德'],ans:0,fact:'许褚力大如牛，还曾赤膊大战西凉锦马超。'},
  {q:'被称为“锦马超”、率领西凉铁骑的白袍银枪猛将是？',opts:['马超','赵云','吕布'],ans:0,fact:'马超曾在葭萌关与张飞挑灯夜战三百回合。'},
  {q:'吕布手里那把两侧带月牙刃的华丽重兵器叫什么？',opts:['青龙偃月刀','方天画戟','丈八蛇矛'],ans:1,fact:'方天画戟配上赤兔马，让吕布成为三国第一猛将。'},
  {q:'曹操的“十胜十败”论是哪位天才谋士提出的？',opts:['郭嘉','司马懿','贾诩'],ans:0,fact:'郭嘉人称“鬼才”，料事如神，深得曹操信任。'},
  {q:'神亭岭与小霸王孙策单挑打成平手的东吴神射手是？',opts:['甘宁','太史慈','周瑜'],ans:1,fact:'太史慈重信义、善骑射，后来成为孙策得力爱将。'},
  {q:'曾带一百骑兵夜袭曹营、全身而退的“锦帆贼”是谁？',opts:['甘宁','吕蒙','太史慈'],ans:0,fact:'孙权赞叹：“孟德有张辽，孤有甘兴霸！”'},
  {q:'哪个名马曾在檀溪一跃三丈，救下刘备脱离险境？',opts:['绝影','的卢','爪黄飞电'],ans:1,fact:'的卢额头生有白斑，在危急关头跃过檀溪救了刘备。'},
  {q:'原为魏将、后来继承诸葛亮遗志多次北伐的名将是？',opts:['姜维','魏延','关平'],ans:0,fact:'姜维人称“天水麒麟”，是蜀汉后期最重要的名将。'},
  {q:'刘备“三顾茅庐”请出的军师是谁？',opts:['庞统','诸葛亮','司马懿'],ans:1,fact:'刘备说：“我有孔明，如鱼得水。”'},
  {q:'主张出兵子午谷奇袭长安、镇守汉中多年的猛将是？',opts:['魏延','黄忠','张飞'],ans:0,fact:'魏延勇猛善战，在长沙迎黄忠一同归降刘备。'}
];
let Q=null,quizBag=[];
function quizOpen(){return !!Q}
function battleLocked(){return !!(D||Q)}
function nextQuiz(){
  if(!quizBag.length){
    quizBag=QUIZ.map((_,i)=>i);
    for(let i=quizBag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=quizBag[i];quizBag[i]=quizBag[j];quizBag[j]=t}
  }
  return QUIZ[quizBag.pop()];
}
function openQuiz(forceIdx){
  const q=(typeof forceIdx==='number'&&QUIZ[forceIdx])?QUIZ[forceIdx]:nextQuiz();
  Q={q,answered:false,chosen:-1};
  const letters=['A','B','C'];
  modal(`<div class="quiz-box"><h3>📜 三国小考官</h3><div style="display:flex;justify-content:center;margin:4px 0">${SG().avatarHTML('zhuge',{size:'lg',advisor:true})}</div><div class="quiz-q">${q.q}</div><div class="quiz-opts">${q.opts.map((o,i)=>`<button class="quiz-opt" onclick="answerQuiz(${i})">${letters[i]}. ${o}</button>`).join('')}</div><div class="small">答对拿金币+竹简+铁矿大礼，答错也有安慰奖哦！</div></div>`);
}
function answerQuiz(idx){
  if(!Q||Q.answered)return;
  Q.answered=true;Q.chosen=idx;
  const q=Q.q,ok=idx===q.ans;
  S.stat.quizAll=(S.stat.quizAll||0)+1;
  const st=Math.max(1,isBoss(S.stage)?S.stage-1:S.stage);
  const goldMul=1+0.2*tl('trade')+advFm('gold')+teamGoldBonus();
  const r=rates(),cap=capRes(),R=S.base.res;
  let g=0,scAdd=0,ir=0;
  if(ok){
    S.stat.quizOk=(S.stat.quizOk||0)+1;
    g=Math.ceil(mgold(st)*35*goldMul);
    scAdd=Math.max(0,Math.min(cap-R.scroll,Math.max(30,Math.floor(r.scroll*120))));
    ir=Math.max(12,Math.ceil(S.stage*2));
    S.gold+=g;R.scroll+=scAdd;S.iron=Math.round((S.iron+ir)*10)/10;
    sfx('win');
  }else{
    g=Math.ceil(mgold(st)*10*goldMul);
    scAdd=Math.max(0,Math.min(cap-R.scroll,Math.max(10,Math.floor(r.scroll*40))));
    S.gold+=g;R.scroll+=scAdd;
    sfx('pick');
  }
  const letters=['A','B','C'];
  const rw=`<span class="rp">${SG().resIcon('gold')}+${fmt(g)}</span><span class="rp">${SG().resIcon('scroll')}+${fmt(scAdd)}</span>${ir?`<span class="rp">${SG().resIcon('iron')}+${fmt(ir)}</span>`:''}`;
  modal(`<div class="quiz-box"><h3>${ok?'🎉 回答正确！':'💡 再记一个小典故！'}</h3><div class="quiz-q">${q.q}</div><div class="quiz-opts">${q.opts.map((o,i)=>`<button class="quiz-opt ${i===q.ans?'ok':(i===idx&&!ok?'bad':'')}" disabled>${letters[i]}. ${o}${i===q.ans?' ✅':(i===idx&&!ok?' ❌':'')}</button>`).join('')}</div><div class="quiz-rw">${rw}</div><div class="quiz-fact"><b>📖 小典故：</b>${q.fact}</div><button class="btn" style="width:100%" onclick="closeM()">${ok?'收下嘉奖':'涨知识了！'}</button></div>`);
  save();refresh();
}
function pickEncounter(){
  const total=ENCOUNTERS.reduce((s,x)=>s+x.w,0);
  let r=Math.random()*total;
  for(const e of ENCOUNTERS){r-=e.w;if(r<=0)return e}
  return ENCOUNTERS[0];
}
function clearEncounterDOM(){
  const old=$('encNode');if(old)old.remove();
  E.enc=null;
}
function spawnEncounter(forceType){
  clearEncounterDOM();
  const layer=$('encLayer');if(!layer)return;
  const def=(forceType&&ENCOUNTERS.find(x=>x.id===forceType))||pickEncounter();
  const fromLeft=Math.random()<0.5;
  const topPct=(26+Math.random()*26).toFixed(1);
  const node=document.createElement('div');
  node.id='encNode';
  node.className='enc-node '+(fromLeft?'enc-fly-r':'enc-fly-l');
  node.style.top=topPct+'%';
  node.innerHTML=`<div class="enc-bob"><div class="enc-art">${SG().encounterSVG(def.id)}</div><div class="enc-lbl">${def.n}</div></div>`;
  node.addEventListener('pointerdown',ev=>ev.stopPropagation());
  node.addEventListener('click',catchEncounter);
  layer.appendChild(node);
  E.enc={def,ttl:12.2};
}
function encBurst(x,y){
  const b=document.createElement('div');b.className='enc-burst';
  b.style.left=x+'px';b.style.top=y+'px';
  $('scene').appendChild(b);setTimeout(()=>b.remove(),580);
}
function catchEncounter(ev){
  if(ev){ev.stopPropagation();ev.preventDefault()}
  if(!E.enc||battleLocked())return;
  const def=E.enc.def;
  S.stat.encCatch=(S.stat.encCatch||0)+1;
  const node=$('encNode'),sc=$('scene');
  let bx=180,by=110;
  if(node&&sc){
    const r=node.getBoundingClientRect(),sr=sc.getBoundingClientRect();
    bx=r.left-sr.left+r.width/2;by=r.top-sr.top+r.height/2;
  }
  clearEncounterDOM();
  encBurst(bx,by);
  if(def.id==='quiz'){sfx('pick');E.encNext=55+Math.random()*35;openQuiz();refresh();return}
  sfx('luck');shakeScene();
  const st=Math.max(1,isBoss(S.stage)?S.stage-1:S.stage);
  const goldMul=1+0.2*tl('trade')+advFm('gold')+teamGoldBonus();
  const r=rates(),cap=capRes(),R=S.base.res;
  let msg='',ft='';
  if(def.id==='cart'){
    const g=Math.ceil(mgold(st)*25*goldMul);
    const fd=Math.max(0,Math.min(cap-R.food,Math.max(60,Math.floor(r.food*60))));
    const wd=Math.max(0,Math.min(cap-R.wood,Math.max(60,Math.floor(r.wood*60))));
    S.gold+=g;R.food+=fd;R.wood+=wd;
    ft=`+${fmt(g)}金币`;msg=`运粮车：金币+${fmt(g)}、粮草+${fmt(fd)}、木材+${fmt(wd)}`;
  }else if(def.id==='chitu'){
    E.frenzy=20;
    ft='赤兔狂暴！攻击×2';msg='赤兔助阵！20秒内全军攻击翻倍！';
  }else if(def.id==='scroll'){
    const scAdd=Math.max(0,Math.min(cap-R.scroll,Math.max(25,Math.floor(r.scroll*90))));
    const snAdd=Math.max(0,Math.min(cap-R.stone,Math.max(60,Math.floor(r.stone*60))));
    R.scroll+=scAdd;R.stone+=snAdd;
    ft=`竹简+${fmt(scAdd)}`;msg=`南华仙卷：竹简+${fmt(scAdd)}、石料+${fmt(snAdd)}`;
  }else if(def.id==='ironbox'){
    const ir=Math.max(15,Math.ceil(S.stage*2.5));
    const g=Math.ceil(mgold(st)*10*goldMul);
    S.iron=Math.round((S.iron+ir)*10)/10;S.gold+=g;
    ft=`铁矿+${fmt(ir)}`;msg=`陨铁宝匣：铁矿+${fmt(ir)}、金币+${fmt(g)}`;
  }else{
    const g=Math.ceil(mgold(st)*15*goldMul);
    S.gold+=g;E.goldRush=20;
    ft='天降横财！金币×3';msg=`财神锦囊：金币+${fmt(g)}，20秒杀敌金币×3！`;
  }
  fl(ft,Math.max(24,Math.min(220,bx-40)),Math.max(36,by-10),'#fff08a','ult');
  toast('✨ '+msg);
  E.encNext=55+Math.random()*35;
  refreshBuffs();refresh();
}
function encTick(dt){
  if(E.frenzy>0)E.frenzy=Math.max(0,E.frenzy-dt);
  if(E.goldRush>0)E.goldRush=Math.max(0,E.goldRush-dt);
  if(E.enc){
    E.enc.ttl-=dt;
    if(E.enc.ttl<=0){clearEncounterDOM();E.encNext=55+Math.random()*35}
  }else{
    E.encNext-=dt;
    if(E.encNext<=0)spawnEncounter();
  }
}
function refreshBuffs(){
  const pills=[];
  if(E.ordDur.charge>0)pills.push(`<span class="bf-pill">攻速×2 ${Math.ceil(E.ordDur.charge)}s</span>`);
  if(E.ordDur.morale>0)pills.push(`<span class="bf-pill">士气×1.8 ${Math.ceil(E.ordDur.morale)}s</span>`);
  if(E.frenzy>0)pills.push(`<span class="bf-pill rush">赤兔助阵 ${Math.ceil(E.frenzy)}s</span>`);
  if(E.goldRush>0)pills.push(`<span class="bf-pill rush">金币×3 ${Math.ceil(E.goldRush)}s</span>`);
  if(E.wind>0)pills.push(`<span class="bf-pill wind">东风 ${Math.ceil(E.wind)}s</span>`);
  const html=pills.join('');
  if(html!==lastBuffHTML){const bb=$('buffBar');if(bb)bb.innerHTML=html;lastBuffHTML=html}
  const sc=$('scene');if(sc)sc.classList.toggle('buff-hot',pills.length>0);
}
function resetBattleBuffs(){
  E.ordCd={};E.ordDur={};E.frenzy=0;E.goldRush=0;E.wind=0;
  clearEncounterDOM();
  E.encNext=25+Math.random()*13;
  refreshOrders();refreshBuffs();
}

function spawnSlash(col){
  const eb=$('enemyBox');if(!eb)return;
  const s=document.createElement('div');s.className='slash';
  const r=eb.getBoundingClientRect(),sr=$('scene').getBoundingClientRect();
  s.style.left=(r.left-sr.left+20)+'px';s.style.top=(r.top-sr.top+8)+'px';
  s.innerHTML=`<svg viewBox="0 0 90 90"><path d="M12 72 Q52 46 78 12 Q60 52 18 76 Z" fill="${col||'#fff2b2'}" opacity=".95"/></svg>`;
  $('scene').appendChild(s);setTimeout(()=>s.remove(),300);
}
function spawnDrumRing(x,y){
  const d=document.createElement('div');d.className='drum-ring';
  d.style.left=x+'px';d.style.top=y+'px';
  $('scene').appendChild(d);setTimeout(()=>d.remove(),480);
}
function shakeScene(){
  const sc=$('scene');sc.classList.remove('shake');void sc.offsetWidth;sc.classList.add('shake');
}
function showCutIn(id,title,sub){
  const now=Date.now();if(now-lastCutIn<1200)return;lastCutIn=now;
  const old=$('scene').querySelector('.cutin');if(old)old.remove();
  const c=document.createElement('div');c.className='cutin';
  c.innerHTML=`${SG().avatarHTML(id,{size:'sm',awake:!!S.awake[id],advisor:ADV.some(a=>a.id==id)})}<div><div class="ci-sub">${sub}</div><div class="ci-txt">${title}</div></div>`;
  $('scene').appendChild(c);setTimeout(()=>c.remove(),1200);
}
function spawn(){
  const st=S.stage,b=isBoss(st),idx=Math.floor((st-1)/10),loop=Math.floor(idx/AREAS.length),ar=area(st);
  E.boss=b;E.max=E.hp=mhp(st);
  E.time=b?30+3*tl('bosstime')+advFm('boss'):0;
  const e=$('enemy');e.className=b?'boss':'';
  e.innerHTML=SG().enemyAvatarHTML(ar,b);
  $('ename').textContent=(b?(loop?'无尽首领 ':'首领 ')+BOSSES[ar]:MOBS[ar])+' · 第'+st+'关';
  $('stageName').textContent=(loop?'无尽'+(loop>1?loop+'轮·':'·'):'')+AREAS[ar]+' · 第'+st+'关'+(S.hold?'（准备再战）':'');
  if(E.lastArea!==ar){
    $('sceneBg').innerHTML=SG().battleBgSVG(ar);
    $('sceneTint').style.background=`linear-gradient(180deg,rgba(15,10,8,.42) 0%,${SG().chapterTint(ar)} 45%,rgba(16,10,7,.75) 100%)`;
    E.lastArea=ar;
  }
  $('bossBtn').style.display=S.hold?'block':'none';
}
function renderHeroes(){
  const d=$('heroes');d.innerHTML='';
  d.className=S.team.length>3?'many':'';
  const sz=S.team.length>3?'sm':'md';
  S.team.forEach(id=>{
    const h=H(id);if(!h)return;
    d.insertAdjacentHTML('beforeend',`<div class="slot" id="u_${id}">${SG().avatarHTML(id,{size:sz,awake:!!S.awake[id]})}<span class="slot-nm">${h.n}</span></div>`);
  });
  updBond();renderAdvStrip();
}

// ===== 群雄功勋（成就图鉴） =====
const ACH=[
  {id:'st10',n:'初露锋芒',d:'通关第 10 关',prog:()=>[Math.min(10,Math.max(0,S.stage-1)),10],ok:()=>S.stage>10},
  {id:'st50',n:'长坂坡突围',d:'通关第 50 关',prog:()=>[Math.min(50,Math.max(0,S.stage-1)),50],ok:()=>S.stage>50},
  {id:'st100',n:'百关斩将',d:'通关第 100 关',prog:()=>[Math.min(100,Math.max(0,S.stage-1)),100],ok:()=>S.stage>100},
  {id:'st150',n:'三分归晋',d:'通关第 150 关',prog:()=>[Math.min(150,Math.max(0,S.stage-1)),150],ok:()=>S.stage>150},
  {id:'st200',n:'一统三国',d:'通关第 200 关，开启无尽轮换',prog:()=>[Math.min(200,Math.max(0,S.stage-1)),200],ok:()=>S.stage>200},
  {id:'taoyuan',n:'桃园三结义',d:'招募刘备、关羽、张飞',prog:()=>[['liubei','guanyu','zhangfei'].filter(i=>S.heroes[i]).length,3],ok:()=>['liubei','guanyu','zhangfei'].every(i=>S.heroes[i])},
  {id:'wuhu',n:'蜀汉五虎将',d:'集齐关羽、张飞、赵云、马超、黄忠',prog:()=>[['guanyu','zhangfei','zhaoyun','machao','huangzhong'].filter(i=>S.heroes[i]).length,5],ok:()=>['guanyu','zhangfei','zhaoyun','machao','huangzhong'].every(i=>S.heroes[i])},
  {id:'lvbu_chitu',n:'人中吕布马中赤兔',d:'招募吕布并收服赤兔马',prog:()=>[(S.heroes.lvbu?1:0)+(S.mounts&&S.mounts.chitu?1:0),2],ok:()=>!!(S.heroes.lvbu&&S.mounts&&S.mounts.chitu)},
  {id:'all_hero',n:'群雄聚义',d:'招募全部 18 位武将',prog:()=>[HEROES.filter(h=>S.heroes[h.id]).length,HEROES.length],ok:()=>HEROES.every(h=>S.heroes[h.id])},
  {id:'all_adv',n:'智囊天团',d:'招募全部 6 位军师',prog:()=>[ADV.filter(a=>S.adv[a.id]).length,ADV.length],ok:()=>ADV.every(a=>S.adv[a.id])},
  {id:'awake5',n:'猛将觉醒',d:'觉醒任意 5 位武将',prog:()=>[Math.min(5,Object.keys(S.awake).filter(i=>S.awake[i]).length),5],ok:()=>Object.keys(S.awake).filter(i=>S.awake[i]).length>=5},
  {id:'awake_all',n:'无双全觉醒',d:'完成全部 18 场单挑觉醒',prog:()=>[HEROES.filter(h=>S.awake[h.id]).length,HEROES.length],ok:()=>HEROES.every(h=>S.awake[h.id])},
  {id:'wpn10',n:'神兵收藏家',d:'收集 10 件以上神兵',prog:()=>[Math.min(10,WEAPONS.filter(w=>S.weapons[w.id]>0).length),10],ok:()=>WEAPONS.filter(w=>S.weapons[w.id]>0).length>=10},
  {id:'wpn_all',n:'满库神兵',d:'集齐全部 19 件神兵',prog:()=>[WEAPONS.filter(w=>S.weapons[w.id]>0).length,WEAPONS.length],ok:()=>WEAPONS.every(w=>S.weapons[w.id]>0)},
  {id:'legend1',n:'传说锻造师',d:'将任意 1 件神兵淬火至「传说」',prog:()=>[Math.min(1,Object.keys(S.wTier||{}).filter(i=>S.wTier[i]>=4).length),1],ok:()=>Object.keys(S.wTier||{}).some(i=>S.wTier[i]>=4)},
  {id:'mount_all',n:'名马伯乐',d:'收服全部 8 匹三国名马',prog:()=>[MOUNTS.filter(m=>S.mounts&&S.mounts[m.id]>0).length,MOUNTS.length],ok:()=>MOUNTS.every(m=>S.mounts&&S.mounts[m.id]>0)},
  {id:'hq6',n:'雄伟王城',d:'主公府升级至 Lv.6',prog:()=>[Math.min(6,bl('hq')),6],ok:()=>bl('hq')>=6},
  {id:'team5',n:'五虎齐阵',d:'同时可出战人数达到 5 人',prog:()=>[Math.min(5,maxTeam()),5],ok:()=>maxTeam()>=5},
  {id:'counter3',n:'破招大师',d:'单挑触发 3 次「完美破招」',prog:()=>[Math.min(3,(S.stat&&S.stat.perfCounter)||0),3],ok:()=>((S.stat&&S.stat.perfCounter)||0)>=3},
  {id:'quiz3',n:'三国小博士',d:'在「三国小考官」奇遇中答对 3 题',prog:()=>[Math.min(3,(S.stat&&S.stat.quizOk)||0),3],ok:()=>((S.stat&&S.stat.quizOk)||0)>=3}
];
function achClaimedCount(){return S&&S.ach?ACH.filter(a=>S.ach[a.id]).length:0}
function achClaimableCount(){return S&&S.ach?ACH.filter(a=>a.ok()&&!S.ach[a.id]).length:0}
function achAtkBonus(){return achClaimedCount()*0.04}
function claimAch(id){
  const a=ACH.find(x=>x.id===id);if(!a||S.ach[id]||!a.ok())return;
  S.ach[id]=true;sfx('awake');save();
  toast('🏆 领取功勋【'+a.n+'】！全军攻击 +4%');
  openHelp(1);refresh();
}
function claimAllAch(){
  let n=0;
  ACH.forEach(a=>{if(!S.ach[a.id]&&a.ok()){S.ach[a.id]=true;n++}});
  if(!n)return;
  sfx('awake');save();
  toast('🏆 一键领取 '+n+' 枚功勋！全军攻击 +'+(n*4)+'%');
  openHelp(1);refresh();
}

// ===== 一键配装 =====
function weaponScore(wid,hid){
  const w=W(wid),lv=S.weapons[wid]||0;
  if(!w||!lv)return 0;
  return (1+0.5*lv*(w.fit===hid?2:1))*W_TIER_MUL[wTier(wid)]+wTier(wid)*0.01+lv*0.0001;
}
function mountScore(mid,hid){
  const st=mountStats(mid,hid);
  return (1+st.atk)*(1+st.spd)*(1+st.crit*st.cdmg*0.5+st.boss*0.2)+(st.fit?0.5:0)+((S.mounts&&S.mounts[mid])||0)*0.001;
}
function autoEquip(){
  const ownW=WEAPONS.filter(w=>S.weapons[w.id]>0);
  const ownM=MOUNTS.filter(m=>S.mounts&&S.mounts[m.id]>0);
  if(!ownW.length&&!ownM.length){toast('还没有神兵或名马，先闯关获取吧！');return}
  const oldEq=JSON.stringify(S.equip),oldM=JSON.stringify(S.mountEq);
  const teamRanked=S.team.filter(id=>H(id)).slice().sort((a,b)=>{
    const pa=H(a).a*Math.pow(1.09,(S.heroes[a]||1)-1)*(S.awake[a]?3:1);
    const pb=H(b).a*Math.pow(1.09,(S.heroes[b]||1)-1)*(S.awake[b]?3:1);
    return pb-pa;
  });
  // 神兵：两轮分配（先专属后高战力）
  const usedW=new Set();
  teamRanked.forEach(hid=>{delete S.equip[hid]});
  teamRanked.forEach(hid=>{
    const cands=ownW.filter(w=>!usedW.has(w.id)&&w.fit===hid).sort((a,b)=>weaponScore(b.id,hid)-weaponScore(a.id,hid));
    if(cands[0]){
      const wid=cands[0].id;
      for(const k in S.equip)if(S.equip[k]===wid)delete S.equip[k];
      S.equip[hid]=wid;usedW.add(wid);
    }
  });
  teamRanked.forEach(hid=>{
    if(S.equip[hid])return;
    const cands=ownW.filter(w=>!usedW.has(w.id)).sort((a,b)=>weaponScore(b.id,hid)-weaponScore(a.id,hid));
    if(cands[0]){
      const wid=cands[0].id;
      for(const k in S.equip)if(S.equip[k]===wid)delete S.equip[k];
      S.equip[hid]=wid;usedW.add(wid);
    }
  });
  // 名马：两轮分配（先共鸣后高评分）
  const usedM=new Set();
  teamRanked.forEach(hid=>{delete S.mountEq[hid]});
  teamRanked.forEach(hid=>{
    const cands=ownM.filter(m=>!usedM.has(m.id)&&isMountFit(m,hid)).sort((a,b)=>mountScore(b.id,hid)-mountScore(a.id,hid));
    if(cands[0]){
      const mid=cands[0].id;
      for(const k in S.mountEq)if(S.mountEq[k]===mid)delete S.mountEq[k];
      S.mountEq[hid]=mid;usedM.add(mid);
    }
  });
  teamRanked.forEach(hid=>{
    if(S.mountEq[hid])return;
    const cands=ownM.filter(m=>!usedM.has(m.id)).sort((a,b)=>mountScore(b.id,hid)-mountScore(a.id,hid));
    if(cands[0]){
      const mid=cands[0].id;
      for(const k in S.mountEq)if(S.mountEq[k]===mid)delete S.mountEq[k];
      S.mountEq[hid]=mid;usedM.add(mid);
    }
  });
  sfx('pick');render();
  const changed=oldEq!==JSON.stringify(S.equip)||oldM!==JSON.stringify(S.mountEq);
  toast(changed?'⚡ 已为上阵武将一键配齐神兵与名马！':'✅ 当前上阵阵容已是最佳配装！');
}

let lastBond='';
function updBond(){
  const a=activeBonds();
  $('bondBar').textContent=!a.length?'':a.length>=3?'羁绊生效 '+a.length+' 条 · 最高 +'+Math.round(Math.max(...a.map(b=>b.pct))*100)+'% ›':'羁绊：'+a.map(b=>b.n+' +'+Math.round(b.pct*100)+'%').join(' · ')+' ›';
  const k=a.map(b=>b.id).join();
  if(k!==lastBond&&k){toast('🔗 羁绊生效：'+a.map(b=>b.n).join('、'));sfx('bond')}
  lastBond=k;
}
function fl(txt,x,y,col,cls){
  const _fs=$('scene').querySelectorAll('.fl');if(_fs.length>=8){if(!cls||cls==='norm')return;_fs[0].remove()}
  const f=document.createElement('div');f.className='fl '+(cls||'');f.textContent=txt;
  f.style.left=x+'px';f.style.top=y+'px';f.style.color=col||'#fff';
  $('scene').appendChild(f);setTimeout(()=>f.remove(),880);
}
function enemyPos(){
  const r=$('enemy').getBoundingClientRect(),s=$('scene').getBoundingClientRect();
  return[Math.max(10,r.left-s.left+r.width/2-40+Math.random()*28),Math.max(24,r.top-s.top+10+Math.random()*28)];
}
function damage(d,crit,col,label){
  E.hp-=d;const p=enemyPos();
  fl((label?label+' ':'')+(crit&&!label?'暴击 ':'')+fmt(d),p[0],p[1],col||(crit?'#ffe066':'#fff'),label?'ult':(crit?'crit':'norm'));
  const e=$('enemy');e.classList.add('hurt');setTimeout(()=>e.classList.remove('hurt'),85);
  if(crit||label)shakeScene();
  if(E.hp<=0)kill();
}
function kill(){
  const st=S.stage,b=isBoss(st);
  const gBoost=(E.ordDur.morale>0?2:1)*(E.goldRush>0?3:1);
  S.gold+=mgold(st)*(1+0.2*tl('trade')+advFm('gold')+teamGoldBonus())*gBoost;
  S.iron+=Math.ceil(st/4)*(b?5:1)*0.2>=1?Math.ceil(st/4)*(b?5:1)*0.2:0.2;
  S.iron+=advFm('iron')*Math.ceil(st/4)*0.2*(b?5:1);
  S.iron=Math.round(S.iron*10)/10;
  sfx('coin');
  let dropped=false;
  if(b){
    const idx=Math.floor(st/10)-1,w=WEAPONS[idx];
    if(w&&!S.weapons[w.id]){S.weapons[w.id]=1;showWeapon(w);dropped=true}
    else{sfx('win');toast('🎉 击败首领！铁矿 +'+Math.ceil(st/4))}
  }
  S.kills++;
  if(b||S.kills>=5){S.kills=0;if(b){S.stage++;S.hold=false}else if(!(isBoss(S.stage+1)&&S.hold))S.stage++}
  MOUNTS.forEach(m=>{
    if(S.stage>m.st&&!S.mounts[m.id]){
      S.mounts[m.id]=1;
      if(!dropped)showMount(m);
      else toast('🐎 同时收服名马：'+m.n+'！');
      dropped=true;
    }
  });
  spawn();
  // 仅在掉落新兵器/名马时重建列表，日常击杀绝不重建 DOM 防止手机误吞点击与闪烁
  if(dropped)render(); else refresh();
}
function showWeapon(w){
  const f=H(w.fit);sfx('weapon');
  modal(`<h3>🎁 获得神兵！</h3><div style="display:flex;justify-content:center;margin:8px 0"><div class="wbox tier-${wTier(w.id)}" style="width:92px;height:92px">${SG().weaponSVG(w.id)}</div></div><div style="text-align:center"><b style="font-size:19px;color:#ffe48a">${w.n}</b></div><p>${w.s}</p><p class="small">专属武将：<b>${f.n}</b>（威力×2）<br>Lv.5 淬火升阶可解锁：<b style="color:#85e8ae">${wPerkText(w.id,1)}</b></p><button class="btn" style="width:100%" onclick="closeM()">收入武库</button>`);
}
function tick(){
  const dt=0.1;S.play=(S.play||0)+dt;produce(dt);
  const en=$('encNode');if(en)en.style.animationPlayState=battleLocked()?'paused':'running';
  if(battleLocked())return;
  orderTick(dt);encTick(dt);autoDrum(dt);advTick(dt);
  const tm=$('timer');
  if(E.boss){
    E.time-=dt;tm.className='boss';tm.textContent='首领限时 '+Math.max(0,Math.ceil(E.time))+' 秒';
    if(E.time<=0){toast('首领太强了，先变强再来！');sfx('fail');S.stage--;S.kills=0;S.hold=true;spawn();refresh();return}
  }else{tm.className='';tm.textContent='进度 '+S.kills+'/5'}
  S.team.forEach(id=>{
    const h=H(id);if(!h)return;
    E.cd[id]=(E.cd[id]||Math.random())-dt*heroSpd(id);
    if(E.cd[id]<=0){
      E.cd[id]=Math.min(1,Math.max(0.05,1+E.cd[id]));
      const u=$('u_'+id);if(u){u.classList.add('hit');setTimeout(()=>u.classList.remove('hit'),140)}
      const bossMul=E.boss?heroBossMul(id):1;
      E.cnt[id]=(E.cnt[id]||0)+1;
      if(S.awake[id]&&E.cnt[id]%4==0){
        sfx('ult');spawnSlash('#ffe066');showCutIn(id,h.sk,'觉醒绝技 · '+h.n);
        if(u){u.classList.add('casting');setTimeout(()=>u.classList.remove('casting'),400)}
        damage(atk(id)*(4+0.5*tl('ultdmg'))*(1+advFm('ult'))*bossMul,true,'#ffe066','💥'+h.sk);
      }else{
        const crit=Math.random()<heroCrit(id);
        sfx(crit?'crit':'hit');
        if(crit)spawnSlash('#ffda75');
        damage(atk(id)*bossMul*(crit?heroCritMul(id):1),crit);
        const dbl=wPerkVal(S.equip[id],'double');
        if(dbl>0&&E.hp>0&&Math.random()<dbl){
          setTimeout(()=>{if(E.hp>0&&!battleLocked()){spawnSlash('#9be7ff');damage(atk(id)*0.7*(E.boss?heroBossMul(id):1),false,'#9be7ff','⚡连击')}},130);
        }
      }
    }
  });
  const pct=Math.max(0,Math.min(100,E.hp/E.max*100));
  $('ehp').style.width=pct+'%';
  $('ehpTxt').textContent=fmt(Math.max(0,E.hp))+' / '+fmt(E.max);
  refreshOrders();refreshBuffs();
  refresh();
}
function grantMissing(){
  let wn=0,mn=0;
  WEAPONS.forEach((w,i)=>{if(!S.weapons[w.id]&&S.stage>(i+1)*10){S.weapons[w.id]=1;wn++}});
  MOUNTS.forEach(m=>{if(!S.mounts[m.id]&&S.stage>m.st){S.mounts[m.id]=1;mn++}});
  if(wn||mn){
    const parts=[];
    if(wn)parts.push(wn+'件神兵');
    if(mn)parts.push(mn+'匹名马');
    setTimeout(()=>toast('🎁 补发了之前错过的 '+parts.join('、')+'！'),600);
  }
}
function offline(){
  const sec=Math.min((Date.now()-S.t)/1000,(8+tl('offline'))*3600);if(sec<60)return;
  const st=Math.max(1,isBoss(S.stage)?S.stage-1:S.stage);
  const ttk=mhp(st)/Math.max(1,displayDps())+1;const k=sec/ttk*0.5;
  const g=Math.floor(k*mgold(st)*(1+0.2*tl('trade')+advFm('gold')+teamGoldBonus())),i=Math.round(k*Math.ceil(st/4)*0.2*(1+advFm('iron'))*10)/10;
  const bg=offlineBase(sec);S.gold+=g;S.iron+=i;
  modal(`<h3>🏕 离线战报</h3><p>离开了 ${Math.floor(sec/60)} 分钟，大军仍在奋战：</p>
  <p style="display:flex;gap:14px;justify-content:center;font-weight:700"><span class="rp">${SG().resIcon('gold')}+${fmt(g+bg.gold)}</span><span class="rp">${SG().resIcon('iron')}+${fmt(i+bg.iron)}</span></p>
  <div class="hint-top" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center">
    <span class="rp">${SG().resIcon('food')}+${fmt(bg.food)}</span>
    <span class="rp">${SG().resIcon('wood')}+${fmt(bg.wood)}</span>
    <span class="rp">${SG().resIcon('stone')}+${fmt(bg.stone)}</span>
    <span class="rp">${SG().resIcon('scroll')}+${fmt(bg.scroll)}</span>
  </div>
  <button class="btn" style="width:100%" onclick="closeM()">收下战利品</button>`);
}

// ===== 单挑对峙舞台 =====
let D=null;
function duelOpen(){return !!D}
function duelState(d){if(S.awake[d.h])return'done';const nd=duelNeed(d);for(const id of nd){if(!S.heroes[id])return'norecruit'}for(const id of nd){if(S.heroes[id]<d.req)return'lv'}return'ok'}
function duelStart(did){
  const d=DUELS.find(x=>x.id==did);if(!d||duelState(d)!='ok')return;
  const lv=S.heroes[d.h];
  const hp=Math.min(8,4+Math.floor(lv/8))+(d.need?2:0)+tl('duelhp');
  D={d,hp,max:hp,eh:d.hp,emax:d.hp,log:'选择你的招式！',over:0,turn:1,tele:null,sinceTele:0,lastFx:''};
  duelUI(true);
}
function teleCue(opp,mv){
  if(mv===0)return`⚠️ ${opp}高举兵器蓄力，下回合必出【⚔️猛攻】！`;
  if(mv===1)return`⚠️ ${opp}收招架起铁壁，下回合必出【🛡️格挡】！`;
  return`⚠️ ${opp}策马绕后偷袭，下回合必出【💨奇袭】！`;
}
function scheduleNextTele(){
  if(!D||D.over)return;
  if(D.tele!==null){D.tele=null;D.sinceTele=0;return}
  D.sinceTele++;
  if(D.sinceTele>=2||(D.sinceTele===1&&Math.random()<0.45)){
    D.tele=Math.random()<0.65?D.d.fav:(D.d.fav+1+Math.floor(Math.random()*2))%3;
  }
}
function hearts(n,m){return'❤️'.repeat(Math.max(0,n))+'🖤'.repeat(Math.max(0,m-n))}
function duelUI(intro){
  const d=D.d,h=H(d.h);
  const fx=D.lastFx||'';
  const lCls=fx==='counter'||fx==='win'?'lunge-r':fx==='hurt'?'hit-light':fx==='clash'?'lunge-r':'';
  const rCls=fx==='counter'?'hit-heavy':fx==='win'?'hit-light':fx==='hurt'||fx==='clash'?'lunge-l':'';
  const teleOn=!intro&&!D.over&&D.tele!==null;
  const stage=`<div class="duel-stage">
    <div class="duel-side ${intro?'':lCls}">${SG().avatarHTML(h.id,{size:'xl',awake:!!S.awake[h.id]})}<b>${h.n}</b>${intro?'':`<div class="hearts">${hearts(D.hp,D.max)}</div>`}</div>
    <div class="duel-vs">VS</div>
    <div class="duel-side ${intro?'':rCls} ${teleOn?'telegraphing':''}">${SG().duelOppAvatarHTML(d.o)}<b>${d.o}</b>${intro?'':`<div class="hearts">${hearts(D.eh,D.emax)}</div>`}</div>
  </div>`;
  if(intro){
    modal(`<h3>⚔️ ${d.t}</h3>${stage}<p>${d.s}</p><p><b>🔍 情报：</b>${d.tell}</p><p class="small">规则：猛攻克奇袭 · 奇袭克格挡 · 格挡克猛攻。<br>对手蓄力时看准提示反击，可触发 <b style="color:#ffe48a">⚡完美破招（伤害×2）</b>！</p><div style="display:flex;gap:8px"><button class="btn red" style="flex:1" onclick="duelGo()">开始单挑！</button><button class="btn off" onclick="closeM()">再准备下</button></div>`);
    sfx('pick');return;
  }
  if(D.over==1){
    modal(`<h3>🌟 武将觉醒！</h3><div class="awake-card">${SG().avatarHTML(h.id,{size:'xl',awake:true})}<h3 style="margin:8px 0 4px">【${h.ti}】${h.n}</h3><p style="margin:4px 0">赢得「${d.t}」· 攻击力 <b>×3</b><br>每 4 次攻击释放绝技「<b>${h.sk}</b>」</p></div><br><button class="btn" style="width:100%" onclick="closeM()">太帅了！</button>`);
    return;
  }
  const teleBanner=teleOn?`<div class="duel-tele">${teleCue(d.o,D.tele)}<div class="duel-tele-sub">看准克制反击，触发 ⚡完美破招（伤害×2）！</div></div>`:'';
  const btn=D.over==2
    ? `<div style="display:flex;gap:8px"><button class="btn red" style="flex:1" onclick="duelStart('${d.id}')">再来一次</button><button class="btn off" onclick="closeM()">先去变强</button></div>`
    : `<div class="mv"><button class="btn" onclick="duelPick(0)">⚔️<br>猛攻</button><button class="btn alt2" style="margin-top:0" onclick="duelPick(1)">🛡️<br>格挡</button><button class="btn alt" style="margin-top:0" onclick="duelPick(2)">💨<br>奇袭</button></div>`;
  modal(`<h3>⚔️ ${d.t}</h3>${stage}${teleBanner}<p style="min-height:42px;text-align:center;margin:6px 0">${D.log}</p><p class="small" style="text-align:center;margin:4px 0">🔍 ${d.tell}</p>${btn}<p class="small" style="text-align:center;margin:2px 0 0;opacity:.85">猛攻克奇袭 · 奇袭克格挡 · 格挡克猛攻</p>`);
}
function duelGo(){duelUI(false)}
function duelPick(m){
  if(!D||D.over)return;
  const d=D.d,wasTele=D.tele!==null;
  const e=wasTele?D.tele:(Math.random()<.55?d.fav:(d.fav+1+Math.floor(Math.random()*2))%3);
  let txt=`你出 ${MI[m]}${MV[m]}，${d.o}出 ${MI[e]}${MV[e]}：<br>`;
  if(m==e){
    D.lastFx='clash';
    txt+=wasTele?'你硬生生化解了蓄力一击，平手！':'势均力敌，平手！';
    sfx('click');
  }else if(e===(m+2)%3){
    if(wasTele){
      D.eh=Math.max(0,D.eh-2);D.lastFx='counter';S.stat.perfCounter=(S.stat.perfCounter||0)+1;sfx('counter');
      txt+=`<span class="duel-counter-tag">⚡ 完美破招！重创 ${d.o} -2 ❤️</span>`;
    }else{
      D.eh=Math.max(0,D.eh-1);D.lastFx='win';sfx('crit');
      txt+='<b style="color:#ffe066">命中！'+d.o+'受伤了！</b>';
    }
  }else{
    D.hp=Math.max(0,D.hp-1);D.lastFx='hurt';sfx('hit');
    txt+='<b style="color:#ff8f82">糟糕，你被击中了！</b>'+(wasTele?`<br><span class="small">（提示：${MV[(e+1)%3]}可破${MV[e]}）</span>`:'');
  }
  D.log=txt;
  if(D.eh<=0){
    D.over=1;D.tele=null;S.awake[d.h]=true;sfx('awake');
    S.gold+=mgold(S.stage)*30;renderHeroes();render();
  }else if(D.hp<=0){
    D.over=2;D.tele=null;sfx('lose');D.log+='<br>败了一招，研究对手情报再来吧！';
  }else{
    D.turn++;
    scheduleNextTele();
  }
  duelUI(false);
}

// ===== 界面渲染 =====
let tab=0,wsub=0;
let heroSort=localStorage.getItem('sg_sort')==='1';
function toggleHeroSort(){heroSort=!heroSort;try{localStorage.setItem('sg_sort',heroSort?'1':'0')}catch(e){}render()}
function nm(id){const h=H(id);return S.awake[id]?'【'+h.ti+'】'+h.n:h.n}
function render(){
  const p=$('panel');let h='';
  if(tab==0){
    h+=buyBarHTML('武将批量升级');
    h+=`<div class="hero-tools"><button class="btn alt2 sm" id="autoEqBtn" onclick="autoEquip()">⚡ 一键配装</button><button class="btn sm ${heroSort?'':'off'}" id="heroSortBtn" onclick="toggleHeroSort()">${heroSort?'✅ 上阵优先':'上阵优先'}</button></div>`;
    (heroSort?HEROES.slice().sort((a,b)=>(S.team.includes(b.id)-S.team.includes(a.id))||(!!S.heroes[b.id]-!!S.heroes[a.id])):HEROES).forEach(x=>{
      const lv=S.heroes[x.id],has=!!lv,inT=S.team.includes(x.id),wid=S.equip[x.id],mid=S.mountEq&&S.mountEq[x.id],bp=bondPct(x.id);
      const av=SG().avatarHTML(x.id,{size:'md',awake:!!S.awake[x.id],dim:!has,attrs:`onclick="story('${x.id}')"`});
      const p=has?heroPlan(x.id,buyMode):null;
      const cTxt=p?(Number.isFinite(p.cost)?fmt(p.cost):'上限'):'';
      const wObj=wid&&S.weapons[wid]?W(wid):null,wt=wObj?wTier(wid):0;
      const mObj=mid&&S.mounts[mid]?M(mid):null,mFit=mObj&&isMountFit(mObj,x.id);
      const spdB=has?heroSpdBase(x.id):1;
      const eqLine=wObj?wObj.n+(wt?` <span class="tag ttag-${wt}">${W_TIER_NAME[wt]}</span>`:''):'无';
      const mLine=mObj?`　坐骑：${mObj.n}${mFit?'✨':''}`:'';
      const spdLine=spdB>1.005?`　<span style="color:#8cdfff">攻速×${spdB.toFixed(2)}</span>`:'';
      h+=`<div class="card ${has?'':'locked'} ${S.awake[x.id]?'on':''}">${av}<div class="info"><b>${has?nm(x.id):x.n}</b><span class="fchip ${x.f}">${x.f}</span> ${has?'<span class="small">Lv.'+lv+'</span>':''} ${S.awake[x.id]?'<span class="tag">觉醒</span>':''}<br>${has?'攻击 <b id="atk_'+x.id+'" style="font-size:13px;color:#ffe48a">'+fmt(atk(x.id))+'</b>'+spdLine+'<br><span class="small">兵器：'+eqLine+mLine+'</span>'+(bp?'<br><span style="color:#85e8ae">羁绊加成 +'+Math.round(bp*100)+'%</span>':''):'基础攻击 '+fmt(x.a)+'　点头像看故事'}</div>
      <div class="col">${has?`<button class="btn sm ${p.ok?'':'off'}" id="up_${x.id}" onclick="upHero('${x.id}')"><span id="upl_${x.id}">${planLabel('升',p)}</span><br><span class="cost">${SG().resIcon('gold')}<span id="upc_${x.id}">${cTxt}</span></span></button><button class="btn alt sm" onclick="toggleTeam('${x.id}')">${inT?'下阵':'出战'}</button><button class="btn alt2 sm" onclick="equipM('${x.id}')">装备</button>`:`<button class="btn sm" id="rc_${x.id}" onclick="recruit('${x.id}')">招募<br><span class="cost">${SG().resIcon('gold')}${fmt(x.p)}</span></button>`}</div></div>`;
    });
  }else if(tab==1){
    h+=`<div class="sub">
      <button class="btn ${wsub==0?'':'off'}" onclick="wsub=0;render()">神兵锻造<span class="dot" id="dot_wpn"></span></button>
      <button class="btn ${wsub==1?'':'off'}" onclick="wsub=1;render()">名马马厩<span class="dot" id="dot_mnt"></span></button>
    </div>`;
    if(wsub==0){
      h+='<div class="hint-top">击败每 10 关首领得神兵（<b>专属武将</b>威力×2）。每升 5 级（Lv.5/10/15/20）可耗铁矿<b>🔥淬火升阶</b>，解锁专属特性！</div>'+buyBarHTML('兵器批量强化');
      WEAPONS.forEach((w,i)=>{
        const lv=S.weapons[w.id],f=H(w.fit),t=wTier(w.id);
        const p=lv?wPlan(w.id,buyMode):null;
        const cTxt=p?(Number.isFinite(p.cost)?fmt(p.cost):'上限'):'';
        const showTemp=lv&&t<4&&lv>=W_TIER_REQ[t],tc=showTemp?wTemperCost(w.id):0,canT=canTemperW(w.id);
        const perkLine=lv?(t>0?`<span style="color:#85e8ae">✨ ${wPerkText(w.id,t)}</span>`+(t<4?` <span class="small">→ ${wPerkText(w.id,t+1)}</span>`:''):`<span class="small">Lv.5 淬火解锁：${wPerkText(w.id,1)}</span>`):'';
        const nextHint=lv&&t<4&&lv<W_TIER_REQ[t]?`<br><span class="small" style="color:#ffd280">Lv.${W_TIER_REQ[t]} 可淬火升阶为【${W_TIER_NAME[t+1]}】</span>`:'';
        h+=`<div class="card ${lv?'':'locked'} ${t>=4?'on':''}"><div class="wbox ${lv?'tier-'+t:'locked'}" id="wb_${w.id}">${SG().weaponSVG(w.id)}${lv?`<div class="w-own">${SG().avatarHTML(w.fit,{size:'xs'})}</div>`:''}</div><div class="info"><b>${lv?w.n:'未解锁神兵'}</b> ${lv?`<span class="tag jade">Lv.${lv}</span> <span class="tag ttag-${t}">${W_TIER_NAME[t]}</span>`:''}<br>${lv?`${perkLine}<br><span class="small">${w.s}</span><br>专属：<b>${f.n}</b>（威力×2）${t>0?' · 阶位×'+W_TIER_MUL[t]:''}${nextHint}`:`<span class="small">击败第 ${(i+1)*10} 关首领获得（专属：${f.n}）</span>`}</div>${lv?`<div class="col"><button class="btn sm ${p.ok?'':'off'}" id="wu_${w.id}" onclick="upW('${w.id}')"><span id="wul_${w.id}">${planLabel('强',p)}</span><br><span class="cost">${SG().resIcon('iron')}<span id="wuc_${w.id}">${cTxt}</span></span></button>${showTemp?`<button class="btn temper sm ${canT?'':'off'}" id="wt_${w.id}" onclick="temperW('${w.id}')" style="margin-top:4px">🔥 淬火<br><span class="cost">${SG().resIcon('iron')}<span id="wtc_${w.id}">${fmt(tc)}</span></span></button>`:''}</div>`:''}</div>`;
      });
    }else{
      h+='<div class="hint-top">通关指定关卡收服三国名马！用金币培育提升属性，配给<b>专属武将</b>享共鸣<b>×1.5</b>并激活额外特效！</div>'+buyBarHTML('名马批量培育');
      MOUNTS.forEach(m=>{
        const lv=S.mounts[m.id]||0,own=m.fit.map(id=>H(id).n).join(' / ');
        const rid=mountOwner(m.id),riderFit=rid&&isMountFit(m,rid);
        const p=lv&&lv<MOUNT_MAX?mPlan(m.id,buyMode):null;
        const cTxt=p?(Number.isFinite(p.cost)?fmt(p.cost):'上限'):'';
        const avatars=m.fit.slice(0,2).map((fid,idx)=>`<div class="${idx?'w-own2':'w-own'}">${SG().avatarHTML(fid,{size:'xs'})}</div>`).join('');
        const statsTxt=lv?mountStatSummary(m,lv,riderFit):mountStatSummary(m,1,false);
        const btn=lv?(lv>=MOUNT_MAX?'<span class="tag ttag-4">满级</span>':`<button class="btn sm ${p.ok?'':'off'}" id="mu_${m.id}" onclick="upM('${m.id}')"><span id="mul_${m.id}">${planLabel('育',p)}</span><br><span class="cost">${SG().resIcon('gold')}<span id="muc_${m.id}">${cTxt}</span></span></button>`):'';
        h+=`<div class="card ${lv?'':'locked'} ${m.id==='chitu'&&lv?'on':''}"><div class="mbox ${lv?(m.id==='chitu'?'is-legend':''):'locked'}">${SG().mountSVG(m.id)}${lv?avatars:''}</div><div class="info"><b>${lv?m.n:'未收服名马'}</b> ${lv?`<span class="tag jade">Lv.${lv}/${MOUNT_MAX}</span>`:''} ${rid?`<span class="tag">${H(rid).n}${riderFit?'共鸣':''}</span>`:''}<br>${lv?`<span style="color:#85e8ae">${statsTxt}</span><br><span class="small">${m.s}</span><br>专属：<b>${own}</b>（×1.5，额外${m.ex.d}）`:`<span class="small">通关第 ${m.st} 关获得（专属：${own}）</span><br><span class="small">${statsTxt}</span>`}</div>${btn}</div>`;
      });
    }
  }else if(tab==2){
    h='<div class="hint-top">武将升到指定等级即可重演历史名场面！获胜后<b>觉醒</b>：攻击力×3，并获得称号与绝技。</div>';
    const _o={ok:0,lv:1,norecruit:2,done:3};
    DUELS.map((d,i)=>[d,i]).sort((a,b)=>(_o[duelState(a[0])]-_o[duelState(b[0])])||(a[1]-b[1])).map(x=>x[0]).forEach(d=>{
      const st=duelState(d),hh=H(d.h),need=duelNeed(d).map(i=>H(i).n).join('、');
      let b,desc;
      if(st=='done'){b='<span class="tag">已觉醒</span>';desc='称号「'+hh.ti+'」· 绝技「'+hh.sk+'」'}
      else if(st=='norecruit'){b='<button class="btn off sm">未招募</button>';desc='需先招募：'+need}
      else if(st=='lv'){b='<button class="btn off sm">Lv.'+d.req+'</button>';desc='需'+(d.need?'三人':hh.n)+'达 Lv.'+d.req}
      else{b=`<button class="btn red sm" onclick="duelStart('${d.id}')">挑战！</button>`;desc='条件达成，立即开战！'}
      h+=`<div class="card ${st=='done'?'on':st=='ok'?'':'locked'}">${SG().avatarHTML(hh.id,{size:'md',awake:st=='done',dim:st=='norecruit'})}<div class="info"><b>${d.t}</b><br>${hh.n} VS <b>${d.o}</b><br><span class="small">${desc}</span></div>${b}</div>`;
    });
  }else if(tab==3){
    h='<div class="hint-top">有缘分的武将<b>同时出战</b>即可激活羁绊！（军师只要招募就自动生效）</div>';
    const act=activeBonds().map(b=>b.id);
    BONDS.forEach(b=>{
      const on=act.includes(b.id);
      const mem=b.m.map(i=>{
        const isAdv=ADV.some(a=>a.id==i),isAct=S.team.includes(i)||!!S.adv[i],own=!!S.heroes[i]||!!S.adv[i];
        return `<div class="bm-item ${isAct?'act':''}">${SG().avatarHTML(i,{size:'xs',advisor:isAdv,dim:!isAct&&!own,awake:!!S.awake[i]})}<span>${who(i).n}</span></div>`;
      }).join('');
      h+=`<div class="card ${on?'on':''}" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center"><b>${SG().resIcon('bond')} ${b.n}</b> ${on?'<span class="tag">生效中</span>':`<span class="small">${b.need<b.m.length?'任意'+b.need+'位':'全员'}</span>`}</div><div class="bond-mem">${mem}</div><div class="small">${b.all?'全队':'相关武将'}攻击 <b style="color:#85e8ae">+${Math.round(b.pct*100)}%</b> · ${b.s}</div></div>`;
    });
  }else if(tab==4)h=advHTML();
  else h=baseHTML();

  const sc=p.scrollTop;p.innerHTML=h;p.scrollTop=sc;
  if(tab==5&&bsub==0)updateBldDetail();
  document.querySelectorAll('#tabs div').forEach((d,i)=>d.className=i==tab?'on':'');
  refresh();
}
function setDot(id,on,num){
  const el=$(id);if(!el)return;
  if(on){
    el.classList.add('show');
    if(num!=null){el.classList.add('num');el.textContent=num}
    else{el.classList.remove('num');el.textContent=''}
  }else{
    el.classList.remove('show','num');el.textContent='';
  }
}
function updateDots(){
  const canRecruit=HEROES.some(h=>!S.heroes[h.id]&&S.gold>=h.p);
  const canFillTeam=S.team.length<maxTeam()&&Object.keys(S.heroes).some(id=>H(id)&&!S.team.includes(id));
  const usedEq=new Set(Object.values(S.equip));
  const hasFreeEq=Object.keys(S.weapons).some(wid=>S.weapons[wid]>0&&!usedEq.has(wid))&&S.team.some(id=>!S.equip[id]);
  const usedMnt=new Set(Object.values(S.mountEq||{}));
  const hasFreeMount=Object.keys(S.mounts||{}).some(mid=>S.mounts[mid]>0&&!usedMnt.has(mid))&&S.team.some(id=>!S.mountEq[id]);
  setDot('dot_0',canRecruit||canFillTeam||hasFreeEq||hasFreeMount);

  const canWpn=WEAPONS.some(w=>(S.weapons[w.id]>0&&S.iron>=wCostAt(w.id,S.weapons[w.id]))||canTemperW(w.id));
  const canMnt=MOUNTS.some(m=>S.mounts[m.id]>0&&S.mounts[m.id]<MOUNT_MAX&&S.gold>=mCostAt(m.id,S.mounts[m.id]));
  setDot('dot_1',canWpn||canMnt);
  setDot('dot_wpn',canWpn);
  setDot('dot_mnt',canMnt);

  const duelCnt=DUELS.filter(d=>duelState(d)==='ok').length;
  setDot('dot_2',duelCnt>0,duelCnt>0?duelCnt:null);

  setDot('dot_3',false);

  const cap=advCap();
  const canAdv=ADV.some(a=>{
    const st=S.adv[a.id];
    if(!st)return S.gold>=a.p;
    return['sc','fm'].some(w=>st[w]<10&&st[w]<cap&&S.base.res.scroll>=advCost(st[w]));
  });
  setDot('dot_4',canAdv);

  const canBld=BUILD.some(b=>!buildLock(b)&&canPay(costOf(b,bl(b.id))));
  const canTech=TECH.some(t=>{
    if(techLock(t))return false;
    const c=t.c(tl(t.id));for(const k in c)c[k]=Math.ceil(c[k]);
    return canPay(c);
  });
  setDot('dot_5',canBld||canTech);
  setDot('dot_bld',canBld);
  setDot('dot_tech',canTech);

  const achCnt=achClaimableCount();
  const lgCnt=typeof lgClaimable==='function'?lgClaimable():0;
  setDot('dot_ach',achCnt+lgCnt>0,achCnt+lgCnt>0?achCnt+lgCnt:null);
  setDot('dot_lg_sub',lgCnt>0,lgCnt>0?lgCnt:null);
  setDot('dot_ach_sub',achCnt>0,achCnt>0?achCnt:null);
}
function refresh(){
  $('gold').textContent=fmt(S.gold);$('iron').textContent=fmt(S.iron);$('dps').textContent=fmt(displayDps());
  if(tab==0){
    HEROES.forEach(x=>{
      const b=$('up_'+x.id);
      if(b&&S.heroes[x.id]){
        const p=heroPlan(x.id,buyMode);
        b.classList.toggle('off',!p.ok);
        const lb=$('upl_'+x.id);if(lb)lb.textContent=planLabel('升',p);
        const ct=$('upc_'+x.id);if(ct)ct.textContent=Number.isFinite(p.cost)?fmt(p.cost):'上限';
      }
      const r=$('rc_'+x.id);if(r)r.classList.toggle('off',S.gold<x.p);
      const a=$('atk_'+x.id);if(a)a.textContent=fmt(atk(x.id));
    });
  }else if(tab==1){
    if(wsub==0){
      WEAPONS.forEach(w=>{
        const b=$('wu_'+w.id);
        if(b&&S.weapons[w.id]){
          const p=wPlan(w.id,buyMode);
          b.classList.toggle('off',!p.ok);
          const lb=$('wul_'+w.id);if(lb)lb.textContent=planLabel('强',p);
          const ct=$('wuc_'+w.id);if(ct)ct.textContent=Number.isFinite(p.cost)?fmt(p.cost):'上限';
        }
        const tb=$('wt_'+w.id);
        if(tb){
          tb.classList.toggle('off',!canTemperW(w.id));
          const tc=$('wtc_'+w.id);if(tc)tc.textContent=fmt(wTemperCost(w.id));
        }
      });
    }else{
      MOUNTS.forEach(m=>{
        const b=$('mu_'+m.id);
        if(b&&S.mounts[m.id]&&S.mounts[m.id]<MOUNT_MAX){
          const p=mPlan(m.id,buyMode);
          b.classList.toggle('off',!p.ok);
          const lb=$('mul_'+m.id);if(lb)lb.textContent=planLabel('育',p);
          const ct=$('muc_'+m.id);if(ct)ct.textContent=Number.isFinite(p.cost)?fmt(p.cost):'上限';
        }
      });
    }
  }
  if(tab==4)advRefresh();
  if(tab==5)baseRefresh();
  updateDots();
}
function upHero(id){
  if(!S.heroes[id])return;
  const p=heroPlan(id,buyMode);if(!p.ok)return;
  S.gold-=p.cost;S.heroes[id]+=p.n;sfx('up');
  if(p.n>1)toast(H(id).n+' 连升 '+p.n+' 级！');
  render();
}
function recruit(id){
  const h=H(id);if(S.gold<h.p)return;
  S.gold-=h.p;S.heroes[id]=1;if(S.team.length<maxTeam())S.team.push(id);
  sfx('recruit');renderHeroes();render();
  modal(`<h3>🎉 ${h.n}加入！</h3><div style="display:flex;justify-content:center;margin:8px 0">${SG().avatarHTML(id,{size:'xl'})}</div><p>${h.s}</p><button class="btn" style="width:100%" onclick="closeM()">欢迎入队！</button>`);
}
function toggleTeam(id){
  const i=S.team.indexOf(id);
  if(i>=0){if(S.team.length>1)S.team.splice(i,1);else return toast('至少要有 1 位武将出战')}
  else{if(S.team.length>=maxTeam())return toast('最多 '+maxTeam()+' 人出战，先让别人下阵');S.team.push(id)}
  renderHeroes();render();
}
function upW(id){
  if(!S.weapons[id])return;
  const p=wPlan(id,buyMode);if(!p.ok)return;
  S.iron-=p.cost;S.weapons[id]+=p.n;sfx('up');
  if(p.n>1)toast(W(id).n+' 强化 +'+p.n+' 级！');
  render();
}
function equipM(id,eqTab){
  const h=H(id);eqTab=eqTab===1?1:0;
  const curW=S.equip[id]&&W(S.equip[id])?W(S.equip[id]).n:'未装备';
  const curM=S.mountEq[id]&&M(S.mountEq[id])?M(S.mountEq[id]).n:'未装备';
  let m=`<h3>给 ${h.n} 配装</h3>
  <div class="sub eq-sub">
    <button class="btn sm ${eqTab===0?'':'off'}" onclick="equipM('${id}',0)">⚔️ 神兵<div class="eq-cur">${curW}</div></button>
    <button class="btn sm ${eqTab===1?'':'off'}" onclick="equipM('${id}',1)">🐎 名马<div class="eq-cur">${curM}</div></button>
  </div>`;
  if(eqTab===0){
    const own=WEAPONS.filter(w=>S.weapons[w.id]).sort((a,b)=>((S.equip[id]===b.id)-(S.equip[id]===a.id))||((b.fit===id)-(a.fit===id))||(wTier(b.id)-wTier(a.id))||(S.weapons[b.id]-S.weapons[a.id]));
    if(!own.length)m+='<p style="text-align:center">还没有兵器，去击败每 10 关的首领吧！</p>';
    own.forEach(w=>{
      const t=wTier(w.id),holder=Object.keys(S.equip).find(k=>S.equip[k]===w.id);
      const perk=t>0?` · <span style="color:#85e8ae">${wPerkText(w.id,t)}</span>`:'';
      m+=`<div class="card ${S.equip[id]===w.id?'on':''}" style="padding:6px 8px;cursor:pointer" onclick="setEq('${id}','${w.id}')"><div class="wbox tier-${t}" style="width:46px;height:46px">${SG().weaponSVG(w.id)}</div><div class="info"><b>${w.n}</b> <span class="tag jade">Lv.${S.weapons[w.id]}</span> <span class="tag ttag-${t}">${W_TIER_NAME[t]}</span> ${w.fit==id?'<span class="tag">专属×2</span>':''}<br><span class="small">${holder&&holder!==id?'当前：'+H(holder).n:w.fit==id?'专属完美契合':'可装备'}${perk}</span></div><button class="btn sm">${S.equip[id]===w.id?'已装':'装备'}</button></div>`;
    });
    m+=`<div style="display:flex;gap:8px;margin-top:8px"><button class="btn alt" style="flex:1;margin-top:0" onclick="setEq('${id}','')">卸下神兵</button><button class="btn off" style="flex:1" onclick="closeM()">关闭</button></div>`;
  }else{
    const own=MOUNTS.filter(x=>S.mounts[x.id]).sort((a,b)=>((S.mountEq[id]===b.id)-(S.mountEq[id]===a.id))||(isMountFit(b,id)-isMountFit(a,id))||(S.mounts[b.id]-S.mounts[a.id]));
    if(!own.length)m+='<p style="text-align:center">还没有名马，继续闯关即可收服（第 15 关解锁「快航」）！</p>';
    own.forEach(mt=>{
      const lv=S.mounts[mt.id],fit=isMountFit(mt,id),rid=mountOwner(mt.id);
      m+=`<div class="card ${S.mountEq[id]===mt.id?'on':''}" style="padding:6px 8px;cursor:pointer" onclick="setMountEq('${id}','${mt.id}')"><div class="mbox ${mt.id==='chitu'?'is-legend':''}" style="width:46px;height:46px">${SG().mountSVG(mt.id)}</div><div class="info"><b>${mt.n}</b> <span class="tag jade">Lv.${lv}</span> ${fit?'<span class="tag">专属共鸣×1.5</span>':''}<br><span class="small" style="color:#85e8ae">${mountStatSummary(mt,lv,fit)}</span>${rid&&rid!==id?`<br><span class="small">当前骑乘：${H(rid).n}</span>`:''}</div><button class="btn sm">${S.mountEq[id]===mt.id?'已骑':'骑乘'}</button></div>`;
    });
    m+=`<div style="display:flex;gap:8px;margin-top:8px"><button class="btn alt" style="flex:1;margin-top:0" onclick="setMountEq('${id}','')">卸下坐骑</button><button class="btn off" style="flex:1" onclick="closeM()">关闭</button></div>`;
  }
  modal(m);
}
function setEq(h,w){for(const k in S.equip)if(S.equip[k]==w&&w)delete S.equip[k];if(w)S.equip[h]=w;else delete S.equip[h];closeM();render()}
function setMountEq(h,mid){for(const k in S.mountEq)if(S.mountEq[k]==mid&&mid)delete S.mountEq[k];if(mid)S.mountEq[h]=mid;else delete S.mountEq[h];sfx('pick');closeM();render()}
function story(id){
  const h=H(id);
  modal(`<h3>${nm(id)} <span class="fchip ${h.f}">${h.f}</span></h3><div style="display:flex;justify-content:center;margin:8px 0">${SG().avatarHTML(id,{size:'xl',awake:!!S.awake[id]})}</div><p>${h.s}</p>${S.awake[id]?'<p style="text-align:center"><span class="tag">觉醒绝技</span> '+h.sk+'</p>':''}<button class="btn" style="width:100%" onclick="closeM()">关闭</button>`);
}

// ===== 说明与存档备份/导入 =====
function openHelp(hTab){
  hTab=hTab===1?1:hTab===2?2:0;
  const tabs=`<div class="sub help-sub">
    <button class="btn sm ${hTab===0?'':'off'}" onclick="openHelp(0)">📖 说明与存档</button>
    <button class="btn sm ${hTab===1?'':'off'}" onclick="openHelp(1)">🏆 群雄功勋<span class="dot" id="dot_ach_sub"></span></button>
    <button class="btn sm ${hTab===2?'':'off'}" onclick="openHelp(2)">🏯 军团<span class="dot" id="dot_lg_sub"></span></button>
  </div>`;
  if(hTab===2){lgRender(tabs);return}
  if(hTab===1){
    const hCnt=HEROES.filter(h=>S.heroes[h.id]).length;
    const aCnt=ADV.filter(a=>S.adv[a.id]).length;
    const awCnt=HEROES.filter(h=>S.awake[h.id]).length;
    const wCnt=WEAPONS.filter(w=>S.weapons[w.id]>0).length;
    const legCnt=Object.keys(S.wTier||{}).filter(i=>S.wTier[i]>=4).length;
    const mCnt=MOUNTS.filter(m=>S.mounts&&S.mounts[m.id]>0).length;
    const chapDone=Math.min(AREAS.length,Math.floor((S.stage-1)/10));
    const claimed=achClaimedCount(),claimable=achClaimableCount();
    const mins=Math.floor((S.play||0)/60);
    const _ao=a=>a.ok()&&!S.ach[a.id]?0:(S.ach[a.id]?2:1);
    const cards=ACH.map((a,i)=>[a,i]).sort((x,y)=>(_ao(x[0])-_ao(y[0]))||(x[1]-y[1])).map(([a])=>{
      const done=!!S.ach[a.id],can=!done&&a.ok(),[cur,tgt]=a.prog();
      const act=done?'<span class="tag jade">已领取</span>':can?`<button class="btn sm" onclick="claimAch('${a.id}')">领取<br><span class="cost">+4%攻</span></button>`:'<span class="small">未达成</span>';
      return `<div class="ach-card ${can?'claim':done?'done':'locked'}"><div class="ach-info"><b>${done?'🏅':can?'✨':'🔒'} ${a.n}</b><br><span class="small">${a.d}</span><div class="ach-prog">进度：${cur}/${tgt}</div></div>${act}</div>`;
    }).join('');
    modal(`<h3>群雄功勋</h3>${tabs}
    <div class="ach-grid">
      <div class="ach-cell">武将<b>${hCnt}/${HEROES.length}</b></div>
      <div class="ach-cell">军师<b>${aCnt}/${ADV.length}</b></div>
      <div class="ach-cell">觉醒<b>${awCnt}/${HEROES.length}</b></div>
      <div class="ach-cell">神兵<b>${wCnt}/${WEAPONS.length}${legCnt?` · 传${legCnt}`:''}</b></div>
      <div class="ach-cell">名马<b>${mCnt}/${MOUNTS.length}</b></div>
      <div class="ach-cell">战役<b>${chapDone}/${AREAS.length}</b></div>
    </div>
    <div class="ach-meta">当前第 <b>${S.stage}</b> 关 · 累计游玩 ${mins} 分钟 · 问答答对 ${(S.stat&&S.stat.quizOk)||0} 题</div>
    <div class="ach-banner">已领 <b>${claimed}/${ACH.length}</b> 枚功勋 · 全体武将攻击 <b>+${claimed*4}%</b>${claimable?`<br><button class="btn sm" style="margin-top:6px;width:100%" onclick="claimAllAch()">🏆 一键领取全部（${claimable}）</button>`:''}</div>
    ${cards}
    <button class="btn off" style="width:100%;margin-top:4px" onclick="closeM()">关闭</button>`);
    updateDots();
    return;
  }
  const code=JSON.stringify(S);
  modal(`<h3>说明与存档</h3>${tabs}
  <div class="small" style="line-height:1.65">
    ① 共 <b>200 关</b>历史战役（200 关后开启无尽轮换），每 10 关有首领。<br>
    ② <b>武库</b>含神兵锻造与名马马厩：神兵 Lv.5/10/15/20 可<b>淬火升阶</b>解锁特性（最高传说金）；第 15 关起收服<b>名马坐骑</b>，专属共鸣×1.5！<br>
    ③ <b>单挑</b>获胜觉醒：攻击×3、称号与绝技；对手蓄力时看准提示反击可触发<b>完美破招（伤害×2）</b>！<br>
    ④ <b>羁绊</b>与<b>军师</b>（计谋/阵法）大幅提升战力；点战场羁绊条可直达羁绊页。<br>
    ⑤ 武将页支持<b>⚡一键配装</b>与「上阵优先」排序；点击空白处可关闭窗口。<br>
    ⑥ <b>大本营</b>点击城池建筑即可建造/升级与研究科技。<br>
    ⑦ <b>军令</b>关键时刻翻盘；飞过的<b>奇遇</b>包含<b>三国小考官</b>（答对拿大礼、答错也有安慰奖）；集齐<b>群雄功勋</b>永久加全军攻击！<br>
    ⑨ 打开 <b>🏯 军团</b> 页，和同学互发名片码，看彼此进度、比拼、互相助威！<br\u003e
    ⑧ 点击战场擂战鼓造成额外伤害，离线最多计 8 小时+。
  </div>
  <hr style="border:none;border-top:1px solid #6b4a2f;margin:10px 0">
  <b style="font-size:13px;color:#ffe48a">存档导出 / 导入（换手机不怕丢）</b>
  <textarea class="save-box" id="saveBox">${code.replace(/</g,'&lt;')}</textarea>
  <div style="display:flex;gap:8px;margin-top:6px">
    <button class="btn sm" style="flex:1" onclick="copySave()">复制存档</button>
    <button class="btn alt2 sm" style="flex:1;margin-top:0" onclick="importSave()">导入恢复</button>
  </div>
  <div style="display:flex;gap:8px;margin-top:8px">
    <button class="btn red sm" style="flex:1" onclick="resetAll()">清空重玩</button>
    <button class="btn off sm" style="flex:1" onclick="closeM()">关闭</button>
  </div>`);
  updateDots();
}
let savePaused=false;
function copySave(){
  const el=$('saveBox');if(!el)return;
  el.select();
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(el.value).then(()=>toast('存档已复制！请妥善保存')).catch(()=>{try{document.execCommand('copy');toast('存档已复制！')}catch(e){toast('请长按文本框手动全选复制')}});
  }else{
    try{document.execCommand('copy');toast('存档已复制！')}catch(e){toast('请长按文本框手动全选复制')}
  }
}
function importSave(){
  const el=$('saveBox');if(!el)return;
  try{
    const o=JSON.parse(el.value.trim());
    if(!o||typeof o!=='object'||!o.heroes||typeof o.stage!=='number')return toast('存档格式不对，请检查！');
    if(!confirm('确定用这段存档覆盖当前进度吗？'))return;
    savePaused=true;
    localStorage.setItem('sg_v1',JSON.stringify(o));
    load();
    savePaused=false;
    migrate();
    grantMissing();
    E.lastArea=-1;
    resetBattleBuffs();
    renderHeroes();
    spawn();
    save();
    closeM();
    toast('存档已恢复！');
  }catch(e){savePaused=false;toast('存档解析失败，请确认粘贴完整')}
}

function modal(h){$('mbox').innerHTML=h;$('modal').style.display='flex'}
function closeM(){D=null;Q=null;$('modal').style.display='none';render()}
function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2200)}
function resetAll(){
  if(!confirm('确定清空全部进度重新开始吗？'))return;
  savePaused=true;
  localStorage.removeItem('sg_v1');
  S=def();
  E.lastArea=-1;
  resetBattleBuffs();
  renderHeroes();
  spawn();
  closeM();
  savePaused=false;
  toast('已重新开始！');
}

// ===== 初始化与事件绑定 =====
function initChrome(){
  SG().ensureSvgDefs();
  $('ri_gold').innerHTML=SG().resIcon('gold');
  $('ri_iron').innerHTML=SG().resIcon('iron');
  $('ri_dps').innerHTML=SG().resIcon('dps');
  $('helpBtn').innerHTML=SG().resIcon('book')+'<span class="dot" id="dot_ach"></span>';
  const labels=['武将','武库','单挑','羁绊','军师','大本营'];
  labels.forEach((lbl,i)=>{
    const el=$('t'+i);
    el.innerHTML=SG().tabIcon(i)+'<span>'+lbl+'</span><span class="dot" id="dot_'+i+'"></span>';
    el.onclick=()=>{tab=i;render()};
  });
  initCmdBar();
}

$('scene').addEventListener('click',e=>{
  if(e.target.id=='bossBtn'||e.target.id=='bondBar'||battleLocked()||(e.target.closest&&e.target.closest('.enc-node')))return;
  const r=$('scene').getBoundingClientRect();
  drumHit(false,e.clientX-r.left,e.clientY-r.top);
});
$('bossBtn').onclick=()=>{S.hold=false;S.stage++;S.kills=0;spawn();render()};
$('musBtn').onclick=()=>{musicOn=!musicOn;localStorage.setItem('sg_mus',musicOn?'1':'0');if(musicOn)startBgm();else stopBgm();updAudioBtn()};
$('sfxBtn').onclick=()=>{sfxOn=!sfxOn;localStorage.setItem('sg_sfx',sfxOn?'1':'0');updAudioBtn()};
$('bondBar').onclick=e=>{e.stopPropagation();if(!activeBonds().length)return;tab=3;render();sfx('click')};
$('helpBtn').onclick=()=>openHelp(achClaimableCount()>0?1:(typeof lgClaimable==='function'&&lgClaimable()>0?2:0));
document.addEventListener('pointerdown',e=>{startAudio();if(e.target.closest&&e.target.closest('.btn,#tabs div,.ic,.bnode'))sfx('click')});

initChrome();
load();
migrate();
grantMissing();
offline();
renderHeroes();
spawn();
refreshOrders();
refreshBuffs();
render();
updAudioBtn();
setInterval(tick,100);
setInterval(save,5000);
setInterval(()=>{if(D||$('modal').style.display==='flex')return;modal('<h3>😊 休息一下吧</h3><p>已经玩了 30 分钟啦！起来活动活动，看看远处，喝口水。军队会替你继续出征的！</p><button class="btn" style="width:100%" onclick="closeM()">好的</button>')},30*60*1000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(AC)AC.suspend()}else if(AC&&(musicOn||sfxOn)){AC.resume();if(bgmTimer)nextT=AC.currentTime+.1}});
$('modal').addEventListener('click',e=>{if(e.target!==$('modal')||D||(Q&&!Q.answered))return;if($('mbox').textContent.indexOf('离线战报')>=0)return;closeM()});
