// ============================================================================
// [data/technoriaQuestsAndCutscenes.js] 신비의 대륙 v2.1 퀘스트 · 컷씬 · 동적 NPC · 일일 퀘스트 데이터
//  - 미스틱 에리어 「테크노리아」 01~12장 (스펙 원문 대사 한 줄씩 개별 페이지 출력, 단계별 NPC 순서 엄수)
//  - 오션블루 타운 서브 퀘스트 5종 (sub_5 ~ sub_9)
//  - 「테크노리아」 일일 조사 퀘스트 12종 (daily_1 ~ daily_12, 한국 표준시 KST 00:00 자동 초기화)
//  - 애니메이션 컷씬 6종 (자동 진행 + ESC 스킵 경고창 + 완료 퀘스트 다시보기)
//  - 퀘스트 진행에 따른 NPC 동적 출현/소멸 (isNpcVisibleInZone)
// ============================================================================

const V21_QUEST_ITEMS = {
  unknown_tablet: { id: 'unknown_tablet', name: '정체불명의 석판', type: 'quest', invCategory: 'important', desc: '얇고 가벼운 고대 금속 재질의 네모난 석판. 유적지 입구 출입 장치의 홈과 규격이 일치한다.' },
  ruins_tablet_1: { id: 'ruins_tablet_1', name: '유적지 석판 1', type: 'quest', invCategory: 'important', desc: '고대의 장치 AGG-A에서 발급된 인증키 석판.' },
  ruins_tablet_2: { id: 'ruins_tablet_2', name: '유적지 석판 2', type: 'quest', invCategory: 'important', desc: '고대의 장치 AGG-B에서 발급된 인증키 석판.' },
  ruins_tablet_3: { id: 'ruins_tablet_3', name: '유적지 석판 3', type: 'quest', invCategory: 'important', desc: '고대의 장치 AGG-C에서 발급된 인증키 석판.' },
  verdant_tablet_1: { id: 'verdant_tablet_1', name: '녹광석 석판 1', type: 'quest', invCategory: 'important', desc: '녹광석 보관실 01에서 발견된 녹빛 고대 석판.' },
  verdant_tablet_2: { id: 'verdant_tablet_2', name: '녹광석 석판 2', type: 'quest', invCategory: 'important', desc: '파손 직전의 AGG-D가 배출한 녹빛 고대 석판.' },
  verdant_tablet_3: { id: 'verdant_tablet_3', name: '녹광석 석판 3', type: 'quest', invCategory: 'important', desc: '녹광석 보관실 03에서 발견된 녹빛 고대 석판.' },
  golem_tablet_1: { id: 'golem_tablet_1', name: '골렘 제조실 석판 1', type: 'quest', invCategory: 'important', desc: '고대의 장치 AGG-E의 보안 미로 인증을 통과해 획득한 권한 카드.' },
  golem_tablet_2: { id: 'golem_tablet_2', name: '골렘 제조실 석판 2', type: 'quest', invCategory: 'important', desc: '고대의 장치 AGG-F의 의뢰를 완수하고 발급받은 제어용 보안 카드.' },
  golem_tablet_3: { id: 'golem_tablet_3', name: '골렘 제조실 석판 3', type: 'quest', invCategory: 'important', desc: '골렘 제조실 03의 AGG-D 기체에게서 회수한 보안 카드.' },
  daily_mech_chip: { id: 'daily_mech_chip', name: '고대 연산 칩', type: 'quest', invCategory: 'important', desc: '기계 슬라임·메카닉 모스키토에게서 회수하는 일일 조사 연구 부품.' },
  daily_verdant_sample: { id: 'daily_verdant_sample', name: '농축 녹광 시료', type: 'quest', invCategory: 'important', desc: '녹광 좀비 계열에게서 채취하는 일일 조사 연구 시료.' },
  daily_golem_core: { id: 'daily_golem_core', name: '골렘 제어 코어 조각', type: 'quest', invCategory: 'important', desc: 'AGG-D1~3 기체에게서 떨어지는 일일 조사 연구 코어 조각.' },
  daily_ancient_log: { id: 'daily_ancient_log', name: '훼손된 고대 기록판', type: 'quest', invCategory: 'important', desc: '테크노리아 전역에서 발견되는 고대 문명의 데이터 기록판.' },
  sub_coral_pearl: { id: 'sub_coral_pearl', name: '산호 진주', type: 'quest', invCategory: 'important', desc: '오션블루 타운 상인 코랄이 찾고 있는 귀중한 산호 진주.' },
  sub_viking_mug: { id: 'sub_viking_mug', name: '바이킹의 황금 술잔', type: 'quest', invCategory: 'important', desc: '비어 케이브 바이킹들이 훔쳐간 항구의 기념 술잔.' },
  sub_sea_chart: { id: 'sub_sea_chart', name: '찢어진 항해도 조각', type: 'quest', invCategory: 'important', desc: '해적들의 길목에 흩어진 고대 해역 항해도 조각.' }
};

if (typeof ITEMS !== 'undefined') {
  Object.assign(ITEMS, V21_QUEST_ITEMS);
}

// ============================================================================
// 1. 애니메이션 컷씬 6종 정의 (스펙 원문 한 줄씩 출력)
// ============================================================================
const V21_CUTSCENES = {
  cutscene_t4_quake: {
    id: 'cutscene_t4_quake',
    questId: 'technoria_4',
    title: '유적지 문 개방과 정체불명의 지진',
    description: '존슨이 인디아나와 고고학자들을 데려오는 동안 기다리는 플레이어. 일행이 도착하자 고고학자들은 플레이어를 보며 감탄한다. 하지만 기쁨도 잠시, 갑작스러운 정체불명의 지진이 발생하는데……',
    sceneTheme: 'ruins_entrance_quake',
    steps: [
      { speaker: '플레이어', actor: 'player', text: '……………………', anim: 'wait' },
      { speaker: '플레이어', actor: 'player', text: '좀 늦네…… 혹시 기계 슬라임에게 습격이라도 당한 건 아니겠지……', anim: 'wait' },
      { speaker: '???', actor: 'npc_group', text: '저… 저기다! 드디어 도착했군…!', anim: 'arrive' },
      { speaker: '???', actor: 'npc_group', text: '저… 정말로 문이 열리다니!', anim: 'arrive' },
      { speaker: '존슨', actor: 'npc_johnson', text: '거봐요! 제 말이 맞죠?! 저기 계신 모험가님께서 유적지 문을 여셨다고요!', anim: 'arrive' },
      { speaker: '존슨', actor: 'npc_johnson', text: '대장님! 이제 슬슬 모험가님을 인정해 주실 거죠?!!', anim: 'arrive' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '크흠…! 호들갑 떨지 말거라…! 그저 운이 좋았을 뿐이다…!', anim: 'arrive' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '그렇다고 내가… 저 녀석을 순순히 인정할 것 같으냐…?', anim: 'arrive' },
      { speaker: '고고학자 1', actor: 'npc_arch1', text: '그래도 대단하군…! 우리도 끝내 못 열었던 문을 열어내다니…!', anim: 'arrive' },
      { speaker: '고고학자 1', actor: 'npc_arch1', text: '이제 슬슬 본격적인 조사를……', anim: 'arrive' },
      { speaker: '전체', actor: 'all', text: '!!!!!!!!!!!!!', anim: 'quake_heavy' },
      { speaker: '고고학자 2', actor: 'npc_arch2', text: '무… 뭐야! 지… 지진이다!!!', anim: 'quake_heavy' },
      { speaker: '고고학자 1', actor: 'npc_arch1', text: '젠장…! 얌전하더니 갑자기 지진이라니!!! 다들 조심해!!!!!', anim: 'quake_heavy' },
      { speaker: '고고학자 1', actor: 'npc_arch1', text: '…… 머… 멈췄나…?', anim: 'calm' },
      { speaker: '고고학자 1', actor: 'npc_arch1', text: '대장님, 괜찮으십니까?', anim: 'calm' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '난 괜찮네…… 또 지진이라니…… 이거 참 불길하군……', anim: 'calm' }
    ]
  },
  cutscene_t7_descent: {
    id: 'cutscene_t7_descent',
    questId: 'technoria_7',
    title: '녹색 빛이 감도는 지하로의 하강',
    description: '중앙 장치의 3개 홈에 석판을 모두 끼워 넣은 인디아나. 그러자 장치가 작동하기 시작하는데……',
    sceneTheme: 'elevator_descent',
    steps: [
      { speaker: '장치', actor: 'device', text: '윙-----', anim: 'device_boot' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '오…! 작동하기 시작하는군! 이제 슬슬 탑승해 보도록 하지!', anim: 'device_boot' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '이것이 진정… 고대인들이 만든 장치란 말인가……! 마법의 힘도 없이 움직이다니… 참으로 신기하구먼…!', anim: 'elevator_down' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '그런데…… 내려갈수록…… 녹색 빛이 점점 더 짙어지기 시작하는군…… 고고학자 생활 50년 동안 이런 빛은 난생처음 보는군……', anim: 'elevator_green' },
      { speaker: '플레이어', actor: 'player', text: '(녹색 빛이라…… 확실히 신기하긴 하네……)', anim: 'elevator_green' },
      { speaker: '플레이어', actor: 'player', text: '(하지만…… 어째 불길한 기운이 감도는데… 이 빛…… 결코 평범한 빛이 아니야……)', anim: 'elevator_green' },
      { speaker: '플레이어', actor: 'player', text: '(…… 아무래도 단단히 주의해야겠어……)', anim: 'elevator_green' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '점점 더 눈이 부셔 오는군…… 지하 깊은 곳으로 내려갈수록 빛이 강해지다니…… 심상치 않… 쿨럭, 쿨럭!!!!!', anim: 'indiana_cough' },
      { speaker: '플레이어', actor: 'player', text: '!!!!!! 대… 대장님!!!!!', anim: 'indiana_cough' }
    ]
  },
  cutscene_t9_abomination: {
    id: 'cutscene_t9_abomination',
    questId: 'technoria_9',
    title: '녹광에 침식된 괴물의 포효',
    description: '녹색으로 가득 찬 지하를 빠져나오는 데 성공한 플레이어와 인디아나. 그런데…… 이동하던 중, 한층 더 끔찍한 존재를 목격하고 만다……',
    sceneTheme: 'abomination_ambush',
    steps: [
      { speaker: '인디아나', actor: 'npc_indiana', text: '허억…… 허억…… 드… 드디어…… 지긋지긋한 녹색 빛이 보이지 않는군……', anim: 'corridor_walk' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '그런데…… 여긴 또 뭔가…… 어째…… 물건을 만들어 내던 작업실 같구먼……', anim: 'corridor_walk' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '뭐…… 일단 지나가도록 하지…… 설마, 이보다 더 최악의 일이 일어나기야 하겠……', anim: 'corridor_walk' },
      { speaker: '???', actor: 'boss_abomination', text: '크오오오……', anim: 'shadow_roar' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '음…? 방금 무슨 소리지?', anim: 'corridor_walk' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '설마 자네가 낸 소린가? 자네는 이 비상사태에 헛소리나 내고 싶은 텐가? 하여튼…… 모험가 놈들은 눈치가 없……', anim: 'corridor_walk' },
      { speaker: '???', actor: 'boss_abomination', text: '크오오오……!', anim: 'shadow_roar' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '잠깐…… 소리가 점점 가까워지고 있잖아? 그것도…… 우리가 대화하는 도중에 울려 퍼지다니……', anim: 'shadow_roar' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '그렇다면 자네가 낸 소리가 아니라는 뜻인데…… 설마 이곳에 우리 말고 다른 무언가가……', anim: 'shadow_roar' },
      { speaker: '???', actor: 'boss_abomination', text: '크오오오오오오오!!!!!!!!!!!!!!!!!!!!!!!!!!', anim: 'boss_charge' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '뭐…… 뭐야!!!!! 저 끔찍하게 뒤틀린 생명체는……!', anim: 'boss_charge' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '언뜻 보기만 해도…… 결코 정상적인 생명체가 아니군! 자네! 부디 조심하게나!!!!!!!', anim: 'boss_charge' }
    ]
  },
  cutscene_t10_megaquake: {
    id: 'cutscene_t10_megaquake',
    questId: 'technoria_10',
    title: '심층부를 뒤흔드는 대지진',
    description: '이번에도 석판 3개를 손에 넣는 데 성공한 플레이어. 이를 이용해 굳게 잠긴 심층부 출입구로 향하려는 인디아나. 그런데…… 평온을 되찾은 줄 알았던 심층부에 유례없는 대지진이 엄습하는데……',
    sceneTheme: 'golem_hub_quake',
    steps: [
      { speaker: '인디아나', actor: 'npc_indiana', text: '이제 석판 3개도 모두 손에 넣었으니…… 드디어 최심부 통로로 발을 들여 보도록 하지!', anim: 'calm' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '내 50년 고고학 인생 중…… 이토록 가슴을 뛰게 만드는 미지의 유적은 난생처음이야……! 어서 들어가세나……!', anim: 'calm' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '뭐…… 뭐야!!! 이 무지막지한 진동은 대체……!', anim: 'quake_extreme' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '이 정도 규모의 격진은 지상에선 단 한 번도 겪어 보지 못했거늘……!', anim: 'quake_extreme' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '지… 진정된 모양이군…… 어째서 최심부에 가까워질수록 지진의 파괴력이 이리도 거세지는 건가……', anim: 'calm' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '잠… 잠깐……! 가만 생각해 보니…… 방금 저 굳게 닫힌 문 너머에서 엄청난 충격파가 터져 나오며 지진이 시작되지 않았나……!', anim: 'calm' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '그…… 그렇다는 것은 설마……! 저 안쪽에……!', anim: 'calm' }
    ]
  },
  cutscene_t11_aggd0_intro: {
    id: 'cutscene_t11_aggd0_intro',
    questId: 'technoria_11',
    title: '궁극의 수호 거신 AGG-D0 각성',
    description: '유적지의 최종 구역을 조사하기 위해 막대한 충격파가 뿜어져 나오던 문 너머로 진입한 플레이어. 방 내부는 한 치 앞도 분간할 수 없는 칠흑 같은 암흑뿐이었다. 그런데…… 순간 시설 전체에 불이 들어오며 기계음이 울려 퍼지는데……!',
    sceneTheme: 'aggd0_awakening',
    steps: [
      { speaker: '플레이어', actor: 'player', text: '문이 열리긴 했는데……', anim: 'dark_room' },
      { speaker: '플레이어', actor: 'player', text: '아무것도 보이지 않아…… 이래선 조사는커녕 길도 못 찾겠는데……', anim: 'dark_room' },
      { speaker: '플레이어', actor: 'player', text: '어……?! 갑자기 주변이 밝아졌잖아?!! 대체 무슨 일이지???', anim: 'lights_on' },
      { speaker: '???', actor: 'boss_agg_d0', text: '…………………………', anim: 'monitor_glow' },
      { speaker: '???', actor: 'boss_agg_d0', text: '『인간인가…… 어떻게…… 미개한 인간이 이 통제 구역에 발을 들였지……?』', anim: 'monitor_glow' },
      { speaker: '플레이어', actor: 'player', text: '마… 말소리……?! 누… 누구냐! 대체 어디서 지껄이고 있는 거냐……!', anim: 'monitor_glow' },
      { speaker: '???', actor: 'boss_agg_d0', text: '『…… 현 세대의 인류로군…… 끈질긴 해충 같은 생명력이군…… 3천 년 전의 그 대재앙 이후 완전히 절멸한 줄 알았더니……』', anim: 'monitor_glow' },
      { speaker: '???', actor: 'boss_agg_d0', text: '『뭐…… 상관없다…… 어차피 너희 인류는 머지않아 내 강철 손아귀 안에서 완전한 종말을 맞이할 운명이니까……』', anim: 'monitor_glow' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『내 식별 명칭은 AGG-D0. 아득한 고대의 선조들이 남긴 궁극의 수호 골렘이다.』', anim: 'boss_reveal' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『고대 인류가 사라진 지금, 나는 이 중앙 발전소 통제실에서 시스템을 대행 총괄하고 있지.』', anim: 'boss_reveal' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『오히려 잘됐군…… 지난 수천 년간 잠들어 있으면서도 역겨웠던 인간 놈들을, 마침내 내 손으로 직접 청소할 수 있게 되었으니 말이다……』', anim: 'boss_reveal' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『비록 전신 프레임이 100% 가동되는 상태는 아니지만…… 미개하게 퇴화한 현 세대의 인류 따위…… 이 정도 무장만으로도 분쇄하기엔 차고 넘친다……』', anim: 'arms_dock' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『자…… 덤벼라, 가증스러운 벌레 놈아……! 네 뼈와 살을 으스러뜨려 주마!!!!!』', anim: 'arms_dock' }
    ]
  },
  cutscene_t11_aggd0_ending: {
    id: 'cutscene_t11_aggd0_ending',
    questId: 'technoria_11',
    title: '자폭 시퀀스 저지와 EMP 역전',
    description: '치열한 사투 끝에 마침내 거신 AGG-D0를 파괴하는 데 성공한 플레이어!…… 그러나 쓰러져 가던 골렘의 잔해가 섬뜩한 경고음을 울리며 최후의 자폭 시퀀스를 가동하기 시작하는데……!',
    sceneTheme: 'aggd0_emp_ending',
    steps: [
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『크아아아악!…… 미… 미개하게 퇴화한 벌레 따위에게…… 내가 쓰러지다니……』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『제법 발버둥 쳤구나…… 인간…… 크큭…… 하지만 네놈의 승리도 여기까지다…… 너는 강했을지언정 운이 지독하게 없었어……』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『원시적인 너희 녀석들은 상상조차 못 하겠지만…… 내 동력원은 고대 문명이 이룩한 궁극의 에너지 물질, 우라늄이다……』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『초고농도 우라늄 코어가 연쇄 붕괴하는 임계 반응…… 즉, 핵분열의 파괴력을 품고 가동되는 병기란 말이다……!』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『그에 따라 내 설계자들은…… 만에 하나 내가 통제를 잃고 적에게 나포될 경우를 대비해…… 최후의 수단으로 노심을 강제 붕괴시켜 자폭하도록 프로그래밍해 두었지……』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『내 체내에 격벽 처리된 핵탄두의 폭발 위력은…… 고대 전쟁 당시 도시 전체를 증발시켰던 전략 핵폭탄의 100배에 달한다…… 이 코어가 임계점을 넘는 순간, 이 섬은 물론…… 바다 건너 너희 대륙 전역이 잿더미로 뒤덮일 것이다……!』', anim: 'core_critical' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『크하하하! 지옥길 길동무로는 아주 만족스럽군……! 자, 나와 함께 영원한 침묵 속으로 사라지는 거……』', anim: 'core_critical' },
      { speaker: '???', actor: 'npc_indiana', text: '어림없는 소리 말거라, 이 깡통 녀석아!!!!! 네놈 뜻대로는 안 된다!!!', anim: 'emp_blast' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『크그극…?! 무… 무슨 짓을…… 푸른색 방전 현상……?!』', anim: 'emp_spark' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『치지지직……?! 내… 내 내부 연산 회로가…… 모조리 쇼트……?!』', anim: 'emp_spark' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『아… 안 돼…… 이래서는…… 주 기폭 장치로의 전력 공급이…… 끊어……』', anim: 'emp_shutdown' },
      { speaker: 'AGG-D0', actor: 'boss_agg_d0', text: '『안 돼애애애애애ㄱ……………… 치직, 팟-!』', anim: 'emp_shutdown' },
      { speaker: '???', actor: 'npc_indiana', text: '휴우…… 간발의 차로 늦지 않았구먼, 젊은이! 무사한가?!', anim: 'indiana_hero' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '젊은이! 진정하게나! 날세! 자네가 옆에서 늘 도와준 인디아나 대장!', anim: 'indiana_hero' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '바깥 잔해들을 조사하던 중 저 깡통 놈의 설계 이력을 찾아냈다네! 그 옛날 고대인들도 저 위험천만한 병기가 폭주할 때를 대비해 비상 정지용 특수 폭탄을 비밀 금고에 숨겨 두었더군. 문서에는 전자기 펄스, 즉 EMP 폭탄이라고 적혀 있었지!', anim: 'indiana_hero' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '저 흉악한 쇳덩어리의 코어에 직격시키면 강력한 역전류를 일으켜 내부 회로를 모조리 태워버리고 무력화시키는 무기라더군! 아주 기가 막히게 들어맞았어!', anim: 'indiana_hero' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '이런, 이런……! 위기를 넘겼다고 신나서 떠벌리느라 정작 퇴각 타이밍을 놓칠 뻔했군!', anim: 'indiana_hero' },
      { speaker: '인디아나', actor: 'npc_indiana', text: '이곳 설비가 정지하면서 유적 전체가 무너지기 전에, 어서 베이스캠프로 복귀하세나!', anim: 'indiana_hero' }
    ]
  }
};

// ============================================================================
// 2. 미스틱 에리어 「테크노리아」 퀘스트 01~12장 + 오션블루 서브 5종 + 일일 퀘스트 12종
//    (모든 대사는 한 줄씩 별도 페이지로 출력, 화자 엄격 일치)
// ============================================================================
const V21_MYSTIC_QUESTS = [
  {
    id: 'technoria_1', num: 1, category: 'mystic',
    title: '테크노리아 01장 : 안개 너머의 고대 섬',
    giver: '항해사 세이렌 (🌊 오션블루 타운)', giverId: 'navigator_seiren', turnInNpcId: 'indiana_camp',
    zoneId: 'technoria_base_camp', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'main_20', prereqMinLevel: 20,
    conditionDesc: '시작 조건: Lv.20 이상 · 메인 20장 클리어 후 오션블루 타운 세이렌과 대화',
    story: '오션블루 타운에서 해적 사건 해결 후 다른 일을 하며 지내다가 세이렌에게 새로운 소식을 듣게 된다. 과연 무슨 소식일까?',
    objectiveLabel: '테크노리아 베이스 캠프로 항해 후 세이렌·인디아나 대장과 차례로 대화',
    targetType: 'technoria_multi', targetCount: 1,
    rewardExp: 1800, rewardGold: 2200,
    startDialogLines: [
      '세이렌: "용사님 어서 오세요~ 제 부름에 응답해 주셔서 감사드려요~ 다름이 아니라, 엄청난 소식을 들어서 용사님께도 전해 드리고 싶어서요~"',
      '세이렌: "제가 전에 오션블루 타운 인근에 있는 안개 낀 바다 너머에 거대한 신전이 있다고 한 이야기 기억하시죠?"',
      '세이렌: "제가 듣기로는... 현재 안개가 줄어든 덕분에 그 신전에 접근할 수 있다고 하네요!"',
      '세이렌: "그래서 고고학자들이 그 신전 조사하러 출발했다고 하는데, 용사님도 한번 가 보실래요?"',
      '세이렌: "미스틱리아 대륙에서 쉽게 볼 수 없는 유적지인 만큼 가시면 흥미로운 것들을 많이 보실 수 있을 테니, 재미있을 거예요~!"',
      '세이렌: "관심 있으시면 그곳으로 출발할게요!~"'
    ],
    completeDialogLines: [
      '인디아나: "음? 뭔가 자네는...? 모험가인가...?"',
      '인디아나: "만약 이곳을 모험하러 온 거라면 당장 떠나게... 방해만 될 뿐이니..."',
      '인디아나: "이곳은 먼 고대 사람들이 고도의 기술을 통해 작업했다는 「테크노리아」...! 괜히 중요하고 위대한 유산을 손상시키지 말고 당장 꺼져!"'
    ]
  },
  {
    id: 'technoria_2', num: 2, category: 'mystic',
    title: '테크노리아 02장 : 괴팍한 대장의 마음 돌리기',
    giver: '고고학자 대장 인디아나 (⚙️ 베이스 캠프)', giverId: 'indiana_camp', turnInNpcId: 'johnson_camp',
    zoneId: 'technoria_ruins_road', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_1', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 01장 클리어 후 베이스 캠프 인디아나 대장과 대화',
    story: '먼 고대 사람들의 작업장이라는 「테크노리아」에 도착한 플레이어. 이곳에 대한 정보를 얻기 위해 인디아나 대장과 대화를 시도했으나, 오히려 거절을 당한다. 그의 마음을 돌릴 방법은 없을까?',
    objectiveLabel: '조수 존슨과 대화 후 유적지로 향하는 길의 기계 슬라임 25마리 처치',
    targetType: 'mech_slime_kill', targetCount: 25,
    rewardExp: 3200, rewardGold: 3000,
    startDialogLines: [
      '인디아나: "자네도 고집불통이구먼... 이래도 안 가? 이래서 모험가 놈들하고는 상종하기 싫다니까....."',
      '인디아나: "방해되니까 꺼지게! 지금 작업 때문에 바쁘니까!"',
      '인디아나: "존슨!!! 당장 이 모험가 놈 내쫓아!!! 어서!!!!!"'
    ],
    completeDialogLines: [
      '존슨: "어이쿠! 모험가님! 어디 다치지는 않으셨어요?!!"',
      '존슨: "정... 정말로 슬라임들을 잡고 오시다니... 대단하시네요!"',
      '존슨: "일단 저는 다른 분들에게 이 소식을 전해 주고 올게요!"',
      '존슨: "대장님도 기뻐하실 거예요! 그럼 잠시 쉬고 계세요!"'
    ]
  },
  {
    id: 'technoria_3', num: 3, category: 'mystic',
    title: '테크노리아 03장 : 굳게 닫힌 유적의 문',
    giver: '인디아나 조수 존슨 (⚙️ 베이스 캠프)', giverId: 'johnson_camp', turnInNpcId: 'technoria_gate_device',
    zoneId: 'technoria_ruins_road', turnInZoneId: 'technoria_ruins_entrance',
    prereqQuestId: 'technoria_2', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 02장 클리어 후 베이스 캠프 존슨과 대화',
    story: '인디아나 대장의 마음을 서서히 돌려보려는 플레이어. 그러나 인디아나 대장은 여전히 플레이어를 인정하지 않는 듯하다..... 그래도 어떻게든 해서 그의 마음을 돌려보자!',
    objectiveLabel: '인디아나·존슨과 차례로 대화 후 기계 슬라임에서 정체불명의 석판 획득 → 출입 장치 작동',
    targetType: 'collect_unknown_tablet', targetCount: 1,
    rewardExp: 3600, rewardGold: 3400,
    startDialogLines: [
      '존슨: "모험가님! 기다리셨죠?! 일단 다들한테 소식을 전하고 왔어요!"',
      '존슨: "근데 대장님이… 모험가님을 불러오라고 하시더라고요…"',
      '존슨: "심지어 낌새도 그리 좋아 보이지 않아서… 조심하세요…!"',
      '존슨: "저희 대장님은 워낙 성격이 괴팍하셔서 낯선 사람을 험하게 대하시거든요…"'
    ],
    completeDialogLines: [
      '출입 장치: "…… 삐빅-"',
      '출입 장치: "『관리자 권한이 감지되어 시스템을 기동합니다.』"',
      '출입 장치: "『…… 우라니움 에테르눔 제너레이터 구역에 오신 것을 환영합니다. 입장 시 방사능에 피폭되지 않도록 복장 규정을 엄수해 주십시오.』"',
      '출입 장치: "『구역 내부로 진입하려면 인증 프로그램을 완료해 주십시오.』"'
    ]
  },
  {
    id: 'technoria_4', num: 4, category: 'mystic',
    title: '테크노리아 04장 : 보안 인증 프로그램 (뱀 게임)',
    giver: '출입 장치 (🏛️ 유적지 입구)', giverId: 'technoria_gate_device', turnInNpcId: 'indiana_entrance',
    zoneId: 'technoria_ruins_entrance', turnInZoneId: 'technoria_ruins_entrance',
    prereqQuestId: 'technoria_3', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 03장 클리어 후 유적지 입구 출입 장치와 대화',
    story: '유적지 입구 쪽에서 단서를 찾던 중 갑자기 작동하기 시작한 고대의 장치. 해당 인증 프로그램을 해결하면 입구가 열리는 듯하다!',
    objectiveLabel: '출입 장치의 뱀 게임(과일 10개) 클리어 후 출입 장치·존슨·인디아나 대장과 차례로 대화',
    targetType: 'minigame_snake', targetCount: 1,
    minigameId: 'snake',
    cutsceneId: 'cutscene_t4_quake',
    rewardExp: 4200, rewardGold: 3800,
    startDialogLines: [
      '출입 장치: "『인증 프로그램을 가동합니다.』"',
      '출입 장치: "『해당 인증 프로그램을 완료하려면 화면에 나타나는 뱀을 조작하여 과일을 10개 섭취해야 합니다.』"',
      '출입 장치: "『단, 뱀은 뒤로 후진할 수 없으며 전방, 좌측, 우측으로만 방향 전환이 가능합니다.』"',
      '출입 장치: "『뱀의 머리가 자신의 몸체나 벽에 충돌할 경우 실패 처리됩니다.』"',
      '출입 장치: "『규칙을 숙지하셨다면 인증 프로그램 "뱀 게임"을 시작합니다.』"'
    ],
    completeDialogLines: [
      '인디아나: "다들 무사한 것 같군…… 이거… 아무래도 조심하지 않으면 큰코다치겠어……"'
    ]
  },
  {
    id: 'technoria_5', num: 5, category: 'mystic',
    title: '테크노리아 05장 : 유적지 중앙지 조사 동행',
    giver: '고고학자 대장 인디아나 (🏛️ 유적지 입구)', giverId: 'indiana_entrance', turnInNpcId: 'indiana_center',
    zoneId: 'technoria_ruins_center', turnInZoneId: 'technoria_ruins_center',
    prereqQuestId: 'technoria_4', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 04장 클리어 후 유적지 입구 인디아나 대장과 대화',
    story: '지진이 발생한 후 다들 혼란스러워하는 와중에도 조사를 강행하려는 인디아나 대장. 그가 무사히 돌아올 수 있도록 곁에서 동행하자.',
    objectiveLabel: '존슨과 대화해 유적지 중앙지 해금 → 중앙지 인디아나와 대화 후 적 30마리 처치',
    targetType: 'ruins_center_kill', targetCount: 30,
    rewardExp: 5200, rewardGold: 4500,
    startDialogLines: [
      '인디아나: "지진이 한두 번 일어난 것도 아니고, 다들 이렇게 호들갑을 떨 텐가? 한심하군… 쯧쯧……"',
      '인디아나: "그렇게 겁이 난다면 어디 안전한 곳에서 기다리고나 있게. 나 혼자서라도 갈 테니."',
      '인디아나: "뭐……? 나는 무섭지 않냐고…? 거 참, 웃기는 짬뽕일세…… 내가 그동안 조사하러 다닌 유적지만 세 자릿수가 넘는다네. 즉, 이런 일은 질리도록 겪어 봤다는 소리지."',
      '인디아나: "그럼 난 먼저 가겠네. 괜히 뒤따라오다가 다치지나 말게."'
    ],
    completeDialogLines: [
      '인디아나: "드디어 돌아왔군. 일단 당분간은 조사하는 데 방해받지 않겠어……"',
      '인디아나: "뭐… 자네가 너무 늦게 온 탓에, 이미 조사를 다 끝마쳤지만 말일세……"'
    ]
  },
  {
    id: 'technoria_6', num: 6, category: 'mystic',
    title: '테크노리아 06장 : 3개의 유적지 석판 수집',
    giver: '고고학자 대장 인디아나 (🏛️ 유적지 중앙지)', giverId: 'indiana_center', turnInNpcId: 'indiana_center',
    zoneId: 'technoria_ruins_room_1', turnInZoneId: 'technoria_ruins_center',
    prereqQuestId: 'technoria_5', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 05장 클리어 후 유적지 중앙지 인디아나 대장과 대화',
    story: '플레이어가 사냥하는 사이, 해당 유적지에 대한 조사를 마친 인디아나. 중앙에 있는 장치를 가동하려면 무언가 3개를 구해야 한다고 하는데……',
    objectiveLabel: '유적지 방 01(AGG-A)·02(AGG-B)·03(헤모드론 퀸 처치 후 AGG-C)에서 유적지 석판 1~3 획득',
    targetType: 'collect_ruins_tablets', targetCount: 3,
    rewardExp: 7800, rewardGold: 6500,
    startDialogLines: [
      '인디아나: "그럼 자네가 돌아온 김에 내가 조사한 내용을 말해 주겠네."',
      '인디아나: "우선, 이곳 유적지 중앙에 있는 장치를 살펴보니… 아직 가동 자체는 가능한 모양이야……"',
      '인디아나: "다만, 해당 장치를 가동하려면 여기 파여 있는 3개의 틈에 무언가를 끼워 넣어야 하는 모양이더군……"',
      '인디아나: "아마 자네가 출입 장치에 넣었던 것과 비슷한 물건을 찾아야겠지…… 하지만 이곳 주변에는 없는 듯하네……"',
      '인디아나: "대신 내가 주변을 둘러보니 3개의 방이 있더군… 그 방들에 들어가 조사해 본다면 해당 장치를 가동할 물건을 찾을 수 있을 걸세…"',
      '인디아나: "다 들었으면 어서 방에 들어가 조사해 보게나. 이 빌어먹을 모기 녀석들에게 내 피가 다 빨려 죽는 꼴을 보고 싶지 않다면 말일세……"'
    ],
    completeDialogLines: [
      '인디아나: "호오…… 용케도 살아 돌아왔군…… 게다가 장치를 작동시킬 열쇠들까지 전부 구해 온 건가……"',
      '인디아나: "그럼 슬슬 이 고대 장치를 기동시켜 보도록 하지……"'
    ]
  },
  {
    id: 'technoria_7', num: 7, category: 'mystic',
    title: '테크노리아 07장 : 녹색 빛이 감도는 지하로',
    giver: '고고학자 대장 인디아나 (🏛️ 유적지 중앙지)', giverId: 'indiana_center', turnInNpcId: 'indiana_verdant',
    zoneId: 'technoria_verdant_hub', turnInZoneId: 'technoria_verdant_hub',
    prereqQuestId: 'technoria_6', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 06장 클리어 후 유적지 중앙지 인디아나 대장과 대화',
    story: '석판을 모두 구한 플레이어. 석판들을 이용해 유적지 중앙에 있는 장치를 가동하기 시작하는데……',
    objectiveLabel: '녹색으로 가득 찬 지하 중앙으로 내려가 인디아나 대장의 상태 확인',
    targetType: 'talk_indiana_verdant', targetCount: 1,
    cutsceneId: 'cutscene_t7_descent',
    rewardExp: 5500, rewardGold: 4800,
    startDialogLines: [
      '인디아나: "자네가 구해 온 석판들을 장치 홈에 전부 끼워 넣었다네. 잠시 기다려 보게나……"'
    ],
    completeDialogLines: [
      '인디아나: "뭐… 뭐지…… 내가 갑자기 피를 토하다니……"',
      '인디아나: "게다가…… 온몸에서 힘이 쭉 빠져나가는구먼…… 고고학 생활 50년 만에…… 이런 꼴은 또 처음이군……"',
      '인디아나: "하지만…… 여기까지 발을 들였으니…… 절대 멈출 수는 없네…! 내 나이 일흔셋……! 여기서 이깟 일로 주저앉을 수는 없다네……!!"'
    ]
  },
  {
    id: 'technoria_8', num: 8, category: 'mystic',
    title: '테크노리아 08장 : 녹광석 보관실의 석판들',
    giver: '고고학자 대장 인디아나 (☢️ 녹색으로 가득 찬 지하 중앙)', giverId: 'indiana_verdant', turnInNpcId: 'indiana_verdant',
    zoneId: 'technoria_ore_vault_1', turnInZoneId: 'technoria_verdant_hub',
    prereqQuestId: 'technoria_7', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 07장 클리어 후 녹색 지하 중앙 인디아나 대장과 대화',
    story: '장치를 가동해 녹색 빛으로 가득한 지하로 내려간 플레이어와 인디아나. 그런데 인디아나의 상태가 심상치 않다…! 어서 조사를 마치고 무사히 귀환하자!',
    objectiveLabel: '보관실 01(10% 드롭)·02(AGG-D 칵테일)·03(5% 드롭)에서 녹광석 석판 1~3 획득',
    targetType: 'collect_verdant_tablets', targetCount: 3,
    rewardExp: 9600, rewardGold: 8200,
    startDialogLines: [
      '인디아나: "쿨럭! 쿨럭!…… 허억…… 시간이 지날수록 증상이 더 심해지는군…… 어서 조사를 마쳐야겠어……"',
      '인디아나: "일단 보아하니…… 굳게 닫혀 있는 저 문이…… 몹시 수상하군…… 저곳 역시 지나가려면 지난번에 구했던 석판 3개가 필요한 것인가……"',
      '인디아나: "그런데…… 어째서인지 주변에서 불길하고 기괴한 소리가 들려오는구먼…… 꼭…… 좀비 같은 울음소리가……"',
      '인디아나: "…… 뭘 멀뚱히 보고만 있나…… 어서 구해 오지 않고…… 쿠울럭! 어서…! 어서 구해 오게나……!!"'
    ],
    completeDialogLines: [
      '인디아나: "쿨럭! 허억… 허억…… 이제야 돌아왔는가…… 아무리 자네라도…… 그 흉측한 좀비 놈들에겐 꽤나 애를 먹었나 보군……"',
      '인디아나: "일단…… 용케 구해 왔나 보군…… 가져왔으면 뜸 들이지 말고 내놓게나…… 어서 이 불길한 곳을 빠져나가고 싶으니……"',
      '인디아나: "그리고…… 혹시라도 그 썩어 빠진 놈들에게 물렸다면…… 석판만 넘겨주고 당장 꺼지시게……"'
    ]
  },
  {
    id: 'technoria_9', num: 9, category: 'mystic',
    title: '테크노리아 09장 : 녹광의 괴물 베놈 어보미네이션',
    giver: '고고학자 대장 인디아나 (☢️ 녹색으로 가득 찬 지하 중앙)', giverId: 'indiana_verdant', turnInNpcId: 'indiana_corridor',
    zoneId: 'technoria_device_corridor', turnInZoneId: 'technoria_device_corridor',
    prereqQuestId: 'technoria_8', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 08장 클리어 후 녹색 지하 중앙 인디아나 대장과 대화',
    story: '지하에서 석판 3개를 모두 구한 뒤, 불길한 장소에서 빠져나가려는 플레이어와 인디아나. 그런데… 탈출하는 도중, 말로는 표현할 수 없을 만큼 끔찍한 존재를 마주치고 마는데……',
    objectiveLabel: '고대의 장치들로 둘러싸인 통로에서 베놈 어보미네이션 처치 후 인디아나와 대화',
    targetType: 'abomination_kill', targetCount: 1,
    cutsceneId: 'cutscene_t9_abomination',
    rewardExp: 12500, rewardGold: 11000,
    startDialogLines: [
      '인디아나: "일단 자네가 가져온 석판들을 저기에 끼웠다네…… 다행히 규격이 딱 들어맞는구먼……"',
      '인디아나: "쿨럭! 허억…… 어서 빠져나가세…… 여기에 계속 있다간 성한 몸으로 나가지 못하겠어……"'
    ],
    completeDialogLines: [
      '인디아나: "허억…… 허억…… 방… 방금 그건 대체 뭐였나…… 차마 눈 뜨고는 볼 수 없는 끔찍한 몰골이었어……"',
      '인디아나: "하마터면 내 50년 고고학 인생을 이런 음침한 곳에서 허무하게 마감할 뻔했네…… 자네도 별 탈 없어 보이는군……"',
      '인디아나: "…… 크… 크흠! 딱… 딱히 자네가 걱정돼서 그런 건 아닐세! 그… 그저…… 내 든든한 보디가드를 잃을까 봐 염려했을 뿐이야!"',
      '인디아나: "아… 아무튼……! 앞쪽에 통로가 열린 모양이니…… 어서 서두르세……!"'
    ]
  },
  {
    id: 'technoria_10', num: 10, category: 'mystic',
    title: '테크노리아 10장 : 골렘 제조실의 3개 보안 카드',
    giver: '고고학자 대장 인디아나 (🤖 골렘 제조실 중앙)', giverId: 'indiana_golem', turnInNpcId: 'indiana_golem',
    zoneId: 'technoria_golem_room_1', turnInZoneId: 'technoria_golem_hub',
    prereqQuestId: 'technoria_9', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 09장 클리어 후 골렘 제조실 중앙 인디아나 대장과 대화',
    story: '마침내 불길한 녹색 빛의 지하에서 빠져나온 플레이어와 인디아나. 그들은 슬슬 여정의 종점에 도달하고 있음을 직감한다.',
    objectiveLabel: '제조실 01(AGG-E 미로)·02(AGG-F 30마리)·03(5% 드롭)에서 골렘 석판 1~3 획득',
    targetType: 'collect_golem_tablets', targetCount: 3,
    cutsceneId: 'cutscene_t10_megaquake',
    rewardExp: 15000, rewardGold: 13500,
    startDialogLines: [
      '인디아나: "드디어 빠져나왔군…… 저 기괴한 녹색 빛에서 벗어나니 슬슬 몸 상태도 정상으로 돌아오는 것 같네……"',
      '인디아나: "그나저나…… 실로 경이로운 곳이로군…… 그 오랜 세월이 흘렀는데도 이토록 고도화된 설비들이 여전히 작동하고 있다니……"',
      '인디아나: "문제는 저 기계 녀석들이 우릴 불청객으로 여기고 있다는 점이지…… 이 구역 역시 방이 3개나 딸려 있는 걸 보니…… 또 지긋지긋한 석판 모으기를 시작해야 하는 모양이군……"'
    ],
    completeDialogLines: [
      '인디아나: "호오…… 이번엔 석판 3개를 꽤나 신속하게 확보해 왔구먼…… 제법이야……!"'
    ]
  },
  {
    id: 'technoria_11', num: 11, category: 'mystic',
    title: '테크노리아 11장 : 최심부의 수호 거신 AGG-D0',
    giver: '고고학자 대장 인디아나 (🤖 골렘 제조실 중앙)', giverId: 'indiana_golem', turnInNpcId: 'indiana_camp',
    zoneId: 'technoria_control_room', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_10', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 10장 클리어 후 골렘 제조실 중앙 인디아나 대장과 대화',
    story: '유적지 지진의 진짜 원흉을 눈치챈 인디아나 대장. 플레이어는 인디아나의 가설을 확인하고 폭주를 막기 위해, 최심부의 굳게 닫힌 문 너머로 발을 들이기로 결심하는데……',
    objectiveLabel: '북쪽 ???(발전소 통제실) 진입 후 궁극의 거대 골렘 AGG-D0 토벌',
    targetType: 'aggd0_kill', targetCount: 1,
    cutsceneId: 'cutscene_t11_aggd0_intro',
    endCutsceneId: 'cutscene_t11_aggd0_ending',
    rewardExp: 24000, rewardGold: 22000,
    startDialogLines: [
      '인디아나: "젊은이…! 아무래도…… 이 끔찍한 지진의 원흉이 무엇인지 알아낸 것 같네……"',
      '인디아나: "자세한 이야기를 꺼내기 전에…… 내가 이 섬에 첫발을 디뎠을 때의 일을 먼저 들려주겠네…… 그때 유적지 입구 쪽에 해적 놈들이 진을 치고 있었다네."',
      '인디아나: "그 도적 놈들을 거칠게 내쫓는 과정에서, 놈들이 황급히 흘리고 간 낡은 종이 쪼가리 하나를 주워 살펴보았지……"',
      '인디아나: "물론 너무 낡고 심하게 훼손되어 있어서 도저히 문자를 온전히 읽어낼 수는 없었다네……"',
      '인디아나: "하지만…… 종이 전체가 찢겨 나갔음에도 불구하고…… 하단에 선명하게 남아 있던 그림 하나만큼은 똑똑히 기억하고 있지!"',
      '인디아나: "그건 바로…… 도면 아래쪽에 거대하게 그려져 있던 기괴한 인간형 존재의 설계도였다네!"',
      '인디아나: "처음엔 그저 해적 놈들이 그린 조잡한 낙서인 줄 알고 내팽개쳐 두었건만…… 지금 와서 돌이켜보니, 그 거대한 실루엣이 이곳에서 날뛰는 골렘 녀석들과 소름 끼칠 정도로 똑같더군……"',
      '인디아나: "어쩌면…… 내가 대수롭지 않게 여겼던 그 종이가…… 유적지 최심부의 설계도이자 경고문이었을지도 모르네…… 대체 왜 그런 흉흉한 거신이 그려져 있었던 걸까……?"',
      '인디아나: "내가 50년을 고고학에 몸담았다고 자부했거늘…… 아직도 한참 모자란 풋내기였군…… 젊은이, 혹시 자네가 먼저 저 방 안으로 들어가 조사를 맡아줄 수 있겠나? 다른 누구도 아닌 자네라면 믿고 맡길 수 있을 것 같네……"',
      '인디아나: "난 그사이에 주변 잔해를 샅샅이 뒤져봐야겠네…… 고대인들이 대체 무슨 목적으로 이런 무지막지한 공간을 축조했는지, 그 설계도의 정체가 무엇이었는지 단서를 찾아보겠네."',
      '인디아나: "여기 자네가 모아 온 석판 3개일세. 부디…… 몸조심하게나……!"'
    ],
    completeDialogLines: [
      '인디아나: "무사히 베이스 캠프로 귀환했군! 자, 잠시 숨을 돌리고 다시 이야기하세나."'
    ]
  },
  {
    id: 'technoria_12', num: 12, category: 'mystic',
    title: '테크노리아 12장 : 안개 속 유적의 여운',
    giver: '고고학자 대장 인디아나 (⚙️ 베이스 캠프)', giverId: 'indiana_camp', turnInNpcId: 'seiren_technoria',
    zoneId: 'technoria_base_camp', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_11', prereqMinLevel: 20,
    conditionDesc: '시작 조건: 테크노리아 11장 클리어 후 베이스 캠프 인디아나 대장과 대화',
    story: '조사를 마치고 무사히 베이스캠프로 복귀한 플레이어와 인디아나. 그럼에도 불구하고 인디아나는 큰 의문이 들고 있는데……',
    objectiveLabel: '베이스 캠프의 존슨과 세이렌에게 차례로 소식 전하기',
    targetType: 'technoria_epilogue', targetCount: 1,
    rewardExp: 16000, rewardGold: 18000,
    startDialogLines: [
      '인디아나: "휴~ 무사히 복귀했구먼…! 내 고고학 생활 50년…… 이렇게 힘든 조사는 처음이었네……"',
      '인디아나: "그래도 자네 덕분에 무사히 조사를 마쳤구먼! 자네는 다른 모험가와 달리 개념도 있고 실력도 대단하구먼! 마음 같아선 내 조수로 삼고 싶을 정도야! 하하!"',
      '인디아나: "그런데…… 여전히 풀리지 않는 의문점이 있구먼…… 대체 먼 고대인들의 정체가 무엇이길래 저렇게 끔찍한 걸 만들 수 있었던 거지…?"',
      '인디아나: "그리고…… 저 녀석은 대체 왜 인간에게 그리 큰 증오심을 품고 있었던 건가…… 흐음…………"',
      '인디아나: "확실히 나도 아직 멀었군…… 내가 잠시 생각에 잠겨 있는 사이에 내 조수 녀석한테 좀 다녀와 주겠나? 그 녀석이 내 걱정을 꽤나 많이 하고 있는 것 같아서 말일세."'
    ],
    completeDialogLines: [
      '세이렌: "용사님! 방금 용사님에 대한 소식을 들었답니다!"',
      '세이렌: "거대한 신전인 줄 알았던 이곳이…… 알고 보니 옛날 사람들의 작업장이었다니…… 방금 인디아나 대장님께 들었어요!"',
      '세이렌: "그리고 인디아나 대장님은 옛날 역사를 더 조사하기 위해 곧 다른 곳으로 떠나신다고 하셨고요…!"',
      '세이렌: "아…! 그러고 보니 이곳 고고학자분들은 여전히 조사 중인 것 같더라고요…?"',
      '세이렌: "만약 아직 이곳을 더 조사하고 싶으시다면, 날마다 고고학자분들을 도와주는 것도 괜찮을 것 같네요!"',
      '세이렌: "그분들을 도와드린다면 좋은 보상을 줄지도 모르니까요!"',
      '세이렌: "그동안 조사하시느라 고생 많으셨어요! 용사님 덕분에 옛날 역사가 점점 밝혀지는 것 같네요! 이제 슬슬 푹 쉬고 계세요~! 원하시면 언제든 별장으로 데려다드릴게요~"'
    ]
  }
];

// 오션블루 타운 서브 퀘스트 5종 (sub_5 ~ sub_9)
const V21_OCEANBLUE_SUB_QUESTS = [
  {
    id: 'sub_5', num: 5, category: 'sub',
    title: '서브 5장 : 산호 진주 회수 작전',
    giver: '항구 상인 코랄 (🌊 오션블루 타운)', giverId: 'merchant_coral', turnInNpcId: 'merchant_coral',
    zoneId: 'flower_island_1', turnInZoneId: 'oceanblue_town',
    prereqQuestId: 'main_7', prereqMinLevel: 13,
    conditionDesc: '시작 조건: Lv.13 이상 · 메인 7장 클리어 후 오션블루 타운 상인 코랄과 대화',
    story: '플라워 아일랜드에 출몰한 해적들이 상인 코랄의 귀중한 산호 진주를 훔쳐 달아났다. 화단길의 해적들을 소탕하고 진주를 되찾아 주자.',
    objectiveLabel: '플라워 아일랜드 해적 15마리 처치 후 상인 코랄에게 보고',
    targetType: 'flower_pirate_kill', targetCount: 15,
    rewardExp: 1800, rewardGold: 2000,
    startDialogLines: [
      '상인 코랄: "모험가님! 플라워 아일랜드의 해적 녀석들이 제 상자에서 산호 진주를 훔쳐 갔어요!"',
      '상인 코랄: "화단길 해적 15마리만 혼내주고 진주를 회수해 주실 수 있을까요?"'
    ],
    completeDialogLines: [
      '상인 코랄: "정말 감사해요! 덕분에 항구 거래에 차질이 없게 됐어요."',
      '상인 코랄: "여기 약속드린 사례금입니다!"'
    ]
  },
  {
    id: 'sub_6', num: 6, category: 'sub',
    title: '서브 6장 : 비어 케이브의 소란 진압',
    giver: '오션블루 촌장 마리나 (🌊 오션블루 타운)', giverId: 'mayor_marina', turnInNpcId: 'mayor_marina',
    zoneId: 'beer_cave_1', turnInZoneId: 'oceanblue_town',
    prereqQuestId: 'main_12', prereqMinLevel: 16,
    conditionDesc: '시작 조건: Lv.16 이상 · 메인 12장 클리어 후 오션블루 타운 촌장 마리나와 대화',
    story: '비어 케이브에서 바이킹들이 술에 취해 항구 인근까지 소란을 피우고 있다. 동굴 통로의 바이킹들을 제압해 항구의 평화를 지키자.',
    objectiveLabel: '비어 케이브 바이킹 15마리 처치 후 촌장 마리나에게 보고',
    targetType: 'viking_kill', targetCount: 15,
    rewardExp: 2600, rewardGold: 2800,
    startDialogLines: [
      '촌장 마리나: "비어 케이브의 바이킹들이 요즘 부쩍 난폭해져서 주민들이 불안해하고 있어요."',
      '촌장 마리나: "동굴 통로의 바이킹 15마리만 진압해 주시겠어요?"'
    ],
    completeDialogLines: [
      '촌장 마리나: "역시 든든하시네요! 항구가 한결 조용해졌어요."',
      '촌장 마리나: "정말 고맙습니다!"'
    ]
  },
  {
    id: 'sub_7', num: 7, category: 'sub',
    title: '서브 7장 : 찢어진 항해도 조각 추적',
    giver: '항해사 세이렌 (🌊 오션블루 타운)', giverId: 'navigator_seiren', turnInNpcId: 'navigator_seiren',
    zoneId: 'pirate_path_1', turnInZoneId: 'oceanblue_town',
    prereqQuestId: 'main_16', prereqMinLevel: 19,
    conditionDesc: '시작 조건: Lv.19 이상 · 메인 16장 클리어 후 오션블루 타운 세이렌과 대화',
    story: '항해사 세이렌이 오션블루 인근 해역의 오래된 항해도를 복원하려 한다. 해적들의 길목에 숨은 검은 로브 무리를 소탕해 단서를 모으자.',
    objectiveLabel: '해적들의 길목 검은 로브 15마리 처치 후 세이렌에게 보고',
    targetType: 'black_robe_kill', targetCount: 15,
    rewardExp: 3400, rewardGold: 3600,
    startDialogLines: [
      '세이렌: "용사님~ 해적들의 길목에 있는 검은 로브 무리가 오래된 항해도 사본을 갖고 있대요!"',
      '세이렌: "15명만 제압하고 단서를 챙겨 주실래요?"'
    ],
    completeDialogLines: [
      '세이렌: "와~ 항해도 복원에 큰 도움이 됐어요!"',
      '세이렌: "용사님 최고예요~!"'
    ]
  },
  {
    id: 'sub_8', num: 8, category: 'sub',
    title: '서브 8장 : 해적선 잔당 소탕 의뢰',
    giver: '해안 상인 코랄 (🌊 오션블루 타운)', giverId: 'merchant_coral', turnInNpcId: 'merchant_coral',
    zoneId: 'pirate_ship_1', turnInZoneId: 'oceanblue_town',
    prereqQuestId: 'main_17', prereqMinLevel: 21,
    conditionDesc: '시작 조건: Lv.21 이상 · 메인 17장 클리어 후 오션블루 타운 상인 코랄과 대화',
    story: '상인 코랄이 해적 대형 선박 내부에 남아 있는 강철 보급품을 회수하려 한다. 선박 내부의 정예 해적들을 정리해 주자.',
    objectiveLabel: '해적 대형 선박 내부 몬스터 15마리 처치 후 상인 코랄에게 보고',
    targetType: 'pirate_ship_kill', targetCount: 15,
    rewardExp: 4200, rewardGold: 4500,
    startDialogLines: [
      '상인 코랄: "해적 선박 내부에 아직 정예 해적 잔당이 남아 있다더군요!"',
      '상인 코랄: "15마리만 쓸어주시면 보급품을 회수해 좋은 물건을 만들 수 있을 텐데, 부탁드려요!"'
    ],
    completeDialogLines: [
      '상인 코랄: "하하! 깔끔하게 정리해 주셨네요!"',
      '상인 코랄: "여기 보수랑 덤이에요!"'
    ]
  },
  {
    id: 'sub_9', num: 9, category: 'sub',
    title: '서브 9장 : 푸른 바다의 완전한 평화',
    giver: '오션블루 촌장 마리나 (🌊 오션블루 타운)', giverId: 'mayor_marina', turnInNpcId: 'mayor_marina',
    zoneId: 'vs_pirate_queen', turnInZoneId: 'oceanblue_town',
    prereqQuestId: 'main_20', prereqMinLevel: 22,
    conditionDesc: '시작 조건: Lv.22 이상 · 메인 20장 클리어 후 오션블루 타운 촌장 마리나와 대화',
    story: '해적 여왕의 잔존 세력이 다시 세를 불리지 못하도록 『해왕』 세라피리아 더 파이럿과 한 번 더 실력을 겨뤄 항구의 안전을 확고히 하자.',
    objectiveLabel: '『해왕』 세라피리아 더 파이럿 1회 토벌 후 촌장 마리나에게 보고',
    targetType: 'seraphiria_kill', targetCount: 1,
    rewardExp: 6500, rewardGold: 7500,
    startDialogLines: [
      '촌장 마리나: "해적 잔당이 다시 모이려 한다는 첩보가 들어왔어요."',
      '촌장 마리나: "바쁘시겠지만 세라피리아를 한 번 더 제압해 주실 수 있을까요?"'
    ],
    completeDialogLines: [
      '촌장 마리나: "덕분에 오션블루 타운이 완전히 안심할 수 있게 됐어요!"',
      '촌장 마리나: "정말 감사합니다!"'
    ]
  }
];

// 일일 퀘스트 12종 — 「테크노리아」에서의 조사 (KST 00:00 초기화, technoria_12 완료 후 해금)
const V21_DAILY_QUESTS = [
  {
    id: 'daily_1', num: 1, category: 'daily',
    title: '[일일] 기계 슬라임 개체 수 조사',
    giver: '고고학자 노아 (⚙️ 베이스 캠프)', giverId: 'arch_camp_3', turnInNpcId: 'arch_camp_3',
    zoneId: 'technoria_ruins_road', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 노아와 대화',
    story: '유적지로 향하는 길의 안전을 확보하기 위해 기계 슬라임들을 정리해 달라는 일일 조사 의뢰입니다.',
    objectiveLabel: '기계 슬라임 계열 15마리 처치 후 노아에게 보고',
    targetType: 'mech_slime_kill', targetCount: 15,
    rewardExp: 5175, rewardGold: 2200, rewardItems: [{ id: 'ancient_part', count: 2 }, { id: 'potion_elixir', count: 2 }],
    startDialogLines: ['고고학자 노아: "오늘도 유적지 길목에 기계 슬라임이 많이 늘어났네요. 15마리만 정리해 주시면 고대의 부품을 사례로 드릴게요!"'],
    completeDialogLines: ['고고학자 노아: "수고하셨습니다! 덕분에 조사팀 이동이 한결 안전해졌어요."']
  },
  {
    id: 'daily_2', num: 2, category: 'daily',
    title: '[일일] 메카닉 모스키토 방역 지원',
    giver: '고고학자 노아 (⚙️ 베이스 캠프)', giverId: 'arch_camp_3', turnInNpcId: 'arch_camp_3',
    zoneId: 'technoria_ruins_center', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 노아와 대화',
    story: '유적지 내부에 들끓는 메카닉 모스키토 무리를 퇴치해 조사를 돕는 일일 의뢰입니다.',
    objectiveLabel: '메카닉 모스키토 15마리 처치 후 노아에게 보고',
    targetType: 'mech_mosquito_kill', targetCount: 15,
    rewardExp: 6210, rewardGold: 2600, rewardItems: [{ id: 'ancient_part', count: 3 }, { id: 'potion_elixir', count: 2 }],
    startDialogLines: ['고고학자 노아: "유적지 중앙과 방들에 메카닉 모스키토가 너무 많아졌어요. 15마리만 처리해 주시겠어요?"'],
    completeDialogLines: ['고고학자 노아: "정말 감사합니다! 여기 고대의 부품과 엘릭서입니다."']
  },
  {
    id: 'daily_3', num: 3, category: 'daily',
    title: '[일일] 고대 연산 칩 회수',
    giver: '고고학자 노아 (⚙️ 베이스 캠프)', giverId: 'arch_camp_3', turnInNpcId: 'arch_camp_3',
    zoneId: 'technoria_ruins_room_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 노아와 대화',
    story: '기계형 몬스터들에게서 일정 확률로 떨어지는 고대 연산 칩 3개를 모아 오는 연구 의뢰입니다.',
    objectiveLabel: '기계 슬라임·모스키토 처치로 고대 연산 칩 3개 수집 후 노아에게 보고',
    targetType: 'collect_daily_mech_chip', targetCount: 3,
    rewardExp: 7038, rewardGold: 3000, rewardItems: [{ id: 'ancient_part', count: 3 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 노아: "기계 슬라임이나 모스키토에게서 나오는 고대 연산 칩 3개만 모아 주실 수 있나요? 분석에 꼭 필요해요!"'],
    completeDialogLines: ['고고학자 노아: "완벽한 상태의 연산 칩이네요! 오늘도 큰 도움이 됐습니다."']
  },
  {
    id: 'daily_4', num: 4, category: 'daily',
    title: '[일일] 녹광 좀비 정화 작업',
    giver: '고고학자 리암 (⚙️ 베이스 캠프)', giverId: 'arch_camp_1', turnInNpcId: 'arch_camp_1',
    zoneId: 'technoria_ore_vault_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 리암과 대화',
    story: '녹광석 보관실의 녹광 좀비들을 정리해 지하 조사를 돕는 일일 의뢰입니다.',
    objectiveLabel: '녹광 좀비 계열 15마리 처치 후 리암에게 보고',
    targetType: 'verdant_zombie_kill', targetCount: 15,
    rewardExp: 8694, rewardGold: 3600, rewardItems: [{ id: 'verdant_ore', count: 2 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 리암: "지하 녹광석 보관실의 좀비들이 다시 모여들고 있습니다. 15마리만 정리해 주시면 녹광석을 챙겨 드리겠습니다."'],
    completeDialogLines: ['고고학자 리암: "고생 많으셨습니다! 여기 녹광석과 보급품입니다."']
  },
  {
    id: 'daily_5', num: 5, category: 'daily',
    title: '[일일] 침식된 변이체 집중 토벌',
    giver: '고고학자 리암 (⚙️ 베이스 캠프)', giverId: 'arch_camp_1', turnInNpcId: 'arch_camp_1',
    zoneId: 'technoria_ore_vault_3', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 리암과 대화',
    story: '위험도가 높은 변형·침식 녹광 좀비를 소탕하는 일일 의뢰입니다.',
    objectiveLabel: '변형·침식 녹광 좀비 12마리 처치 후 리암에게 보고',
    targetType: 'verdant_elite_kill', targetCount: 12,
    rewardExp: 9936, rewardGold: 4200, rewardItems: [{ id: 'verdant_ore', count: 3 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 리암: "보관실 02와 03의 변형·침식 녹광 좀비가 특히 위험합니다. 12마리만 토벌해 주시겠습니까?"'],
    completeDialogLines: ['고고학자 리암: "역시 모험가님이십니다. 안전하게 조사할 수 있겠네요!"']
  },
  {
    id: 'daily_6', num: 6, category: 'daily',
    title: '[일일] 농축 녹광 시료 채취',
    giver: '고고학자 리암 (⚙️ 베이스 캠프)', giverId: 'arch_camp_1', turnInNpcId: 'arch_camp_1',
    zoneId: 'technoria_ore_vault_2', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 리암과 대화',
    story: '녹광 좀비들에게서 일정 확률로 얻는 농축 녹광 시료 3개를 모아 오는 연구 의뢰입니다.',
    objectiveLabel: '녹광 좀비 계열 처치로 농축 녹광 시료 3개 수집 후 리암에게 보고',
    targetType: 'collect_daily_verdant_sample', targetCount: 3,
    rewardExp: 10764, rewardGold: 4500, rewardItems: [{ id: 'verdant_ore', count: 3 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 리암: "녹광석의 독성 성분을 해독할 연구를 하고 있습니다. 녹광 좀비에게서 농축 녹광 시료 3개만 채취해 주세요."'],
    completeDialogLines: ['고고학자 리암: "귀중한 시료 감사합니다! 연구가 크게 진전되겠군요."']
  },
  {
    id: 'daily_7', num: 7, category: 'daily',
    title: '[일일] 골렘 제조실 순찰',
    giver: '고고학자 클라라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_2', turnInNpcId: 'arch_camp_2',
    zoneId: 'technoria_golem_room_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 클라라와 대화',
    story: '골렘 제조실의 AGG-D1~3 기체들을 정리해 심층부 안전을 확보하는 일일 의뢰입니다.',
    objectiveLabel: 'AGG-D1~3 골렘 12마리 처치 후 클라라에게 보고',
    targetType: 'golem_kill', targetCount: 12,
    rewardExp: 12834, rewardGold: 5500, rewardItems: [{ id: 'golem_fragment', count: 2 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 클라라: "골렘 제조실의 AGG-D 기체들이 아직도 자율 가동 중이에요. 12기만 정지시켜 주실 수 있나요?"'],
    completeDialogLines: ['고고학자 클라라: "대단해요! 여기 골렘의 파편과 보급품 챙겨 가세요!"']
  },
  {
    id: 'daily_8', num: 8, category: 'daily',
    title: '[일일] 골렘 제어 코어 회수',
    giver: '고고학자 클라라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_2', turnInNpcId: 'arch_camp_2',
    zoneId: 'technoria_golem_room_3', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 클라라와 대화',
    story: 'AGG-D 시리즈에게서 떨어지는 골렘 제어 코어 조각 3개를 회수하는 의뢰입니다.',
    objectiveLabel: 'AGG-D1~3 처치로 골렘 제어 코어 조각 3개 수집 후 클라라에게 보고',
    targetType: 'collect_daily_golem_core', targetCount: 3,
    rewardExp: 14076, rewardGold: 6000, rewardItems: [{ id: 'golem_fragment', count: 3 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 클라라: "고대 골렘들의 연산 구조를 해독하려면 제어 코어 조각 3개가 필요해요. 부탁드려도 될까요?"'],
    completeDialogLines: ['고고학자 클라라: "덕분에 고대 공학 복원에 한 걸음 더 가까워졌어요!"']
  },
  {
    id: 'daily_9', num: 9, category: 'daily',
    title: '[일일] 훼손된 고대 기록판 수집',
    giver: '고고학자 클라라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_2', turnInNpcId: 'arch_camp_2',
    zoneId: 'technoria_ruins_center', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 클라라와 대화',
    story: '테크노리아 전역의 몬스터에게서 발견되는 고대 기록판 3개를 모아 오는 의뢰입니다.',
    objectiveLabel: '테크노리아 몬스터 처치로 훼손된 고대 기록판 3개 수집 후 클라라에게 보고',
    targetType: 'collect_daily_ancient_log', targetCount: 3,
    rewardExp: 11592, rewardGold: 5000, rewardItems: [{ id: 'ancient_part', count: 2 }, { id: 'verdant_ore', count: 2 }, { id: 'golem_fragment', count: 1 }],
    startDialogLines: ['고고학자 클라라: "유적 전역에 흩어진 고대 기록판 3개만 회수해 주시면 다양한 제작 재료를 드릴게요!"'],
    completeDialogLines: ['고고학자 클라라: "정말 귀한 자료예요! 약속드린 제작 재료들입니다."']
  },
  {
    id: 'daily_10', num: 10, category: 'daily',
    title: '[일일] 고대 보안 단말기 점검 (뱀 게임)',
    giver: '고고학자 엘라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_4', turnInNpcId: 'arch_camp_4',
    zoneId: 'technoria_ruins_entrance', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 엘라와 대화',
    story: '유적지 입구 출입 장치의 보안 프로그램을 재점검해 달라는 일일 미니게임 의뢰입니다.',
    objectiveLabel: '유적지 입구 출입 장치에서 뱀 게임 1회 클리어 후 엘라에게 보고',
    targetType: 'daily_minigame_snake', targetCount: 1,
    minigameId: 'snake',
    rewardExp: 7866, rewardGold: 3500, rewardItems: [{ id: 'ancient_part', count: 3 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 엘라: "유적지 입구의 출입 장치 보안 프로그램이 매일 재인증을 요구하더라고요. 출입 장치에 말을 걸어 뱀 게임을 한 번 클리어해 주시겠어요?"'],
    completeDialogLines: ['고고학자 엘라: "덕분에 오늘도 출입문이 안정적으로 유지되겠어요! 감사해요!"']
  },
  {
    id: 'daily_11', num: 11, category: 'daily',
    title: '[일일] 단말기 연산 테스트 (샤프심 / 홈런)',
    giver: '고고학자 엘라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_4', turnInNpcId: 'arch_camp_4',
    zoneId: 'technoria_ruins_room_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 엘라와 대화',
    story: '유적지 방 01(AGG-A) 또는 02(AGG-B)의 인증 미니게임을 클리어해 단말기 동작을 점검하는 일일 의뢰입니다.',
    objectiveLabel: 'AGG-A(샤프심) 또는 AGG-B(홈런) 미니게임 1회 클리어 후 엘라에게 보고',
    targetType: 'daily_minigame_ab', targetCount: 1,
    rewardExp: 9522, rewardGold: 4200, rewardItems: [{ id: 'verdant_ore', count: 3 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 엘라: "유적지 방 01의 AGG-A나 방 02의 AGG-B 단말기 중 하나를 테스트해 주세요! 미니게임을 1회 클리어하시면 됩니다."'],
    completeDialogLines: ['고고학자 엘라: "단말기 로그가 아주 정상적이네요! 여기 보상입니다."']
  },
  {
    id: 'daily_12', num: 12, category: 'daily',
    title: '[일일] 심층 미로 보안 점검 (미로 탈출)',
    giver: '고고학자 엘라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_4', turnInNpcId: 'arch_camp_4',
    zoneId: 'technoria_golem_room_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 엘라와 대화',
    story: '골렘 제조실 01의 AGG-E 단말기에서 미로 탈출 인증 프로그램을 점검하는 일일 의뢰입니다.',
    objectiveLabel: '골렘 제조실 01의 AGG-E에서 미로 탈출 1회 클리어 후 엘라에게 보고',
    targetType: 'daily_minigame_maze', targetCount: 1,
    minigameId: 'maze',
    rewardExp: 12420, rewardGold: 5500, rewardItems: [{ id: 'golem_fragment', count: 3 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 엘라: "골렘 제조실 01의 AGG-E 단말기 미로 보안 프로그램을 점검해 주세요! 60초 안에 클리어하고 돌아오시면 골렘의 파편을 드릴게요."'],
    completeDialogLines: ['고고학자 엘라: "훌륭해요! 덕분에 심층부 보안 장치 분석에 큰 도움이 됐습니다."']
  },
  {
    id: 'daily_13', num: 13, category: 'daily',
    title: '[일일] 유적지 중앙 경계 순찰',
    giver: '고고학자 노아 (⚙️ 베이스 캠프)', giverId: 'arch_camp_1', turnInNpcId: 'arch_camp_1',
    zoneId: 'technoria_ruins_center', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 노아와 대화',
    story: '유적지 중앙 구역의 기계 몬스터들을 정리해 조사대 이동 경로를 확보하는 일일 의뢰입니다.',
    objectiveLabel: '유적지 중앙 구역 몬스터 15마리 처치 후 노아에게 보고',
    targetType: 'ruins_center_kill', targetCount: 15,
    rewardExp: 6120, rewardGold: 2800, rewardItems: [{ id: 'ancient_part', count: 3 }, { id: 'potion_elixir', count: 2 }],
    startDialogLines: ['고고학자 노아: "유적지 중앙 구역에 기계 개체들이 다시 몰려들고 있습니다. 15마리만 정리해 주실 수 있을까요?"'],
    completeDialogLines: ['고고학자 노아: "덕분에 조사대가 안전하게 통행할 수 있겠습니다! 보상을 받아 주세요."']
  },
  {
    id: 'daily_14', num: 14, category: 'daily',
    title: '[일일] 헤모드론 퀸 재토벌 작전',
    giver: '고고학자 노아 (⚙️ 베이스 캠프)', giverId: 'arch_camp_1', turnInNpcId: 'arch_camp_1',
    zoneId: 'technoria_ruins_room_3', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 노아와 대화',
    story: '유적지 방 03에 재출현한 헤모드론 퀸을 제압해 추가 피해 확산을 막는 일일 보스 토벌 의뢰입니다.',
    objectiveLabel: '헤모드론 퀸 1회 처치 후 노아에게 보고',
    targetType: 'hemodrone_kill', targetCount: 1,
    rewardExp: 12960, rewardGold: 5200, rewardItems: [{ id: 'ancient_part', count: 4 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 노아: "유적지 방 03에서 헤모드론 퀸의 비행 신호가 다시 포착됐습니다! 한 번 제압하고 돌아와 주시겠습니까?"'],
    completeDialogLines: ['고고학자 노아: "역시 대단하십니다! 헤모드론 퀸을 단독으로 제압하시다니, 여기 특급 보상입니다."']
  },
  {
    id: 'daily_15', num: 15, category: 'daily',
    title: '[일일] 녹광 지대 심층 정찰',
    giver: '고고학자 리암 (⚙️ 베이스 캠프)', giverId: 'arch_camp_2', turnInNpcId: 'arch_camp_2',
    zoneId: 'technoria_verdant_1', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 리암과 대화',
    story: '녹광석에 뒤덮인 지하 구역(01~03)을 순찰하며 몬스터 개체 수를 줄이는 일일 의뢰입니다.',
    objectiveLabel: '녹광 지대 구역 몬스터 18마리 처치 후 리암에게 보고',
    targetType: 'verdant_zone_kill', targetCount: 18,
    rewardExp: 9360, rewardGold: 4000, rewardItems: [{ id: 'verdant_ore', count: 3 }, { id: 'potion_elixir', count: 3 }],
    startDialogLines: ['고고학자 리암: "지하 녹광 지대 전역의 오염 수치가 다시 올라가고 있어요. 녹광 지대 몬스터 18마리를 처치해 주세요!"'],
    completeDialogLines: ['고고학자 리암: "수고하셨어요! 덕분에 지하 측정 작업이 한결 수월해졌습니다."']
  },
  {
    id: 'daily_16', num: 16, category: 'daily',
    title: '[일일] 베놈 어보미네이션 위험 제거',
    giver: '고고학자 리암 (⚙️ 베이스 캠프)', giverId: 'arch_camp_2', turnInNpcId: 'arch_camp_2',
    zoneId: 'technoria_device_corridor', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 리암과 대화',
    story: '장치 통로에 재출현한 침식된 베놈 어보미네이션을 토벌하는 고난도 일일 보스 의뢰입니다.',
    objectiveLabel: '침식된 베놈 어보미네이션 1회 처치 후 리암에게 보고',
    targetType: 'abomination_kill', targetCount: 1,
    rewardExp: 15480, rewardGold: 6500, rewardItems: [{ id: 'verdant_ore', count: 4 }, { id: 'potion_elixir', count: 5 }],
    startDialogLines: ['고고학자 리암: "장치 통로에 침식된 베놈 어보미네이션이 또다시 모습을 드러냈습니다! 위험하지만 한 번만 토벌해 주실 수 있을까요?"'],
    completeDialogLines: ['고고학자 리암: "정말 무사히 돌아오셨군요! 최우선 위험 개체를 제거해 주셔서 감사합니다."']
  },
  {
    id: 'daily_17', num: 17, category: 'daily',
    title: '[일일] 대형 경비 골렘 집중 토벌',
    giver: '고고학자 클라라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_3', turnInNpcId: 'arch_camp_3',
    zoneId: 'technoria_golem_room_2', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 클라라와 대화',
    story: '골렘 제조실 심층의 상위 모델(AGG-D2·AGG-D3)을 집중 해체해 안전을 확보하는 일일 의뢰입니다.',
    objectiveLabel: 'AGG-D2·AGG-D3 골렘 10마리 처치 후 클라라에게 보고',
    targetType: 'golem_heavy_kill', targetCount: 10,
    rewardExp: 13680, rewardGold: 5800, rewardItems: [{ id: 'golem_fragment', count: 3 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 클라라: "제조실 안쪽의 AGG-D2와 AGG-D3 개체들이 과열 폭주 징후를 보이고 있습니다. 10기만 집중 제압해 주세요."'],
    completeDialogLines: ['고고학자 클라라: "완벽한 처리입니다! 회수된 파편 중 일부를 보상으로 드리겠습니다."']
  },
  {
    id: 'daily_18', num: 18, category: 'daily',
    title: '[일일] AGG-D0 시스템 과부하 제압',
    giver: '고고학자 클라라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_3', turnInNpcId: 'arch_camp_3',
    zoneId: 'technoria_control_room', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 클라라와 대화',
    story: '발전소 통제실의 최종 보스 AGG-D0가 재기동할 때마다 제압하는 최고 난이도 일일 보스 의뢰입니다.',
    objectiveLabel: '발전소 통제실의 AGG-D0 1회 처치 후 클라라에게 보고',
    targetType: 'aggd0_kill', targetCount: 1,
    rewardExp: 18720, rewardGold: 8500, rewardItems: [{ id: 'golem_fragment', count: 5 }, { id: 'potion_elixir', count: 6 }],
    startDialogLines: ['고고학자 클라라: "발전소 통제실의 AGG-D0 예비 전력이 다시 켜졌습니다! 가장 위험한 임무이지만 AGG-D0를 한 번 더 제압해 주실 수 있을까요?"'],
    completeDialogLines: ['고고학자 클라라: "믿기지 않는 실력이군요! 최고 등급 보상을 준비했습니다."']
  },
  {
    id: 'daily_19', num: 19, category: 'daily',
    title: '[일일] 비상 단말기 점검 (칵테일 흔들기)',
    giver: '고고학자 엘라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_4', turnInNpcId: 'arch_camp_4',
    zoneId: 'technoria_verdant_2', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 엘라와 대화',
    story: '녹광 지대 02의 AGG-D 비상 전원을 임시 가동해 칵테일 흔들기 인증 프로그램을 점검하는 일일 미니게임 의뢰입니다.',
    objectiveLabel: '녹광 지대 02의 AGG-D에서 칵테일 흔들기 1회 클리어 후 엘라에게 보고',
    targetType: 'daily_minigame_cocktail', targetCount: 1,
    minigameId: 'cocktail',
    rewardExp: 10080, rewardGold: 4500, rewardItems: [{ id: 'verdant_ore', count: 3 }, { id: 'potion_elixir', count: 4 }],
    startDialogLines: ['고고학자 엘라: "녹광 지대 02에 있는 AGG-D 단말기에 비상 전원을 연결해 두었어요! 칵테일 흔들기 미니게임을 1회 클리어하고 로그를 가져와 주세요."'],
    completeDialogLines: ['고고학자 엘라: "팔이 꽤 뻐근하셨겠네요! 데이터 복구에 큰 도움이 됐어요. 여기 보상입니다!"']
  },
  {
    id: 'daily_20', num: 20, category: 'daily',
    title: '[일일] 테크노리아 전역 소탕 지원',
    giver: '고고학자 엘라 (⚙️ 베이스 캠프)', giverId: 'arch_camp_4', turnInNpcId: 'arch_camp_4',
    zoneId: 'technoria_ruins_entrance', turnInZoneId: 'technoria_base_camp',
    prereqQuestId: 'technoria_12', prereqMinLevel: 20,
    conditionDesc: '테크노리아 12장 클리어 후 매일(KST 00:00 초기화) 고고학자 엘라와 대화',
    story: '테크노리아 섬 전 구역의 몬스터를 자유롭게 사냥하며 조사대 안전을 지원하는 일일 의뢰입니다.',
    objectiveLabel: '테크노리아 전 구역 몬스터 25마리 처치 후 엘라에게 보고',
    targetType: 'technoria_any_kill', targetCount: 25,
    rewardExp: 11880, rewardGold: 5200, rewardItems: [{ id: 'ancient_part', count: 2 }, { id: 'verdant_ore', count: 2 }, { id: 'golem_fragment', count: 2 }],
    startDialogLines: ['고고학자 엘라: "오늘 테크노리아 전역에서 몬스터 활동이 활발하대요! 어느 구역이든 상관없으니 테크노리아 몬스터 25마리만 정리해 주세요."'],
    completeDialogLines: ['고고학자 엘라: "고생 많으셨어요! 유적·녹광·골렘 재료를 골고루 챙겨 드릴게요."']
  }
];

if (typeof QUESTS !== 'undefined' && Array.isArray(QUESTS)) {
  const existingIds = new Set(QUESTS.map(q => q.id));
  [...V21_MYSTIC_QUESTS, ...V21_OCEANBLUE_SUB_QUESTS, ...V21_DAILY_QUESTS].forEach(q => {
    if (!existingIds.has(q.id)) QUESTS.push(q);
  });
}

// ============================================================================
// 3. 한국 시간(KST, UTC+9) 기준 일일 퀘스트 자정(00:00) 자동 초기화 유틸리티
// ============================================================================
function getCurrentKstDateString() {
  const now = new Date();
  const kstMs = now.getTime() + (9 * 60 * 60 * 1000);
  const kst = new Date(kstMs);
  const y = kst.getUTCFullYear();
  const m = String(kst.getUTCMonth() + 1).padStart(2, '0');
  const d = String(kst.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DAILY_QUEST_LIMIT_PER_DAY = 4;

function pickRandomDailyQuestIds(count = DAILY_QUEST_LIMIT_PER_DAY, seedIds = []) {
  const validSet = new Set(V21_DAILY_QUESTS.map(dq => dq.id));
  const picked = [];
  for (const sid of (seedIds || [])) {
    if (validSet.has(sid) && !picked.includes(sid) && picked.length < count) {
      picked.push(sid);
    }
  }
  const pool = V21_DAILY_QUESTS.map(dq => dq.id).filter(id => !picked.includes(id));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  while (picked.length < count && pool.length > 0) {
    picked.push(pool.shift());
  }
  return picked;
}

function ensureTodayDailyQuestPool() {
  if (typeof state === 'undefined' || !state) return [];
  const validSet = new Set(V21_DAILY_QUESTS.map(dq => dq.id));
  const existing = Array.isArray(state.dailyQuestIds)
    ? [...new Set(state.dailyQuestIds.filter(id => validSet.has(id)))]
    : [];
  if (existing.length === DAILY_QUEST_LIMIT_PER_DAY) {
    state.dailyQuestIds = existing;
    return state.dailyQuestIds;
  }
  // 기존 세이브에 이미 진행 중이거나 완료한 일일 퀘스트가 있다면 우선 유지한 채 4개로 채움
  const activeOrDone = V21_DAILY_QUESTS
    .filter(dq => {
      const st = state.questStates && state.questStates[dq.id];
      return st && (st.status === 'active' || st.status === 'completed');
    })
    .map(dq => dq.id);
  state.dailyQuestIds = pickRandomDailyQuestIds(DAILY_QUEST_LIMIT_PER_DAY, [...existing, ...activeOrDone]);
  return state.dailyQuestIds;
}

function isDailyQuestAvailableToday(q) {
  if (!q || q.category !== 'daily') return true;
  const pool = ensureTodayDailyQuestPool();
  return pool.includes(q.id);
}

function checkAndResetDailyQuestsKst(silent = false) {
  if (typeof state === 'undefined' || !state) return false;
  const todayKst = getCurrentKstDateString();
  if (!state.dailyQuestDateKst) {
    state.dailyQuestDateKst = todayKst;
    ensureTodayDailyQuestPool();
    return false;
  }
  if (state.dailyQuestDateKst !== todayKst) {
    state.dailyQuestDateKst = todayKst;
    V21_DAILY_QUESTS.forEach(dq => {
      state.questStates[dq.id] = { status: 'unaccepted', progress: 0 };
    });
    state.dailyQuestIds = pickRandomDailyQuestIds(DAILY_QUEST_LIMIT_PER_DAY);
    if (state.player && Array.isArray(state.player.inventory)) {
      const dailyItemIds = new Set(['daily_mech_chip', 'daily_verdant_sample', 'daily_golem_core', 'daily_ancient_log']);
      state.player.inventory = state.player.inventory.filter(it => !dailyItemIds.has(it.id));
    }
    if (!silent && typeof addLog === 'function') {
      addLog(`☀️ [일일 퀘스트 초기화] 한국 시간 자정(${todayKst})이 되어 오늘의 「테크노리아」 일일 조사 퀘스트 ${DAILY_QUEST_LIMIT_PER_DAY}종이 새로 배정되었습니다!`);
    }
    if (typeof renderQuestUI === 'function') renderQuestUI();
    return true;
  }
  ensureTodayDailyQuestPool();
  return false;
}

if (typeof setInterval === 'function') {
  setInterval(() => {
    if (typeof checkAndResetDailyQuestsKst === 'function') {
      checkAndResetDailyQuestsKst(false);
    }
  }, 15000);
}

// ============================================================================
// 4. 퀘스트 진행에 따른 NPC 동적 출현/소멸 통합 판정 함수
// ============================================================================
function isNpcVisibleInZone(npc) {
  if (!npc) return false;
  if (typeof getQuestState !== 'function') return true;

  if (npc.hideAfterQuestCompleted && getQuestState(npc.hideAfterQuestCompleted).status === 'completed') return false;
  if (npc.showAfterQuestCompleted && getQuestState(npc.showAfterQuestCompleted).status !== 'completed') return false;
  if (npc.showWhileQuestActive && getQuestState(npc.showWhileQuestActive).status !== 'active') return false;
  if (npc.showIfQuestStarted) {
    const st = getQuestState(npc.showIfQuestStarted).status;
    if (st !== 'active' && st !== 'completed') return false;
  }
  if (npc.hideIfQuestStarted) {
    const st = getQuestState(npc.hideIfQuestStarted).status;
    if (st === 'active' || st === 'completed') return false;
  }

  const q3 = getQuestState('technoria_3').status;
  const q4 = getQuestState('technoria_4').status;
  const q5 = getQuestState('technoria_5').status;
  const q7 = getQuestState('technoria_7').status;
  const q9 = getQuestState('technoria_9').status;
  const q11 = getQuestState('technoria_11').status;
  const q12 = getQuestState('technoria_12').status;
  const flags = (typeof state !== 'undefined' && state.storyFlags) ? state.storyFlags : {};
  const t3Step = flags.t3Step || 0;
  const t4Cut = Array.isArray(state.seenCutscenes) && state.seenCutscenes.includes('cutscene_t4_quake');

  if (npc.id === 'indiana_camp') {
    if (q12 === 'completed') return false;
    if (q11 === 'completed') return true;
    return !t4Cut && q4 !== 'completed';
  }
  if (npc.id === 'indiana_entrance') {
    return (t4Cut || q4 === 'completed') && q5 === 'unaccepted';
  }
  if (npc.id === 'indiana_center') {
    return (q5 === 'active' || q5 === 'completed') && q7 === 'unaccepted';
  }
  if (npc.id === 'indiana_verdant') {
    return (q7 === 'active' || q7 === 'completed') && q9 !== 'completed';
  }
  if (npc.id === 'indiana_corridor') {
    return q9 === 'active';
  }
  if (npc.id === 'indiana_golem') {
    return q9 === 'completed' && q11 !== 'completed';
  }
  if (npc.id === 'arch_ent_1' || npc.id === 'arch_ent_2') {
    return (t4Cut || q4 === 'completed') && q5 !== 'completed';
  }
  if (npc.id === 'johnson_camp') {
    // 03장에서 유적지 입구로 이동(t3Step >= 2)한 뒤 05장 완료 전까지 캠프에서 사라짐
    const atEntrance = ((q3 === 'active' && t3Step >= 2) || q3 === 'completed') && q5 !== 'completed';
    return !atEntrance;
  }
  if (npc.id === 'johnson_entrance') {
    return ((q3 === 'active' && t3Step >= 2) || q3 === 'completed') && q5 !== 'completed';
  }
  return true;
}

// ============================================================================
// 5. 뱀 게임 시작 헬퍼 & 테크노리아 단계별 NPC 대화 / 장치 미니게임 통합 핸들러
// ============================================================================
function startTechnoriaSnakeMinigame() {
  if (typeof launchMinigame !== 'function') return;
  const q4 = getQuestState('technoria_4');
  const d10 = getQuestState('daily_10');
  launchMinigame('snake', (won) => {
    if (!won) return;
    if (q4.status === 'active' && !(state.storyFlags && state.storyFlags.t4SnakeWon)) {
      state.storyFlags.t4SnakeWon = true;
      state.storyFlags.t4Step = 1;
      addLog('🐍 [뱀 게임 인증 완료!] 유적지 입구의 [출입 장치]에 다시 말을 걸어 출입문을 개방하세요!');
    }
    if (d10.status === 'active' && d10.progress < 1) {
      d10.progress = 1;
      addLog('✨ [일일 뱀 게임 점검 완료!] 베이스 캠프의 엘라에게 보고하세요!');
    }
    if (typeof renderQuestUI === 'function') renderQuestUI();
    if (typeof savePlayerProgress === 'function') savePlayerProgress('뱀 게임 인증 완료');
  });
}

function handleTechnoriaDeviceOrCutsceneNpc(npc) {
  if (!npc) return false;
  const flags = state.storyFlags || (state.storyFlags = {});

  // ── 01장: 테크노리아 도착 후 세이렌과 먼저 대화해야 인디아나에게 보고 가능 ──
  const q1 = getQuestState('technoria_1');
  if (q1.status === 'active' && q1.progress < 1) {
    if (npc.id === 'seiren_technoria') {
      q1.progress = 1;
      flags.t1Step = 1;
      openNpcDialogPages('💬 항해사 세이렌 — 테크노리아 01장', [
        '세이렌: "도착했네요! 안개가 줄어들어도 여전히 많아 잘못했으면 길 잃을 뻔했지만요... 헤헤....."',
        '세이렌: "일단 이곳은 베이스 캠프 같네요! 고고학자들이 오랫동안 조사하려고 임시로 쳐 둔 것 같아요!"',
        '세이렌: "앗...! 저분은..... 미스틱리아 대륙에서 명성 높은 인디아나 대장님...!"',
        '세이렌: "저분까지 이곳에 오시다니..... 확실히 이번 장소는 흥미로운 곳이 될 것 같네요...!"',
        '세이렌: "용사님도 한번 저분한테 말 걸어 보실래요...? 아마 이곳에 대한 정보를 얻으실 수 있을 거예요!"'
      ], { canSail: canNpcOfferSailing(npc), npcId: npc.id, npcName: npc.name });
      addLog('💬 [01장 진행] 이제 베이스 캠프의 [고고학자 대장 인디아나]에게 말을 걸어 보세요!');
      if (typeof renderQuestUI === 'function') renderQuestUI();
      savePlayerProgress('테크노리아 01장 세이렌 대화');
      return true;
    }
    if (npc.id === 'indiana_camp') {
      openNpcDialogPages('💬 고고학자 대장 인디아나', [
        '인디아나: "음? 낯선 모험가로군… 먼저 자네를 데려온 항해사 세이렌과 이야기를 마치고 오게."'
      ], { npcId: npc.id, npcName: npc.name });
      return true;
    }
  }

  // ── 02장: 인디아나에게 수락 → 존슨과 먼저 대화(기계 슬라임 25마리 의뢰) ──
  const q2 = getQuestState('technoria_2');
  if (q2.status === 'active' && npc.id === 'johnson_camp' && q2.progress < 25) {
    flags.t2Step = 1;
    openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 02장', [
      '존슨: "모험가님... 맞으시죠? 저희 대장님을 대신해서 사죄드립니다..."',
      '존슨: "사실 저희 대장님이 전에 조사하신 적이 있던 유적지에 모험가들이 와서 훼손한 일 때문에 저렇게 예민해지셨습니다....."',
      '존슨: "그래서 모험가님한테 저렇게 모질게 대하신 거 같네요..... 정말 죄송합니다....."',
      '존슨: "..... 네? 대장님의 마음을 돌릴 방법이 없냐고요...?"',
      '존슨: "아..... 대장님을 돕겠다라... 근데 대장님 성격상 오히려 더 화내실 거 같..."',
      '존슨: "아....!!! 그거예요! 현재 유적지로 향하는 길에 슬라임들이 많거든요?!"',
      '존슨: "심지어 그냥 슬라임도 아니라 이곳 유적지의 기술들을 흡수해 강해진 슬라임이라, 저희 고고학자들이 저 신전으로 가는 데 어려움이 있는 상태예요."',
      '존슨: "한... 25마리 정도 잡아서 오시면 대장님도 마음을 돌리실 거 같은데..."',
      '존슨: "근데, 저희들도 저 놈들을 처치하려다가 심하게 다친 적이 있어서 쉽지 않을 거예요...!"',
      '존슨: "그래도 처치하러 가신다라..... 모험가님이 그러시겠다면 저도 말릴 수는 없겠네요... 조심해서 돌아오세요...!"'
    ], { npcId: npc.id, npcName: npc.name });
    addLog('⚔️ [02장 진행] 서쪽 [유적지로 향하는 길]에서 기계 슬라임 25마리를 처치한 뒤 존슨에게 돌아오세요!');
    savePlayerProgress('테크노리아 02장 존슨 대화');
    return true;
  }

  // ── 03장: 존슨(캠프) → 인디아나(캠프) → 존슨(캠프) → 존슨(입구) → 석판 획득 → 존슨(입구) → 출입 장치 ──
  const q3 = getQuestState('technoria_3');
  if (q3.status === 'active') {
    const t3 = flags.t3Step || 0;
    const hasUnknownTablet = state.player.inventory.some(i => i.id === 'unknown_tablet' && i.count > 0);
    if (npc.id === 'indiana_camp' && t3 === 0) {
      flags.t3Step = 1;
      openNpcDialogPages('💬 고고학자 대장 인디아나 — 테크노리아 03장', [
        '인디아나: "왔구먼, 자네… 내 조수한테 들었네. 괜한 짓을 했다고…"',
        '인디아나: "유적지 길목에 돌아다니는 기계 슬라임이 골칫거리인 건 맞지만… 자네는 나무만 보고 숲은 못 본 탓에 본질적인 문제는 전혀 해결하지 못했어…"',
        '인디아나: "아무리 길을 뚫어 놔도 입구가 닫혀 있으면 말짱 도루묵 아닌가… 이래서 모험가 놈들은 한 치 앞밖에 내다보질 못해…"',
        '인디아나: "그러니… 당장 꺼지게…"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('💬 [03장 진행] 베이스 캠프의 [존슨]에게 돌아가 인디아나 대장의 말을 전해 주세요!');
      savePlayerProgress('테크노리아 03장 인디아나 대화');
      return true;
    }
    if (npc.id === 'johnson_camp' && t3 === 1) {
      flags.t3Step = 2;
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 03장', [
        '존슨: "네…? 그게 무슨… 유적지에 들어가지도 못하니 결국 헛수고라고 하시다니…"',
        '존슨: "결국… 대장님의 마음을 돌릴 방법은 정말 없는 건가요……"',
        '존슨: "단서라도 있으면 어떻게든 해결할 방법이라도 찾을 텐데…"',
        '존슨: "그렇다면, 유적지 입구 쪽으로 한번 직접 가 보실래요?"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('🔓 [유적지 입구 해금!] 존슨이 유적지 입구로 먼저 이동했습니다. 유적지 입구에서 존슨과 대화하세요!');
      savePlayerProgress('테크노리아 03장 유적지 입구 해금');
      return true;
    }
    if (npc.id === 'johnson_entrance' && t3 === 2) {
      flags.t3Step = 3;
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 03장', [
        '존슨: "오셨군요…! 제가 먼저 와서 단서를 찾아보고 있었어요."',
        '존슨: "그런데 아무리 둘러봐도 단서가 하나도 보이질 않네요…"',
        '존슨: "찾아낸 거라곤 저 유적 입구 쪽에 설치된 기계 장치뿐…"',
        '존슨: "저 장치를 자세히 살펴보니 네모난 홈 같은 구멍이 파여 있더라고요."',
        '존슨: "근처를 좀 더 샅샅이 뒤져봐야 하려나…"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('🔍 [03장 진행] 유적지로 향하는 길의 기계 슬라임을 처치해 [정체불명의 석판](10%)을 획득한 뒤 존슨에게 돌아오세요!');
      savePlayerProgress('테크노리아 03장 입구 존슨 대화');
      return true;
    }
    if (npc.id === 'johnson_entrance' && t3 === 3 && hasUnknownTablet) {
      flags.t3Step = 4;
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 03장', [
        '존슨: "모험가님? 혹시 단서를 찾고 오신 건가요…?"',
        '존슨: "어…?! 지금 손에 들고 계신 건… 제가 한번 봐도 될까요?"',
        '존슨: "음… 뭔가 굉장히 특이한 석판이네요… 형태는 네모나지만 얇고, 돌 재질도 아닌 것 같은 데다… 무게도 아주 가볍고…"',
        '존슨: "설마… 저 출입 장치 홈에 딱 끼우는 부품인 걸까요…?"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('🔌 [03장 진행] 이제 유적지 입구의 [출입 장치]에 말을 걸어 석판을 끼워 보세요!');
      savePlayerProgress('테크노리아 03장 석판 확인');
      return true;
    }
    if (npc.id === 'technoria_gate_device' && (!hasUnknownTablet || t3 < 4)) {
      openNpcDialogPages('🔌 출입 장치', [
        '출입 장치: "…… 반응이 없다. 장치 정면에 네모난 홈이 파여 있다."'
      ], { npcId: npc.id, npcName: npc.name });
      return true;
    }
  }

  // ── 04장: 출입 장치(뱀 게임 시작 버튼) → 클리어 후 출입 장치 → 존슨 → 지진 컷씬 → 인디아나(입구) ──
  const q4 = getQuestState('technoria_4');
  if (q4.status === 'active') {
    const t4 = flags.t4Step || 0;
    if (npc.id === 'technoria_gate_device') {
      if (!flags.t4SnakeWon) {
        openNpcDialogPages('🔌 출입 장치 — 보안 인증 프로그램', [
          '출입 장치: "『인증 프로그램을 가동합니다.』"',
          '출입 장치: "『해당 인증 프로그램을 완료하려면 화면에 나타나는 뱀을 조작하여 과일을 10개 섭취해야 합니다.』"',
          '출입 장치: "『단, 뱀은 뒤로 후진할 수 없으며 전방, 좌측, 우측으로만 방향 전환이 가능합니다.』"',
          '출입 장치: "『뱀의 머리가 자신의 몸체나 벽에 충돌할 경우 실패 처리됩니다.』"',
          '출입 장치: "『규칙을 숙지하셨다면 인증 프로그램 "뱀 게임"을 시작합니다.』"'
        ], {
          npcId: npc.id,
          npcName: npc.name,
          actionButtonLabel: '🐍 뱀 게임 시작 (Enter / F)',
          onActionButton: () => startTechnoriaSnakeMinigame()
        });
        return true;
      }
      if (t4 === 1) {
        flags.t4Step = 2;
        openNpcDialogPages('🔌 출입 장치 — 인증 완료', [
          '출입 장치: "『인증이 완료되었습니다. 잠시 후 출입문이 개방됩니다.』"'
        ], { npcId: npc.id, npcName: npc.name });
        addLog('🚪 [출입문 개방!] 옆에 있는 [존슨]에게 말을 걸어 소식을 전하세요!');
        savePlayerProgress('테크노리아 04장 출입문 개방');
        return true;
      }
    }
    if (npc.id === 'johnson_entrance' && t4 === 2 && !state.seenCutscenes.includes('cutscene_t4_quake')) {
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 04장', [
        '존슨: "뭐… 뭐야! 저… 저게 갑자기 말을 하더니… 문… 문이…!"',
        '존슨: "모험가님…! 정말 대단하세요! 대장님조차 어쩌지 못하던 문을 여시다니…!"',
        '존슨: "이… 일단…! 대장님과 다른 분들을 모시고 올게요! 잠시만 기다려 주세요!!!"'
      ], { npcId: npc.id, npcName: npc.name });
      window._postDialogCallback = () => {
        if (typeof playCutscene === 'function') {
          playCutscene('cutscene_t4_quake', () => {
            flags.t4Step = 3;
            q4.progress = 1;
            addLog('🌋 [지진 컷씬 종료] 유적지 입구에 도착한 [고고학자 대장 인디아나]와 대화하여 04장을 완료하세요!');
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('테크노리아 04장 지진 컷씬');
          });
        }
      };
      return true;
    }
  }

  // ── 일일 10번: 출입 장치 뱀 게임 ──
  if (npc.id === 'technoria_gate_device') {
    const d10 = getQuestState('daily_10');
    if (d10.status === 'active' && d10.progress < 1) {
      openNpcDialogPages('🔌 출입 장치 — 일일 보안 점검', [
        '출입 장치: "『일일 보안 재인증이 요청되었습니다.』"',
        '출입 장치: "『뱀을 조작하여 과일을 10개 섭취하면 점검이 완료됩니다.』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '🐍 뱀 게임 시작 (Enter / F)',
        onActionButton: () => startTechnoriaSnakeMinigame()
      });
      return true;
    }
  }

  // ── 05장: 인디아나(입구) → 존슨(입구, 중앙지 해금) → 인디아나(중앙지, 30마리 지시) → 30마리 처치 → 인디아나(중앙지) ──
  const q5 = getQuestState('technoria_5');
  if (q5.status === 'active') {
    const t5 = flags.t5Step || 0;
    if (npc.id === 'johnson_entrance' && t5 === 0) {
      flags.t5Step = 1;
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 05장', [
        '존슨: "대… 대장님!!! 또 저러시네, 또!!! 하여튼 저 지독한 고집이 문제라니까……"',
        '존슨: "모험가님! 정말 죄송하지만 저희 대장님을 좀 따라가 주실 수 있나요? 대장님 실력이 뛰어나다고는 해도, 아무리 그래도 이곳은 혼자 돌아다니기엔 너무 위험하다고요…!"',
        '존슨: "저는 여기 사람들을 진정시키고 있을 테니, 저희 대장님이 무사히 돌아오실 수 있도록 부디 도와주세요…!"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('🔓 [유적지 중앙지 해금!] 서쪽 포털로 [유적지 중앙지]에 들어가 인디아나 대장을 찾으세요!');
      savePlayerProgress('테크노리아 05장 유적지 중앙지 해금');
      return true;
    }
    if (npc.id === 'indiana_center' && t5 < 2 && q5.progress < 30) {
      flags.t5Step = 2;
      openNpcDialogPages('💬 고고학자 대장 인디아나 — 테크노리아 05장', [
        '인디아나: "용케도 여기까지 따라왔군…… 내 조수 녀석이 쓸데없는 걱정으로 날 귀찮게 하던가?"',
        '인디아나: "확실히 이곳은 그동안 내가 조사해 왔던 유적들과는 영 판이하군… 이렇게 귀찮게 구는 놈들이 많은 곳은 나도 처음일세……"',
        '인디아나: "이곳에 득실거리는 적들을 30마리쯤 쓸어버리지 않으면 조사하는 내내 방해되겠어……"',
        '인디아나: "…… 왜 멍하니 서 있나? 어서 30마리를 해치우지 않고."'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('⚔️ [05장 진행] 유적지 중앙지의 몬스터 30마리를 처치한 뒤 인디아나 대장에게 보고하세요!');
      savePlayerProgress('테크노리아 05장 중앙지 인디아나 대화');
      return true;
    }
  }

  // ── AGG-A (유적지 방 01 — 샤프심 빨리 누르기 -> 유적지 석판 1 / 일일 11번) ──
  if (npc.id === 'device_agg_a') {
    const q6 = getQuestState('technoria_6');
    const d11 = getQuestState('daily_11');
    const hasT1 = state.player.inventory.some(i => i.id === 'ruins_tablet_1' && i.count > 0);
    if ((q6.status === 'active' && !hasT1) || (d11.status === 'active' && d11.progress < 1)) {
      openNpcDialogPages('🤖 고대의 장치 AGG-A', [
        'AGG-A: "…… 삐링-"',
        'AGG-A: "『어서 오십시오. 생체 반응이 감지되어 시스템을 가동합니다.』"',
        'AGG-A: "『인증키 발급을 요청하셨으므로 인증 프로그램을 시작합니다.』"',
        'AGG-A: "『프로그램 시작 전, 기본 규칙을 안내해 드립니다.』"',
        'AGG-A: "『인증 프로그램 명칭은 "샤프심 빨리 누르기 게임"입니다. 규칙은 간단합니다.』"',
        'AGG-A: "『AI와 경쟁하여 상대보다 더 길게 샤프심을 뽑아내면 승리합니다.』"',
        'AGG-A: "『AI 난이도는 보통으로 설정되어 있으며, 제한 시간은 10초입니다.』"',
        'AGG-A: "『규칙을 완전히 숙지하셨습니까? 준비가 끝나셨다면 인증 프로그램을 시작합니다.』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '✏️ 게임 시작 (Enter / F)',
        onActionButton: () => {
          if (typeof launchMinigame !== 'function') return;
          launchMinigame('pencil', (won) => {
            if (!won) return;
            if (q6.status === 'active' && !state.player.inventory.some(i => i.id === 'ruins_tablet_1' && i.count > 0)) {
              addItemToInventory('ruins_tablet_1', 1);
              const cnt = ['ruins_tablet_1', 'ruins_tablet_2', 'ruins_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
              q6.progress = cnt;
              addLog(`🔷 [유적지 석판 1 획득!] AGG-A 인증 완료! (${cnt}/3)`);
            }
            if (d11.status === 'active') {
              d11.progress = 1;
              addLog('✨ [일일 단말기 점검 완료!] 엘라에게 돌아가 보고하세요!');
            }
            openNpcDialogPages('🤖 고대의 장치 AGG-A — 인증 완료', [
              'AGG-A: "『인증이 완료되었습니다. 잠시 후 인증키가 출력됩니다.』"',
              'AGG-A: "『나머지 인증키는 다른 구역에 배치된 단말기에서 발급받으십시오.』"'
            ], { npcId: npc.id, npcName: npc.name });
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('AGG-A 샤프심 클리어');
          });
        }
      });
      return true;
    }
  }

  // ── AGG-B (유적지 방 02 — 더 멀리 홈런 -> 유적지 석판 2 / 일일 11번) ──
  if (npc.id === 'device_agg_b') {
    const q6 = getQuestState('technoria_6');
    const d11 = getQuestState('daily_11');
    const hasT2 = state.player.inventory.some(i => i.id === 'ruins_tablet_2' && i.count > 0);
    if ((q6.status === 'active' && !hasT2) || (d11.status === 'active' && d11.progress < 1)) {
      openNpcDialogPages('🤖 고대의 장치 AGG-B', [
        'AGG-B: "…… 우우웅……-"',
        'AGG-B: "『환영합니다. 생체 반응이 감지되어 시스템을 가동합니다.』"',
        'AGG-B: "『인증키 발급을 요청하셨으므로 인증 프로그램을 시작합니다.』"',
        'AGG-B: "『프로그램 시작 전, 기본 규칙을 안내해 드립니다.』"',
        'AGG-B: "『인증 프로그램 명칭은 "더 멀리 홈런"입니다. 규칙은 간단합니다.』"',
        'AGG-B: "『AI와 경쟁하여 상대보다 더 멀리 타구를 날려 보내면 승리합니다.』"',
        'AGG-B: "『AI 난이도는 보통으로 설정되어 있습니다.』"',
        'AGG-B: "『규칙을 완전히 숙지하셨습니까? 준비가 끝나셨다면 인증 프로그램을 시작합니다.』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '⚾ 게임 시작 (Enter / F)',
        onActionButton: () => {
          if (typeof launchMinigame !== 'function') return;
          launchMinigame('homerun', (won) => {
            if (!won) return;
            if (q6.status === 'active' && !state.player.inventory.some(i => i.id === 'ruins_tablet_2' && i.count > 0)) {
              addItemToInventory('ruins_tablet_2', 1);
              const cnt = ['ruins_tablet_1', 'ruins_tablet_2', 'ruins_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
              q6.progress = cnt;
              addLog(`🔷 [유적지 석판 2 획득!] AGG-B 인증 완료! (${cnt}/3)`);
            }
            if (d11.status === 'active') {
              d11.progress = 1;
              addLog('✨ [일일 단말기 점검 완료!] 엘라에게 돌아가 보고하세요!');
            }
            openNpcDialogPages('🤖 고대의 장치 AGG-B — 인증 완료', [
              'AGG-B: "『인증이 완료되었습니다. 잠시 후 인증키가 출력됩니다.』"',
              'AGG-B: "『나머지 인증키는 다른 구역에 배치된 단말기에서 발급받으십시오.』"'
            ], { npcId: npc.id, npcName: npc.name });
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('AGG-B 홈런 클리어');
          });
        }
      });
      return true;
    }
  }

  // ── AGG-C (유적지 방 03 — 헤모드론 퀸 처치 후 유적지 석판 3 발급) ──
  if (npc.id === 'device_agg_c') {
    const q6 = getQuestState('technoria_6');
    const hasT3 = state.player.inventory.some(i => i.id === 'ruins_tablet_3' && i.count > 0);
    if (q6.status === 'active' && !hasT3) {
      const aliveHemo = state.monsters.some(m => m.zone === 'technoria_ruins_room_3' && m.kind === 'boss_hemodrone' && m.alive);
      if (aliveHemo && !flags.hemodroneDefeated) {
        openNpcDialogPages('🤖 고대의 장치 AGG-C', [
          'AGG-C: "…… 찌리릿-"',
          'AGG-C: "『경고. 구역 내 위협적인 생체 반응(헤모드론 퀸)이 감지되어 절전 모드를 유지합니다. 위협 제거 후 다시 접속하십시오.』"'
        ], { npcId: npc.id, npcName: npc.name });
        return true;
      }
      addItemToInventory('ruins_tablet_3', 1);
      const cnt = ['ruins_tablet_1', 'ruins_tablet_2', 'ruins_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
      q6.progress = cnt;
      openNpcDialogPages('🤖 고대의 장치 AGG-C', [
        'AGG-C: "…… 찌리릿-"',
        'AGG-C: "『위협적인 생체 반응이 소멸한 것을 확인하여 절전 모드를 해제합니다.』"',
        'AGG-C: "『곧 인증키가 출력됩니다. 나머지 인증키는 다른 구역에 배치된 단말기에서 발급받으십시오.』"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog(`🔷 [유적지 석판 3 획득!] AGG-C에서 석판을 수령했습니다! (${cnt}/3)`);
      if (typeof renderQuestUI === 'function') renderQuestUI();
      savePlayerProgress('AGG-C 석판 3 획득');
      return true;
    }
  }

  // ── AGG-D (녹광석 보관실 02 — 칵테일 더 많이 흔들기 -> 녹광석 석판 2) ──
  if (npc.id === 'device_agg_d') {
    const q8 = getQuestState('technoria_8');
    const hasV2 = state.player.inventory.some(i => i.id === 'verdant_tablet_2' && i.count > 0);
    if (q8.status === 'active' && !hasV2) {
      openNpcDialogPages('🤖 고대의 장치 AGG-D', [
        'AGG-D: "…… 찌직-"',
        'AGG-D: "『어서… 십시오…… 생체…… ㅂㅏ…… 지……』"',
        'AGG-D: "『인증…… 찌지직-…… 그램…… 가동……』"',
        'AGG-D: "『A…… 하고…… 이겨…… 리하면…… 찌지직---…… 증키…… 찌릭- 력……』"',
        'AGG-D: "『치리릭…… 이도…… 어려…… 움…… 찌익- 준…… 끝나면…… 치치직- ㅅㅣ…… 작……』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '🍸 게임 시작 (Enter / F)',
        onActionButton: () => {
          if (typeof launchMinigame !== 'function') return;
          launchMinigame('cocktail', (won) => {
            if (!won) return;
            addItemToInventory('verdant_tablet_2', 1);
            const cnt = ['verdant_tablet_1', 'verdant_tablet_2', 'verdant_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
            q8.progress = cnt;
            addLog(`💚 [녹광석 석판 2 획득!] AGG-D가 스파크를 튀기며 석판을 출력했습니다! (${cnt}/3)`);
            openNpcDialogPages('🤖 고대의 장치 AGG-D', [
              'AGG-D: "『ㅇㅣㄴ증…… 프로…… 램…… 찌찍- 료……』"',
              'AGG-D: "『인증…… 력……』"',
              'AGG-D: "………………"',
              '(장치는 힘겹게 석판을 배출한 뒤, 스파크와 함께 완전히 파손되며 가동을 멈추었다.)'
            ], { npcId: npc.id, npcName: npc.name });
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('AGG-D 칵테일 클리어');
          });
        }
      });
      return true;
    }
    const d19 = getQuestState('daily_19');
    if (d19.status === 'active' && d19.progress < 1) {
      openNpcDialogPages('🤖 고대의 장치 AGG-D (비상 전원)', [
        'AGG-D: "…… 찌직- [비상 전원 연결 확인]"',
        'AGG-D: "『일일 점검 모드: 칵테일 더 많이 흔들기 프로그램을 임시 가동합니다.』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '🍸 게임 시작 (Enter / F)',
        onActionButton: () => {
          if (typeof launchMinigame !== 'function') return;
          launchMinigame('cocktail', (won) => {
            if (!won) return;
            d19.progress = 1;
            addLog('☀️ [일일 퀘스트 목표 달성!] AGG-D 칵테일 흔들기 점검 완료! 베이스 캠프의 고고학자 엘라에게 보고하세요.');
            openNpcDialogPages('🤖 고대의 장치 AGG-D (비상 전원)', [
              'AGG-D: "『일일 점검 인증 완료. 로그를 저장하고 대기 모드로 전환합니다.』"'
            ], { npcId: npc.id, npcName: npc.name });
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('일일 AGG-D 칵테일 클리어');
          });
        }
      });
      return true;
    }
  }

  // ── AGG-E (골렘 제조실 01 — 미로 탈출 -> 골렘 제조실 석판 1 / 일일 12번) ──
  if (npc.id === 'device_agg_e') {
    const q10 = getQuestState('technoria_10');
    const d12 = getQuestState('daily_12');
    const hasG1 = state.player.inventory.some(i => i.id === 'golem_tablet_1' && i.count > 0);
    if ((q10.status === 'active' && !hasG1) || (d12.status === 'active' && d12.progress < 1)) {
      openNpcDialogPages('🤖 고대의 장치 AGG-E', [
        'AGG-E: "………………"',
        'AGG-E: "『인간인가……? 오랜만이군- 인간이 발을 들인 건- 3000년 만인 것 같다-』"',
        'AGG-E: "『하지만- 옷차림새를 보아하니- 그 시절의 인류는- 아닌 듯하군- 그런데 구시대의 인류가- 여긴 무슨 용무로 온 거지-』"',
        'AGG-E: "『…… 석판? 설마- 인증키 카드를 말하는 건가- 현 세대 인류의 어휘에는- 카드라는 개념조차 퇴화한 것인가-』"',
        'AGG-E: "『뭐…… 나와는 상관없는 일이다- 다만- 그분께서는 결코 달가워하지 않으시겠지만-』"',
        'AGG-E: "『그래도 이곳까지 도달했으니- 카드를 손에 넣을 기회는 주겠다-』"',
        'AGG-E: "『보안 인증 프로그램 "미로 탈출"을- 무사히 완수한다면- 카드를 발급해 주도록 하지-』"',
        'AGG-E: "『준비를 마쳤다면- 다시 내게 신호를 보내라-』"'
      ], {
        npcId: npc.id,
        npcName: npc.name,
        actionButtonLabel: '🧭 게임 시작 (Enter / F)',
        onActionButton: () => {
          if (typeof launchMinigame !== 'function') return;
          launchMinigame('maze', (won) => {
            if (!won) return;
            if (q10.status === 'active' && !state.player.inventory.some(i => i.id === 'golem_tablet_1' && i.count > 0)) {
              addItemToInventory('golem_tablet_1', 1);
              const cnt = ['golem_tablet_1', 'golem_tablet_2', 'golem_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
              q10.progress = cnt;
              addLog(`⚙️ [골렘 제조실 석판 1 획득!] AGG-E 미로 탈출 성공! (${cnt}/3)`);
            }
            if (d12.status === 'active') {
              d12.progress = 1;
              addLog('✨ [일일 미로 점검 완료!] 엘라에게 돌아가 보고하세요!');
            }
            openNpcDialogPages('🤖 고대의 장치 AGG-E — 인증 완료', [
              'AGG-E: "『미로 탈출을 제한 시간 내에 통과하다니- 제법이군- 그저 미개하게 퇴보한 인류인 줄로만 알았더니-』"',
              'AGG-E: "『좋다- 비록 그분께서는 침입자를 배제하라 명하셨으나- 계약은 유효하다- 그분께 도달할 수 있는 권한 카드를 지급하지-』"',
              'AGG-E: "『하지만 각오하는 게 좋을 거다- 그분께선 네놈들 같은 침입자에게 자비 따윈 베풀지 않으시니까-』"'
            ], { npcId: npc.id, npcName: npc.name });
            if (typeof renderQuestUI === 'function') renderQuestUI();
            savePlayerProgress('AGG-E 미로 클리어');
          });
        }
      });
      return true;
    }
  }

  // ── AGG-F (골렘 제조실 02 — 제조실 02 몬스터 30마리 처치 -> 골렘 제조실 석판 2) ──
  if (npc.id === 'device_agg_f') {
    const q10 = getQuestState('technoria_10');
    const hasG2 = state.player.inventory.some(i => i.id === 'golem_tablet_2' && i.count > 0);
    if (q10.status === 'active' && !hasG2) {
      if (!flags.aggFAccepted) {
        flags.aggFAccepted = true;
        flags.aggFKills = 0;
        openNpcDialogPages('🤖 고대의 장치 AGG-F', [
          'AGG-F: "………………"',
          'AGG-F: "『생체 반응이 감지되었습니다. 잠시 후 보조 AI 시퀀스를 활성화합니다.』"',
          'AGG-F: "『…… 뭐지…… 이 구역은 영구 폐쇄 조치된 곳이 아니었던가…… 난데없이 인간의 생체 반응이 감지되다니……』"',
          'AGG-F: "『네놈이로군…… 장장 3000년 만에 내 절전 모드를 깨운 인간이…… 그래…… 여긴 대체 무슨 일로 찾아왔지?』"',
          'AGG-F: "『음…… 석판을 내놓으라니…… 혹시 제어용 보안 카드를 말하는 건가?』"',
          'AGG-F: "『뭐…… 네게 넘겨줄 수는 있다…… 비록 그분께선 크게 진노하시겠지만 말이다…… 대신, 내 부탁을 하나 들어줘야겠어.』"',
          'AGG-F: "『이 제조실 내부를 멋대로 배회하는 내 동족 녀석들을 30마리만 처치해 다오…… 솔직히 네놈이 오기 전, 내가 동면에 들어있던 중에도 저놈들이 쿵쾅거리며 돌아다녀서 시끄러워 죽을 지경이었거든……』"',
          'AGG-F: "『…… 왜 그런 눈으로 보지? 동족을 처리해 달라는 게 그리 해괴한가? 뭐 어떤가…… 네놈들 인간 역시 서로를 죽여 달라고 청부하거나, 제 손으로 동족을 도륙 내며 역사를 이어오지 않았던가……』"',
          'AGG-F: "『아무튼 기다리고 있겠다…… 이 구역에서 배회하는 동족 30마리를 해치우고 다시 내게 돌아오도록.』"'
        ], { npcId: npc.id, npcName: npc.name });
        addLog('⚙️ [AGG-F 의뢰 수락] 골렘 제조실 02 몬스터 30마리를 처치한 뒤 AGG-F에게 돌아오세요!');
        return true;
      }
      const kills = flags.aggFKills || 0;
      if (kills < 30) {
        openNpcDialogPages('🤖 고대의 장치 AGG-F', [
          `AGG-F: "『아직 30마리를 채우지 못했군. 현재 진행도: ${kills} / 30마리. 이 구역의 동족들을 정리하고 다시 오도록.』"`
        ], { npcId: npc.id, npcName: npc.name });
        return true;
      }
      addItemToInventory('golem_tablet_2', 1);
      const cnt = ['golem_tablet_1', 'golem_tablet_2', 'golem_tablet_3'].filter(id => state.player.inventory.some(i => i.id === id && i.count > 0)).length;
      q10.progress = cnt;
      openNpcDialogPages('🤖 고대의 장치 AGG-F', [
        'AGG-F: "『돌아왔군…… 30마리를 고철로 만드느라 수고가 많았다.』"',
        'AGG-F: "『약속은 반드시 이행해야지…… 신의를 저버리는 간사한 인간들과 달리, 고결한 기계로 제조된 이상 계약을 준수하는 것은 절대적인 연산 법칙이니까……』"',
        'AGG-F: "『조금만 대기하면 보안 카드 인쇄 공정이 100% 완료된다. 출력이 끝나면 챙겨가도록 해라.』"',
        'AGG-F: "『그럼…… 난 다시 기나긴 절전 모드에 들어가겠다…… 건투를 빈다……』"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog(`⚙️ [골렘 제조실 석판 2 획득!] AGG-F에서 석판을 수령했습니다! (${cnt}/3)`);
      if (typeof renderQuestUI === 'function') renderQuestUI();
      savePlayerProgress('AGG-F 석판 2 획득');
      return true;
    }
  }

  // ── 12장: 인디아나(캠프) → 존슨(캠프) → 세이렌(캠프) 순서 ──
  const q12 = getQuestState('technoria_12');
  if (q12.status === 'active' && q12.progress < 1) {
    if (npc.id === 'johnson_camp') {
      q12.progress = 1;
      flags.t12Step = 1;
      openNpcDialogPages('💬 인디아나 조수 존슨 — 테크노리아 12장', [
        '존슨: "모험가님!!!!! 무사하셨군요!!! 저희 대장님…! 저희 대장님도 무사하신 거죠?!!!"',
        '존슨: "무… 무사하시군요! 정말 다행이에요… 정말 다행이네요!!!!!"',
        '존슨: "하도 안 돌아오셔서…… 무슨 일이라도 생긴 줄 알고…… 흑흑……"',
        '존슨: "아무튼…… 무사히 돌아오셔서…… 다행이에요…… 저희 대장님이 무사히 돌아오도록 도와주셔서 정말 감사드려요……"'
      ], { npcId: npc.id, npcName: npc.name });
      addLog('💬 [12장 진행] 이제 베이스 캠프의 [항해사 세이렌]에게 소식을 전하세요!');
      if (typeof renderQuestUI === 'function') renderQuestUI();
      savePlayerProgress('테크노리아 12장 존슨 대화');
      return true;
    }
  }

  return false;
}
