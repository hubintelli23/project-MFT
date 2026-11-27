/* MFT 블루잉크 : 천년청묵 · js/party.js · v1.5
   교대 시스템 — 연우 · 연하 · 매향 (1·2·3 교대, 교대 진입 공격, 쓰러지면 자동 교대, 지원 개입)
   연하·매향의 전투 기술 · 매화 진. 수치는 data/skills.js · data/characters.js · data/config.js */
'use strict';
let PARTY_ORDER=['yeonwoo','yeonha','maehyang'];   // v1.3: 4번 슬롯에 해금 동료(js/guests.js)가 들어갈 수 있음
function setPartyOrder(guest){PARTY_ORDER=['yeonwoo','yeonha','maehyang'];if(guest&&GUESTS[guest]){PARTY_ORDER.push(guest);if(!MESH[guest]){MESH[guest]=guestMesh(guest);MESH[guest].visible=false;scene.add(MESH[guest]);}}buildPartyHud();}
let PARTY=null;
function newParty(){const p={critNext:false,sup:{yeonha:0,maehyang:0},samraUsed:false};for(const id of PARTY_ORDER){const C=CHARACTERS[id];p[id]={hp:C.hp,maxHp:C.hp,ult:0,mode:id==='yeonwoo'?'brush':id};}return p;}

const MESH={yeonwoo:pMesh,yeonha:AVATARS.yeonha(),maehyang:AVATARS.maehyang()};for(const k of['yeonha','maehyang']){MESH[k].visible=false;scene.add(MESH[k]);}
let PM=pMesh;

/* ---------- 지원 등장(카메오) : 대기 중인 동료가 잠깐 나타남 ---------- */
const cameos={};
function showCameo(id,dur){if(id===P.char)return;const a=P.ang+({yeonha:-2.2,maehyang:2.2,yeonwoo:PI}[id]||2.8);cameos[id]={t:dur,x:P.x+Math.sin(a)*1.6,z:P.z+Math.cos(a)*1.6};const m=MESH[id];m.visible=true;m.rotation.set(0,P.ang,0);m.position.set(cameos[id].x,0,cameos[id].z);burst(cameos[id].x,1.2,cameos[id].z,CHARACTERS[id].color,14,4,0.4,0.6);}
function updateCameos(dt){for(const id in cameos){const c=cameos[id];c.t-=dt;if(id===P.char){delete cameos[id];continue;}const m=MESH[id];m.position.set(c.x,Math.sin(Math.min(1,c.t)*PI)*0.2,c.z);m.userData.piv.rotation.x=-PI*0.8;if(c.t<=0){m.visible=false;burst(c.x,1.2,c.z,CHARACTERS[id].color,8,3,0.35,0.5);delete cameos[id];}}}

/* ---------- 교대 ---------- */
function saveChar(){const m=PARTY[P.char];m.hp=P.hp;m.maxHp=P.maxHp;m.ult=P.ult;m.mode=P.mode;m.ougi=P.ougi||0;}
function loadChar(id){const m=PARTY[id];P.char=id;P.hp=m.hp;P.maxHp=m.maxHp;P.ult=m.ult;P.ougi=m.ougi||0;P.mode=(id==='yeonwoo'||ALT_MODE[id])?m.mode:id;setCharWeapon(id,P.mode);
  for(const k in MESH){MESH[k].visible=k===id||!!cameos[k];if(k===id)delete cameos[k];}PM=MESH[id];PM.rotation.set(0,P.ang,0);
  if(id==='yeonwoo'){brushW.visible=P.mode==='brush';swordW.visible=P.mode==='sword';}}
function trySwap(idx){const id=PARTY_ORDER[idx];if(!id||!state.running||state.paused||state.mapOpen||dialogOpen||P.dead||state.win)return false;
  if(id===P.char||PARTY[id].hp<=0||P.cds.swap>0||(P.act&&P.act.name==='ult')){flashSwap(idx);return false;}
  if(state.lockTagT>0){popNum(P.x,2.6,P.z,'교대 봉인 — 기억의 거울','immune');flashSwap(idx);return false;}state.lastSwT=state.time;doSwap(id,false);return true;}
function doSwap(id,forced){const ox=P.x,oz=P.z;saveChar();if(PARTY[P.char].hp>0&&!forced)burst(ox,1.1,oz,CHARACTERS[P.char].color,10,4,0.4,0.5);
  loadChar(id);P.cds.swap=CONFIG.party.swapCd;P.act=null;P.queue=null;P.stagger=0;P.lastIdx=-1;P.comboT=0;P.iframe=Math.max(P.iframe,CONFIG.party.swapIframe);if(forced)P.invuln=Math.max(P.invuln,1.5);
  stats.swaps++;tagIn(id);if(!forced&&DIALOG.swapLines[id])say(CHARACTERS[id].name,DIALOG.swapLines[id],1.6);}
function flashSwap(idx){const el=document.querySelector('#party .ps[data-i="'+idx+'"]');if(!el)return;el.classList.remove('no');void el.offsetWidth;el.classList.add('no');}
/* 교대 진입 공격 */
function tagIn(id){const C=CHARACTERS[id];ringFx(P.x,P.z,0.4,3.6,C.color,0.45);burst(P.x,1.2,P.z,C.color,16,6,0.45,0.6);shake(0.2);
  if(id==='yeonwoo'){skillName('교대 · 묵선 강림');for(const e of enemies){if(e.dead||dist2(P,e)>3.2+e.r)continue;const r=pdmg(10);if(!dealE(e,r.v,r.crit,'tag')||e.dead)continue;if(P.mode==='brush')mark(e,1);else if(e.stacks)bloom(e,e.stacks,1);}}
  else if(id==='yeonha'){skillName(P.mode==='yeonhaR'?'교대 · 적염초참':'교대 · 철선초격');for(const e of enemies){if(e.dead||dist2(P,e)>4.5+e.r)continue;const r=pdmg(6);if(dealE(e,r.v,r.crit,'tag')&&!e.dead){mark(e,1);e.slow=Math.max(e.slow||0,3);}}ringFx(P.x,P.z,0.4,4.5,0xe0405a,0.5,0.1);}
  else if(GUESTS[id])guestTagIn(id);
  else{skillName('교대 · 매화 낙화');for(const e of enemies){if(e.dead||dist2(P,e)>3.5+e.r)continue;const r=pdmg(8);if(dealE(e,r.v,r.crit,'tag')&&!e.dead&&e.stacks)bloom(e,e.stacks,1);}P.hp=Math.min(P.maxHp,P.hp+6);burst(P.x,1.5,P.z,0xf8f4f0,12,4,0.3,0.7);}}
/* 쓰러지면 다음 동료로 자동 교대 — 모두 쓰러지면 패배 */
function koSwap(){PARTY[P.char].hp=0;const next=PARTY_ORDER.find(id=>id!==P.char&&PARTY[id].hp>0);if(!next)return false;
  const name=CHARACTERS[P.char].name;PM.visible=false;burst(P.x,1,P.z,0x141414,20,5,0.5,0.8);P.hp=0;doSwap(next,true);
  banner(name+' 전투 불능 — '+CHARACTERS[next].name+'(으)로 교대',3,'big');return true;}
/* 궁극기 게이지: 대기 중인 동료도 일부 충전 */
function partyUltGain(v){if(!PARTY)return;for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;PARTY[id].ult=Math.min(100,PARTY[id].ult+v*CONFIG.ult.gainPerDamage*CONFIG.party.offFieldUltRate);}}

/* ---------- 매향 지원 개입 『매화혈맥진』 : 조작 캐릭터가 경직되면 자동 ---------- */
function maeIntervene(){if(P.char==='maehyang'||P.maeCd>0||!PARTY||PARTY.maehyang.hp<=0||P.dead)return;P.maeCd=CONFIG.party.maeInterveneCd;
  showCameo('maehyang',1.5);say(DIALOG.maeIntervene.n,DIALOG.maeIntervene.t,2.4);skillName('지원 · 매화혈맥진');
  P.stagger=0;P.iframe=Math.max(P.iframe,0.5);const a=P.ang+PI;
  P.act={name:'dash',t:0,dur:0.26,cancel:false,update(dt){P.x+=Math.sin(a)*2.8/0.26*dt;P.z+=Math.cos(a)*2.8/0.26*dt;}};
  needleRing(P.x,P.z,5);for(const e of enemies){if(e.dead||dist2(P,e)>5+e.r)continue;e.slow=Math.max(e.slow||0,4);}}
function needleRing(x,z,r){for(let i=0;i<8;i++){const a=i/8*TAU;const nx=x+Math.cos(a)*r*0.7,nz=z+Math.sin(a)*r*0.7;const n=new T.Mesh(new T.CylinderGeometry(0.04,0.04,1.4,5),new T.MeshBasicMaterial({color:0xf2f2e8}));n.position.set(nx,4,nz);
  addFx(n,0.5,(f,p)=>{f.obj.position.y=4-3.4*Math.min(1,p*2.5);if(p>0.4&&!f.h){f.h=1;burst(nx,0.3,nz,0x6fe0b8,4,3,0.3);}},true);}ringFx(x,z,0.5,r,0x6fe0b8,0.5);ringFx(x,z,0.5,r*0.9,0xf8f4f0,0.6,0.1);}

/* ---------- 매화 진 ---------- */
const fields=[];
function spawnField(x,z,r,t){if(fields.length>=CONFIG.party.maxFields)removeField(0);const g=new T.Group();
  g.add(new T.Mesh(flatGeo(new T.CircleGeometry(r,40)),MB(0x6fe0b8,0.16)));g.add(new T.Mesh(flatGeo(new T.RingGeometry(r-0.12,r,48)),MB(0x3fae8c,0.7)));
  const pm=new T.MeshBasicMaterial({color:0xf4c4d2});for(let i=0;i<10;i++){const a=rand(0,TAU),rr=rand(0.3,r*0.9);const pe=new T.Mesh(new T.SphereGeometry(0.07,5,4),pm);pe.scale.y=0.3;pe.position.set(Math.cos(a)*rr,0.03,Math.sin(a)*rr);g.add(pe);}
  for(let i=0;i<8;i++){const a=i/8*TAU;const n=new T.Mesh(new T.CylinderGeometry(0.025,0.025,0.6,4),new T.MeshBasicMaterial({color:0xf2f2e8}));n.position.set(Math.cos(a)*r*0.85,0.3,Math.sin(a)*r*0.85);g.add(n);}
  g.position.set(x,0.05,z);scene.add(g);fields.push({x,z,r,t,g});purify(x,z,r*0.7);burst(x,0.5,z,0x6fe0b8,10,4,0.35);}
function removeField(i){const f=fields[i];scene.remove(f.g);disposeObj(f.g,true);fields.splice(i,1);}
function maePassiveField(x,z){if(!PARTY||PARTY.maehyang.hp<=0||P.fieldCd>0)return;P.fieldCd=CONFIG.party.fieldPassiveCd;spawnField(x,z,1.8,6);}
function updateFields(dt){for(let i=fields.length-1;i>=0;i--){const f=fields[i];f.t-=dt;f.g.rotation.y+=dt*0.3;if(f.t<1)f.g.children.forEach(m=>{if(m.material.transparent)m.material.opacity*=0.95;});
  if(!P.dead&&Math.hypot(P.x-f.x,P.z-f.z)<f.r)P.hp=Math.min(P.maxHp,P.hp+CONFIG.party.fieldHeal*dt);
  for(const p of puddles)if(Math.hypot(p.x-f.x,p.z-f.z)<f.r+0.5)p.t=Math.min(p.t,0.6);
  if(f.t<=0)removeField(i);}}
function clearParty(){while(fields.length)removeField(fields.length-1);for(const id in cameos)delete cameos[id];for(const k in MESH){MESH[k].visible=k==='yeonwoo';MESH[k].rotation.set(0,0,0);}PM=pMesh;setCharWeapon('yeonha','yeonha');setCharWeapon('maehyang','maehyang');}

/* ---------- v1.4 연하 · 매향 두 가지 형태 (Tab 전환) ----------
   연하: 청안 · 철갑산(yeonha) ↔ 적안 · 한손검(yeonhaR)   매향: 생기조율 · 은침(maehyang) ↔ 대지공명 · 생명의 순환(maehyangE)
   전환 패시브(설정 문서): 연하 청염화류 / 적염전이 · 매향 지맥의 씨앗 / 생기환원 */
const ALT_NAME={yeonha:'청안 · 철갑산',yeonhaR:'적안 · 한손검',maehyang:'생기조율 · 은침',maehyangE:'대지공명 · 생명의 순환'};
function setCharWeapon(id,mode){const m=MESH[id];if(!m)return;const u=m.userData;if(!u.wA)return;const A=ALT_MODE[id];u.wA.visible=mode===A[0];u.wB.visible=mode===A[1];if(u.wB2)u.wB2.visible=mode===A[1];}
function doAltSwitch(){if(state.lockSwT>0){popNum(P.x,2.6,P.z,'전환 봉인','immune');return false;}const A=ALT_MODE[P.char],from=P.mode;P.mode=from===A[0]?A[1]:A[0];
  state.lastSwT=state.time;P.cds.sw=0.35;P.lastIdx=-1;P.comboT=0;stats.switches++;P.act={name:'switch',t:0,dur:0.18,cancel:false};setCharWeapon(P.char,P.mode);
  const col=HIT_COL[P.mode][0];ringFx(P.x,P.z,0.3,1.4,col,0.3,0.9);burst(P.x,1.3,P.z,col,12,4,0.35);
  if(P.mode==='yeonhaR'){skillName('적염전이');P.critBuff=Math.max(P.critBuff||0,3);popNum(P.x,2.6,P.z,'적안 · 한손검 — 3초 치명 강화','info');}
  else if(P.mode==='yeonha'){skillName('청염화류');addShield(10);popNum(P.x,2.6,P.z,'청안 · 철갑산 — 방어막 +10','info');}
  else if(P.mode==='maehyangE'){skillName('지맥의 씨앗');spawnField(P.x,P.z,1.8,6);popNum(P.x,2.6,P.z,'대지공명 — 생기의 씨앗','info');}
  else{skillName('생기환원');P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.06);popNum(P.x,2.6,P.z,'은침 — 생기환원 회복 6%','info');}
  if(!flags.altSw){flags.altSw=1;banner('연하 · 매향도 【전환】(Tab)으로 두 가지 형태를 바꿉니다 — 연하: 철갑산 ↔ 한손검 · 매향: 은침 ↔ 대지공명',4);}
  return true;}

/* ---------- 연하 · 매향 스킬 (Q · E) ---------- */
function partySkill(k){const id=skillId(k);if(P.cds[id]>0||P.yr<skillCost(id))return false;P.yr-=skillCost(id);if(P.swayCtr>0){P.swayCtr=0;P.swayBoost=0.9;}
  if(GUESTS[P.char])guestSkill(k);else ({h1:hCheolbi,h2:hCheolgap,hr1:hJeogyeom,hr2:hJeogwol,m1:mHoesaeng,m2:mCheongmaek,me1:mBala,me2:mSunhwan})[id]();P.cds[id]=CD[id];P.lastIdx=-1;return true;}
function bossStun(e,t){if(e.barrier||e.runeActive||e.armorT>0){e.slow=Math.max(e.slow||0,3);return;}e.action=null;cancelStrikes(e);e.stance=0;e.stun=Math.max(e.stun,t);}
/* 연하 청안 Q 『청철비산』 — 금속 칼날 회오리: 주변 적을 휘말려 끌어당기고 속박 */
function hCheolbi(){skillName('청철비산');const cx=P.x,cz=P.z;P.act={name:'cast',t:0,dur:0.42,cancel:false,events:[{at:0.18,fn(){
  for(let k=0;k<4;k++)later(k*0.35,()=>{vortexFx(cx,cz,4.5);ringFx(cx,cz,0.5,4.6,0x9fd8c8,0.4,0.1);for(const e of enemies){if(e.dead||Math.hypot(e.x-cx,e.z-cz)>4.6+e.r)continue;const r=pdmg(5);if(!dealE(e,r.v,r.crit,'skill')||e.dead)continue;
    if(k===0)mark(e,1);if(e.type!=='boss'){e.pull={x:cx,z:cz,t:0.3};if(k===3)e.root=Math.max(e.root,2);}else e.slow=Math.max(e.slow||0,2);}});}}]};}
/* 연하 청안 E 『철갑수호』 — 금속판을 정면에 도열한 강철 방패: 방어막 + 앞의 적 밀어냄 */
function hCheolgap(){faceTarget(6);skillName('철갑수호');const a=P.ang;P.act={name:'cast',t:0,dur:0.4,cancel:false,events:[{at:0.15,fn(){
  addShield(32);P.invuln=Math.max(P.invuln,0.5);arcTrail(P.x,P.z,a,2.4,70*DEG,0x9fd8c8,0.4,1.1,0.6);
  for(const e of targetsInArc(P.x,P.z,a,3.2,70*DEG)){const r=pdmg(6);if(!dealE(e,r.v,r.crit,'skill')||e.dead)continue;if(e.type!=='boss'){const k=Math.atan2(e.x-P.x,e.z-P.z);e.kx=Math.sin(k)*8;e.kz=Math.cos(k)*8;}}
  popNum(P.x,2.6,P.z,'강철 방패 — 방어막 +32','info');}}]};}
/* 연하 적안 Q 『적염섬격』 — 빠른 돌진 베기 · 강한 경직 */
function hJeogyeom(){const t=faceTarget(7);skillName('적염섬격');const a=P.ang,L=t?Math.min(dist2(P,t)+0.5,6.5):5;P.iframe=Math.max(P.iframe,0.25);
  P.act={name:'dash',t:0,dur:0.22,cancel:false,update(dt){P.x+=Math.sin(a)*L/0.22*dt;P.z+=Math.cos(a)*L/0.22*dt;},end(){
    lineFx(P.x-Math.sin(a)*L,P.z-Math.cos(a)*L,a,L,1.2,0xe0303a,0.4,0.5);for(const e of enemies){if(e.dead||dist2(P,e)>2.4+e.r)continue;const r=pdmg(14,0.15);
      if(!dealE(e,r.v,r.crit,'skill',{stg:r.v*CONFIG.combat.staggerPerDmg*2.5})||e.dead)continue;if(e.type!=='boss')e.stun=Math.max(e.stun,1.2);burst(e.x,1.2,e.z,0xe0303a,8,5,0.35);}hitstop=0.06;shake(0.25);}};}
/* 연하 적안 E 『적월파쇄』 — 방어 자세를 무너뜨리는 강력한 일격 */
function hJeogwol(){faceTarget(5);skillName('적월파쇄');const a=P.ang;P.act={name:'cast',t:0,dur:0.55,cancel:false,events:[{at:0.3,fn(){
  arcTrail(P.x,P.z,a,3.6,40*DEG,0xe0303a,0.5,1.3,0.5);lineFx(P.x,P.z,a,3.6,0.6,0xffd0d0,0.35,0.4);
  for(const e of targetsInArc(P.x,P.z,a,3.6,40*DEG)){const r=pdmg(24,0.1);if(!dealE(e,r.v,r.crit,'skill',Object.assign({},GB,{stg:r.v*CONFIG.combat.staggerPerDmg*3.5}))||e.dead)continue;e.vuln=Math.max(e.vuln||0,4);burst(e.x,1.3,e.z,0xe0303a,14,6,0.4);}
  hitstop=0.1;shake(0.4);}}]};}
/* 매향 은침 Q 『회생침법』 — 체력이 가장 낮은 아군 즉시 회복 + 지속 회복 */
function mHoesaeng(){skillName('회생침법');P.act={name:'cast',t:0,dur:0.4,cancel:false,events:[{at:0.16,fn(){
  let best=null,bv=P.hp/P.maxHp;for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;const v=PARTY[id].hp/PARTY[id].maxHp;if(v<bv){bv=v;best=id;}}
  if(best){const m=PARTY[best];m.hp=Math.min(m.maxHp,m.hp+m.maxHp*0.3);popNum(P.x,2.6,P.z,CHARACTERS[best].name+' 체력 +30%','info');}
  else{P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.2);P.regenT=6;popNum(P.x,2.6,P.z,'체력 +20% · 6초 지속 회복','info');}
  needleRing(P.x,P.z,2.2);burst(P.x,1.5,P.z,0xf8f4f0,14,4,0.4);}}]};}
/* 매향 은침 E 『청맥정화』 — 범위 내 상태 이상 정화 · 침식 완화 · 생기 안정 */
function mCheongmaek(){skillName('청맥정화');P.act={name:'cast',t:0,dur:0.45,cancel:false,events:[{at:0.2,fn(){
  needleRing(P.x,P.z,4.5);for(const pd of puddles)if(Math.hypot(pd.x-P.x,pd.z-P.z)<5.5)pd.t=Math.min(pd.t,0.3);P.poison=0;P.wither=0;P.seal=0;P.burnT=0;
  if(P.char==='yeonwoo')P.baek=Math.max(0,P.baek-10);P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.1);addShield(10);
  for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;PARTY[id].hp=Math.min(PARTY[id].maxHp,PARTY[id].hp+PARTY[id].maxHp*0.1);}
  for(const e of enemies){if(e.dead||dist2(P,e)>4.5+e.r)continue;const r=pdmg(7);if(dealE(e,r.v,r.crit,'skill')&&!e.dead)e.slow=Math.max(e.slow||0,3);}
  popNum(P.x,2.6,P.z,'청맥정화 — 상태 이상 정화 · 파티 체력 +10%','info');}}]};}
/* 매향 대지 Q 『생명의 발아』 — 생명의 씨앗을 심어 뿌리와 덩굴로 피해 · 구속 */
function mBala(){const t=faceTarget(9);skillName('생명의 발아');const cx=t?t.x:P.x+Math.sin(P.ang)*4,cz=t?t.z:P.z+Math.cos(P.ang)*4;P.act={name:'cast',t:0,dur:0.45,cancel:false,events:[{at:0.2,fn(){
  for(let k=0;k<3;k++)later(k*0.3,()=>{ringFx(cx,cz,0.4,3.2,0x5a8a3a,0.5);burst(cx,0.6,cz,0x6fe0b8,14,6,0.4);for(const e of enemies){if(e.dead||Math.hypot(e.x-cx,e.z-cz)>3.2+e.r)continue;const r=pdmg(7);if(!dealE(e,r.v,r.crit,'skill')||e.dead)continue;
    if(e.type!=='boss')e.root=Math.max(e.root,2.2);else e.slow=Math.max(e.slow||0,3);if(k===2&&e.stacks)bloom(e,e.stacks,1);}});}}]};}
/* 매향 대지 E 『생명순환진』 — 지맥을 깨워 생명력 순환 영역 (지속 회복 · 피해 감소 · 침식 완화) */
function mSunhwan(){skillName('생명순환진');P.act={name:'cast',t:0,dur:0.5,cancel:false,events:[{at:0.22,fn(){
  spawnField(P.x,P.z,3.6,12);P.guardBuffT=8;for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;PARTY[id].hp=Math.min(PARTY[id].maxHp,PARTY[id].hp+PARTY[id].maxHp*0.1);}
  ringFx(P.x,P.z,0.6,3.8,0x5a8a3a,0.6);popNum(P.x,2.6,P.z,'생명순환진 — 지속 회복 · 8초간 받는 피해 -25%','info');}}]};}

/* ---------- 연하 · 매향 궁극기 (R) — 형태에 따라 다름 ---------- */
function partyUlt(){if(GUESTS[P.char])return guestUlt();P.invuln=1.6;const md=P.mode;
  if(md==='yeonha'){/* 청안 『월하청우 - 만화철갑진』 — 금속 칼날 비 · 속박 · 보스 큰 스태거 */
    showCut('월하청우 - 만화철갑진');P.act={name:'ult',t:0,dur:1.6,cancel:false,events:[{at:0.3,fn(){ringFx(P.x,P.z,1,10,0x9fd8c8,0.8,0.1,0.9);}},
      ...[0.55,0.8,1.05].map(at=>({at,fn(){for(let i=0;i<10;i++){const a=rand(0,TAU),rr=rand(0,9);const x=P.x+Math.cos(a)*rr,z=P.z+Math.sin(a)*rr;burst(x,2.5,z,0x9fd8c8,4,6,0.3);}
        for(const e of enemies){if(e.dead||dist2(P,e)>10)continue;const r=pdmg(9);if(!dealE(e,r.v,r.crit,'ult',{stg:r.v*CONFIG.combat.staggerPerDmg*3})||e.dead)continue;mark(e,1);if(e.type!=='boss')e.root=Math.max(e.root,2.5);}}})),
      {at:1.3,fn(){addShield(20);for(const e of enemies)if(!e.dead&&e.type==='boss'&&dist2(P,e)<10)bossStun(e,1.2);hitstop=0.15;shake(0.4);banner('만화철갑진 — 적 속박 · 보스 행동 지연 · 방어막',3);}}]};}
  else if(md==='yeonhaR'){/* 적안 『혈염 - 영로멸진』 — 혈선 고속 난도질 · 방어력 감소 누적 · 마무리 폭발 */
    showCut('혈염 - 영로멸진');const cx=P.x,cz=P.z;P.act={name:'ult',t:0,dur:1.7,cancel:false,events:[{at:0.25,fn(){ringFx(cx,cz,1,9,0xe0303a,0.8,0.1,0.9);}},
      ...[0.45,0.65,0.85,1.05,1.25].map((at,k)=>({at,fn(){const ts=enemies.filter(e=>!e.dead&&Math.hypot(e.x-cx,e.z-cz)<9);for(const e of ts){const r=pdmg(7,0.2);
        if(!dealE(e,r.v,r.crit,'ult',{stg:r.v*CONFIG.combat.staggerPerDmg*3})||e.dead)continue;e.vuln=Math.max(e.vuln||0,8);lineFx(e.x-1.2,e.z,rand(0,TAU),2.4,0.3,0xe0303a,0.3,0.25);}}})),
      {at:1.45,fn(){ringFx(cx,cz,1,9,0xffd0d0,0.9,0.1,0.8);for(const e of enemies){if(e.dead||Math.hypot(e.x-cx,e.z-cz)>9)continue;const r=pdmg(20);dealE(e,r.v,r.crit,'ult',GB);}hitstop=0.18;shake(0.5);banner('영로멸진 — 8초간 받는 피해 +30% · 큰 스태거',3);}}]};}
  else if(md==='maehyangE'){/* 대지공명 『대지개화』 — 매화나무와 뿌리: 광역 구속 · 지속 피해 · 파티 회복 · 탁기 완화 */
    showCut('대지개화');P.act={name:'ult',t:0,dur:1.6,cancel:false,events:[{at:0.3,fn(){spawnField(P.x,P.z,4.5,12);ringFx(P.x,P.z,1,10,0x5a8a3a,0.8,0.1,0.9);}},
      ...[0.6,0.95,1.3].map(at=>({at,fn(){for(const e of enemies){if(e.dead||dist2(P,e)>10)continue;const r=pdmg(9);if(!dealE(e,r.v,r.crit,'ult')||e.dead)continue;if(e.type!=='boss')e.root=Math.max(e.root,3);else e.slow=Math.max(e.slow||0,4);}burst(P.x,0.5,P.z,0x6fe0b8,20,9,0.5);}})),
      {at:1.35,fn(){P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.2);for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;PARTY[id].hp=Math.min(PARTY[id].maxHp,PARTY[id].hp+PARTY[id].maxHp*0.2);}
        for(const p of puddles)p.t=Math.min(p.t,0.3);if(P.char==='yeonwoo')P.baek=Math.max(0,P.baek-15);hitstop=0.12;banner('대지개화 — 광역 구속 · 파티 체력 +20% · 장판 정화',3);}}]};}
  else{/* 생기조율 『만화생명』 — 매화 진식: 파티 대폭 회복 · 정화 · 쓰러진 동료 부활 */
  showCut('만화생명');
  P.act={name:'ult',t:0,dur:1.4,cancel:false,events:[{at:0.3,fn(){needleRing(P.x,P.z,6);}},{at:1.0,fn(){let rev=0;
    for(const id of PARTY_ORDER){if(id===P.char)continue;const m=PARTY[id];if(m.hp<=0){m.hp=m.maxHp*0.5;rev++;}else m.hp=Math.min(m.maxHp,m.hp+m.maxHp*0.35);}
    P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.35);addShield(20);for(const p of puddles)p.t=Math.min(p.t,0.3);for(let i=0;i<2;i++){const a=P.ang+i*PI;spawnField(P.x+Math.sin(a)*2.5,P.z+Math.cos(a)*2.5,2.4,12);}
    ringFx(P.x,P.z,1,10,0x6fe0b8,0.9,0.1,0.9);burst(P.x,1.5,P.z,0xf8f4f0,30,7,0.5,1);hitstop=0.15;
    banner('만화생명 — 파티 체력 +35%'+(rev?' · 쓰러진 동료 '+rev+'명 부활':'')+' · 장판 정화',3.5);}}]};}
  return true;}

/* ---------- 파티 HUD ---------- */
function buildPartyHud(){const box=$('party');box.innerHTML=PARTY_ORDER.map((id,i)=>{const C=CHARACTERS[id];
  return `<div class="ps" data-i="${i}" style="--c:#${C.color.toString(16).padStart(6,'0')}"><b>${i+1}</b>${GUESTS[id]?'<em class="gtag">동료</em>':''}<span class="pn">${C.name}<small>${C.role}</small></span><div class="pb"><div></div></div>${id==='yeonha'||id==='maehyang'?'<div class="sb"><div></div></div>':''}<i class="pu"></i>${id==='yeonha'?'<em class="jk">Z</em>':id==='maehyang'?'<em class="jk">X</em>':''}</div>`;}).join('');
  box.querySelectorAll('.ps').forEach(el=>el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();trySwap(+el.dataset.i);}));}
buildPartyHud();
function updatePartyHud(){if(!PARTY)return;const els=$('party').children;PARTY_ORDER.forEach((id,i)=>{const el=els[i],m=id===P.char?{hp:P.hp,maxHp:P.maxHp,ult:P.ult}:PARTY[id];
  setC2x(el,'on',id===P.char);setC2x(el,'ko',m.hp<=0);setC2x(el,'ult',m.ult>=100);setC2x(el,'cd',id!==P.char&&P.cds.swap>0);
  const w=(Math.max(0,m.hp)/m.maxHp*100).toFixed(0)+'%';const bar=el.querySelector('.pb>div');if(bar._w!==w){bar._w=w;bar.style.width=w;}
  if(PARTY.sup[id]!==undefined){const sv=PARTY.sup[id],sw=sv.toFixed(0)+'%',sb=el.querySelector('.sb>div');if(sb._w!==sw){sb._w=sw;sb.style.width=sw;}setC2x(el,'sup',sv>=100);}});}
function setC2x(el,c,on){const k='_'+c;if(el[k]===on)return;el[k]=on;el.classList.toggle(c,on);}
