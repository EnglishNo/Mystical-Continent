// ============================================================================
// [data/monsterStats.js] 신비의 대륙 v2.0 — 몬스터 스탯(체력·공격력·방어력) & 드랍률 전용 설정 모듈
//  - 개발자가 몬스터의 스탯(lv, hp, atk, def, spd, exp, gold)과 드랍 테이블(drop, bonusDrops)을
//    한눈에 보고 손쉽게 수정할 수 있도록 스폰 좌표/렌더링 데이터와 완전히 분리한 모듈입니다.
//  - 일반 몬스터 체력/방어력 밸런스 조정:
//    * 평타 1~2방에 허무하게 죽지는 않으면서(3~5타 소요),
//      강공격(Q) + 필살기(R) 연계 시 시원하게 처치되도록 보스를 제외한 일반 몬스터 체력 및 방어력 최적화
// ============================================================================

const MONSTER_STAT_TABLE = {
  // ===========================================================================
  // [1부 구역 몬스터 스탯] (Lv.1 ~ Lv.12)
  // ===========================================================================

  // 1) 집 앞 (emerald_forest) — 슬라임 5마리 (Lv.1~2)
  m_s1: { lv: 1, hp: 107, atk: 26, def: 3,  spd: 80,  exp: 41,  gold: 23,  drop: 'potion_hp', bonusDrops: [] },
  m_s2: { lv: 1, hp: 107, atk: 26, def: 3,  spd: 80,  exp: 41,  gold: 23,  drop: 'potion_hp', bonusDrops: [] },
  m_s3: { lv: 1, hp: 117, atk: 28, def: 5,  spd: 82,  exp: 41,  gold: 23,  drop: 'potion_hp', bonusDrops: [] },
  m_s4: { lv: 2, hp: 140, atk: 32, def: 6,  spd: 86,  exp: 50,  gold: 27,  drop: 'potion_hp', bonusDrops: [] },
  m_s5: { lv: 2, hp: 140, atk: 32, def: 6,  spd: 86,  exp: 50,  gold: 27,  drop: 'potion_hp', bonusDrops: [] },

  // 2) 고블린 전초기지 1구역 (ancient_ruins) (Lv.3~4)
  m_g1: { lv: 3, hp: 235, atk: 46, def: 10,  spd: 108, exp: 72,  gold: 41,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.65 }] },
  m_g2: { lv: 3, hp: 220, atk: 48, def: 9,  spd: 102, exp: 77,  gold: 43,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.65 }] },
  m_g3: { lv: 4, hp: 310, atk: 53, def: 15, spd: 100, exp: 86,  gold: 50,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.65 }] },
  m_g4: { lv: 4, hp: 270, atk: 51, def: 12, spd: 115, exp: 81,  gold: 47,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.65 }] },
  m_g5: { lv: 4, hp: 255, atk: 54, def: 11,  spd: 98,  exp: 90,  gold: 54,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.65 }] },

  // 3) 고블린 심층 야영지 2구역 (goblin_depths) (Lv.4~5)
  m_gd1: { lv: 4, hp: 295, atk: 55, def: 14, spd: 106, exp: 90,  gold: 52,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.70 }] },
  m_gd2: { lv: 5, hp: 340, atk: 60, def: 16, spd: 104, exp: 104, gold: 61,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.70 }] },
  m_gd3: { lv: 5, hp: 395, atk: 64, def: 20, spd: 104, exp: 108, gold: 65,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.70 }] },
  m_gd4: { lv: 5, hp: 365, atk: 62, def: 18, spd: 118, exp: 104, gold: 63,  drop: 'potion_hp', bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.70 }] },

  // 4) 오크 전투협곡 1구역 (orc_canyon_1) (Lv.6~7)
  m_o1: { lv: 6, hp: 550, atk: 75, def: 26, spd: 105, exp: 135, gold: 81,  drop: 'potion_hp',     bonusDrops: [{ item: 'guardian_plate', chance: 0.12 }] },
  m_o2: { lv: 6, hp: 520, atk: 80, def: 24, spd: 118, exp: 149, gold: 86,  drop: 'potion_hp',     bonusDrops: [{ item: 'iron_blade', chance: 0.12 }] },
  m_o3: { lv: 7, hp: 575, atk: 86, def: 28, spd: 100, exp: 162, gold: 99,  drop: 'potion_elixir', bonusDrops: [] },
  m_o4: { lv: 7, hp: 670, atk: 84, def: 34, spd: 96,  exp: 171, gold: 104, drop: 'potion_hp',     bonusDrops: [{ item: 'guardian_plate', chance: 0.14 }] },

  // 5) 오크 철혈 요새 2구역 (orc_stronghold_2) (Lv.8~9)
  m_os1: { lv: 8, hp: 720, atk: 96, def: 36, spd: 120, exp: 189, gold: 117, drop: 'potion_hp',     bonusDrops: [{ item: 'gyro_boots', chance: 0.12 }] },
  m_os2: { lv: 8, hp: 695, atk: 101, def: 35, spd: 102, exp: 198, gold: 122, drop: 'potion_elixir', bonusDrops: [] },
  m_os3: { lv: 9, hp: 865, atk: 108, def: 45, spd: 100, exp: 225, gold: 140, drop: 'potion_elixir', bonusDrops: [{ item: 'guardian_plate', chance: 0.15 }] },
  m_os4: { lv: 9, hp: 805, atk: 106, def: 42, spd: 112, exp: 221, gold: 135, drop: 'potion_hp',     bonusDrops: [{ item: 'mithril_sword', chance: 0.10 }] },

  // 6) 발록의 제단 (abyssal_altar) — 1부 보스 발록 (Lv.12, 보스 체력 유지)
  boss:  { lv: 12, hp: 9000, atk: 175, def: 105, spd: 118, exp: 900, gold: 900, drop: 'potion_elixir', bonusDrops: [{ item: 'abyss_crown', chance: 0.50 }, { item: 'dragonscale_armor', chance: 0.35 }] },

  // 7) 해변으로 향하는 길 1~3 (coastal_road_1 ~ 3) (Lv.5~10)
  m_cr1_1: { lv: 5, hp: 350, atk: 64, def: 18, spd: 108, exp: 108, gold: 63,  drop: 'potion_hp',     bonusDrops: [] },
  m_cr1_2: { lv: 5, hp: 405, atk: 67, def: 21, spd: 104, exp: 113, gold: 68,  drop: 'potion_hp',     bonusDrops: [{ item: 'broken_goblin_weapon', chance: 0.50 }] },
  m_cr1_3: { lv: 6, hp: 540, atk: 77, def: 26, spd: 110, exp: 135, gold: 81,  drop: 'potion_hp',     bonusDrops: [] },

  m_cr2_1: { lv: 7, hp: 600, atk: 87, def: 30, spd: 105, exp: 158, gold: 95,  drop: 'potion_elixir', bonusDrops: [] },
  m_cr2_2: { lv: 8, hp: 710, atk: 98, def: 36, spd: 118, exp: 185, gold: 113, drop: 'potion_hp',     bonusDrops: [{ item: 'gyro_boots', chance: 0.12 }] },
  m_cr2_3: { lv: 8, hp: 675, atk: 101, def: 35, spd: 104, exp: 194, gold: 117, drop: 'potion_elixir', bonusDrops: [] },

  m_cr3_1: { lv: 9, hp: 850, atk: 111, def: 43, spd: 102, exp: 225, gold: 140, drop: 'potion_hp',     bonusDrops: [{ item: 'guardian_plate', chance: 0.15 }] },
  m_cr3_2: { lv: 10, hp: 920, atk: 119, def: 47, spd: 120, exp: 252, gold: 158, drop: 'potion_hp',     bonusDrops: [{ item: 'iron_blade', chance: 0.15 }] },
  m_cr3_3: { lv: 10, hp: 880, atk: 122, def: 46, spd: 106, exp: 261, gold: 167, drop: 'potion_elixir', bonusDrops: [] },

  // ===========================================================================
  // [2부 신규 구역 몬스터 스탯] v2.0 '푸른 바다를 감싸는 어둠' (Lv.13 ~ Lv.27)
  // ===========================================================================

  // 8) 플라워 아일랜드 : 화단길 01~02 (flower_island_1 ~ 2) (Lv.13~15)
  //    - 해적 세트 장비(10%), 해적 잡동사니(5%), 메인 9장 중요한 사진(15%, 천장 없음)
  m_fi1_1: { lv: 13, hp: 1195, atk: 152, def: 61, spd: 112, exp: 350, gold: 210, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi1_2: { lv: 13, hp: 1135, atk: 155, def: 58, spd: 106, exp: 360, gold: 220, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_compass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi1_3: { lv: 14, hp: 1400, atk: 163, def: 70, spd: 102, exp: 391, gold: 240, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_coat', chance: 0.10 },    { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi1_4: { lv: 14, hp: 1300, atk: 159, def: 65, spd: 118, exp: 402, gold: 245, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },

  m_fi2_1: { lv: 14, hp: 1280, atk: 161, def: 65, spd: 108, exp: 397, gold: 240, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_compass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi2_2: { lv: 15, hp: 1565, atk: 171, def: 75, spd: 104, exp: 433, gold: 265, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_coat', chance: 0.10 },    { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi2_3: { lv: 15, hp: 1415, atk: 174, def: 70, spd: 106, exp: 443, gold: 270, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_compass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },
  m_fi2_4: { lv: 15, hp: 1465, atk: 169, def: 71, spd: 120, exp: 438, gold: 268, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.05 }, { item: 'important_photo', chance: 0.15, questId: 'main_9' }] },

  // 9) 비어 케이브 : 맥주 냄새가 나는 동굴 통로 01~03 (beer_cave_1 ~ 3) (Lv.16~18)
  //    - 바이킹 세트 장비(5%)
  m_bc1_1: { lv: 16, hp: 1765, atk: 188, def: 82, spd: 110, exp: 494, gold: 300, drop: 'potion_hp',     bonusDrops: [{ item: 'viking_battleaxe', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc1_2: { lv: 16, hp: 1690, atk: 192, def: 80, spd: 106, exp: 505, gold: 310, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_horn_ring', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc1_3: { lv: 16, hp: 2015, atk: 186, def: 90, spd: 100, exp: 515, gold: 315, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_armor', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },

  m_bc2_1: { lv: 17, hp: 2050, atk: 205, def: 90, spd: 120, exp: 556, gold: 340, drop: 'potion_hp',     bonusDrops: [{ item: 'viking_battleaxe', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc2_2: { lv: 17, hp: 1945, atk: 209, def: 87, spd: 105, exp: 566, gold: 350, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_horn_ring', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc2_3: { lv: 17, hp: 2270, atk: 200, def: 98, spd: 102, exp: 577, gold: 355, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_armor', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },

  m_bc3_1: { lv: 18, hp: 2230, atk: 219, def: 96, spd: 112, exp: 618, gold: 380, drop: 'potion_hp',     bonusDrops: [{ item: 'viking_battleaxe', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc3_2: { lv: 18, hp: 2125, atk: 223, def: 93, spd: 108, exp: 628, gold: 390, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_horn_ring', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc3_3: { lv: 18, hp: 2485, atk: 232, def: 102, spd: 122, exp: 644, gold: 400, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_battleaxe', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },
  m_bc3_4: { lv: 18, hp: 2195, atk: 228, def: 96, spd: 108, exp: 639, gold: 395, drop: 'potion_elixir', bonusDrops: [{ item: 'viking_armor', chance: 0.05 }, { item: 'viking_beard', chance: 0.05 }] },

  // 10) 에리크의 방 (erik_room) — 보스 붉은 바이킹 전사 에리크 (Lv.19, 보스 체력 유지)
  boss_erik: { lv: 19, hp: 34200, atk: 315, def: 175, spd: 122, exp: 1854, gold: 1600, drop: 'potion_elixir', bonusDrops: [{ item: 'erik_red_leather_armor', chance: 0.10 }, { item: 'erik_red_beard', chance: 0.30 }] },

  // 11) 해적들의 길목 01~02 (pirate_path_1 ~ 2) (Lv.19~21)
  //     - 수상한 암석(15%)
  m_pp1_1: { lv: 19, hp: 2570, atk: 234, def: 105, spd: 120, exp: 700, gold: 430, drop: 'potion_hp',     bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp1_2: { lv: 19, hp: 2495, atk: 238, def: 102, spd: 106, exp: 716, gold: 440, drop: 'potion_elixir', bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp1_3: { lv: 20, hp: 2950, atk: 253, def: 115, spd: 104, exp: 752, gold: 465, drop: 'potion_elixir', bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp1_4: { lv: 20, hp: 2720, atk: 246, def: 108, spd: 112, exp: 742, gold: 460, drop: 'potion_hp',     bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },

  m_pp2_1: { lv: 20, hp: 2760, atk: 248, def: 108, spd: 122, exp: 757, gold: 465, drop: 'potion_hp',     bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp2_2: { lv: 21, hp: 2990, atk: 262, def: 115, spd: 108, exp: 803, gold: 495, drop: 'potion_elixir', bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp2_3: { lv: 21, hp: 3250, atk: 271, def: 121, spd: 106, exp: 819, gold: 510, drop: 'potion_elixir', bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },
  m_pp2_4: { lv: 21, hp: 3060, atk: 260, def: 116, spd: 114, exp: 809, gold: 500, drop: 'potion_hp',     bonusDrops: [{ item: 'suspicious_rock', chance: 0.15 }] },

  // 12) 해적의 대형 선박 내부 01~02 (pirate_ship_1 ~ 2) (Lv.22~24)
  //     - 해적 세트 장비(10%), 해적 잡동사니(10%), 메인 17장 집무실 열쇠(15%, 천장 없음)
  m_ps1_1: { lv: 22, hp: 3565, atk: 279, def: 128, spd: 116, exp: 886,  gold: 550, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps1_2: { lv: 22, hp: 3400, atk: 283, def: 125, spd: 112, exp: 901,  gold: 560, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_compass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps1_3: { lv: 23, hp: 4010, atk: 295, def: 138, spd: 106, exp: 958,  gold: 600, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_coat', chance: 0.10 },    { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps1_4: { lv: 23, hp: 3765, atk: 299, def: 131, spd: 124, exp: 973,  gold: 610, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },

  m_ps2_1: { lv: 23, hp: 3805, atk: 294, def: 134, spd: 118, exp: 963,  gold: 605, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_coat', chance: 0.10 },    { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps2_2: { lv: 24, hp: 4010, atk: 308, def: 138, spd: 114, exp: 1020,  gold: 645, drop: 'potion_hp',     bonusDrops: [{ item: 'pirate_compass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps2_3: { lv: 24, hp: 4415, atk: 318, def: 147, spd: 108, exp: 1040, gold: 660, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_coat', chance: 0.10 },    { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },
  m_ps2_4: { lv: 24, hp: 4130, atk: 314, def: 141, spd: 126, exp: 1051, gold: 670, drop: 'potion_elixir', bonusDrops: [{ item: 'pirate_cutlass', chance: 0.10 }, { item: 'pirate_junk', chance: 0.10 }, { item: 'office_key', chance: 0.15, questId: 'main_17' }] },

  // 13) vs 해적 여왕 (vs_pirate_queen) — 최종 보스 『해왕』 세라피리아 더 파이럿 (Lv.27, 보스 체력 유지)
  boss_seraphiria: { lv: 27, hp: 83600, atk: 495, def: 245, spd: 132, exp: 3605, gold: 3200, drop: 'potion_elixir', bonusDrops: [{ item: 'sea_king_sword', chance: 0.10 }, { item: 'seraphiria_emblem', chance: 0.30 }] }
};

// 몬스터 스폰 객체에 MONSTER_STAT_TABLE의 스탯(체력·공격력·방어력·드랍률)을 결합하는 헬퍼 함수
function applyMonsterStatConfig(spawnObj) {
  const cfg = (typeof MONSTER_STAT_TABLE !== 'undefined' && MONSTER_STAT_TABLE[spawnObj.id]) || (typeof TECHNORIA_MONSTER_STATS !== 'undefined' && TECHNORIA_MONSTER_STATS[spawnObj.id]) || {};
  const hpVal = cfg.hp ?? spawnObj.hp ?? 100;
  return {
    ...spawnObj,
    lv: cfg.lv ?? spawnObj.lv ?? 1,
    hp: hpVal,
    maxHp: cfg.maxHp ?? hpVal,
    atk: cfg.atk ?? spawnObj.atk ?? 20,
    def: cfg.def ?? spawnObj.def ?? 0,
    spd: cfg.spd ?? spawnObj.spd ?? 100,
    exp: cfg.exp ?? spawnObj.exp ?? 30,
    gold: cfg.gold ?? spawnObj.gold ?? 20,
    element: cfg.element ?? spawnObj.element ?? 'none',
    elixirChance: cfg.elixirChance ?? spawnObj.elixirChance ?? null,
    noReward: Boolean(cfg.noReward || spawnObj.noReward),
    statusEffects: {},
    drop: cfg.drop ?? spawnObj.drop ?? 'potion_hp',
    bonusDrops: Array.isArray(cfg.bonusDrops) ? cfg.bonusDrops.map(d => ({ ...d })) : (spawnObj.bonusDrops || [])
  };
}
