/* MFT 블루잉크 : 천년청묵 · js/bosses/baekmyeong.js · v1.5
   백명신궁 — 구야 · 하야 · 백야(백룡) · 흑야(흑화한 백야 · 흑룡)
     구야  1페이즈 신선폼(선도 부채 · 부적: 음양 묶음 · 선도 반사 결계) → 2페이즈 신수폼(적염의 삼족오: 비행 · 급강하 · 고사 파동 · 기억 수집 까마귀)
     하야  1페이즈 신선폼(은율의 화원: 화원의 꽃이 회복 · 꽃잎 잔영) → 2페이즈 신수폼(청염의 하얀 토끼: 옥토 4연격 · 청염의 백지화)
     백야  1페이즈 백룡 인간폼(백룡의 신위: 용린 전진 가드 → 신수의 역린 반격 · 천뢰) → 2페이즈 백룡 용형(백은 비늘 · 백룡의 성벽)
     흑야  1페이즈 흑룡 인간폼(멸살의 신마: 재앙 인장 누적 · 재앙의 아귀 흡혈) → 2페이즈 흑룡 용형(칠흑 비늘 결계) → 3페이즈 공백의 심연(즉사)
   수치는 data/enemies.js의 BOSSES.guya · haya · baekya · heukya */
'use strict';
const isMelee=src=>src!=='ranged'&&src!=='skill'&&src!=='counter';
/* ================= 구야 ================= */
const GYD=()=>BOSSES.guya;
const gyMul=()=>1+GYD().crowBuff*enemies.filter(e=>e.type==='minion'&&!e.dead).length;
function gyCrows(b){for(const[x,z]of ringPts(3,8,rand(0,TAU)))spawnMinion(x,z,{hp:40,avatar:'crowling',col:0xff3a2a,atkCol:0xc02020,dmg:8,speed:4,stagger:12});popNum(b.x,3.6,b.z,'기억 수집 까마귀 — 살아 있으면 구야 강화','info');}
const gyWither=()=>{const D=GYD();P.wither=D.witherTime;P.witherDps=D.witherDps;popNum(P.x,3,P.z,'적염 — 고사','hurt');};
BOSS_INIT.guya=function(b){b.r=1.0;b.form='seon';b.fly=false;b.eyeT=10;b.reflectT=0;b.refT=9;
  later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('구야 신선폼 — 금빛 반사 결계 중에 공격하면 피해가 되돌아옵니다. 노란 부적 원은 묶음(경직)!',5);});};
BOSS_HIT.guya=function(b,v,src){
  if(b.reflectT>0&&src!=='counter'){const d=Math.round(v*0.35);if(d>0)hurtPlayer(d,{type:'normal',pierce:true,noStagger:true});if(state.time-(b.absT||0)>0.5){b.absT=state.time;popNum(b.x,3.2,b.z,'선도반사결계 — 피해 반사','immune');}return Math.round(v*0.4);}
  if(b.fly&&isMelee(src)){if(state.time-(b.absT||0)>0.5){b.absT=state.time;popNum(b.x,3.4,b.z,'하늘 — 근접 공격이 닿지 않음','immune');}return false;}};
function gyDive(b){const D=GYD();b.fly=true;b.armorT=0;bossCall('적염 급강하');
  bAct(b,'dive',3.6,[[0.2,()=>{b.dash={x:clamp(P.x+rand(-5,5),-12,12),z:clamp(P.z+rand(-5,5),-12,12),t:0.9};}],
    [1.2,()=>{for(let i=0;i<5;i++){const x=clamp(P.x+(i?rand(-4,4):0),-13.5,13.5),z=clamp(P.z+(i?rand(-4,4):0),-13.5,13.5);strike({owner:b,kind:'circle',x,z,r:1.5,tell:0.8+i*0.1,dmg:D.damage.feather*gyMul(),color:0xc02020,onFire:s=>burst(s.x,1.2,s.z,0xff6a4a,10,6,0.4)});}}],
    [2.4,()=>{faceP(b);const a=b.ang,L=Math.min(14,dist2(P,b)+2);strike({owner:b,kind:'line',x:b.x,z:b.z,ang:a,len:L,w:2.4,tell:0.7,dmg:D.damage.dive*gyMul(),type:'break',color:0xc02020,
      onFire:o=>{b.fly=false;b.dash={x:clamp(o.x+Math.sin(a)*(L-1),-13,13),z:clamp(o.z+Math.cos(a)*(L-1),-13,13),t:0.2};lineFx(o.x,o.z,a,L,2,0xff3a2a,0.45,0.6);shake(0.5);}});}],
    [3.4,()=>{b.fly=false;}]]);}
function gySeonAtk(b,d){const D=GYD();const pick=pickWeighted(b,d>6?[['talisman',3],['yinyang',2],['bind',1.5]]:[['wind',3],['talisman',1.5],['nova',1.5],['bind',1.2],['reflect',b.refT<=0?2:0]]);
  if(pick==='wind')bCone(b,{r:5,half:60,dmg:D.damage.wind,fx:0xf4e8d8,col:0xa0603a,onHitP:()=>{const a=Math.atan2(P.x-b.x,P.z-b.z);P.x=clamp(P.x+Math.sin(a)*3,-13.5,13.5);P.z=clamp(P.z+Math.cos(a)*3,-13.5,13.5);},name:'선풍묵향풍'});
  else if(pick==='yinyang')bLine(b,{n:2,spread:0.3,len:12,w:1.4,tell:0.7,dmg:D.damage.yinyang,fx:0xff6a4a,col:0xc02020,name:'태극인장사출'});
  else if(pick==='talisman')bRain(b,{n:5,r:1.7,dmg:D.damage.talisman,fx:0xf2d36b,col:0xc0a020,name:'선도부적폭쇄'});
  else if(pick==='nova')bNova(b,{r:4.6,dmg:D.damage.yinyang,type:'unsway',fx:0xf4e8d8,col:0xa0603a,ring:true,name:'음양승천진 — 스웨이 불가'});
  else if(pick==='bind')bAct(b,'bind',1.4,[[0,()=>{strike({owner:b,kind:'circle',x:P.x,z:P.z,r:1.9,tell:0.85,dmg:8,type:'grab',color:0xc0a020,onHitP:()=>{P.stagger=Math.max(P.stagger,1.3);popNum(P.x,3,P.z,'음양묶음 — 속박','hurt');},onFire:o=>ringFx(o.x,o.z,0.4,2,0xf2d36b,0.5)});}]]),bossCall('음양묶음 — 회피로!');
  else{b.refT=12;b.reflectT=4;showCut('선도반사결계');bAct(b,'reflect',0.8,[[0,()=>ringFx(b.x,b.z,0.5,2.4,0xf2d36b,0.6)]]);banner('선도반사결계 4초 — 공격하면 피해가 반사됩니다. 잠시 물러서세요',3);}}
function gyBeastAtk(b,d){const D=GYD(),m=gyMul();const pick=pickWeighted(b,d>6?[['dive',3],['sun',1]]:[['wing',3],['dive',1.6],['sun',2]]);
  if(pick==='dive')gyDive(b);
  else if(pick==='wing')bCone(b,{r:4.4,half:85,dmg:D.damage.wing*m,type:'heavy',fx:0xff6a4a,col:0xc02020,n:2,name:'적염 날개 휩쓸기'});
  else bNova(b,{r:4.8,tell:1.0,dmg:D.damage.sun*m,type:'unsway',fx:0xff3a2a,col:0xc02020,ring:true,ringDmg:D.damage.sun*0.6,onHitP:gyWither,name:'적염 고사 파동 — 스웨이 불가'});}
function gyToBeast(b){b.p2=true;b.reflectT=0;b.invulnT=1.8;cancelStrikes(b);b.action=null;showCut('신수폼 — 적염의 삼족오');later(0.4,()=>{if(b.dead)return;bossSwapMesh(b,'guyaBeast',1.3);gyCrows(b);});
  banner('2페이즈 — 구야가 적염의 삼족오로 변했다! 날아오르면 근접 공격이 닿지 않음 · 까마귀부터 처치',4);}
BOSS_AI.guya=function(b,dt){const D=GYD();if(b.reflectT>0)b.reflectT-=dt;if(b.refT>0)b.refT-=dt;
  if(PARTY.yeonha.hp>0&&!b.dead){b.eyeT-=dt;if(b.eyeT<=0){b.eyeT=12;b.vuln=Math.max(b.vuln||0,4);popNum(b.x,3.6,b.z,'연하의 적안 — 약점 노출 (받는 피해 1.3배)','info');}}
  if(bossCommon(b,dt)){b.fly=false;return;}
  if(!b.action&&!b.p2&&b.hp<=b.maxHp*D.phase2At){gyToBeast(b);return;}
  if(b.action){runBossAction(b,dt);return;}
  const d=bossWalk(b,dt,b.p2?D.walkSpeedP2:D.walkSpeed,6,3);
  b.cd-=dt;if(b.cd<=0&&!P.dead)(b.p2?gyBeastAtk:gySeonAtk)(b,d);};
BOSS_ANIM.guya=function(b,dt){const u=b.mesh.userData;if(b.p2&&u.body&&!u.piv){animBeast(b,dt);return;}animHumanBoss(b,dt);if(u.tal)u.tal.forEach((t,i)=>{const a=state.time*1.6+i/4*TAU;t.position.set(Math.cos(a)*0.75,1.6+Math.sin(state.time*3+i)*0.1,Math.sin(a)*0.75);t.rotation.y=-a;});
  if(u.flameAura)u.flameAura.material.opacity=b.reflectT>0?0.35+0.1*Math.sin(state.time*12):0.08;if(u.flameAura)u.flameAura.material.color.setHex(b.reflectT>0?0xf2d36b:0xff6a4a);};
BOSS_STATE.guya=b=>{if(!b.p2)return b.reflectT>0?'선도반사결계 '+b.reflectT.toFixed(1)+'초 — 공격 반사':'1페이즈 · 신선폼';const n=enemies.filter(e=>e.type==='minion'&&!e.dead).length;return b.fly?'하늘 — 근접 공격이 닿지 않음':n?'까마귀 '+n+' — 구야 피해 +'+Math.round(n*GYD().crowBuff*100)+'%':'2페이즈 · 신수폼';};
BOSS_DEFEAT.guya=function(b){b.fly=false;P.wither=0;};
/* ================= 하야 ================= */
const HYD=()=>BOSSES.haya;
function hyBlank(){const D=HYD();state.blankT=D.blankTime;P.shield=0;showCut('청염의 백지화');banner('백지화 '+D.blankTime+'초 — 예고 범위와 HUD가 지워졌다! 패링(역린공명)하면 복원됩니다'+(PARTY.yeonha.hp>0?' · 연하의 청안이 반응한다':''),3.5);}
function hyCrescent(b,t0=0){return[t0,()=>{faceP(b);strike({owner:b,kind:'cone',x:b.x,z:b.z,ang:b.ang,r:3.9,half:70*DEG,tell:0.5,dmg:HYD().damage.crescent,color:0x3a7ae0,onFire:o=>arcTrail(o.x,o.z,o.ang,3.9,o.half,0x9fd8ff,1.2,0.8)});}];}
function hyHalfmoon(b,t0=0){return[t0,()=>{burst(b.x,1.4,b.z,0x5ab8ff,14,6,0.4);const a=P.ang+PI;b.x=clamp(P.x+Math.sin(a)*2.2,-13,13);b.z=clamp(P.z+Math.cos(a)*2.2,-13,13);faceP(b);burst(b.x,1.4,b.z,0xf4f8ff,16,6,0.4);
  strike({owner:b,kind:'cone',x:b.x,z:b.z,ang:b.ang,r:3.4,half:55*DEG,tell:0.5,dmg:HYD().damage.halfmoon,type:'break',color:0x3a7ae0,onFire:o=>arcTrail(o.x,o.z,o.ang,3.4,o.half,0x5ab8ff,1.1,0.7)});}];}
function hyFullmoon(b,t0=0){return[t0,()=>{strike({owner:b,kind:'circle',x:b.x,z:b.z,r:3.8,tell:0.7,dmg:HYD().damage.fullmoon,type:'heavy',color:0x3a7ae0,onHitP:()=>{const a=Math.atan2(P.x-b.x,P.z-b.z);P.x=clamp(P.x+Math.sin(a)*3,-13.5,13.5);P.z=clamp(P.z+Math.cos(a)*3,-13.5,13.5);},
  onFire:o=>{ringFx(o.x,o.z,0.6,4.2,0x5ab8ff,0.6,0.3);burst(o.x,1.6,o.z,0x9fd8ff,30,8,0.5);shake(0.35);}});}];}
function hyBlankCut(b,t0=0){return[t0,()=>{faceP(b);strike({owner:b,kind:'line',x:b.x,z:b.z,ang:b.ang,len:16,w:1.5,tell:0.65,dmg:HYD().damage.blank,type:'unsway',color:0x1a1a1a,opt:{pierce:true},
  onHitP:()=>{if(!(state.blankT>0))hyBlank();},onFire:o=>{lineFx(o.x,o.z,o.ang,o.len,1.2,0x141414,0.5,1.2);if(b.p3&&!(state.blankT>0))hyBlank();}});}];}
function hyFlowers(b){for(const[x,z]of ringPts(3,8,rand(0,TAU)))spawnBossRune(x,z,{hp:3,req:'any',label:'화원의 꽃',avatar:'runestone',col:0xf4c4d2,r:0.7,onBreak:()=>{}});popNum(b.x,3.4,b.z,'불멸의 화원 — 꽃이 남아 있으면 회복','info');}
function hySeonAtk(b,d){const D=HYD();const pick=pickWeighted(b,d>6?[['petal',2.5],['rain',2]]:[['cut',3],['twin',2],['wave',1.5],['petal',1.5]]);
  if(pick==='cut')bCone(b,{r:4,half:65,dmg:D.damage.seonCut,fx:0xf4c4d2,col:0x3a7ae0,name:'청염선율참'});
  else if(pick==='twin')bCone(b,{r:3.6,half:55,dmg:D.damage.seonCut,fx:0xf4f8ff,col:0x3a7ae0,n:2,gap:0.55,lunge:2.5,name:'화원쌍선격'});
  else if(pick==='rain')bRain(b,{n:5,r:1.7,dmg:D.damage.petal,fx:0xf4c4d2,col:0xc07a90,name:'낙화풍운참'});
  else if(pick==='wave')bNova(b,{r:4.4,dmg:D.damage.wave,type:'unsway',fx:0xf4f8ff,col:0x3a7ae0,name:'백화은율파 — 스웨이 불가'});
  else{bAct(b,'petal',0.8,[[0,()=>{const x=P.x,z=P.z;popNum(P.x,3,P.z,'꽃잎 잔영 — 곧 폭발!','hurt');strike({owner:b,kind:'circle',x,z,r:2.2,tell:2.2,dmg:D.damage.petal*1.5,color:0xc07a90,onFire:o=>{burst(o.x,1,o.z,0xf4c4d2,26,8,0.5);ringFx(o.x,o.z,0.5,2.4,0xf4c4d2,0.6);}});}]]);bossCall('꽃잎 잔영');}}
function hyBeastAtk(b,d){const pick=pickWeighted(b,d>6?[['halfmoon',3],['blankcut',1.5]]:[['combo',3],['crescent',2],['fullmoon',1.5],['halfmoon',1.5]]);
  if(pick==='combo'){bAct(b,'combo',3.6,[hyCrescent(b,0),hyHalfmoon(b,0.85),hyFullmoon(b,1.7),hyBlankCut(b,2.6)]);bossCall('옥토 4연격 — 초승달 · 반달 · 보름달 · 삭망');}
  else if(pick==='crescent'){bAct(b,'crescent',1.0,[hyCrescent(b)]);bossCall('초승달 베기');}
  else if(pick==='halfmoon'){bAct(b,'halfmoon',1.1,[hyHalfmoon(b)]);bossCall('반달 공간 왜곡 — 가드 불가');}
  else if(pick==='fullmoon'){bAct(b,'fullmoon',1.3,[hyFullmoon(b)]);bossCall('보름달 청염 폭발');}
  else{bAct(b,'blankcut',1.3,[hyBlankCut(b)]);bossCall('삭망 — 백지화 참격');}}
BOSS_INIT.haya=function(b){b.form='seon';b.flT=1.5;b.onParry=()=>{if(state.blankT>0){state.blankT=0;popNum(P.x,3.2,P.z,'역린공명 — 백지 복원','info');showCut('복원');}};
  later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('하야 신선폼 — 화원의 꽃이 하야를 회복시킵니다. 꽃부터 꺾고, 발밑 꽃잎 잔영은 피하세요',5);});};
function hyToBeast(b){b.p2=true;b.invulnT=1.8;cancelStrikes(b);b.action=null;for(const e of enemies)if(isRune(e)&&!e.dead){e.silent=true;killE(e,true);}showCut('신수폼 — 청염의 하얀 토끼');
  later(0.4,()=>{if(!b.dead)bossSwapMesh(b,'hayaBeast',1.2);});banner('2페이즈 — 하야가 청염의 하얀 토끼로! 4연격 마지막 「삭망」에 맞으면 백지화(예고 · HUD 지워짐) — 패링으로 복원',4.5);}
BOSS_AI.haya=function(b,dt){const D=HYD();
  if(!b.p2){const fl=enemies.filter(e=>isRune(e)&&!e.dead);if(fl.length){b.hp=Math.min(b.maxHp,b.hp+b.maxHp*0.008*fl.length*dt);b.barDirty=true;}b.flT-=dt;if(b.flT<=0&&!fl.length&&!b.action){b.flT=16;hyFlowers(b);}}
  if(bossCommon(b,dt))return;
  if(!b.action&&!b.p2&&b.hp<=b.maxHp*D.phase2At){hyToBeast(b);return;}
  if(!b.action&&b.p2&&!b.p3&&b.hp<=b.maxHp*0.3){b.p3=true;showCut('삭망 — 청염의 시공');banner('삭망 참격이 휘둘러지기만 해도 백지화됩니다',3);}
  if(b.action){runBossAction(b,dt);return;}
  const d=bossWalk(b,dt,b.p2?D.walkSpeedP2:D.walkSpeed,7,2.8);
  b.cd-=dt;if(b.cd<=0&&!P.dead)(b.p2?hyBeastAtk:hySeonAtk)(b,d);};
BOSS_ANIM.haya=function(b,dt){const u=b.mesh.userData;if(b.p2&&!u.piv){animBeast(b,dt);return;}animHumanBoss(b,dt);u.flameAura.material.opacity=0.1+0.05*Math.sin(state.time*6);};
BOSS_STATE.haya=b=>state.blankT>0?'백지화 '+state.blankT.toFixed(1)+'초 — 패링으로 복원':!b.p2?(enemies.some(e=>isRune(e)&&!e.dead)?'화원의 꽃 — 회복 중':'1페이즈 · 신선폼'):'2페이즈 · 신수폼';
BOSS_DEFEAT.haya=function(b){state.blankT=0;for(const e of enemies)if(isRune(e)&&!e.dead){e.silent=true;killE(e,true);}};
/* ================= 백야 — 백룡 ================= */
const BYD=()=>BOSSES.baekya;
BOSS_INIT.baekya=function(b){b.r=1.0;b.form='human';b.guardT=0;b.gdT=6;b.wallT=10;
  later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('백야(백룡 인간폼) — 용린 전진 가드 중 정면을 치면 「신수의 역린」 반격! 가드파쇄로 깨거나 옆 · 뒤를 노리세요',5);});};
BOSS_HIT.baekya=function(b,v,src,extra){if(b.guardT>0&&!b.p2&&bossFacingP(b,75)){if(extra&&(extra.gb||extra.pierce)){b.guardT=0;b.stun=Math.max(b.stun,1.6);b.action=null;cancelStrikes(b);showCut('용린 가드 파쇄');return v;}
  b.counterQ=true;if(state.time-(b.absT||0)>0.4){b.absT=state.time;popNum(b.x,3,b.z,'용린 가드 — 반격 준비','immune');}return false;}};
function byHumanAtk(b,d){const D=BYD();if(b.counterQ){b.counterQ=false;b.guardT=0;addFxBossShield(b,80);bNova(b,{r:4.6,tell:0.45,dmg:D.damage.counter,type:'heavy',fx:0xcfe8ff,col:0x4a6a9a,name:'신수의 역린 — 반격'});return;}
  if(b.gdT<=0){b.gdT=9;b.guardT=2.6;bAct(b,'guard',2.6,[]);bossCall('용린 전진 가드');return;}
  const pick=pickWeighted(b,d>6?[['thrust',3],['thunder',2]]:[['fang',3],['thrust',1.5],['thunder',1.5],['wave',1.5]]);
  if(pick==='fang')bCone(b,{r:4.6,half:65,dmg:D.damage.fang,type:'heavy',fx:0xf4f8ff,col:0x4a6a9a,n:2,gap:0.75,name:'백은용아참'});
  else if(pick==='thrust')bLine(b,{len:9,w:1.6,tell:0.6,dmg:D.damage.thrust,type:'break',charge:true,fx:0xcfe8ff,name:'승룡요혈찌르기 — 가드 불가'});
  else if(pick==='thunder')bRain(b,{n:6,r:1.6,dmg:D.damage.thunder,fx:0xfff4a0,col:0xc0a020,name:'천뢰섬전격'});
  else bNova(b,{r:5,dmg:D.damage.wave,type:'unsway',fx:0xf4f8ff,col:0x4a6a9a,ring:true,name:'백룡파공파 — 스웨이 불가'});}
function addFxBossShield(b,n){b.shield=Math.max(b.shield||0,n);ringFx(b.x,b.z,0.5,2.6,0xcfe8ff,0.6);}
function byDragonAtk(b,d){const D=BYD();const behind=!bossFacingP(b,90);
  if(b.wallT<=0){b.wallT=14;addFxBossShield(b,260);showCut('백룡의 성벽');bAct(b,'wall',1.0,[]);banner('백룡의 성벽 — 백은 방어막 (가드파쇄는 방어막에 2배)',3);return;}
  const pick=pickWeighted(b,behind?[['tail',4],['gust',1]]:d>7?[['breath',3],['thunder',1.5]]:[['claw',3],['breath',1.5],['gust',1.2]]);
  if(pick==='claw')bCone(b,{r:5.4,half:70,dmg:D.damage.claw,fx:0xf4f0e8,n:2,gap:0.8,name:'백은용아조'});
  else if(pick==='breath')bLine(b,{len:17,w:3.2,tell:1.0,dmg:D.damage.breath,type:'heavy',fx:0xcfe8ff,col:0x4a6a9a,armor:1.2,name:'천뢰 브레스'});
  else if(pick==='thunder')bRain(b,{n:7,spread:6,r:1.7,dmg:D.damage.thunder,fx:0xfff4a0,col:0xc0a020,name:'천뢰섬린격'});
  else if(pick==='tail'){b.armorT=0.8;bAct(b,'tail',1.4,[[0,()=>{const a=b.ang+PI;strike({owner:b,kind:'cone',x:b.x,z:b.z,ang:a,r:6,half:80*DEG,tell:0.65,dmg:D.damage.tail,type:'heavy',color:0x4a6a9a,opt:{src:{x:b.x,z:b.z}},onFire:o=>{arcTrail(o.x,o.z,o.ang,6,o.half,0xcfe8ff,1.3,1);shake(0.35);}});}]]);bossCall('백룡파공미 — 뒤쪽');}
  else bNova(b,{r:5.5,dmg:D.damage.gust,type:'unsway',fx:0xf4f0e8,col:0x8a8a8a,ring:true,ringDmg:D.damage.gust,name:'신위의 뇌풍 — 스웨이 불가'});}
function byToDragon(b){b.p2=true;b.guardT=0;b.invulnT=1.8;cancelStrikes(b);b.action=null;showCut('백룡 용형 — 백룡의 신위');later(0.4,()=>{if(!b.dead)bossSwapMesh(b,'baekyaDragon',2.2);});
  banner('2페이즈 — 백야가 백은빛 용으로! 꼬리는 뒤쪽을 휩쓸고, 주기적으로 「백룡의 성벽」 방어막',4);}
BOSS_AI.baekya=function(b,dt){const D=BYD();if(b.guardT>0)b.guardT-=dt;if(!b.p2&&b.gdT>0)b.gdT-=dt;if(b.p2&&b.wallT>0)b.wallT-=dt;
  if(bossCommon(b,dt))return;
  if(!b.action&&!b.p2&&b.hp<=b.maxHp*D.phase2At){byToDragon(b);return;}
  if(b.counterQ&&!b.p2){b.action=null;}
  if(b.action){runBossAction(b,dt);return;}
  const d=bossWalk(b,dt,b.p2?D.walkSpeedP2:D.walkSpeed,b.p2?2.4:6,b.p2?4:3);
  b.cd-=dt;if((b.cd<=0||b.counterQ)&&!P.dead)(b.p2?byDragonAtk:byHumanAtk)(b,d);};
BOSS_ANIM.baekya=function(b,dt){const u=b.mesh.userData;if(b.p2&&!u.piv){animBeast(b,dt);return;}animHumanBoss(b,dt);u.flameAura.material.opacity=b.guardT>0?0.3+0.08*Math.sin(state.time*10):0.08;};
BOSS_STATE.baekya=b=>!b.p2?(b.guardT>0?'용린 전진 가드 — 정면 공격 시 반격 · 가드파쇄로 파쇄':'1페이즈 · 백룡 인간폼'):(b.shield>0?'백룡의 성벽 '+Math.round(b.shield):'2페이즈 · 백룡 용형');
/* ================= 흑야 — 흑화한 백야 · 흑룡 ================= */
const HKD=()=>BOSSES.heukya;
const hkCurse=()=>{P.curse=Math.min(10,(P.curse||0)+1);popNum(P.x,3,P.z,'재앙 인장 '+P.curse+'중첩 (받는 피해 +'+P.curse*3+'%)','hurt');};
BOSS_INIT.heukya=function(b){b.r=1.0;b.form='human';b.abyssT=10;b.barrierName='칠흑 비늘 결계';b.onParry=()=>{if(P.curse>0){P.curse=Math.max(0,P.curse-3);popNum(P.x,3,P.z,'패링 — 재앙 인장 -3','info');}};
  later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('흑야(흑룡 인간폼) — 맞을 때마다 「재앙 인장」이 쌓여 받는 피해가 늘어납니다. 패링으로 3씩 · 매향 정화로 모두 지울 수 있습니다',5.5);});};
function hkHumanAtk(b,d){const D=HKD();const pick=pickWeighted(b,d>6?[['maw',2.5],['triple',2.5]]:[['slash',3],['moon',2],['triple',1.5],['nova',1.3],['maw',1.2]]);
  if(pick==='slash')bCone(b,{r:4.4,half:60,dmg:D.damage.slash,fx:0xc8202a,col:0x5a0a10,n:2,gap:0.6,lunge:2,onHitP:hkCurse,name:'멸살사선참'});
  else if(pick==='moon')bCone(b,{r:5,half:120,dmg:D.damage.moon,type:'heavy',fx:0x8a1018,col:0x5a0a10,armor:0.9,onHitP:hkCurse,name:'수라반월격'});
  else if(pick==='triple')bLine(b,{n:3,spread:0.35,len:12,w:1.4,tell:0.7,dmg:D.damage.triple,fx:0xc8202a,col:0x5a0a10,onHitP:hkCurse,name:'재앙삼련파'});
  else if(pick==='nova')bNova(b,{r:5,dmg:D.damage.nova,type:'unsway',fx:0x141414,col:0x3a0508,ring:true,onHitP:hkCurse,name:'파천멸살파 — 스웨이 불가'});
  else bLine(b,{len:10,w:2,tell:0.65,dmg:D.damage.maw,type:'grab',charge:true,fx:0x8a1018,col:0x5a0a10,onHitP:()=>{hkCurse();b.hp=Math.min(b.maxHp,b.hp+b.maxHp*0.03);b.barDirty=true;popNum(b.x,3.4,b.z,'재앙의 아귀 — 흡혈','hurt');},name:'재앙의 아귀 — 잡기'});}
function hkDragonAtk(b,d){const D=HKD();const behind=!bossFacingP(b,90);const pick=pickWeighted(b,behind?[['tail',4],['gust',1]]:d>7?[['breath',3],['scales',2]]:[['claw',3],['breath',1.5],['gust',1.2],['scales',1.2]]);
  if(pick==='claw')bCone(b,{r:5.4,half:70,dmg:D.damage.claw,type:'break',fx:0x8a1018,col:0x5a0a10,n:2,gap:0.8,onHitP:hkCurse,name:'멸살사선조'});
  else if(pick==='breath')bLine(b,{len:17,w:3.2,tell:1.0,dmg:D.damage.breath,type:'heavy',fx:0x141414,col:0x3a0508,armor:1.2,n:b.barrier?1:3,spread:0.4,onHitP:hkCurse,name:'칠흑 브레스'});
  else if(pick==='scales')bRain(b,{n:7,spread:6,r:1.6,dmg:D.damage.scale,fx:0x141414,col:0x3a0508,name:'흑린 낙하'});
  else if(pick==='tail'){b.armorT=0.8;bAct(b,'tail',1.4,[[0,()=>{const a=b.ang+PI;strike({owner:b,kind:'cone',x:b.x,z:b.z,ang:a,r:6,half:80*DEG,tell:0.65,dmg:D.damage.tail,type:'heavy',color:0x5a0a10,opt:{src:{x:b.x,z:b.z}},onHitP:hkCurse,onFire:o=>{arcTrail(o.x,o.z,o.ang,6,o.half,0xc8202a,1.3,1);shake(0.35);}});}]]);bossCall('수라반월미 — 뒤쪽');}
  else bNova(b,{r:5.5,dmg:D.damage.gust,type:'unsway',fx:0xf4f0e8,col:0x8a8a8a,ring:true,ringDmg:D.damage.gust,name:'날갯짓 — 흑백 폭풍 (스웨이 불가)'});}
function hkToDragon(b){const D=HKD();b.p2=true;b.barrier=true;b.invulnT=1.6;cancelStrikes(b);b.action=null;showCut('완전 재앙화 — 흑룡');later(0.4,()=>{if(!b.dead)bossSwapMesh(b,'heukyaDragon',2.2);});
  const L=DIALOG.bosses.heukya.climax;later(1.6,()=>{if(b.dead||state.over)return;dialog(L,()=>{PARTY.sup.yeonha=100;PARTY.sup.maehyang=100;PARTY.samraUsed=false;P.baek=Math.max(P.baek,80);P.clarity=100;
    banner('칠흑 비늘 결계 — 녹기현경(연우: 침식도 3단계 + 청명도 가득 → R) · 녹기쌍룡(Z) · 삼라만화(V)로만 가를 수 있습니다',7,'big');});});}
BOSS_BREAK.heukya=function(b){bossShatter(b,HKD().brokenStun,'칠흑 비늘 결계 — 파쇄','비늘 결계가 갈라졌다! 흑야 긴 기절 · 받는 피해 '+HKD().brokenDamageMul+'배');};
function hkAbyss(b){const D=HKD();b.abyssT=D.abyssInterval;b.armorT=3.2;b.dash={x:0,z:0,t:0.5};showCut('백명 — 공백의 심연');
  bAct(b,'abyss',3.8,[[0.5,()=>{strike({owner:b,kind:'circle',x:0,z:0,r:10.5,tell:2.9,dmg:D.damage.abyss,type:'lethal',onFire:o=>{ringFx(0,0,1,11.5,0x141414,0.8,0.2,1.0);burst(0,2.5,0,0x141414,50,12,0.6,1.2);shake(0.9);}});}]]);
  banner('즉사기 『공백의 심연』 — 가장자리로 피하거나 회피 · 교대 · 궁극기의 무적으로 버티세요',3.5,'big');}
BOSS_AI.heukya=function(b,dt){const D=HKD();
  if(bossCommon(b,dt))return;
  if(!b.action&&!b.p2&&b.hp<=b.maxHp*D.phase2At){hkToDragon(b);return;}
  if(!b.action&&!b.p3&&b.p2&&!b.barrier&&b.hp<=b.maxHp*D.phase3At){b.p3=true;b.abyssT=6;showCut('흑룡의 마지막 포효');banner('3페이즈 — 공백의 심연(즉사기)이 주기적으로 펼쳐집니다',3.5);}
  if(b.p3&&!b.action){b.abyssT-=dt;if(b.abyssT<=0){hkAbyss(b);return;}}
  if(b.action){runBossAction(b,dt);return;}
  const d=bossWalk(b,dt,b.p2?D.walkSpeedP2:D.walkSpeed,b.p2?2.4:6,b.p2?4:3);
  b.cd-=dt;if(b.cd<=0&&!P.dead)(b.p2?hkDragonAtk:hkHumanAtk)(b,d);};
BOSS_ANIM.heukya=function(b,dt){const u=b.mesh.userData;if(b.p2&&!u.piv){animBeast(b,dt);u.aura.material.color.setHex(b.barrier?0x141414:0x8a1018);if(b.barrier)u.aura.material.opacity=0.3+0.08*Math.sin(state.time*5);return;}animHumanBoss(b,dt);};
BOSS_STATE.heukya=b=>b.barrier?'칠흑 비늘 결계 — 녹기현경 · 녹기쌍룡 · 삼라만화로만 가름':b.p3?'3페이즈 · 다음 공백의 심연 '+Math.max(0,b.abyssT).toFixed(0)+'초':(P.curse>0?'재앙 인장 '+P.curse+'중첩':'')||(b.p2?'2페이즈 · 흑룡 용형':'1페이즈 · 흑룡 인간폼');
BOSS_DEFEAT.heukya=function(b){P.curse=0;const u=b.mesh.userData;if(u.robe){u.robe.color.setHex(0xf8f6f0);u.robe.emissive.setHex(0x1d5a48);}if(u.aura)u.aura.material.color.setHex(0x6fe0b8);};
