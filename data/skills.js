/* MFT 블루잉크 : 천년청묵 · data/skills.js · v1.4
   연우의 공격 수치.
   dur=동작 시간(초)  hit=타격 순간(초)  range=사거리  half=좌우 판정 각도(도, 180=전방위)
   dmg=피해  lunge=앞으로 미끄러지는 거리  mark=낙인 부여 수  bloom=개화시킬 낙인 수
   bloomAll=남은 낙인 전부 개화(숫자=배율)  kb=넉백  root=속박(초)  shield=방어막 획득
   n=화면에 표시할 기술 이름  swing=팔 휘두르는 방향(연출용) */
'use strict';
// 기본 공격 1~4타
const DEF={
  brush:[
    {dur:0.44,hit:0.17,range:3.7,half:70,dmg:7,lunge:0.5,mark:1,swing:[-1.6,1.4]},            // 1타 횡참
    {dur:0.44,hit:0.17,range:3.7,half:75,dmg:7,lunge:0.5,mark:1,swing:[1.5,-1.5]},            // 2타 역횡참
    {dur:0.52,hit:0.22,range:4.3,half:60,dmg:8,lunge:0.6,mark:1,pull:true,swing:[-0.5,0.5]},  // 3타 원형 참격 (끌어당김)
    {dur:0.7,hit:0.3,range:4.3,half:180,dmg:11,lunge:0.2,mark:1,kb:5,spin:true}],             // 4타 광역 묵화 개화참
  sword:[
    {dur:0.3,hit:0.1,range:2.9,half:55,dmg:10,lunge:0.7,bloom:1,swing:[1.2,-1.2]},            // 1타 사선 참격
    {dur:0.32,hit:0.11,range:2.9,half:62,dmg:11,lunge:0.7,bloom:1,critAdd:0.15,swing:[-1.4,1.4]}, // 2타 역참
    {dur:0.4,hit:0.15,range:2.9,half:45,dmg:13,lunge:0.8,bloom:1,launch:true,vert:true},      // 3타 종참 (띄우기)
    {dur:0.6,hit:0.26,range:3.3,half:70,dmg:18,lunge:0.9,bloomAll:1,kb:4,shield:8,cross:true}], // 4타 정화의 십자 참격
};
// 점프 공격 (공중에서 공격) — hits=여러 번 때리는 타이밍
const AIR={
  brush:{n:'비묵호선',dur:0.42,hit:0.15,range:3.4,half:70,dmg:8,lunge:0.3,mark:1,air:true,swing:[-1.5,1.5]},
  sword:{n:'비검무공',dur:0.46,hit:0.1,hits:[0.1,0.26],range:2.9,half:60,dmg:9,lunge:0.4,bloom:1,launch:true,air:true,swing:[1.3,-1.3]},
};
// 강공격 (공격 버튼 꾹)
const STRONG={
  brush:{n:'응묵결쇄',dur:0.66,hit:0.3,range:5.2,half:35,dmg:9,lunge:0,mark:2,root:1.6,vert:true,strong:true},
  sword:{n:'점묵폭화',dur:0.62,hit:0.3,range:3.1,half:45,dmg:20,lunge:1.0,bloomAll:1.5,shieldPer:3,vert:true,strong:true},
};
// 스킬 쿨타임(초) — b1 만묵소진 · b2 묵향결쇄 · s1 점묵개화 · s2 유묵섬참
const CD={b1:9,b2:6,s1:7,s2:10};

/* ===== 연하 — 두 가지 형태 (v1.4 · 설정 문서 「능력 명칭표」) =====
   청안: 철갑산(yeonha) — 금속 판 사출 · 진형 · 제어      적안: 한손검(yeonhaR) — 빠른 참격 · 방어 파쇄 · 스태거
   proj = 투사체 {n:개수, spread:퍼지는 각도, speed:속도, range:사거리, color:색} · slow = 둔화(초) · stgMul = 스태거 배율 */
DEF.yeonha=[
  {n:'철선초격',dur:0.36,hit:0.13,range:3.6,half:70,dmg:7,lunge:0.4,mark:1,swing:[-1.3,1.3]},                    // 1타 철갑산을 펼쳐 금속 판으로 가로지름
  {n:'회선연격',dur:0.38,hit:0.13,dmg:6,mark:1,proj:{n:2,spread:12,speed:22,range:9,color:0x9fd8c8},swing:[1.2,-1.2]},  // 2타 반대로 회전하며 금속 판 연속 사출
  {n:'비연산화',dur:0.44,hit:0.15,dmg:6,mark:1,proj:{n:5,spread:60,speed:20,range:8.5,color:0x9fd8c8},swing:[-1,1]},    // 3타 금속 판을 부채꼴로
  {n:'만천철우',dur:0.6,hit:0.26,range:5.2,half:65,dmg:11,mark:1,slow:2,vert:true}];                             // 4타 띄운 금속 판을 전방에 일제히
AIR.yeonha={n:'비연 철비도',dur:0.42,hit:0.13,dmg:7,mark:1,air:true,proj:{n:3,spread:36,speed:22,range:8,color:0x9fd8c8},swing:[-0.8,0.8]};
STRONG.yeonha={n:'관통 철섬파',dur:0.62,hit:0.3,range:9,half:8,dmg:13,mark:2,slow:3,vert:true,strong:true};     // 일렬 관통 · 이동 속도 50% 감소
DEF.yeonhaR=[
  {n:'적염초참',dur:0.28,hit:0.1,range:2.9,half:55,dmg:9,lunge:0.7,swing:[1.3,-1.3]},
  {n:'역혈횡참',dur:0.3,hit:0.11,range:2.9,half:62,dmg:10,lunge:0.7,stgMul:1.4,swing:[-1.4,1.4]},                // 방어 자세를 흔듦
  {n:'연환섬검',dur:0.4,hit:0.1,hits:[0.1,0.22],range:3.0,half:50,dmg:8,lunge:1.1,critAdd:0.15,swing:[1.2,-1.2]},  // 2연속 참격 · 약점 공략
  {n:'혈월종단',dur:0.58,hit:0.25,range:3.3,half:50,dmg:17,lunge:0.8,kb:4,stgMul:2,vert:true}];                   // 강한 수직 참격 · 큰 스태거
AIR.yeonhaR={n:'붉은 쇄검기',dur:0.42,hit:0.12,dmg:7,air:true,proj:{n:3,spread:24,speed:24,range:8,color:0xe0303a},swing:[1.2,-1.2]};
STRONG.yeonhaR={n:'일도양단 붕괴참',dur:0.6,hit:0.28,range:3.4,half:40,dmg:21,lunge:2.4,stgMul:2.2,vuln:5,vert:true,strong:true};  // 가드 · 방어막 파쇄 · 방어력 감소

/* ===== 매향 — 두 가지 형태 =====
   생기조율: 은침(maehyang) — 원거리 은침 · 회복 · 정화      대지공명: 생명의 순환(maehyangE) — 뿌리 · 덩굴 · 구속 · 영역
   field = 발밑에 매화 진(회복 장판) 설치 */
DEF.maehyang=[
  {n:'은침초식',dur:0.32,hit:0.1,dmg:6,bloom:1,proj:{n:1,speed:26,range:7.5,color:0xf2f2e8},swing:[-0.8,0.6]},
  {n:'회맥연침',dur:0.32,hit:0.1,dmg:6,bloom:1,proj:{n:2,spread:8,speed:26,range:7.5,color:0xf2f2e8},swing:[0.8,-0.6]},
  {n:'유화산침',dur:0.38,hit:0.12,dmg:6,bloom:1,proj:{n:4,spread:30,speed:26,range:7.5,color:0xf2f2e8},swing:[-0.8,0.8]},
  {n:'만화귀맥',dur:0.52,hit:0.2,dmg:7,bloomAll:1,proj:{n:6,spread:16,speed:24,range:8,color:0x6fe0b8},swing:[-1.2,1.2]}];
AIR.maehyang={n:'낙화침우',dur:0.4,hit:0.12,dmg:6,bloom:1,air:true,proj:{n:4,spread:40,speed:24,range:7,color:0xf2f2e8},swing:[-0.8,0.8]};
STRONG.maehyang={n:'천맥관통',dur:0.6,hit:0.3,range:8.5,half:7,dmg:12,bloom:2,slow:2,vert:true,strong:true};
DEF.maehyangE=[
  {n:'지화초격',dur:0.38,hit:0.15,range:4.0,half:30,dmg:8,lunge:0.2,root:0.6,vert:true},                         // 뿌리가 전방으로 솟음
  {n:'연근회격',dur:0.42,hit:0.17,range:3.3,half:180,dmg:8,lunge:0,spin:true},                                    // 뿌리 회전 · 주변 타격
  {n:'만엽산화',dur:0.46,hit:0.19,range:4.6,half:55,dmg:9,lunge:0.2,slow:2,swing:[-1.2,1.2]},                       // 여러 갈래 뿌리와 덩굴
  {n:'개화천지',dur:0.64,hit:0.27,range:4.8,half:60,dmg:13,lunge:0.3,kb:4,bloomAll:1,field:true,vert:true}];       // 거대 뿌리 강타 + 매화 파동
AIR.maehyangE={n:'낙화지근',dur:0.42,hit:0.14,range:3.6,half:180,dmg:8,air:true,root:0.8,spin:true};
STRONG.maehyangE={n:'지맥충천',dur:0.64,hit:0.3,range:7.5,half:12,dmg:14,launch:true,root:1.2,vert:true,strong:true};   // 굵은 뿌리가 관통하며 띄움

// 쿨타임 — 연하 청안 h1 청철비산 · h2 철갑수호 / 적안 hr1 적염섬격 · hr2 적월파쇄
//          매향 은침 m1 회생침법 · m2 청맥정화 / 대지 me1 생명의 발아 · me2 생명순환진
CD.h1=10;CD.h2=12;CD.hr1=7;CD.hr2=9;CD.m1=11;CD.m2=9;CD.me1=9;CD.me2=14;

/* ===== v0.9 가드파쇄(gb) · 영로 소모 =====
   gb:true = 가드파쇄 공격 — 적의 가드 · 강체를 깨뜨리고 스태거를 크게 깎음 */
STRONG.brush.gb=true;STRONG.sword.gb=true;STRONG.yeonha.gb=true;STRONG.maehyang.gb=true;STRONG.yeonhaR.gb=true;STRONG.maehyangE.gb=true;DEF.yeonhaR[3].gb=true;DEF.maehyangE[3].gb=true;
DEF.sword[3].gb=true;   // 검 4타 정화의 십자 참격
// 스킬(Q · E)을 쓸 때 드는 영로
const SKILL_COST={b1:20,b2:15,s1:15,s2:25,h1:20,h2:15,hr1:15,hr2:20,m1:20,m2:15,me1:15,me2:25};
