// ============================================================================
// [data/technoriaZonesAndMonsters.js] 신비의 대륙 v2.1 — 테크노리아 18개 맵(고유 비율·크기) & Lv.20~35 몬스터/보스 DB
//  - AI 규칙 1 준수: 인게임 출력 텍스트 및 NPC 대사에 대괄호([]) 문장을 넣지 않음
//  - AI 규칙 3 준수: 신 맵 이름(name)에 괄호 설명을 넣지 않음
//  - 맵 비율별 실제 월드 크기(worldW x worldH) 적용:
//      3:1 -> 1800x600 | 5:1 -> 3000x600 | 1:1 -> 900x900  | 3:2 -> 1350x900
//      2:1 -> 1400x700 | 2:3 -> 900x1350 | 1:2 -> 900x1800 | 5:2 -> 2000x800 | 3:3 -> 1500x1500
// ============================================================================

function getZoneBounds(z) {
  return {
    w: Math.max(900, Number((z && z.worldW) || 900)),
    h: Math.max(600, Number((z && z.worldH) || 600))
  };
}

function getTechnoriaZonesMap() {
  return {
    // 1. 테크노리아 베이스 캠프 (안전지대 / 마을 / 3:1 -> 1800 x 600 / 야외 해안·안개 캠프)
    technoria_base_camp: {
      id: 'technoria_base_camp',
      name: '⚙️ 테크노리아 베이스 캠프',
      isSafeZone: true,
      isTown: true,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_camp_outdoor',
      aspectRatio: '3:1',
      worldW: 1800,
      worldH: 600,
      bgPrimary: '#1a3326',
      bgSecondary: '#224231',
      accentColor: '#38bdf8',
      obstacles: [
        { x: 360, y: 120, w: 96, h: 60, kind: 'camp_tent' },
        { x: 760, y: 115, w: 96, h: 60, kind: 'camp_tent' },
        { x: 1160, y: 120, w: 96, h: 60, kind: 'camp_tent' },
        { x: 165, y: 115, w: 62, h: 62, kind: 'tree' },
        { x: 1410, y: 115, w: 62, h: 62, kind: 'tree' }
      ],
      torches: [{ x: 465, y: 205 }, { x: 870, y: 205 }, { x: 1275, y: 205 }],
      npcs: [
        {
          id: 'seiren_technoria', name: '항해사 세이렌', sprite: 'npc_navigator', x: 1620, y: 340,
          canSail: true,
          lines: [
            '세이렌: "안개 너머의 고대 섬 테크노리아에 무사히 도착했어요! 다른 섬이나 오션블루 타운으로 이동하고 싶으시면 언제든 말씀해 주세요~"'
          ]
        },
        {
          id: 'indiana_camp', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 800, y: 245,
          lines: [
            '인디아나: "이곳은 먼 고대인들이 고도의 기술로 축조한 테크노리아다. 함부로 유물을 훼손하지 말고 조심해서 행동하게."'
          ]
        },
        {
          id: 'johnson_camp', name: '인디아나 조수 존슨', sprite: 'npc_johnson', x: 990, y: 265,
          lines: [
            '존슨: "안녕하세요 모험가님! 대장님이 조금 까칠하시지만 유적에 대한 열정만큼은 대단하시답니다. 조사에 도움이 필요하시면 언제든 말씀해 주세요!"'
          ]
        },
        {
          id: 'merchant_technoria', name: '캠프 보급 상인 마르코', sprite: 'npc_merchant', x: 610, y: 390,
          questRole: 'merchant', shopTownId: 'technoria_base_camp',
          lines: ['마르코: "테크노리아 조사에 필요한 물약과 워프석을 준비해 두었습니다!"']
        },
        {
          id: 'blacksmith_technoria', name: '유적 대장장이 가렛', sprite: 'npc_blacksmith', x: 1120, y: 390,
          questRole: 'blacksmith',
          lines: ['가렛: "고대의 부품, 녹광석, 골렘의 파편이나 보스의 증표를 모아 오면 강력한 장비로 제작하고 교환해 주지!"']
        },
        {
          id: 'arch_camp_1', name: '고고학자 리암', sprite: 'npc_archaeologist', x: 420, y: 270,
          lines: ['리암: "이 섬의 장치들은 마법 없이도 움직이고 있어요. 대체 어떤 동력원을 쓰는 걸까요?"']
        },
        {
          id: 'arch_camp_2', name: '고고학자 클라라', sprite: 'npc_archaeologist', x: 1320, y: 270,
          lines: ['클라라: "최근 지하 깊은 곳에서 정체불명의 지진이 자주 울려 조사가 잠시 중단되었습니다."']
        },
        {
          id: 'arch_camp_3', name: '고고학자 노아', sprite: 'npc_archaeologist', x: 260, y: 250,
          lines: ['노아: "서쪽 유적지로 향하는 길에 기계 슬라임들이 잔뜩 모여들어 진입이 쉽지 않더군요."']
        },
        {
          id: 'arch_camp_4', name: '고고학자 엘라', sprite: 'npc_archaeologist', x: 1470, y: 380,
          lines: ['엘라: "강 속성 적들에게는 같은 강 속성 공격이 잘 통하고, 독 속성 공격은 반감된다고 합니다."']
        }
      ],
      chests: [{ id: 'c_tech_camp', x: 1490, y: 215, opened: false, item: 'potion_elixir', gold: 400 }],
      portals: [
        { x: 75, y: 300, r: 38, target: 'technoria_ruins_road', sx: 2880, sy: 300, label: '⬅️ 유적지로 향하는 길' }
      ]
    },

    // 2. 유적지로 향하는 길 (사냥존 / 5:1 -> 3000 x 600 / 야외 안개 숲길)
    technoria_ruins_road: {
      id: 'technoria_ruins_road',
      name: '🌿 유적지로 향하는 길',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_road_outdoor',
      aspectRatio: '5:1',
      worldW: 3000,
      worldH: 600,
      bgPrimary: '#13281d',
      bgSecondary: '#1a3627',
      accentColor: '#4ade80',
      obstacles: [
        { x: 460, y: 115, w: 64, h: 64, kind: 'tree' },
        { x: 920, y: 425, w: 64, h: 64, kind: 'tree' },
        { x: 1420, y: 120, w: 62, h: 62, kind: 'ruin_pillar' },
        { x: 1940, y: 420, w: 64, h: 64, kind: 'tree' },
        { x: 2450, y: 120, w: 64, h: 64, kind: 'tree' }
      ],
      torches: [{ x: 700, y: 190 }, { x: 1500, y: 190 }, { x: 2300, y: 190 }],
      npcs: [],
      chests: [{ id: 'c_tech_road', x: 1500, y: 455, opened: false, item: 'ancient_part', gold: 350 }],
      portals: [
        { x: 2925, y: 300, r: 38, target: 'technoria_base_camp', sx: 145, sy: 300, label: '➡️ 테크노리아 베이스 캠프' },
        { x: 75, y: 300, r: 38, target: 'technoria_ruins_entrance', sx: 810, sy: 450, label: '⬅️ 유적지 입구' }
      ]
    },

    // 3. 유적지 입구 (안전지대 / 1:1 -> 900 x 900 / 야외 고대 석문 앞 광장)
    technoria_ruins_entrance: {
      id: 'technoria_ruins_entrance',
      name: '🏛️ 유적지 입구',
      isSafeZone: true,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_entrance_outdoor',
      aspectRatio: '1:1',
      worldW: 900,
      worldH: 900,
      bgPrimary: '#1b2b24',
      bgSecondary: '#243830',
      accentColor: '#60a5fa',
      obstacles: [
        { x: 220, y: 150, w: 60, h: 60, kind: 'ruin_pillar' },
        { x: 620, y: 150, w: 60, h: 60, kind: 'ruin_pillar' },
        { x: 220, y: 690, w: 60, h: 60, kind: 'tree' },
        { x: 620, y: 690, w: 60, h: 60, kind: 'tree' }
      ],
      torches: [{ x: 190, y: 360 }, { x: 190, y: 540 }],
      npcs: [
        {
          id: 'technoria_gate_device', name: '출입 장치', sprite: 'npc_ancient_device', x: 185, y: 425,
          lines: ['출입 장치: "우라니움 에테르눔 제너레이터 구역 출입 단말기입니다. 내부 진입 시 방사능 안전 수칙을 준수해 주십시오."']
        },
        {
          id: 'indiana_entrance', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 430, y: 385,
          lines: ['인디아나: "드디어 유적지 입구 앞이군. 이 거대한 석문 너머에는 고대 문명의 흔적이 고스란히 남아 있을 걸세."']
        },
        {
          id: 'johnson_entrance', name: '인디아나 조수 존슨', sprite: 'npc_johnson', x: 525, y: 420,
          lines: ['존슨: "저 출입 장치에 네모난 홈이 파여 있어요. 내부에는 강한 기계 몬스터들이 있으니 단단히 준비하세요!"']
        },
        {
          id: 'arch_ent_1', name: '고고학자 테오', sprite: 'npc_archaeologist', x: 360, y: 615,
          lines: ['테오: "유적지 입구의 석재 구조만 봐도 수천 년은 족히 넘은 건축물입니다."']
        },
        {
          id: 'arch_ent_2', name: '고고학자 미나', sprite: 'npc_archaeologist', x: 560, y: 615,
          lines: ['미나: "지진 진동이 서쪽 지하 심층부에서 올라오는 것 같습니다."']
        }
      ],
      chests: [],
      portals: [
        { x: 825, y: 450, r: 38, target: 'technoria_ruins_road', sx: 145, sy: 300, label: '➡️ 유적지로 향하는 길' },
        { x: 75, y: 450, r: 38, target: 'technoria_ruins_center', sx: 1255, sy: 450, label: '⬅️ 유적지 중앙지' }
      ]
    },

    // 4. 유적지 중앙지 (사냥존 / 3:2 -> 1350 x 900)
    technoria_ruins_center: {
      id: 'technoria_ruins_center',
      name: '🏛️ 유적지 중앙지',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_ruins',
      aspectRatio: '3:2',
      worldW: 1350,
      worldH: 900,
      bgPrimary: '#131d29',
      bgSecondary: '#1b2838',
      accentColor: '#38bdf8',
      obstacles: [
        { x: 360, y: 230, w: 62, h: 62, kind: 'ancient_console' },
        { x: 930, y: 230, w: 62, h: 62, kind: 'ancient_generator' },
        { x: 360, y: 610, w: 62, h: 62, kind: 'ancient_relic_pedestal' },
        { x: 930, y: 610, w: 62, h: 62, kind: 'ancient_crate' },
        { x: 520, y: 280, w: 60, h: 60, kind: 'ancient_broken_mech' },
        { x: 780, y: 580, w: 60, h: 60, kind: 'ancient_console' }
      ],
      torches: [{ x: 520, y: 340 }, { x: 830, y: 340 }],
      npcs: [
        {
          id: 'indiana_center', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 675, y: 315,
          lines: ['인디아나: "중앙의 승강 장치를 가동하면 지하로 내려갈 수 있을 것 같군. 주변 세 방도 꼼꼼히 살펴보게."']
        }
      ],
      chests: [],
      portals: [
        { x: 1275, y: 450, r: 38, target: 'technoria_ruins_entrance', sx: 145, sy: 450, label: '➡️ 유적지 입구' },
        { x: 1220, y: 135, r: 36, target: 'technoria_ruins_room_1', sx: 450, sy: 800, label: '↗️ 유적지 방 01' },
        { x: 1220, y: 765, r: 36, target: 'technoria_ruins_room_2', sx: 1270, sy: 140, label: '↘️ 유적지 방 02' },
        { x: 75, y: 450, r: 38, target: 'technoria_ruins_room_3', sx: 805, sy: 675, label: '⬅️ 유적지 방 03' },
        { x: 675, y: 455, r: 38, target: 'technoria_verdant_hub', sx: 450, sy: 535, label: '⬇️ 녹색으로 가득 찬 지하 중앙' }
      ]
    },

    // 5. 유적지 방 01 (사냥존 / 1:1 -> 900 x 900)
    technoria_ruins_room_1: {
      id: 'technoria_ruins_room_1',
      name: '⚙️ 유적지 방 01',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_ruins',
      aspectRatio: '1:1',
      worldW: 900,
      worldH: 900,
      bgPrimary: '#141f2c',
      bgSecondary: '#1c2b3d',
      accentColor: '#38bdf8',
      obstacles: [
        { x: 240, y: 310, w: 60, h: 60, kind: 'ancient_console' },
        { x: 604, y: 310, w: 60, h: 60, kind: 'ancient_generator' },
        { x: 165, y: 680, w: 58, h: 58, kind: 'ancient_crate' },
        { x: 675, y: 680, w: 58, h: 58, kind: 'ancient_broken_mech' }
      ],
      torches: [{ x: 450, y: 150 }],
      npcs: [
        {
          id: 'device_agg_a', name: '고대의 장치 AGG-A', sprite: 'npc_ancient_device', x: 450, y: 195,
          lines: ['AGG-A: "고대 인증 단말기 AGG-A가 정상 대기 중입니다."']
        }
      ],
      chests: [{ id: 'c_tech_r1', x: 175, y: 185, opened: false, item: 'ancient_part', gold: 380 }],
      portals: [
        { x: 450, y: 825, r: 38, target: 'technoria_ruins_center', sx: 1165, sy: 185, label: '⬇️ 유적지 중앙지' }
      ]
    },

    // 6. 유적지 방 02 (사냥존 / 2:1 -> 1400 x 700)
    technoria_ruins_room_2: {
      id: 'technoria_ruins_room_2',
      name: '⚙️ 유적지 방 02',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_ruins',
      aspectRatio: '2:1',
      worldW: 1400,
      worldH: 700,
      bgPrimary: '#141f2c',
      bgSecondary: '#1c2b3d',
      accentColor: '#38bdf8',
      obstacles: [
        { x: 520, y: 240, w: 62, h: 62, kind: 'ancient_generator' },
        { x: 860, y: 420, w: 62, h: 62, kind: 'ancient_relic_pedestal' },
        { x: 240, y: 120, w: 58, h: 58, kind: 'ancient_crate' },
        { x: 1120, y: 140, w: 60, h: 60, kind: 'ancient_console' },
        { x: 520, y: 540, w: 60, h: 60, kind: 'ancient_broken_mech' }
      ],
      torches: [{ x: 250, y: 220 }, { x: 1100, y: 220 }],
      npcs: [
        {
          id: 'device_agg_b', name: '고대의 장치 AGG-B', sprite: 'npc_ancient_device', x: 185, y: 350,
          lines: ['AGG-B: "고대 인증 단말기 AGG-B가 정상 대기 중입니다."']
        }
      ],
      chests: [{ id: 'c_tech_r2', x: 220, y: 545, opened: false, item: 'ancient_part', gold: 380 }],
      portals: [
        { x: 1310, y: 120, r: 38, target: 'technoria_ruins_center', sx: 1165, sy: 720, label: '↗️ 유적지 중앙지' }
      ]
    },

    // 7. 유적지 방 03 (사냥존 / 보스: 헤모드론 퀸 / 2:3 -> 900 x 1350)
    technoria_ruins_room_3: {
      id: 'technoria_ruins_room_3',
      name: '👑 유적지 방 03',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_boss_ruins',
      aspectRatio: '2:3',
      worldW: 900,
      worldH: 1350,
      bgPrimary: '#1d1424',
      bgSecondary: '#291a33',
      accentColor: '#f43f5e',
      obstacles: [],
      torches: [{ x: 190, y: 280 }, { x: 710, y: 280 }, { x: 190, y: 1050 }, { x: 710, y: 1050 }],
      npcs: [
        {
          id: 'device_agg_c', name: '고대의 장치 AGG-C', sprite: 'npc_ancient_device', x: 450, y: 185,
          lines: ['AGG-C: "고대 인증 단말기 AGG-C입니다. 주변 위협 생체 반응 소멸 시 정상 가동됩니다."']
        }
      ],
      chests: [],
      portals: [
        { x: 825, y: 675, r: 38, target: 'technoria_ruins_center', sx: 145, sy: 450, label: '➡️ 유적지 중앙지' }
      ]
    },

    // 8. 녹색으로 가득 찬 지하 중앙 (안전지대 / 1:1 -> 900 x 900)
    technoria_verdant_hub: {
      id: 'technoria_verdant_hub',
      name: '☢️ 녹색으로 가득 찬 지하 중앙',
      isSafeZone: true,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_verdant',
      aspectRatio: '1:1',
      worldW: 900,
      worldH: 900,
      bgPrimary: '#0c2319',
      bgSecondary: '#113324',
      accentColor: '#4ade80',
      obstacles: [
        { x: 280, y: 200, w: 56, h: 56, kind: 'verdant_crystal' },
        { x: 566, y: 200, w: 60, h: 60, kind: 'ancient_console' },
        { x: 280, y: 640, w: 60, h: 60, kind: 'ancient_relic_pedestal' },
        { x: 566, y: 640, w: 56, h: 56, kind: 'verdant_crystal' }
      ],
      torches: [{ x: 320, y: 450 }, { x: 580, y: 450 }],
      npcs: [
        {
          id: 'indiana_verdant', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 450, y: 295,
          lines: ['인디아나: "쿨럭... 이 녹색 빛은 결코 평범하지 않아. 보관실들을 조사해 어서 다음 통로를 열세."']
        }
      ],
      chests: [{ id: 'c_tech_vhub', x: 450, y: 745, opened: false, item: 'potion_elixir', gold: 500 }],
      portals: [
        { x: 450, y: 450, r: 36, target: 'technoria_ruins_center', sx: 675, sy: 540, label: '⬆️ 유적지 중앙지' },
        { x: 825, y: 450, r: 38, target: 'technoria_device_corridor', sx: 145, sy: 400, label: '➡️ 고대의 장치들로 둘러싸인 통로' },
        { x: 110, y: 140, r: 36, target: 'technoria_ore_vault_1', sx: 760, sy: 1680, label: '↖️ 녹광석 보관실 01' },
        { x: 75, y: 450, r: 38, target: 'technoria_ore_vault_3', sx: 805, sy: 900, label: '⬅️ 녹광석 보관실 03' },
        { x: 110, y: 760, r: 36, target: 'technoria_ore_vault_2', sx: 760, sy: 140, label: '↙️ 녹광석 보관실 02' }
      ]
    },

    // 9. 녹광석 보관실 01 (사냥존 / 1:2 -> 900 x 1800)
    technoria_ore_vault_1: {
      id: 'technoria_ore_vault_1',
      name: '☢️ 녹광석 보관실 01',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_verdant',
      aspectRatio: '1:2',
      worldW: 900,
      worldH: 1800,
      bgPrimary: '#0b2117',
      bgSecondary: '#103021',
      accentColor: '#4ade80',
      obstacles: [
        { x: 250, y: 420, w: 58, h: 58, kind: 'verdant_crystal' },
        { x: 590, y: 880, w: 60, h: 60, kind: 'ancient_crate' },
        { x: 260, y: 1320, w: 58, h: 58, kind: 'verdant_crystal' },
        { x: 590, y: 380, w: 60, h: 60, kind: 'ancient_generator' },
        { x: 160, y: 880, w: 60, h: 60, kind: 'ancient_broken_mech' }
      ],
      torches: [],
      npcs: [],
      chests: [{ id: 'c_tech_ov1', x: 450, y: 180, opened: false, item: 'verdant_ore', gold: 450 }],
      portals: [
        { x: 790, y: 1700, r: 38, target: 'technoria_verdant_hub', sx: 165, sy: 185, label: '↘️ 녹색으로 가득 찬 지하 중앙' }
      ]
    },

    // 10. 녹광석 보관실 02 (사냥존 / 1:2 -> 900 x 1800)
    technoria_ore_vault_2: {
      id: 'technoria_ore_vault_2',
      name: '☢️ 녹광석 보관실 02',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_verdant',
      aspectRatio: '1:2',
      worldW: 900,
      worldH: 1800,
      bgPrimary: '#0b2117',
      bgSecondary: '#103021',
      accentColor: '#4ade80',
      obstacles: [
        { x: 560, y: 520, w: 58, h: 58, kind: 'verdant_crystal' },
        { x: 270, y: 1080, w: 60, h: 60, kind: 'ancient_console' },
        { x: 640, y: 1180, w: 60, h: 60, kind: 'ancient_crate' },
        { x: 220, y: 1520, w: 60, h: 60, kind: 'ancient_relic_pedestal' }
      ],
      torches: [],
      npcs: [
        {
          id: 'device_agg_d', name: '고대의 장치 AGG-D', sprite: 'npc_ancient_device', x: 450, y: 1580,
          lines: ['AGG-D: "찌직... 단말기 AGG-D... 전력 불안정..."']
        }
      ],
      chests: [{ id: 'c_tech_ov2', x: 190, y: 1620, opened: false, item: 'verdant_ore', gold: 480 }],
      portals: [
        { x: 790, y: 115, r: 38, target: 'technoria_verdant_hub', sx: 165, sy: 720, label: '↗️ 녹색으로 가득 찬 지하 중앙' }
      ]
    },

    // 11. 녹광석 보관실 03 (사냥존 / 1:2 -> 900 x 1800)
    technoria_ore_vault_3: {
      id: 'technoria_ore_vault_3',
      name: '☢️ 녹광석 보관실 03',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_verdant',
      aspectRatio: '1:2',
      worldW: 900,
      worldH: 1800,
      bgPrimary: '#0a1d15',
      bgSecondary: '#0f2b1f',
      accentColor: '#22c55e',
      obstacles: [
        { x: 260, y: 480, w: 58, h: 58, kind: 'verdant_crystal' },
        { x: 580, y: 900, w: 60, h: 60, kind: 'ancient_generator' },
        { x: 260, y: 1320, w: 60, h: 60, kind: 'ancient_broken_mech' },
        { x: 620, y: 260, w: 60, h: 60, kind: 'ancient_crate' }
      ],
      torches: [],
      npcs: [],
      chests: [{ id: 'c_tech_ov3', x: 180, y: 900, opened: false, item: 'verdant_ore', gold: 520 }],
      portals: [
        { x: 825, y: 900, r: 38, target: 'technoria_verdant_hub', sx: 145, sy: 450, label: '➡️ 녹색으로 가득 찬 지하 중앙' }
      ]
    },

    // 12. 고대의 장치들로 둘러싸인 통로 (사냥존 / 보스: 베놈 어보미네이션 / 5:2 -> 2000 x 800)
    technoria_device_corridor: {
      id: 'technoria_device_corridor',
      name: '👑 고대의 장치들로 둘러싸인 통로',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_boss_verdant',
      aspectRatio: '5:2',
      worldW: 2000,
      worldH: 800,
      bgPrimary: '#131f1a',
      bgSecondary: '#1b2c25',
      accentColor: '#a855f7',
      obstacles: [],
      torches: [{ x: 350, y: 160 }, { x: 1000, y: 160 }, { x: 1650, y: 160 }, { x: 1000, y: 640 }],
      npcs: [
        {
          id: 'indiana_corridor', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 215, y: 280,
          lines: ['인디아나: "저 끔찍한 괴물을 쓰러뜨려야 동쪽 통로로 나아갈 수 있겠군! 조심하게!"']
        }
      ],
      chests: [],
      portals: [
        { x: 75, y: 400, r: 38, target: 'technoria_verdant_hub', sx: 760, sy: 450, label: '⬅️ 녹색으로 가득 찬 지하 중앙' },
        { x: 1925, y: 400, r: 38, target: 'technoria_down_stairs', sx: 145, sy: 300, label: '➡️ 밑으로 내려가는 계단 통로', lockWhileBossAlive: true, bypassBossLockAfterQuestId: 'technoria_9' }
      ]
    },

    // 13. 밑으로 내려가는 계단 통로 (안전지대 / 3:1 -> 1800 x 600)
    technoria_down_stairs: {
      id: 'technoria_down_stairs',
      name: '🪜 밑으로 내려가는 계단 통로',
      isSafeZone: true,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_stairs',
      aspectRatio: '3:1',
      worldW: 1800,
      worldH: 600,
      bgPrimary: '#171d26',
      bgSecondary: '#202936',
      accentColor: '#94a3b8',
      obstacles: [
        { x: 460, y: 115, w: 60, h: 60, kind: 'ancient_console' },
        { x: 900, y: 425, w: 60, h: 60, kind: 'ancient_generator' },
        { x: 1340, y: 115, w: 60, h: 60, kind: 'ancient_relic_pedestal' }
      ],
      torches: [{ x: 420, y: 200 }, { x: 900, y: 200 }, { x: 1380, y: 200 }],
      npcs: [],
      chests: [{ id: 'c_tech_stairs', x: 900, y: 420, opened: false, item: 'potion_elixir', gold: 550 }],
      portals: [
        { x: 75, y: 300, r: 38, target: 'technoria_device_corridor', sx: 1850, sy: 400, label: '⬅️ 고대의 장치들로 둘러싸인 통로' },
        { x: 1725, y: 300, r: 38, target: 'technoria_golem_hub', sx: 145, sy: 750, label: '➡️ 골렘 제조실 중앙' }
      ]
    },

    // 14. 골렘 제조실 중앙 (안전지대 / 3:3 -> 1500 x 1500)
    technoria_golem_hub: {
      id: 'technoria_golem_hub',
      name: '🤖 골렘 제조실 중앙',
      isSafeZone: true,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_golem',
      aspectRatio: '3:3',
      worldW: 1500,
      worldH: 1500,
      bgPrimary: '#1a1e29',
      bgSecondary: '#232938',
      accentColor: '#f59e0b',
      obstacles: [
        { x: 420, y: 420, w: 62, h: 62, kind: 'golem_pod' },
        { x: 1020, y: 420, w: 62, h: 62, kind: 'golem_pod' },
        { x: 420, y: 1020, w: 62, h: 62, kind: 'golem_pod' },
        { x: 1020, y: 1020, w: 62, h: 62, kind: 'golem_pod' },
        { x: 720, y: 420, w: 60, h: 60, kind: 'ancient_console' },
        { x: 720, y: 1020, w: 60, h: 60, kind: 'ancient_generator' }
      ],
      torches: [{ x: 600, y: 660 }, { x: 900, y: 660 }],
      npcs: [
        {
          id: 'indiana_golem', name: '고고학자 대장 인디아나', sprite: 'npc_indiana', x: 750, y: 710,
          lines: ['인디아나: "드디어 최심부 바로 앞까지 왔군! 위쪽 통로 너머에서 거대한 진동이 느껴지네. 단단히 대비하고 들어가게."']
        }
      ],
      chests: [{ id: 'c_tech_ghub', x: 750, y: 1280, opened: false, item: 'golem_fragment', gold: 650 }],
      portals: [
        { x: 75, y: 750, r: 38, target: 'technoria_down_stairs', sx: 1650, sy: 300, label: '⬅️ 밑으로 내려가는 계단 통로' },
        { x: 750, y: 95, r: 38, target: 'technoria_control_room', sx: 675, sy: 790, label: '⬆️ ???' },
        { x: 1385, y: 160, r: 38, target: 'technoria_golem_room_1', sx: 145, sy: 1680, label: '↗️ 골렘 제조실 01' },
        { x: 1425, y: 750, r: 38, target: 'technoria_golem_room_3', sx: 145, sy: 350, label: '➡️ 골렘 제조실 03' },
        { x: 1385, y: 1340, r: 38, target: 'technoria_golem_room_2', sx: 145, sy: 140, label: '↘️ 골렘 제조실 02' }
      ]
    },

    // 15. 골렘 제조실 01 (사냥존 / 1:2 -> 900 x 1800)
    technoria_golem_room_1: {
      id: 'technoria_golem_room_1',
      name: '🤖 골렘 제조실 01',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_golem',
      aspectRatio: '1:2',
      worldW: 900,
      worldH: 1800,
      bgPrimary: '#191d27',
      bgSecondary: '#222836',
      accentColor: '#f59e0b',
      obstacles: [
        { x: 420, y: 580, w: 60, h: 60, kind: 'golem_pod' },
        { x: 420, y: 1180, w: 60, h: 60, kind: 'golem_pod' },
        { x: 420, y: 240, w: 60, h: 60, kind: 'ancient_console' },
        { x: 420, y: 880, w: 60, h: 60, kind: 'ancient_broken_mech' }
      ],
      torches: [],
      npcs: [
        {
          id: 'device_agg_e', name: '고대의 장치 AGG-E', sprite: 'npc_ancient_device', x: 450, y: 195,
          lines: ['AGG-E: "인간인가... 3000년 만이군. 보안 인증 단말기 AGG-E가 대기 중이다."']
        }
      ],
      chests: [{ id: 'c_tech_gr1', x: 720, y: 220, opened: false, item: 'golem_fragment', gold: 600 }],
      portals: [
        { x: 105, y: 1700, r: 38, target: 'technoria_golem_hub', sx: 1325, sy: 215, label: '↙️ 골렘 제조실 중앙' }
      ]
    },

    // 16. 골렘 제조실 02 (사냥존 / 1:2 -> 900 x 1800)
    technoria_golem_room_2: {
      id: 'technoria_golem_room_2',
      name: '🤖 골렘 제조실 02',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_golem',
      aspectRatio: '1:2',
      worldW: 900,
      worldH: 1800,
      bgPrimary: '#191d27',
      bgSecondary: '#222836',
      accentColor: '#f59e0b',
      obstacles: [
        { x: 420, y: 620, w: 60, h: 60, kind: 'golem_pod' },
        { x: 420, y: 1220, w: 60, h: 60, kind: 'golem_pod' },
        { x: 420, y: 920, w: 60, h: 60, kind: 'ancient_generator' },
        { x: 640, y: 1540, w: 60, h: 60, kind: 'ancient_crate' }
      ],
      torches: [],
      npcs: [
        {
          id: 'device_agg_f', name: '고대의 장치 AGG-F', sprite: 'npc_ancient_device', x: 450, y: 1580,
          lines: ['AGG-F: "보조 AI 시퀀스 활성화. 보안 단말기 AGG-F입니다."']
        }
      ],
      chests: [{ id: 'c_tech_gr2', x: 720, y: 1580, opened: false, item: 'golem_fragment', gold: 650 }],
      portals: [
        { x: 105, y: 115, r: 38, target: 'technoria_golem_hub', sx: 1325, sy: 1285, label: '↖️ 골렘 제조실 중앙' }
      ]
    },

    // 17. 골렘 제조실 03 (사냥존 / 2:1 -> 1400 x 700)
    technoria_golem_room_3: {
      id: 'technoria_golem_room_3',
      name: '🤖 골렘 제조실 03',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_golem',
      aspectRatio: '2:1',
      worldW: 1400,
      worldH: 700,
      bgPrimary: '#191d27',
      bgSecondary: '#222836',
      accentColor: '#f59e0b',
      obstacles: [
        { x: 520, y: 210, w: 60, h: 60, kind: 'golem_pod' },
        { x: 880, y: 450, w: 60, h: 60, kind: 'golem_pod' },
        { x: 520, y: 490, w: 60, h: 60, kind: 'ancient_console' },
        { x: 880, y: 180, w: 60, h: 60, kind: 'ancient_broken_mech' }
      ],
      torches: [],
      npcs: [],
      chests: [{ id: 'c_tech_gr3', x: 1240, y: 350, opened: false, item: 'golem_fragment', gold: 700 }],
      portals: [
        { x: 75, y: 350, r: 38, target: 'technoria_golem_hub', sx: 1350, sy: 750, label: '⬅️ 골렘 제조실 중앙' }
      ]
    },

    // 18. ??? -> 발전소 통제실 (사냥존 / 최종 보스: AGG-D0 + 오른팔 + 왼팔 / 3:2 -> 1350 x 900)
    technoria_control_room: {
      id: 'technoria_control_room',
      name: '⚡ ???',
      revealedName: '⚡ 발전소 통제실',
      isSafeZone: false,
      nearestTownId: 'technoria_base_camp',
      theme: 'technoria_control_room',
      aspectRatio: '3:2',
      worldW: 1350,
      worldH: 900,
      bgPrimary: '#13141f',
      bgSecondary: '#1c1e2e',
      accentColor: '#ef4444',
      obstacles: [],
      torches: [{ x: 240, y: 180 }, { x: 1110, y: 180 }, { x: 240, y: 720 }, { x: 1110, y: 720 }],
      npcs: [],
      chests: [],
      portals: [
        { x: 675, y: 825, r: 38, target: 'technoria_golem_hub', sx: 750, sy: 185, label: '⬇️ 골렘 제조실 중앙', lockWhileBossAlive: true, bypassBossLockAfterQuestId: 'technoria_11' }
      ]
    }
  };
}

// 테크노리아 몬스터 스탯 & 드랍 테이블 (Lv.20 ~ Lv.35)
const TECHNORIA_MONSTER_STATS = {
  m_tr_1: { lv: 20, hp: 2810, atk: 238, def: 110, spd: 96,  exp: 798,  gold: 490, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr_2: { lv: 21, hp: 3170, atk: 256, def: 118, spd: 98,  exp: 861,  gold: 530, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },
  m_tr_3: { lv: 21, hp: 3025, atk: 251, def: 115, spd: 100, exp: 872,  gold: 540, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },
  m_tr_4: { lv: 22, hp: 3400, atk: 268, def: 123, spd: 102, exp: 934,  gold: 580, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },

  m_tc_1: { lv: 22, hp: 3485, atk: 272, def: 125, spd: 102, exp: 945,  gold: 590, element: 'steel', elixirChance: 0.15,  drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },
  m_tc_2: { lv: 23, hp: 3925, atk: 292, def: 134, spd: 126, exp: 1018,  gold: 635, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },
  m_tc_3: { lv: 23, hp: 3735, atk: 286, def: 130, spd: 128, exp: 1034,  gold: 645, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tc_4: { lv: 24, hp: 4330, atk: 309, def: 141, spd: 132, exp: 1113, gold: 695, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },

  m_tr1_1: { lv: 24, hp: 4375, atk: 310, def: 142, spd: 132, exp: 1124, gold: 700, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr1_2: { lv: 24, hp: 4430, atk: 312, def: 142, spd: 134, exp: 1124, gold: 700, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },
  m_tr1_3: { lv: 24, hp: 4480, atk: 314, def: 143, spd: 130, exp: 1139, gold: 710, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },

  m_tr2_1: { lv: 24, hp: 4430, atk: 312, def: 142, spd: 132, exp: 1124, gold: 700, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },
  m_tr2_2: { lv: 24, hp: 4480, atk: 314, def: 143, spd: 134, exp: 1129, gold: 705, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr2_3: { lv: 24, hp: 4265, atk: 307, def: 140, spd: 132, exp: 1139, gold: 710, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },

  boss_hemodrone: {
    lv: 25, hp: 64600, atk: 455, def: 225, spd: 134, exp: 3360, gold: 2900,
    element: 'steel', elixirChance: 0.50, drop: 'potion_elixir',
    bonusDrops: [{ item: 'hemodrone_emblem', chance: 0.30 }, { item: 'hemodrone_mask', chance: 0.10 }]
  },

  m_ov1_1: { lv: 26, hp: 5345, atk: 344, def: 158, spd: 102, exp: 1323, gold: 820, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },
  m_ov1_2: { lv: 26, hp: 5420, atk: 346, def: 158, spd: 104, exp: 1344, gold: 830, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov1_3: { lv: 27, hp: 6280, atk: 372, def: 171, spd: 106, exp: 1449, gold: 890, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov1_4: { lv: 27, hp: 6355, atk: 374, def: 172, spd: 106, exp: 1460, gold: 900, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },

  m_ov2_1: { lv: 27, hp: 6210, atk: 370, def: 170, spd: 106, exp: 1460, gold: 900, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov2_2: { lv: 28, hp: 7650, atk: 408, def: 190, spd: 110, exp: 1586, gold: 980, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov2_3: { lv: 28, hp: 7740, atk: 408, def: 190, spd: 112, exp: 1606, gold: 995, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },

  m_ov3_1: { lv: 28, hp: 7650, atk: 408, def: 190, spd: 112, exp: 1596, gold: 990, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov3_2: { lv: 29, hp: 9215, atk: 439, def: 206, spd: 114, exp: 1764, gold: 1090, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov3_3: { lv: 29, hp: 8785, atk: 433, def: 203, spd: 116, exp: 1785, gold: 1110, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },
  m_ov3_4: { lv: 29, hp: 8890, atk: 435, def: 204, spd: 115, exp: 1774, gold: 1100, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },

  boss_abomination: {
    lv: 30, hp: 118800, atk: 610, def: 290, spd: 126, exp: 5460, gold: 4800,
    element: 'poison', elixirChance: 0.50, drop: 'potion_elixir',
    bonusDrops: [{ item: 'abomination_emblem', chance: 0.30 }, { item: 'abomination_pendant', chance: 0.10 }]
  },

  m_gr1_1: { lv: 31, hp: 11680, atk: 489, def: 230, spd: 104, exp: 2152, gold: 1320, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },
  m_gr1_2: { lv: 31, hp: 11140, atk: 484, def: 226, spd: 106, exp: 2184, gold: 1340, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },
  m_gr1_3: { lv: 31, hp: 11275, atk: 484, def: 227, spd: 104, exp: 2194, gold: 1350, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },

  m_gr2_1: { lv: 31, hp: 11140, atk: 484, def: 226, spd: 105, exp: 2184, gold: 1340, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },
  m_gr2_2: { lv: 32, hp: 13410, atk: 522, def: 247, spd: 108, exp: 2436, gold: 1490, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },
  m_gr2_3: { lv: 32, hp: 13570, atk: 524, def: 248, spd: 108, exp: 2468, gold: 1510, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },
  m_gr2_4: { lv: 32, hp: 13735, atk: 526, def: 249, spd: 108, exp: 2457, gold: 1500, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },

  m_gr3_1: { lv: 32, hp: 13410, atk: 522, def: 247, spd: 108, exp: 2468, gold: 1510, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },
  m_gr3_2: { lv: 33, hp: 16130, atk: 566, def: 268, spd: 112, exp: 2782, gold: 1710, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },
  m_gr3_3: { lv: 33, hp: 16325, atk: 568, def: 269, spd: 112, exp: 2824, gold: 1740, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },
  m_gr3_4: { lv: 33, hp: 16515, atk: 569, def: 270, spd: 112, exp: 2804, gold: 1725, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },


  m_tr_5: { lv: 20, hp: 2770, atk: 238, def: 109, spd: 97,  exp: 808,  gold: 495, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },
  m_tr_6: { lv: 21, hp: 3130, atk: 256, def: 118, spd: 99,  exp: 866,  gold: 535, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },
  m_tr_7: { lv: 22, hp: 3520, atk: 273, def: 126, spd: 101, exp: 929,  gold: 575, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr_8: { lv: 22, hp: 3365, atk: 267, def: 122, spd: 102, exp: 940,  gold: 585, element: 'steel', elixirChance: 0.15, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },

  m_tc_5: { lv: 22, hp: 3440, atk: 270, def: 124, spd: 102, exp: 950,  gold: 595, element: 'steel', elixirChance: 0.15,  drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tc_6: { lv: 23, hp: 3870, atk: 291, def: 133, spd: 128, exp: 1040,  gold: 650, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },
  m_tc_7: { lv: 24, hp: 4480, atk: 314, def: 143, spd: 132, exp: 1118, gold: 700, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },

  m_tr1_4: { lv: 24, hp: 4265, atk: 307, def: 140, spd: 132, exp: 1129, gold: 705, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr1_5: { lv: 24, hp: 4330, atk: 309, def: 141, spd: 134, exp: 1139, gold: 710, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },

  m_tr2_4: { lv: 24, hp: 4330, atk: 309, def: 141, spd: 132, exp: 1126, gold: 702, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_plate', chance: 0.01 }] },
  m_tr2_5: { lv: 24, hp: 4375, atk: 310, def: 142, spd: 133, exp: 1134, gold: 708, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_blade', chance: 0.01 }] },
  m_tr2_6: { lv: 24, hp: 4430, atk: 312, def: 142, spd: 134, exp: 1144, gold: 712, element: 'steel', elixirChance: 0.175, drop: 'potion_elixir', bonusDrops: [{ item: 'ancient_part', chance: 0.05 }, { item: 'machine_core_ring', chance: 0.01 }] },

  m_ov1_5: { lv: 26, hp: 5285, atk: 343, def: 157, spd: 103, exp: 1334, gold: 825, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov1_6: { lv: 26, hp: 5345, atk: 344, def: 158, spd: 104, exp: 1349, gold: 835, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov1_7: { lv: 27, hp: 6210, atk: 370, def: 170, spd: 106, exp: 1454, gold: 895, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },
  m_ov1_8: { lv: 27, hp: 6280, atk: 372, def: 171, spd: 107, exp: 1465, gold: 905, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },

  m_ov2_4: { lv: 27, hp: 6055, atk: 368, def: 169, spd: 106, exp: 1462, gold: 902, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov2_5: { lv: 27, hp: 6140, atk: 370, def: 170, spd: 107, exp: 1470, gold: 908, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },
  m_ov2_6: { lv: 28, hp: 7560, atk: 406, def: 189, spd: 111, exp: 1591, gold: 985, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov2_7: { lv: 28, hp: 7650, atk: 408, def: 190, spd: 111, exp: 1601, gold: 992, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov2_8: { lv: 28, hp: 7740, atk: 408, def: 190, spd: 112, exp: 1612, gold: 1000, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },

  m_ov3_5: { lv: 28, hp: 7560, atk: 406, def: 189, spd: 112, exp: 1601, gold: 992, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },
  m_ov3_6: { lv: 28, hp: 7650, atk: 408, def: 190, spd: 112, exp: 1612, gold: 998, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_scythe', chance: 0.01 }] },
  m_ov3_7: { lv: 29, hp: 9215, atk: 439, def: 206, spd: 115, exp: 1769, gold: 1095, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_robe', chance: 0.01 }] },
  m_ov3_8: { lv: 29, hp: 8785, atk: 433, def: 203, spd: 116, exp: 1790, gold: 1115, element: 'poison', elixirChance: 0.20, drop: 'potion_elixir', bonusDrops: [{ item: 'verdant_ore', chance: 0.05 }, { item: 'verdant_amulet', chance: 0.01 }] },

  m_gr1_4: { lv: 31, hp: 11410, atk: 486, def: 228, spd: 105, exp: 2168, gold: 1330, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },
  m_gr1_5: { lv: 31, hp: 11545, atk: 488, def: 229, spd: 105, exp: 2189, gold: 1345, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },
  m_gr1_6: { lv: 31, hp: 11680, atk: 489, def: 230, spd: 106, exp: 2200, gold: 1355, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },
  m_gr1_7: { lv: 31, hp: 11140, atk: 484, def: 226, spd: 106, exp: 2210, gold: 1360, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },

  m_gr2_5: { lv: 31, hp: 11680, atk: 489, def: 230, spd: 105, exp: 2194, gold: 1350, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },
  m_gr2_6: { lv: 31, hp: 11140, atk: 484, def: 226, spd: 106, exp: 2205, gold: 1358, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },
  m_gr2_7: { lv: 32, hp: 13410, atk: 522, def: 247, spd: 108, exp: 2446, gold: 1495, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },
  m_gr2_8: { lv: 32, hp: 13570, atk: 524, def: 248, spd: 109, exp: 2478, gold: 1515, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_hammer', chance: 0.01 }] },

  m_gr3_5: { lv: 32, hp: 13250, atk: 522, def: 246, spd: 108, exp: 2462, gold: 1505, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_core_amulet', chance: 0.01 }] },
  m_gr3_6: { lv: 33, hp: 15930, atk: 564, def: 267, spd: 112, exp: 2814, gold: 1730, element: 'steel', elixirChance: 0.225, drop: 'potion_elixir', bonusDrops: [{ item: 'golem_fragment', chance: 0.05 }, { item: 'golem_armor', chance: 0.01 }] },

  boss_agg_d0: {
    lv: 35, hp: 228000, atk: 820, def: 380, spd: 0, exp: 9975, gold: 8800,
    element: 'steel', elixirChance: 0.50, drop: 'potion_elixir',
    bonusDrops: [
      { item: 'aggd0_emblem', chance: 0.30 },
      { item: 'aggd0_breaker', chance: 0.05 },
      { item: 'aggd0_reinforced_armor', chance: 0.05 },
      { item: 'aggd0_gear_ring', chance: 0.05 }
    ]
  },
  boss_agg_d0_right_arm: {
    lv: 34, hp: 57000, atk: 760, def: 340, spd: 0, exp: 0, gold: 0,
    element: 'steel', noReward: true, drop: null, bonusDrops: []
  },
  boss_agg_d0_left_arm: {
    lv: 34, hp: 57000, atk: 760, def: 340, spd: 0, exp: 0, gold: 0,
    element: 'steel', noReward: true, drop: null, bonusDrops: []
  }
};

function getTechnoriaMonsterSpawns() {
  return [
    // 유적지로 향하는 길 (3000 x 600 — 8마리, 양끝 포탈 x=75 / x=2925에서 최소 320px 이격)
    { id: 'm_tr_1', name: '기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 460, y: 280, animPhase: 0.2, r: 21, pattern: 'melee', isBoss: false },
    { id: 'm_tr_5', name: '기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 780, y: 360, animPhase: 0.9, r: 21, pattern: 'melee', isBoss: false },
    { id: 'm_tr_2', name: '강화 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 1120, y: 245, animPhase: 1.5, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr_6', name: '강화 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 1460, y: 365, animPhase: 2.1, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr_3', name: '강화 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 1800, y: 255, animPhase: 2.8, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr_7', name: '중장갑 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 2140, y: 350, animPhase: 3.4, r: 23, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_tr_4', name: '중장갑 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 2420, y: 250, animPhase: 4.0, r: 23, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_tr_8', name: '중장갑 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_road', x: 2600, y: 370, animPhase: 4.7, r: 23, pattern: 'heavy_slam', isBoss: false },

    // 유적지 중앙지 (1350 x 900 — 7마리, 5개 포탈 모두에서 최소 245px 이격)
    { id: 'm_tc_1', name: '중장갑 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 260, y: 170, animPhase: 0.4, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tc_5', name: '중장갑 기계 슬라임', kind: 'mech_slime', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 260, y: 740, animPhase: 1.0, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tc_2', name: '메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 675, y: 155, animPhase: 1.7, r: 21, pattern: 'melee', isBoss: false },
    { id: 'm_tc_3', name: '메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 675, y: 745, animPhase: 2.4, r: 21, pattern: 'melee', isBoss: false },
    { id: 'm_tc_6', name: '메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 960, y: 155, animPhase: 3.1, r: 21, pattern: 'melee', isBoss: false },
    { id: 'm_tc_4', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 960, y: 745, animPhase: 3.8, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tc_7', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_center', x: 350, y: 455, animPhase: 4.5, r: 22, pattern: 'melee', isBoss: false },

    // 유적지 방 01 (900 x 900 — 5마리, 하단 포탈 y=825에서 최소 260px 이격)
    { id: 'm_tr1_1', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_1', x: 240, y: 540, animPhase: 0.4, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr1_2', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_1', x: 660, y: 540, animPhase: 1.4, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr1_3', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_1', x: 450, y: 430, animPhase: 2.4, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr1_4', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_1', x: 260, y: 220, animPhase: 3.4, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr1_5', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_1', x: 640, y: 220, animPhase: 4.3, r: 22, pattern: 'melee', isBoss: false },

    // 유적지 방 02 (1400 x 700 — 6마리, 우상단 포탈 (1310, 120)에서 최소 260px 이격)
    { id: 'm_tr2_1', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 340, y: 220, animPhase: 0.5, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr2_4', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 380, y: 510, animPhase: 1.3, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr2_2', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 690, y: 240, animPhase: 2.1, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr2_5', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 710, y: 510, animPhase: 2.9, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr2_3', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 1020, y: 290, animPhase: 3.7, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_tr2_6', name: '고속 메카닉 모스키토', kind: 'mech_mosquito', faction: 'technoria_mech', zone: 'technoria_ruins_room_2', x: 1120, y: 520, animPhase: 4.5, r: 22, pattern: 'melee', isBoss: false },

    // 유적지 방 03 — 보스 헤모드론 퀸 (900 x 1350, 포탈 (825, 675)에서 375px 이격)
    { id: 'boss_hemodrone', name: '고대의 기술을 흡수하고 자란 헤모드론 퀸', kind: 'boss_hemodrone', faction: 'technoria_mech', bossType: 'hemodrone', zone: 'technoria_ruins_room_3', x: 450, y: 620, animPhase: 0, r: 38, pattern: 'hemodrone_boss', isBoss: true, enraged: false, patternCd: 5.0 },

    // 녹광석 보관실 01 (900 x 1800 — 8마리, 우하단 포탈 (790, 1700)에서 최소 300px 이격)
    { id: 'm_ov1_1', name: '녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 300, y: 1480, animPhase: 0.3, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_5', name: '녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 560, y: 1290, animPhase: 0.9, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_2', name: '녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 290, y: 1100, animPhase: 1.5, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_6', name: '녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 460, y: 920, animPhase: 2.1, r: 22, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_3', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 320, y: 740, animPhase: 2.8, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_7', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 610, y: 580, animPhase: 3.4, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_4', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 420, y: 390, animPhase: 4.0, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov1_8', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_1', x: 640, y: 240, animPhase: 4.6, r: 23, pattern: 'melee', isBoss: false },

    // 녹광석 보관실 02 (900 x 1800 — 8마리, 우상단 포탈 (790, 115)에서 최소 300px 이격)
    { id: 'm_ov2_1', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 340, y: 380, animPhase: 0.4, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov2_4', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 640, y: 460, animPhase: 1.0, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov2_5', name: '강화 녹광 좀비', kind: 'verdant_zombie', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 320, y: 680, animPhase: 1.6, r: 23, pattern: 'melee', isBoss: false },
    { id: 'm_ov2_2', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 590, y: 840, animPhase: 2.2, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov2_6', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 480, y: 1030, animPhase: 2.8, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov2_3', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 330, y: 1240, animPhase: 3.5, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov2_7', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 620, y: 1380, animPhase: 4.1, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov2_8', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_2', x: 580, y: 1580, animPhase: 4.7, r: 24, pattern: 'heavy_slam', isBoss: false },

    // 녹광석 보관실 03 (900 x 1800 — 8마리, 우측 중앙 포탈 (825, 900)에서 최소 290px 이격)
    { id: 'm_ov3_1', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 450, y: 240, animPhase: 0.4, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_5', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 610, y: 450, animPhase: 1.0, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_6', name: '변형된 녹광 좀비', kind: 'verdant_zombie_mutated', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 340, y: 660, animPhase: 1.6, r: 24, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_2', name: '침식된 녹광 좀비', kind: 'verdant_zombie_eroded', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 310, y: 900, animPhase: 2.2, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_3', name: '침식된 녹광 좀비', kind: 'verdant_zombie_eroded', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 360, y: 1140, animPhase: 2.9, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_7', name: '침식된 녹광 좀비', kind: 'verdant_zombie_eroded', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 620, y: 1280, animPhase: 3.5, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_4', name: '침식된 녹광 좀비', kind: 'verdant_zombie_eroded', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 440, y: 1470, animPhase: 4.1, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_ov3_8', name: '침식된 녹광 좀비', kind: 'verdant_zombie_eroded', faction: 'technoria_verdant', zone: 'technoria_ore_vault_3', x: 610, y: 1620, animPhase: 4.7, r: 25, pattern: 'heavy_slam', isBoss: false },

    // 고대의 장치들로 둘러싸인 통로 — 보스 베놈 어보미네이션 (2000 x 800)
    { id: 'boss_abomination', name: '고대의 인간이었으나 녹광석에 완전히 침식된 베놈 어보미네이션', kind: 'boss_abomination', faction: 'technoria_verdant', bossType: 'abomination', zone: 'technoria_device_corridor', x: 1120, y: 400, animPhase: 0, r: 40, pattern: 'abomination_boss', isBoss: true, enraged: false, patternCd: 5.0 },

    // 골렘 제조실 01 (900 x 1800 — 7마리, 좌하단 포탈 (105, 1700)에서 최소 300px 이격)
    { id: 'm_gr1_1', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 560, y: 1480, animPhase: 0.4, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_4', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 260, y: 1280, animPhase: 1.1, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_2', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 620, y: 1060, animPhase: 1.8, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_5', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 280, y: 840, animPhase: 2.5, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_6', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 620, y: 660, animPhase: 3.2, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_3', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 290, y: 440, animPhase: 3.9, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr1_7', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_1', x: 620, y: 340, animPhase: 4.5, r: 25, pattern: 'heavy_slam', isBoss: false },

    // 골렘 제조실 02 (900 x 1800 — 8마리, 좌상단 포탈 (105, 115)에서 최소 300px 이격)
    { id: 'm_gr2_1', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 560, y: 340, animPhase: 0.4, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_5', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 270, y: 520, animPhase: 1.0, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_6', name: 'AGG-D1', kind: 'agg_d1', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 620, y: 700, animPhase: 1.6, r: 25, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_2', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 290, y: 890, animPhase: 2.2, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_3', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 610, y: 1060, animPhase: 2.8, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_7', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 280, y: 1240, animPhase: 3.4, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_4', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 620, y: 1410, animPhase: 4.0, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr2_8', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_2', x: 270, y: 1580, animPhase: 4.6, r: 26, pattern: 'heavy_slam', isBoss: false },

    // 골렘 제조실 03 (1400 x 700 — 6마리, 좌측 포탈 (75, 350)에서 최소 310px 이격)
    { id: 'm_gr3_1', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 400, y: 240, animPhase: 0.5, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr3_5', name: 'AGG-D2', kind: 'agg_d2', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 420, y: 490, animPhase: 1.3, r: 26, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr3_2', name: 'AGG-D3', kind: 'agg_d3', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 740, y: 215, animPhase: 2.1, r: 27, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr3_3', name: 'AGG-D3', kind: 'agg_d3', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 740, y: 495, animPhase: 2.9, r: 27, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr3_4', name: 'AGG-D3', kind: 'agg_d3', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 1060, y: 250, animPhase: 3.7, r: 27, pattern: 'heavy_slam', isBoss: false },
    { id: 'm_gr3_6', name: 'AGG-D3', kind: 'agg_d3', faction: 'technoria_golem', zone: 'technoria_golem_room_3', x: 1080, y: 480, animPhase: 4.5, r: 27, pattern: 'heavy_slam', isBoss: false },

    // 발전소 통제실 — 최종 보스 AGG-D0 (1350 x 900, 초대형 거신 스케일 & 넉백 완전 면역)
    { id: 'boss_agg_d0', name: '테크노리아를 수호하는 고대의 거대 골렘 AGG-D0', kind: 'boss_agg_d0', faction: 'technoria_golem', bossType: 'agg_d0', zone: 'technoria_control_room', x: 675, y: 230, animPhase: 0, r: 118, pattern: 'agg_d0_boss', isBoss: true, stationary: true, noKnockback: true, invincible: true, phase: 1, enraged: false, patternCd: 4.5, rockTimer: 10.0 },
    { id: 'boss_agg_d0_left_arm', name: 'AGG-D0의 왼팔', kind: 'boss_agg_d0_arm_left', faction: 'technoria_golem', bossPartOf: 'boss_agg_d0', armSide: 'left', zone: 'technoria_control_room', x: 375, y: 300, animPhase: 0.4, r: 68, pattern: 'arm', isBoss: false, stationary: true, noKnockback: true, noReward: true },
    { id: 'boss_agg_d0_right_arm', name: 'AGG-D0의 오른팔', kind: 'boss_agg_d0_arm_right', faction: 'technoria_golem', bossPartOf: 'boss_agg_d0', armSide: 'right', zone: 'technoria_control_room', x: 975, y: 300, animPhase: 1.2, r: 68, pattern: 'arm', isBoss: false, stationary: true, noKnockback: true, noReward: true }
  ];
}
