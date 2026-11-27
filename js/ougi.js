/* MFT 블루잉크 : 천년청묵 · js/ougi.js · v1.5
   개인 오의(G) · 궁극 오의(T) — 설정 문서 「능력 명칭표」 · 「전투 능력 시스템」의 오의 / 궁극 오의.
   오의 게이지(캐릭터별 0~200): 적에게 피해를 주거나 패링 · 스웨이 · 무력화로 찹니다.
     오의 = 100 소모 · 궁극 오의 = 200(가득) 소모 · 궁극 오의는 4단계가 차례로 펼쳐집니다.
   연하 · 매향은 설정에 궁극 오의가 없어 오의만 있습니다(형태별로 다른 오의).
   seq의 효과 형식은 data/guests.js 설명과 같습니다 (t:'nova' · 'beam' · 'dash' · 'rain' · 'buff' · 'mark' · 'fn') */
'use strict';
const OUGI_COST=100,ULTOUGI_COST=200;
/* ---------- 연우 · 연하 · 매향 — 형태별 오의 ---------- */
const OUGI={
  brush:{name:'만상묵경',col:0x3fae8c,seq:[   // 전장을 수묵화로 — 움직임 제한 · 지속 수묵 공격 · 아군 보호 · 마지막 수렴
    {t:'nova',r:7.5,dmg:8,root:3,slow:4,mark:2,col:0x141414},{t:'buff',shield:25,party:5},{t:'nova',r:7.5,dmg:10,mark:1,col:0x3fae8c},{t:'nova',r:8,dmg:42,gb:true,bloomAll:true,col:0x141414}]},
  sword:{name:'일필멸진',col:0xe8fff4,seq:[   // 고속 발도 → 검흔이 차례로 발현 → 일제히 수렴
    {t:'dash',len:8,n:1,dmg:22,gb:true,col:0xe8fff4},{t:'nova',r:5,dmg:12,col:0x6fe0b8},{t:'nova',r:5,dmg:12,col:0x6fe0b8},{t:'nova',r:6,dmg:48,gb:true,bloomAll:true,col:0xe8fff4}]},
  yeonha:{name:'청명관측 : 만상쇄계',col:0x9fd8c8,seq:[   // 시간이 느려지는 관측 → 금속 판 정지 → 일제 사출 → 청옥빛 결계
    {t:'fn',fn(){state.slowT=1.4;ringFx(P.x,P.z,1,10,0x4a8fe0,0.8,0.1,0.9);}},{t:'nova',r:8,dmg:12,root:3,stun:1.5,col:0x9fd8c8},{t:'rain',n:9,r:2,dmg:11,col:0x9fd8c8},{t:'buff',shield:30,party:10,col:0x4a8fe0}]},
  yeonhaR:{name:'적안개맥 : 혈월단죄',col:0xe0303a,seq:[  // 요혈 시각화 → 다방향 고속 참격 → 스태거 비례 붉은 초승달 마무리
    {t:'mark',vuln:8,col:0xe0303a},{t:'dash',len:5,n:3,dmg:14,col:0xe0303a},{t:'dash',len:5,n:2,dmg:14,col:0xffd0d0},
    {t:'fn',fn(){const t=autoTarget(8);if(!t)return;const ratio=t.stgMax?1-t.stg/t.stgMax:0.5;const r=pdmg(40+60*ratio);dealE(t,r.v,r.crit,'ult',Object.assign({},GB,{stg:r.v*CONFIG.combat.staggerPerDmg*3}));
      arcTrail(P.x,P.z,P.ang,4,60*DEG,0xe0303a,1.5,1.4,0.6);popNum(t.x,3.2,t.z,'혈월단죄 — 스태거 비례 '+Math.round(ratio*100)+'%','info');}}]},
  maehyang:{name:'생사전환',col:0x6fe0b8,seq:[   // 생명력 흐름 안정화 · 침식/지속 피해 제거 · 적 생기 교란 · 위험한 아군 보호
    {t:'buff',party:30,cleanse:true,inv:1.5,col:0xf4c4d2},{t:'fn',fn(){P.deathWard=10;popNum(P.x,3,P.z,'생사전환 — 10초간 치명상을 한 번 버팀','info');}},{t:'nova',r:6.5,dmg:12,slow:4,col:0x6fe0b8}]},
  maehyangE:{name:'윤회개화',col:0x5a8a3a,seq:[   // 지맥 연결 · 정화 · 회복 · 보호 · 역류하는 생명력으로 적 행동 제한
    {t:'nova',r:7,dmg:12,root:3,col:0x5a8a3a},{t:'buff',party:25,cleanse:true,shield:15,col:0x6fe0b8},{t:'fn',fn(){for(let i=0;i<3;i++){const a=P.ang+i*TAU/3;spawnField(P.x+Math.sin(a)*3,P.z+Math.cos(a)*3,2.4,12);}}},{t:'nova',r:7.5,dmg:26,col:0xf4c4d2}]},
};
const ULTOUGI={
  yeonwoo:{name:'오룡천명 : 만화귀일',stages:['오룡현검','사경순환','오룡천명','만화귀일'],col:0x6fe0b8,seq:[
    {t:'fn',fn(){addShield(25);for(let i=0;i<5;i++){const a=i/5*TAU;burst(P.x+Math.cos(a)*2.2,2.2,P.z+Math.sin(a)*2.2,0x6fe0b8,10,4,0.5);}ringFx(P.x,P.z,0.6,2.6,0x6fe0b8,0.8,0.2,0.9);}},   // 다섯 자루의 검 전개
    {t:'nova',r:7,dmg:16,mark:2,col:0xe8fff4,heal:0},   // 지생 · 단사 · 영원 · 귀공의 흐름 조율
    {t:'nova',r:8,dmg:18,root:3,stun:1.8,col:0x6fe0b8,purify:true},   // 검진 형성 · 탁기 정화 · 에너지 흐름 제어
    {t:'nova',r:9,dmg:110,gb:true,pierce:true,bloomAll:true,col:0xffffff,purify:true}]},   // 다섯 자루를 하나로 — 거대한 일격
};
function ougiOf(){if(GUESTS[P.char])return{name:GUESTS[P.char].ougi,col:GUESTS[P.char].color,seq:guestOugiSeq(P.char)};return OUGI[P.mode]||null;}
function ultOugiOf(){if(GUESTS[P.char]){const G=GUESTS[P.char];return G.ultOugi?{name:G.ultOugi,stages:G.ultStages,col:G.color,seq:guestUltOugiSeq(P.char)}:null;}return ULTOUGI[P.char]||null;}
/* 해금 동료 — Q/E 효과를 키운 오의 · 4단계 궁극 오의 */
function scaleSpec(o,m){const c=Object.assign({},o);if(c.dmg)c.dmg=Math.round(c.dmg*m);if(c.shield)c.shield=Math.round(c.shield*m);if(c.party)c.party=Math.round(c.party*m);if(c.r)c.r=Math.min(9,c.r*1.2);if(c.len)c.len=Math.min(16,c.len*1.2);return c;}
function guestOugiSeq(id){const G=GUESTS[id];return[scaleSpec(G.q,1.6),scaleSpec(G.e,1.6),{t:'nova',r:6.5,dmg:40,gb:true,col:G.color}];}
function guestUltOugiSeq(id){const G=GUESTS[id];return[{t:'buff',shield:30,inv:1.2,col:G.col2},scaleSpec(G.q,2),scaleSpec(G.e,2),{t:'nova',r:8.5,dmg:95,gb:true,pierce:true,bloomAll:true,col:G.color}];}
/* ---------- 실행 ---------- */
function ougiReady(k){const need=k===1?OUGI_COST:ULTOUGI_COST;return (P.ougi||0)>=need&&!!(k===1?ougiOf():ultOugiOf());}
function ougiWhyNot(k){const o=k===1?ougiOf():ultOugiOf();if(!o)return CHARACTERS[P.char].name+'은(는) 궁극 오의가 없습니다 (설정)';return (k===1?'오의':'궁극 오의')+' 게이지 '+Math.floor(P.ougi||0)+'/'+(k===1?OUGI_COST:ULTOUGI_COST);}
function ougiRun(o,i,col){if(o.t==='fn'){o.fn();return;}gRun(o,{color:col,col2:col});if(o.purify)for(let j=0;j<8;j++){const a=rand(0,TAU),rr=rand(0,o.r||6);purify(P.x+Math.cos(a)*rr,P.z+Math.sin(a)*rr,2);}}
function doOugi(k){if(!ougiReady(k)){popNum(P.x,2.6,P.z,ougiWhyNot(k),'info');return false;}const O=k===1?ougiOf():ultOugiOf();
  P.ougi-=k===1?OUGI_COST:ULTOUGI_COST;P.act=null;P.queue=null;P.guarding=false;stats.ougi=(stats.ougi||0)+1;
  const step=k===1?0.42:0.85,dur=0.4+O.seq.length*step+0.3;P.invuln=Math.max(P.invuln,dur);showCut((k===1?'오의 — ':'궁극 오의 — ')+O.name);
  P.act={name:'ult',t:0,dur,cancel:false,events:O.seq.map((o,i)=>({at:0.35+i*step,fn(){if(O.stages){skillName((i+1)+'단계 · '+O.stages[i]);showCut((i+1)+'단계 — '+O.stages[i]);}ougiRun(o,i,O.col);
    if(i===O.seq.length-1){hitstop=k===1?0.18:0.3;shake(k===1?0.5:0.9);burst(P.x,2,P.z,O.col,k===1?24:44,9,0.6,1);}}}))};
  if(k===2)banner('궁극 오의 『'+O.name+'』',3,'big');return true;}
function ougiGain(v){P.ougi=Math.min(200,(P.ougi||0)+v);}
