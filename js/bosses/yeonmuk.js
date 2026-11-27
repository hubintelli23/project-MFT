/* MFT 블루잉크 : 천년청묵 · js/bosses/yeonmuk.js · v1.5
   연묵 — 태초의 수수사 · 세 가지 모습
     1형태 청명도 (생명과 인과의 흐름 · 약점 간파 · 정밀한 검술)
           청명일섬 · 벽옥연참 · 순인교차 · 귀원낙화 / 청명간파(다음 피격 1.5배) / 회생순환(금빛 강체로 회복 — 가드파쇄로 끊기)
     2형태 탁명도 (탁기와 침식 · 흔적과 연결의 소거)
           멸흔참 · 연박검격 · 침야절단 · 귀허종단 / 멸흔소거(방어막 · 강화 효과 제거) / 명허침식(회복을 막는 침식 장판)
     3형태 청명 · 탁명 합일 — 두 검을 함께 쓰며 두 형태의 기술이 섞이고, 『종허무극』(즉사)이 주기적으로
   전투 패턴 · 수치는 설정의 기술 설명을 바탕으로 체험판용으로 만든 것 (data/enemies.js의 BOSSES.yeonmuk) */
'use strict';
const YMD=()=>BOSSES.yeonmuk;
BOSS_INIT.yeonmuk=function(b){b.form='cheong';b.lethT=14;later(1.2,()=>{if(!state.over&&b&&!b.dead)banner('연묵 1형태 청명도 — 「청명간파」에 걸리면 다음 피격이 1.5배 · 금빛 회생순환은 가드파쇄로 끊으세요',5);});};
function ymSetForm(b,f){b.form=f;const u=b.mesh.userData;u.wA.visible=f!=='tak';u.wB.visible=f==='tak';u.wOff.visible=f==='both';
  u.robe.color.setHex(f==='cheong'?0xe8f0ec:f==='tak'?0x1a1420:0x8a8a90);u.robe.emissive.setHex(f==='cheong'?0x1d5a48:f==='tak'?0x2a0a3a:0x2a2a3a);b.baseE=[u.robe.emissive.getHex()];
  u.halo.material.color.setHex(f==='cheong'?0x6fe0b8:f==='tak'?0x8a3ac0:0xffffff);u.flameAura.material.color.setHex(f==='cheong'?0x6fe0b8:f==='tak'?0x5a2a7a:0xe8e8e8);}
const ymCheong=[
  ['slash',3,(b,D)=>bCone(b,{r:4.2,half:60,dmg:D.damage.cheong,fx:0xc8fff0,col:0x1d6a58,name:'청명일섬'})],
  ['combo',2,(b,D)=>bCone(b,{r:3.8,half:55,dmg:D.damage.cheong,fx:0x6fe0b8,col:0x1d6a58,n:2,gap:0.55,lunge:2.2,name:'벽옥연참'})],
  ['cross',1.6,(b,D)=>{bAct(b,'cross',1.3,[[0,()=>{faceP(b);for(const da of[-0.5,0.5])strike({owner:b,kind:'line',x:b.x,z:b.z,ang:b.ang+da,len:8,w:1.2,tell:0.6,dmg:D.damage.cheong,color:0x1d6a58,onFire:o=>lineFx(o.x,o.z,o.ang,o.len,0.5,0xc8fff0,0.4,0.5)});}]]);bossCall('순인교차');}],
  ['rain',1.6,(b,D)=>bRain(b,{n:5,r:1.7,dmg:D.damage.cheong,fx:0x6fe0b8,col:0x1d6a58,name:'귀원낙화'})],
  ['expose',1,(b,D)=>{bAct(b,'expose',1.0,[[0.3,()=>{P.exposed=6;lineFx(b.x,b.z,Math.atan2(P.x-b.x,P.z-b.z),dist2(P,b),0.2,0x6fe0b8,0.4,1);popNum(P.x,3,P.z,'청명간파 — 다음 피격 1.5배','hurt');}]]);bossCall('청명간파');}],
  ['regen',0.8,(b,D)=>{b.armorT=3;bAct(b,'regen',3.2,[[3.0,()=>{if(b.armorT>0){const h=b.maxHp*D.regenHeal;b.hp=Math.min(b.maxHp,b.hp+h);b.barDirty=true;ringFx(b.x,b.z,0.5,5,0x6fe0b8,0.6);popNum(b.x,3.4,b.z,'회생순환 +'+Math.round(h),'info');}}]]);bossCall('회생순환 — 가드파쇄로 끊기');}]];
const ymTak=[
  ['slash',3,(b,D)=>bCone(b,{r:4.2,half:65,dmg:D.damage.tak,type:'heavy',fx:0x8a3ac0,col:0x3a1a4a,name:'멸흔참'})],
  ['combo',2,(b,D)=>bCone(b,{r:3.8,half:55,dmg:D.damage.tak,fx:0x5a2a7a,col:0x3a1a4a,n:2,gap:0.5,lunge:2.5,name:'연박검격'})],
  ['cut',1.6,(b,D)=>bLine(b,{len:12,w:1.8,tell:0.7,dmg:D.damage.tak*1.3,type:'break',charge:true,fx:0x8a3ac0,name:'침야절단 — 가드 불가'})],
  ['nova',1.4,(b,D)=>bNova(b,{r:4.8,dmg:D.damage.tak,type:'unsway',fx:0x2a1a3a,col:0x3a1a4a,ring:true,name:'귀허종단 — 스웨이 불가'})],
  ['erase',1,(b,D)=>{bAct(b,'erase',1.0,[[0.3,()=>{const had=P.shield>0||P.critBuff>0;P.shield=0;P.critBuff=0;P.maeBuff=0;P.guardBuffT=0;burst(P.x,1.4,P.z,0x2a1a3a,16,5,0.4);popNum(P.x,3,P.z,had?'멸흔소거 — 방어막 · 강화 효과 소거':'멸흔소거','hurt');}]]);bossCall('멸흔소거');}],
  ['erode',1.2,(b,D)=>{bAct(b,'erode',1.0,[[0.3,()=>{for(let i=0;i<3;i++){const x=clamp(P.x+(i?rand(-4,4):0),-12,12),z=clamp(P.z+(i?rand(-4,4):0),-12,12);const m=new T.Mesh(decalGeo,new T.MeshBasicMaterial({map:puddleTex,color:0x2a1a3a,transparent:true,depthWrite:false,opacity:0.9}));m.rotation.x=-PI/2;m.position.set(x,0.06,z);m.scale.setScalar(4.6);scene.add(m);puddles.push({x,z,r:2.2,t:9,m,kind:'swamp',dps:D.erodeDps});}}]]);bossCall('명허침식 — 침식 장판');}]];
function ymLethal(b){const D=YMD();b.lethT=D.lethalInterval;b.armorT=3;showCut('종허무극');bAct(b,'leth',3.6,[[0.4,()=>{strike({owner:b,kind:'circle',x:b.x,z:b.z,r:9.5,tell:2.8,dmg:9999,type:'lethal',onFire:o=>{ringFx(o.x,o.z,1,10.5,0x2a1a3a,0.8,0.2,1);burst(o.x,2.5,o.z,0x141414,44,11,0.6,1.2);shake(0.8);}});}]]);
  banner('즉사기 『종허무극』 — 범위 밖으로 피하거나 회피 · 교대 · 궁극기의 무적으로!',3.5,'big');}
BOSS_AI.yeonmuk=function(b,dt){const D=YMD();
  if(bossCommon(b,dt))return;
  if(!b.action&&b.form==='cheong'&&b.hp<=b.maxHp*D.phase2At){bPhase(b,'2형태 — 탁명도',0x8a3ac0,'탁명도 — 멸흔소거로 방어막이 지워지고, 명허침식 장판은 지속 피해');ymSetForm(b,'tak');return;}
  if(!b.action&&b.form==='tak'&&b.hp<=b.maxHp*D.phase3At){b.p3=true;b.invulnT=1.4;cancelStrikes(b);showCut('3형태 — 청명 · 탁명 합일');ymSetForm(b,'both');b.lethT=8;banner('3형태 — 두 검을 함께! 『종허무극』(즉사)이 주기적으로 펼쳐집니다',3.5);return;}
  if(b.form==='both'&&!b.action){b.lethT-=dt;if(b.lethT<=0){ymLethal(b);return;}}
  if(b.action){runBossAction(b,dt);return;}
  const d=bossWalk(b,dt,b.form==='both'?D.walkSpeedP2:D.walkSpeed,6,3);
  b.cd-=dt*(b.form==='both'?1.3:1);if(b.cd<=0&&!P.dead){const opts=b.form==='cheong'?ymCheong:b.form==='tak'?ymTak:ymCheong.slice(0,4).concat(ymTak.slice(0,4));
    const pick=pickWeighted(b,opts.map(o=>[o[0]+(opts.indexOf(o)),o[1]]));opts[+pick.replace(/^\D+/,'')][2](b,D);}};
BOSS_ANIM.yeonmuk=function(b,dt){animHumanBoss(b,dt);const u=b.mesh.userData;u.halo.rotation.z+=dt*(b.form==='both'?4:1.2);u.flameAura.material.opacity=0.08+0.04*Math.sin(state.time*5)+(b.form==='both'?0.08:0);};
BOSS_STATE.yeonmuk=b=>(P.exposed>0?'청명간파 — 다음 피격 1.5배 · ':'')+(b.form==='cheong'?'1형태 · 청명도':b.form==='tak'?'2형태 · 탁명도':'3형태 · 청명 · 탁명 합일 — 종허무극 '+Math.max(0,b.lethT).toFixed(0)+'초');
BOSS_DEFEAT.yeonmuk=function(b){P.exposed=0;};
