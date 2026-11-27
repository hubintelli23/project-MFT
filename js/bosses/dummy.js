/* MFT 블루잉크 : 천년청묵 · js/bosses/dummy.js · v1.5
   연습장 — 연습용 허수아비: 가만히 서 있고 공격하지 않으며 체력이 줄지 않습니다(바닥나면 바로 가득).
   스태거 · 무력화 · 낙인 · 개화는 그대로 들어가므로 딜 사이클 연습에 씁니다. 화면 위 딜 측정판에 총 피해 · DPS · 최대 한 방이 표시됩니다. */
'use strict';
BOSS_INIT.dummy=function(b){b.r=1.0;b.cd=99;};
BOSS_AI.dummy=function(b,dt){b.cd=99;if(bossCommon(b,dt))return;b.action=null;b.ang=lerpAng(b.ang,Math.atan2(P.x-b.x,P.z-b.z),1-Math.exp(-2*dt));};
BOSS_ANIM.dummy=function(b,dt){const u=b.mesh.userData;u.stars.visible=b.stun>0||b.groggy>0;if(u.stars.visible)u.stars.rotation.y+=dt*5;b.mesh.rotation.z=b.flash>0?0.06*Math.sin(state.time*60):0;};
BOSS_HIT.dummy=function(b,v){if(b.hp-v<=1){b.hp=b.maxHp;b.barDirty=true;}};
BOSS_STATE.dummy=b=>'연습용 — 공격하지 않음 · 체력 무한';
/* ---------- 딜 측정 ---------- */
function trainReset(){state.tr={total:0,hits:0,max:0,crits:0,first:0,last:0,log:[]};}
function trainLog(v,crit){const T_=state.tr||(trainReset(),state.tr);const t=state.time;if(!T_.hits)T_.first=t;T_.hits++;T_.total+=v;T_.last=t;if(v>T_.max)T_.max=v;if(crit)T_.crits++;T_.log.push([t,v]);while(T_.log.length&&T_.log[0][0]<t-10)T_.log.shift();}
function trainHud(){const T_=state.tr;if(!T_)return;const t=state.time;const span=Math.max(1,T_.last-T_.first);const d10=T_.log.reduce((a,x)=>a+(x[0]>=t-10?x[1]:0),0)/Math.min(10,Math.max(1,t-T_.first));
  const el=$('trainStats');if(!el)return;el.innerHTML=[['총 피해',Math.round(T_.total).toLocaleString()],['DPS (최근 10초)',T_.hits&&t-T_.last<3?Math.round(d10):0],['평균 DPS',T_.hits?Math.round(T_.total/span):0],
    ['최대 한 방',Math.round(T_.max)],['타수',T_.hits],['치명타',T_.hits?Math.round(T_.crits/T_.hits*100)+'%':'0%']].map(([k,v])=>`<div>${k}<b>${v}</b></div>`).join('');}
function trainSmall(){const n=enemies.filter(e=>e.type==='minion'&&!e.dead).length;if(n>=3){for(const e of enemies)if(e.type==='minion'&&!e.dead){e.silent=true;killE(e,true);}return;}
  for(const[x,z]of ringPts(3,4.5,PI/6))spawnMinion(x,z-6,{hp:999999,avatar:'dummySmall',col:0xd8c080,stagger:30,ai:()=>{},onHitE:e=>{if(e.hp<50000){e.hp=e.maxHp;e.barDirty=true;}}});}
