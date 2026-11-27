/* MFT 블루잉크 : 천년청묵 · data/guests.js · v1.5
   해금 동료(4번 슬롯) — 5대 가문 가주 5 · 심원회 5.
   보스를 처치하면 해금되고(스토리 · 보스 선택 모두), 마스터 모드의 「동료 전부 해금」으로도 해금됩니다.
   타이틀 화면 「동료 편성」에서 한 명을 골라 4번 슬롯(키 4)에 넣습니다.
   기술 이름 = 설정 문서 「Project MFT 능력 명칭표」 · 「전투 능력 시스템」 (가주 · 파편 보유자 열)

   style = 기본 공격 형태: sword(검) · heavy(대검 · 느리고 강함) · spear(창 · 길고 좁음) · ring(환륜 · 넓은 회전) · proj(투사체)
   names.a = 1~4타 · str = 강공격 · air = 점프 공격 · plunge = 점프 강공격 · q/e = 액티브 1/2 · ult = 궁극기
   q / e / ult = 기술 효과 {t:종류, …}
     t:'beam' 전방 직선(len 길이 · w 폭) · t:'nova' 주변 원형(r 반경) · t:'dash' 돌진 베기(len · n 타수)
     t:'rain' 대상 주변 낙하(n 개수 · r 반경) · t:'buff' 자기 강화(shield 방어막 · heal 회복% · crit 치명 강화(초) · inv 무적(초) · party 파티 회복%)
     t:'mark' 가장 가까운 적 하나에 표식(vuln 받는 피해 +30% 시간 · stacks 낙인)
     공통: dmg 피해 · stun 기절(초) · slow 둔화(초) · root 속박(초) · kb 넉백 · pull 끌어당김 · gb 가드파쇄 · mark 낙인 · vuln 약점 노출(초) · col 색
     ult는 위 효과 여러 개를 순서대로: {seq:[…], shield:방어막}
   cd = Q · E 쿨타임(초) · cost = Q · E 영로 소모 */
'use strict';
const GUESTS={
  g_cheongryu:{ boss:'cheongryu', group:'청매 가문', name:'청류', role:'청매 가주 · 수류 반격', hp:105, speedMul:1.0, color:0x6cc7ff, col2:0x1f5a80,
    style:'sword', names:{a:['청풍시호','유영회선','매화연점','청룡관통'],str:'묵향방출',air:'낙화사쇄',plunge:'천룡지강',q:'청옥 정화쇄',e:'청룡 인장 폭파',ult:'청룡승천진'},
    q:{t:'beam',len:10,w:1.6,dmg:16,slow:3,col:0x6cc7ff}, e:{t:'nova',r:4.2,dmg:14,kb:5,col:0x6cc7ff},
    ult:{seq:[{t:'nova',r:5,dmg:18,col:0x6cc7ff},{t:'beam',len:14,w:3,dmg:34,gb:true,stun:1.5,col:0xe8f8ff}],shield:15}, cd:[8,9], cost:[15,20] },
  g_baekjin:{ boss:'baekjin', group:'백련 가문', name:'백진', role:'백련 가주 · 수호 기사', hp:130, speedMul:0.92, color:0xe8edf2, col2:0xf2d36b,
    style:'heavy', names:{a:['백호중참','백련역섬','호아압진','백호쇄악'],str:'중갑파진',air:'백련낙참',plunge:'천호강림',q:'백련수호진',e:'백호진격',ult:'백호현신 : 백련쇄신'},
    q:{t:'buff',shield:35,party:10,inv:0.6}, e:{t:'dash',len:7,n:1,dmg:20,gb:true,kb:4,col:0xf2d36b},
    ult:{seq:[{t:'dash',len:8,n:1,dmg:26,gb:true,col:0xf2d36b},{t:'nova',r:5.5,dmg:30,gb:true,stun:1.6,col:0xe8edf2}],shield:30}, cd:[12,8], cost:[20,15] },
  g_zayeong:{ boss:'zayeong', group:'운자 가문', name:'자영', role:'운자 가주 · 환경 화염', hp:95, speedMul:1.04, color:0xb070ff, col2:0xe8c8f0,
    style:'proj', names:{a:['자염탄','환영연섬','경화반영','주작염무'],str:'환경폭염',air:'자영낙화',plunge:'주작천강',q:'주작거울의 룬',e:'역영전환',ult:'주작현신 : 환염천무'},
    q:{t:'rain',n:4,r:1.9,dmg:13,mark:1,col:0xb070ff}, e:{t:'nova',r:5,dmg:10,slow:4,vuln:5,col:0xc8a0ff},
    ult:{seq:[{t:'rain',n:8,r:2.2,dmg:16,col:0xb070ff},{t:'nova',r:6,dmg:22,gb:true,col:0xe8c8f0}],shield:10}, cd:[8,10], cost:[15,20] },
  g_igyeom:{ boss:'igyeom', group:'은리 가문', name:'이겸', role:'은리 가주 · 율법 심판', hp:115, speedMul:0.95, color:0xf0e08a, col2:0x8a9098,
    style:'heavy', names:{a:['율법참격','정영선혈','단죄연격','천율판결'],str:'율법파쇄',air:'청명낙검',plunge:'천율강림',q:'단죄의 룬',e:'율법집행',ult:'천율심판 : 만상단죄'},
    q:{t:'mark',vuln:8,stacks:2,root:2,col:0xf0e08a}, e:{t:'beam',len:11,w:2,dmg:22,gb:true,col:0xfff4a0},
    ult:{seq:[{t:'nova',r:6.5,dmg:20,stun:2.2,col:0xf0e08a},{t:'rain',n:6,r:1.8,dmg:18,col:0xfff4a0}],shield:15}, cd:[9,9], cost:[15,20] },
  g_sahyeon:{ boss:'sahyeon', group:'사미 가문', name:'사현', role:'사미 가주 · 현무 수호', hp:130, speedMul:0.92, color:0xf2a0b0, col2:0x3a2a30,
    style:'heavy', names:{a:['묵갑중격','현무연타','묵영압진','현갑쇄천'],str:'묵천방벽',air:'현무낙격',plunge:'묵갑천추',q:'현갑수호',e:'묵영반격',ult:'현무강림 : 묵천수벽'},
    q:{t:'buff',shield:40,party:8}, e:{t:'nova',r:4,dmg:18,kb:6,gb:true,col:0x7a1a24},
    ult:{seq:[{t:'buff',shield:50,party:15,inv:1.0},{t:'nova',r:5.5,dmg:26,stun:1.5,col:0x3a2a30}],shield:0}, cd:[11,8], cost:[20,15] },
  g_yunjae:{ boss:'yunjae', group:'심원회', name:'윤재', role:'3번 파편 · 에테르의 지배', hp:100, speedMul:1.02, color:0x6fd0f0, col2:0x2a5a78,
    style:'spear', names:{a:['유도창격','연류관통','회류진격','천류낙창'],str:'에테르 압축파',air:'유성관창',plunge:'천류붕락',q:'에테르 유도진',e:'흐름 차단',ult:'천류지배 : 에테르 폭풍'},
    q:{t:'nova',r:5.5,dmg:10,pull:true,col:0x6fd0f0,yr:15}, e:{t:'beam',len:12,w:1.6,dmg:18,stun:1.4,col:0x9fe8ff},
    ult:{seq:[{t:'nova',r:6,dmg:14,pull:true,col:0x6fd0f0},{t:'rain',n:7,r:2,dmg:18,col:0x9fe8ff}],shield:10}, cd:[8,9], cost:[10,20] },
  g_seolryeong:{ boss:'seolryeong', group:'심원회', name:'설령', role:'4번 파편 · 정화와 균형', hp:100, speedMul:1.0, color:0x7fd8c8, col2:0xe8f2f2,
    style:'sword', names:{a:['청정일섬','탁기절단','균형회전','정명천검'],str:'정화파쇄',air:'청정낙검',plunge:'균형천락',q:'탁기 정화진',e:'균형 붕괴',ult:'정화천명 : 만상청정'},
    q:{t:'buff',party:20,cleanse:true,col:0x7fd8c8}, e:{t:'nova',r:4.5,dmg:14,vuln:6,gb:true,col:0xbfffee},
    ult:{seq:[{t:'buff',party:30,cleanse:true},{t:'nova',r:6.5,dmg:28,col:0x7fd8c8}],shield:20}, cd:[12,9], cost:[20,15] },
  g_muha:{ boss:'muha', group:'심원회', name:'무하', role:'5번 파편 · 기억과 기록', hp:90, speedMul:1.02, color:0xd8c8a0, col2:0x6a5a40,
    style:'proj', names:{a:['묵흔탄','기록연사','흔적추적','기억낙인'],str:'기록 재현',air:'묵서낙화',plunge:'천록현현',q:'기억 판독',e:'기록 투영',ult:'만고기록 : 천년의 서고'},
    q:{t:'mark',vuln:10,stacks:1,crit:6,col:0xd8c8a0}, e:{t:'rain',n:5,r:1.7,dmg:14,col:0xffe8b0},
    ult:{seq:[{t:'rain',n:10,r:2,dmg:16,col:0xd8c8a0},{t:'buff',crit:8}],shield:10}, cd:[10,8], cost:[15,15] },
  g_yeonhwi:{ boss:'yeonhwi', group:'심원회', name:'연휘', role:'6번 파편 · 인과의 흐름', hp:100, speedMul:1.03, color:0xa08ae0, col2:0xe8c86a,
    style:'ring', names:{a:['인연일격','연결참격','순인회전','귀결낙인'],str:'인과절단',air:'순인낙륜',plunge:'귀결천락',q:'인과 연결',e:'인과 보정',ult:'인과천륜 : 만상귀결'},
    q:{t:'nova',r:6,dmg:8,mark:2,col:0xe8c86a}, e:{t:'buff',heal:15,inv:1.2},
    ult:{seq:[{t:'nova',r:6,dmg:10,mark:3,col:0xe8c86a},{t:'nova',r:6.5,dmg:24,bloomAll:true,gb:true,col:0xa08ae0}],shield:10}, cd:[8,12], cost:[15,15] },
  g_doyun:{ boss:'doyun', group:'심원회', name:'도윤', role:'7번 파편 · 세계의 경계', hp:135, speedMul:0.9, color:0xe0a040, col2:0x4a5058,
    style:'heavy', names:{a:['경계일섬','벽면연격','공간분리','천벽붕락'],str:'경계파쇄',air:'경계낙검',plunge:'천벽강림',q:'절대경계',e:'공간분리진',ult:'천벽수호 : 세계의 요새'},
    q:{t:'buff',shield:45,inv:0.8}, e:{t:'nova',r:4.5,dmg:12,root:2.5,kb:3,col:0xe0a040},
    ult:{seq:[{t:'buff',shield:60,party:20},{t:'nova',r:6,dmg:24,gb:true,root:2,col:0xe0a040}],shield:0}, cd:[12,9], cost:[20,15] },
};
/* v1.5 — 개인 오의(G) · 궁극 오의(T, 4단계) 이름 (설정 문서 「능력 명칭표」). 효과는 js/ougi.js에서 Q/E를 키워 만듭니다. */
const GUEST_OUGI={
  g_cheongryu:['만화정화 : 묵향쇄','청룡지배 : 벽천유수',['청류개진','벽천수호','용류반격','천룡역천']],
  g_baekjin:['백호철벽 : 불퇴산물','백련기사단 : 불멸방진강림',['백련개진','철벽수호','백호진위','불멸방진강림']],
  g_zayeong:['환경역천 : 주작반영','주작지배 : 환경천역',['환경개문','역상지배','주작화영','환경천역']],
  g_igyeom:['절대율법 : 천명재판','해태지배 : 천율통치',['천율개문','절대율령','해태현신','천율통치']],
  g_sahyeon:['묵천불퇴 : 현무반진','현무지배 : 묵천수계',['묵천개계','현갑수호','현무진현','묵천수계']],
  g_yunjae:['에테르 천관창','에테르지배 : 만류귀종',['에테르 개원','천류조율','만류집중','만류귀종']],
  g_seolryeong:['청정무결검','정화균형 : 만상귀정',['청정개원','탁기분리','천지균형','만상귀정']],
  g_muha:['묵서천기','기억기록 : 만고불멸',['태초기록','만상기록','기억현현','만고불멸']],
  g_yeonhwi:['순인절결륜','인과지배 : 만상귀결',['인과개원','천륜연결','순인보정','만상귀결']],
  g_doyun:['무극경계검','세계경계 : 천지분리',['경계개원','천벽전개','세계분리','천지분리']],
};
for(const id in GUEST_OUGI){const[o,u,st]=GUEST_OUGI[id];Object.assign(GUESTS[id],{ougi:o,ultOugi:u,ultStages:st});}
