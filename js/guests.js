/* MFT 블루잉크 : 천년청묵 · js/guests.js · v1.5
   해금 동료(4번 슬롯) — data/guests.js의 내용으로 기본 공격 · 강공격 · 점프 공격 · Q/E · 궁극기를 만들어 등록.
   해금 기록은 브라우저에 저장(blueink-unlock), 고른 동료는 blueink-guest. */
'use strict';
/* ---------- 해금 · 편성 저장 ---------- */
function guestUnlocked(){try{return JSON.parse(localStorage.getItem('blueink-unlock')||'[]');}catch(_){return[];}}
function guestSaveUnlocked(a){try{localStorage.setItem('blueink-unlock',JSON.stringify(a));}catch(_){}}
function guestIsUnlocked(id){return guestUnlocked().includes(id);}
function guestUnlock(id,silent){const a=guestUnlocked();if(a.includes(id)||!GUESTS[id])return false;a.push(id);guestSaveUnlocked(a);
  if(!silent)later(1.2,()=>banner('동료 해금 — '+GUESTS[id].name+' ('+GUESTS[id].role+') · 타이틀 「동료 편성」에서 4번 슬롯에 넣을 수 있습니다',5,'big'));return true;}
function guestUnlockAll(){guestSaveUnlocked(Object.keys(GUESTS));}
function guestResetUnlock(){guestSaveUnlocked([]);guestSetSelected('');}
function guestSelected(){try{const g=localStorage.getItem('blueink-guest')||'';return GUESTS[g]&&guestIsUnlocked(g)?g:'';}catch(_){return'';}}
function guestSetSelected(g){try{localStorage.setItem('blueink-guest',g||'');}catch(_){}}
function guestOfBoss(bossId){return Object.keys(GUESTS).find(k=>GUESTS[k].boss===bossId);}

/* ---------- 기본 공격 틀 ---------- */
const GUEST_STYLE={
  sword:[{dur:0.32,hit:0.11,range:3.0,half:58,dmg:10,lunge:0.7,swing:[1.2,-1.2]},{dur:0.34,hit:0.12,range:3.0,half:62,dmg:11,lunge:0.7,swing:[-1.4,1.4]},
    {dur:0.42,hit:0.16,range:3.1,half:50,dmg:13,lunge:0.8,launch:true,vert:true},{dur:0.6,hit:0.26,range:3.5,half:75,dmg:18,lunge:0.9,kb:4,gb:true,cross:true}],
  heavy:[{dur:0.46,hit:0.2,range:3.6,half:75,dmg:14,lunge:0.5,swing:[1.4,-1.4]},{dur:0.48,hit:0.2,range:3.6,half:80,dmg:15,lunge:0.5,swing:[-1.5,1.5]},
    {dur:0.56,hit:0.24,range:3.8,half:60,dmg:17,lunge:0.6,vert:true},{dur:0.8,hit:0.36,range:4.2,half:180,dmg:24,lunge:0.3,kb:5,gb:true,spin:true}],
  spear:[{dur:0.32,hit:0.12,range:4.6,half:28,dmg:10,lunge:0.9,vert:true},{dur:0.34,hit:0.12,range:4.6,half:30,dmg:11,lunge:0.9,vert:true},
    {dur:0.44,hit:0.16,range:4.0,half:90,dmg:12,lunge:0.4,swing:[1.5,-1.5]},{dur:0.62,hit:0.26,range:5.4,half:26,dmg:19,lunge:1.4,gb:true,kb:3,vert:true}],
  ring:[{dur:0.34,hit:0.12,range:3.4,half:90,dmg:9,lunge:0.5,mark:1,swing:[1.4,-1.4]},{dur:0.36,hit:0.13,range:3.4,half:95,dmg:10,lunge:0.5,mark:1,swing:[-1.4,1.4]},
    {dur:0.46,hit:0.18,range:3.6,half:180,dmg:11,lunge:0.3,mark:1,spin:true},{dur:0.62,hit:0.26,range:4.0,half:120,dmg:16,lunge:0.6,bloomAll:1,gb:true,kb:3}],
  proj:[{dur:0.34,hit:0.12,dmg:7,mark:1,proj:{n:1,speed:22,range:9}},{dur:0.34,hit:0.12,dmg:7,mark:1,proj:{n:1,speed:22,range:9}},
    {dur:0.4,hit:0.14,dmg:7,mark:1,proj:{n:3,spread:18,speed:22,range:9}},{dur:0.56,hit:0.22,dmg:8,bloom:1,proj:{n:5,spread:46,speed:20,range:8.5}}],
};
const GUEST_STRONG={sword:{dur:0.62,hit:0.3,range:3.4,half:45,dmg:22,lunge:1.0,bloomAll:1.2,vert:true},heavy:{dur:0.78,hit:0.38,range:4.2,half:65,dmg:28,lunge:0.4,kb:5,vert:true},
  spear:{dur:0.62,hit:0.3,range:6.2,half:18,dmg:22,lunge:1.4,vert:true},ring:{dur:0.62,hit:0.3,range:4.4,half:180,dmg:18,bloomAll:1,spin:true},proj:{dur:0.6,hit:0.3,range:3.6,half:180,dmg:14,bloom:1,vert:true}};
function registerGuests(){for(const id in GUESTS){const G=GUESTS[id],B=CHARACTERS[G.boss]||{};
  CHARACTERS[id]={name:G.name,hp:G.hp,speedMul:G.speedMul,color:G.color,role:G.role};
  DEF[id]=GUEST_STYLE[G.style].map((d,i)=>{const o=Object.assign({},d,{n:G.names.a[i]});if(o.proj)o.proj=Object.assign({},o.proj,{color:i===3?G.col2:G.color});return o;});
  STRONG[id]=Object.assign({n:G.names.str,strong:true,gb:true},GUEST_STRONG[G.style]);
  AIR[id]=G.style==='proj'?{n:G.names.air,dur:0.4,hit:0.12,dmg:7,mark:1,air:true,proj:{n:3,spread:30,speed:20,range:8,color:G.color}}:{n:G.names.air,dur:0.44,hit:0.12,hits:[0.12,0.26],range:3.1,half:65,dmg:9,lunge:0.4,air:true,launch:true,swing:[1.3,-1.3]};
  HIT_COL[id]=[G.color,G.col2];PLUNGE_NAME[id]=G.names.plunge;COUNTER_NAME[id]=G.name+' 패링 — 슈아 반격';
  CD[id+'_1']=G.cd[0];CD[id+'_2']=G.cd[1];SKILL_COST[id+'_1']=G.cost[0];SKILL_COST[id+'_2']=G.cost[1];
  SKL[id]=[G.names.q.replace(' ','<br>'),G.names.e.replace(' ','<br>')];ULTL[id]=G.names.ult.split(' : ')[0].replace(/(.{2})(.+)/,'$1<br>$2');BADGE[id]=G.role.split(' · ')[0];}}
registerGuests();

/* ---------- 기술 효과 ---------- */
function gEff(e,o,G){if(e.dead)return;if(o.mark)mark(e,o.mark);if(o.slow)e.slow=Math.max(e.slow||0,o.slow);if(o.vuln){e.vuln=Math.max(e.vuln||0,o.vuln);}
  if(o.bloomAll&&e.stacks)bloom(e,e.stacks,1.3);
  if(e.type==='boss'){if(o.stun&&!e.barrier&&!(e.armorT>0)){e.action=null;cancelStrikes(e);e.stun=Math.max(e.stun,o.stun*0.6);}}
  else{if(o.stun)e.stun=Math.max(e.stun,o.stun);if(o.root)e.root=Math.max(e.root,o.root);if(o.kb){const a=Math.atan2(e.x-P.x,e.z-P.z);e.kx=Math.sin(a)*o.kb*2;e.kz=Math.cos(a)*o.kb*2;}
    if(o.pull)e.pull={x:P.x+Math.sin(P.ang)*1.5,z:P.z+Math.cos(P.ang)*1.5,t:0.35};}}
function gHit(e,o,G){const r=pdmg(o.dmg||0);if(!o.dmg){gEff(e,o,G);return;}if(dealE(e,r.v,r.crit,'skill',o.pierce?{gb:true,pierce:true}:o.gb?GB:null)&&!e.dead){gEff(e,o,G);burst(e.x,1.2,e.z,o.col||G.color,5,4,0.3,0.35);}}
function gRun(o,G){const col=o.col||G.color;
  if(o.t==='nova'){ringFx(P.x,P.z,0.5,o.r,col,0.6);burst(P.x,1.4,P.z,col,22,7,0.45);for(const e of enemies){if(e.dead||dist2(P,e)>o.r+e.r)continue;gHit(e,o,G);}shake(0.25);hitstop=Math.max(hitstop,0.06);if(o.yr)addYr(o.yr);}
  else if(o.t==='beam'){const t=faceTarget(o.len);lineFx(P.x,P.z,P.ang,o.len,o.w,col,0.45,0.6);for(const e of enemies){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,f=dx*Math.sin(P.ang)+dz*Math.cos(P.ang),s=Math.abs(dx*Math.cos(P.ang)-dz*Math.sin(P.ang));if(f>-0.5&&f<o.len+e.r&&s<o.w/2+e.r)gHit(e,o,G);}shake(0.25);}
  else if(o.t==='dash'){faceTarget(o.len);const a=P.ang,L=o.len,sx=P.x,sz=P.z;P.iframe=Math.max(P.iframe,0.3);P.x=clamp(P.x+Math.sin(a)*L,-14,14);P.z=clamp(P.z+Math.cos(a)*L,-14,14);lineFx(sx,sz,a,L,1.6,col,0.45,0.6);
    for(let i=0;i<(o.n||1);i++)for(const e of enemies){if(e.dead)continue;const dx=e.x-sx,dz=e.z-sz,f=dx*Math.sin(a)+dz*Math.cos(a),s=Math.abs(dx*Math.cos(a)-dz*Math.sin(a));if(f>-0.5&&f<L+1.5&&s<1.6+e.r)gHit(e,o,G);}shake(0.3);}
  else if(o.t==='rain'){const t=autoTarget(10),cx=t?t.x:P.x+Math.sin(P.ang)*4,cz=t?t.z:P.z+Math.cos(P.ang)*4;for(let i=0;i<o.n;i++){const x=cx+(i?rand(-3,3):0),z=cz+(i?rand(-3,3):0);
    later(0.12*i,()=>{ringFx(x,z,0.4,o.r,col,0.5);burst(x,1.2,z,col,10,5,0.4);for(const e of enemies){if(e.dead||Math.hypot(e.x-x,e.z-z)>o.r+e.r)continue;gHit(e,o,G);}});}}
  else if(o.t==='mark'){const t=faceTarget(12);if(!t||t.dead){popNum(P.x,2.4,P.z,'대상 없음','info');return;}lineFx(P.x,P.z,Math.atan2(t.x-P.x,t.z-P.z),dist2(P,t),0.25,col,0.4,1.2);
    t.vuln=Math.max(t.vuln||0,o.vuln||0);if(o.stacks)mark(t,o.stacks);if(o.root&&t.type!=='boss')t.root=Math.max(t.root,o.root);if(o.crit)P.critBuff=Math.max(P.critBuff||0,o.crit);burst(t.x,2,t.z,col,14,5,0.4);popNum(t.x,2.8,t.z,'약점 노출 · 받는 피해 +30%','info');}
  else if(o.t==='buff'){if(o.shield)addShield(o.shield);if(o.heal)P.hp=Math.min(P.maxHp,P.hp+P.maxHp*o.heal/100);if(o.inv)P.invuln=Math.max(P.invuln,o.inv);if(o.crit)P.critBuff=Math.max(P.critBuff||0,o.crit);
    if(o.party){P.hp=Math.min(P.maxHp,P.hp+P.maxHp*o.party/100);for(const id of PARTY_ORDER){if(id===P.char||PARTY[id].hp<=0)continue;PARTY[id].hp=Math.min(PARTY[id].maxHp,PARTY[id].hp+PARTY[id].maxHp*o.party/100);}}
    if(o.cleanse){for(const p of puddles)p.t=Math.min(p.t,0.3);P.poison=0;P.wither=0;P.seal=0;}
    ringFx(P.x,P.z,0.5,2.6,o.col||G.color,0.6);burst(P.x,1.4,P.z,o.col||G.color,16,5,0.4);popNum(P.x,2.8,P.z,[o.shield?'방어막 +'+o.shield:'',o.party?'파티 회복 '+o.party+'%':'',o.heal?'회복 '+o.heal+'%':'',o.inv?'무적':'',o.crit?'치명 강화':'',o.cleanse?'정화':''].filter(Boolean).join(' · '),'info');}}
function guestSkill(k){const id=P.char,G=GUESTS[id],sid=id+'_'+k;const o=k===1?G.q:G.e;
  skillName(k===1?G.names.q:G.names.e);P.act={name:'cast',t:0,dur:0.45,cancel:false,events:[{at:0.18,fn(){gRun(o,G);}}]};}
function guestUlt(){const G=GUESTS[P.char];showCut(G.names.ult);P.invuln=1.6;const U=G.ult;
  P.act={name:'ult',t:0,dur:0.6+U.seq.length*0.55,cancel:false,events:U.seq.map((o,i)=>({at:0.35+i*0.55,fn(){gRun(o,G);if(i===U.seq.length-1){if(U.shield)addShield(U.shield);hitstop=0.18;shake(0.5);}}}))};return true;}
function guestTagIn(id){const G=GUESTS[id];skillName('교대 · '+G.names.a[0]);for(const e of enemies){if(e.dead||dist2(P,e)>3.6+e.r)continue;const r=pdmg(10);if(dealE(e,r.v,r.crit,'tag')&&!e.dead&&G.style==='ring')mark(e,1);}}
/* 4번 슬롯용 모델: 보스 아바타를 사람 크기로 */
function guestMesh(id){const G=GUESTS[id];const g=AVATARS[G.boss]();g.scale.setScalar(1.05);const u=g.userData;
  for(const k of['stars','armorM','stanceM','barrierM','veil','ruleM','bubble'])if(u[k]){u[k].visible=false;}if(u.flameAura)u.flameAura.material.opacity=0.05;return g;}
