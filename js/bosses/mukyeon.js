/* MFT 블루잉크 : 천년청묵 · js/bosses/mukyeon.js · v1.5
   묵영회 — 묵연 (무구 독천무영) · 설정: 허상 검 · 묵선 구속 · 탁명 낙인 · 모영(모방) · 역심(역전) · 탈경(찬탈)
     1페이즈  묵선횡참 · 흑묵연격 · 묵영관통 · 허상분검 · 묵선구속 / 탁명 낙인(맞을 때마다 쌓이고 5중첩이면 허상 검이 터짐)
     2페이즈  허상전개(허상 검 소환 — 주위를 돌다 돌진) · 모영검식(내가 마지막에 쓴 기술을 흉내) · 궁극기 『묵영천검 : 오룡강림』
     3페이즈  종언 『독천무영』 — 탈경찬탈(오의 · 궁극기 게이지 강탈) · 역심전도(이동 방향 반전)
   전투 패턴 · 수치는 설정의 기술 설명을 바탕으로 체험판용으로 만든 것 (data/enemies.js의 BOSSES.mukyeon) */
'use strict';
const MKD=()=>BOSSES.mukyeon;
const mkTaint=()=>{P.taint=(P.taint||0)+1;if(P.taint>=5){P.taint=0;showCut('탁명의 흔적 — 허상 검');strike({owner:null,kind:'circle',x:P.x,z:P.z,r:2,tell:0.5,dmg:MKD().damage.burst,color:0x5a3a7a,onFire:o=>{burst(o.x,1.2,o.z,0x8a6ac0,20,7,0.5);ringFx(o.x,o.z,0.4,2.2,0x5a3a7a,0.6);}});}
  else popNum(P.x,3,P.z,'탁명 낙인 '+P.taint+'/5','hurt');};
BOSS_INIT.mukyeon=function(b){b.ft=9;b.mimicT=8;b.stealT=6;b.ultUsed=false;b.onParry=()=>{if(P.taint>0){P.taint=0;popNum(P.x,3,P.z,'패링 — 탁명 낙인 소거','info');}};
  later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('묵연 — 맞을 때마다 탁명 낙인이 쌓이고 5중첩이면 허상 검이 터집니다(패링하면 지워짐) · 보라 묵선은 속박!',5);});};
function mkBlades(b){for(const[x,z]of ringPts(3,5,rand(0,TAU)))spawnMinion(clamp(P.x+x,-13,13),clamp(P.z+z,-13,13),{hp:30,avatar:'phantomBlade',col:0x8a6ac0,stagger:10,ai:mkBladeAi});popNum(b.x,3.4,b.z,'허상전개 — 허상 검 3','info');}
function mkBladeAi(e,dt){e.t=(e.t||0)+dt;if(e.t<3){const a=Math.atan2(e.x-P.x,e.z-P.z)+dt*1.2;e.x=clamp(P.x+Math.sin(a)*5,-13.5,13.5);e.z=clamp(P.z+Math.cos(a)*5,-13.5,13.5);e.ang=Math.atan2(P.x-e.x,P.z-e.z);return;}
  if(!e.fired){e.fired=true;const ang=Math.atan2(P.x-e.x,P.z-e.z);strike({owner:e,kind:'line',x:e.x,z:e.z,ang,len:11,w:1.1,tell:0.6,dmg:MKD().damage.blade,onHitP:mkTaint,color:0x5a3a7a,onFire:o=>{lineFx(o.x,o.z,o.ang,o.len,0.4,0x8a6ac0,0.4,0.5);later(0.05,()=>{if(!e.dead){e.silent=true;killE(e,true);}});}});}}
function mkFive(b){b.ultUsed=true;b.armorT=2.5;showCut('묵영천검 : 오룡강림');const cx=P.x,cz=P.z;
  bAct(b,'five',3.0,[[0.2,()=>{ringPts(5,3.2,rand(0,TAU)).forEach(([x,z],i)=>strike({owner:b,kind:'circle',x:cx+x,z:cz+z,r:1.6,tell:1.1+i*0.1,dmg:MKD().damage.five,color:0x5a3a7a,onHitP:mkTaint,onFire:o=>burst(o.x,1.5,o.z,0x8a6ac0,12,6,0.4)}));}],
    [1.0,()=>{strike({owner:b,kind:'circle',x:cx,z:cz,r:2.4,tell:1.5,dmg:MKD().damage.five*1.6,type:'heavy',color:0x2a1a3a,onFire:o=>{ringFx(o.x,o.z,0.5,2.8,0x8a6ac0,0.7);burst(o.x,2,o.z,0x141414,30,9,0.5);shake(0.6);}});}]]);
  banner('오룡강림 — 만묵형상과 사경심검 네 자루가 포위 · 가운데로 수렴! 바깥으로 빠져나가세요',3.5,'big');}
function mkMimic(b){const n=state.lastSkill||'만묵소진';b.mimicT=10;showCut('모영검식 — 「'+n+'」');bCone(b,{r:5,half:70,dmg:MKD().damage.mimic,type:'heavy',fx:0x8a6ac0,col:0x5a3a7a,armor:0.8,onHitP:mkTaint,name:'모영 — '+n+' (당신의 기술을 흉내)'});}
function mkSteal(b){b.stealT=14;const og=Math.min(60,P.ougi||0),ul=Math.min(40,P.ult||0);P.ougi=(P.ougi||0)-og;P.ult-=ul;b.shield=Math.max(b.shield||0,(og+ul)*3);showCut('탈경찬탈');
  popNum(P.x,3,P.z,'오의 -'+Math.round(og)+' · 궁극기 -'+Math.round(ul)+' 강탈','hurt');state.invertT=3;banner('독천무영 — 게이지를 빼앗겨 묵연의 방어막이 됐다 · 역심전도: 3초간 이동 반전',3);}
BOSS_AI.mukyeon=function(b,dt){const D=MKD();
  if(bossCommon(b,dt))return;
  if(!b.action&&!b.p2&&b.hp<=b.maxHp*D.phase2At){bPhase(b,'허상 개방',0x8a6ac0,'2페이즈 — 허상 검 · 모영검식(당신의 기술을 흉내) · 오룡강림');b.ft=2;return;}
  if(!b.action&&b.p2&&!b.p3&&b.hp<=b.maxHp*D.phase3At){b.p3=true;b.invulnT=1.2;showCut('종언 — 독천무영');b.stealT=2;banner('3페이즈 — 독천무영: 오의 · 궁극기 게이지를 빼앗고 방향을 뒤집습니다',3.5);return;}
  if(b.action){runBossAction(b,dt);return;}
  if(b.p2){b.ft-=dt;if(b.ft<=0&&enemies.filter(e=>e.type==='minion'&&!e.dead).length===0){b.ft=11;mkBlades(b);}b.mimicT-=dt;if(b.mimicT<=0){mkMimic(b);return;}if(!b.ultUsed&&b.hp<=b.maxHp*0.5){mkFive(b);return;}}
  if(b.p3){b.stealT-=dt;if(b.stealT<=0){mkSteal(b);return;}}
  const d=bossWalk(b,dt,b.p2?D.walkSpeedP2:D.walkSpeed,6,3);
  b.cd-=dt;if(b.cd<=0&&!P.dead){const pick=pickWeighted(b,d>6?[['pierce',3],['illusion',2],['bind',1.5]]:[['slash',3],['combo',2],['bind',1.3],['illusion',1.3]]);
    if(pick==='slash')bCone(b,{r:4,half:65,dmg:D.damage.slash,fx:0x8a6ac0,col:0x5a3a7a,onHitP:mkTaint,name:'묵선횡참'});
    else if(pick==='combo')bCone(b,{r:3.6,half:55,dmg:D.damage.slash,fx:0x141414,col:0x5a3a7a,n:2,gap:0.5,lunge:2.5,onHitP:mkTaint,name:'흑묵연격'});
    else if(pick==='pierce')bLine(b,{len:11,w:1.6,tell:0.6,dmg:D.damage.pierce,type:'break',charge:true,fx:0x8a6ac0,onHitP:mkTaint,name:'묵영관통 — 가드 불가'});
    else if(pick==='bind')bLine(b,{len:12,w:1.2,tell:0.7,dmg:8,type:'grab',fx:0x8a6ac0,col:0x8a3ac0,onHitP:()=>{P.stagger=Math.max(P.stagger,1.2);popNum(P.x,3,P.z,'묵선구속','hurt');},name:'묵선구속 — 속박'});
    else{bAct(b,'illusion',1.6,[[0,()=>{for(let i=0;i<3;i++){const a=P.ang+PI+(i-1)*0.9,sx=clamp(P.x+Math.sin(a)*6,-13.5,13.5),sz=clamp(P.z+Math.cos(a)*6,-13.5,13.5),ang=Math.atan2(P.x-sx,P.z-sz);
      strike({owner:b,kind:'line',x:sx,z:sz,ang,len:11,w:1.3,tell:0.75+i*0.15,dmg:D.damage.blade,color:0x5a3a7a,onHitP:mkTaint,opt:{src:{x:sx,z:sz}},onFire:o=>lineFx(o.x,o.z,o.ang,o.len,0.5,0x8a6ac0,0.4,0.5)});}}]]);bossCall('허상분검 — 측후방');}}};
BOSS_ANIM.mukyeon=function(b,dt){animHumanBoss(b,dt);b.mesh.userData.flameAura.material.opacity=(b.p3?0.22:b.p2?0.14:0.07)+0.04*Math.sin(state.time*5);};
BOSS_STATE.mukyeon=b=>(P.taint?'탁명 낙인 '+P.taint+'/5 · ':'')+(b.p3?'3페이즈 · 독천무영':b.p2?'2페이즈 · 허상 개방':'1페이즈');
BOSS_DEFEAT.mukyeon=function(b){P.taint=0;state.invertT=0;};
