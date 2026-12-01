// ============================================================================
// 7. 64×64 HD 픽셀 아트 렌더러 & 시작 화면 상태 프리뷰 렌더러
// ============================================================================
const canvas = document.getElementById('gameCanvas');
const ctx = ensureCanvasGradSupport(canvas.getContext('2d'));
ctx.imageSmoothingEnabled = false;

const imuCanvas = document.getElementById('imuBoardCanvas');
const ictx = imuCanvas.getContext('2d');

const statusPreviewCanvas = document.getElementById('statusPreviewCanvas');
const spctx = statusPreviewCanvas.getContext('2d');
spctx.imageSmoothingEnabled = true;
spctx.imageSmoothingQuality = 'high';

function renderStartStatusPreview() {
  spctx.clearRect(0, 0, 1024, 1024);
  const spr = getHD64Sprite(state.selectedClass);
  spctx.drawImage(spr, 48, 40, 928, 928);
}

const LOGICAL_W = 900;
const LOGICAL_H = 600;
let frameDomBadges = [];

// 캔버스 내부가 아닌 브라우저 네이티브 HTML DOM 벡터 폰트 레이어(#canvasDomLabels)에 배지를 등록하여 흐림 현상을 0%로 원천 제거!
function drawCanvasPill(c, text, x, y, textColor = '#ffffff', borderColor = '#334155', bgColor = '#05070e') {
  const camX = (state.camera && state.camera.x) || 0;
  const camY = (state.camera && state.camera.y) || 0;
  const sx = x - camX;
  const sy = y - camY;
  if (sx < -60 || sx > LOGICAL_W + 60 || sy < -40 || sy > LOGICAL_H + 40) return;
  const clampedX = Math.max(68, Math.min(LOGICAL_W - 68, sx));
  const clampedY = Math.max(18, Math.min(LOGICAL_H - 14, sy));
  frameDomBadges.push({
    text,
    xPct: (clampedX / LOGICAL_W) * 100,
    yPct: (clampedY / LOGICAL_H) * 100,
    textColor,
    borderColor,
    bgColor
  });
}

function formatCompactMobileLabel(text) {
  return String(text || '')
    .replace(/\s*\((Enter\/F|Enter|F)\)/g, '')
    .replace('[장비 제작/교환] ', '🔨 ')
    .replace('[워프/잡화 상점] ', '🛒 ')
    .replace('[퀘스트 수락] ', '❗ ')
    .replace('[퀘스트 완료] ', '✅ ')
    .replace('[선박 항해] ', '⛵ ')
    .trim();
}

function syncDomLabelsToScreen() {
  const layer = document.getElementById('canvasDomLabels');
  if (!layer) return;
  // #gameCanvas의 실제 화면 표시 영역과 정확히 일치하도록 위치/크기 동기화
  layer.style.left = `${canvas.offsetLeft}px`;
  layer.style.top = `${canvas.offsetTop}px`;
  layer.style.width = `${canvas.clientWidth}px`;
  layer.style.height = `${canvas.clientHeight}px`;

  const isCompact = window.innerWidth < 1024 || canvas.clientWidth < 560;
  layer.innerHTML = frameDomBadges.map(b => {
    const labelText = isCompact ? formatCompactMobileLabel(b.text) : b.text;
    const cls = isCompact
      ? 'absolute px-1 py-[1px] rounded border text-[7.5px] font-bold tracking-tight leading-none whitespace-nowrap shadow'
      : 'absolute px-2 py-0.5 rounded-md border text-xs font-extrabold tracking-tight leading-none whitespace-nowrap shadow-md';
    const bg = isCompact ? 'rgba(5, 7, 14, 0.72)' : 'rgba(5, 7, 14, 0.9)';
    return `
    <div style="left:${b.xPct.toFixed(2)}%; top:${b.yPct.toFixed(2)}%; transform:translate(-50%, -50%); color:${b.textColor}; border-color:${b.borderColor}; background-color:${bg};"
         class="${cls}">
      ${labelText}
    </div>
  `;
  }).join('');
}


function renderCanvas(nowMs) {
  const z = state.zones[state.zoneId];
  const p = state.player;
  const animClock = state.isTalkingToNpc ? 0 : nowMs;
  frameDomBadges = [];

  ctx.save();
  // 1800x1200 (2배 고해상도 버퍼)에 맞춰 2x 스케일링 적용 -> 도트 그래픽 선명도 2배 향상
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (state.screenShake > 0 && !state.isTalkingToNpc) {
    const sx = (Math.random() - 0.5) * state.screenShake * 1.5;
    const sy = (Math.random() - 0.5) * state.screenShake * 1.5;
    ctx.translate(sx, sy);
  }

  const bounds = (typeof getZoneBounds === 'function') ? getZoneBounds(z) : { w: LOGICAL_W, h: LOGICAL_H };
  const camX = Math.max(0, Math.min(Math.max(0, bounds.w - LOGICAL_W), Math.round(p.x - LOGICAL_W / 2)));
  const camY = Math.max(0, Math.min(Math.max(0, bounds.h - LOGICAL_H), Math.round(p.y - LOGICAL_H / 2)));
  state.camera = { x: camX, y: camY };
  if (camX !== 0 || camY !== 0) {
    ctx.translate(-camX, -camY);
  }

  renderZoneEnvironment(ctx, z, animClock);

  if (state.bulletTimeTimer > 0) {
    ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
    ctx.fillRect(camX, camY, LOGICAL_W, LOGICAL_H);
  }

  for (const ef of state.effects) {
    if (ef.kind === 'quake_crater') {
      ctx.save();
      ctx.translate(ef.x, ef.y);
      const alpha = ef.ttl / ef.maxTtl;
      ctx.strokeStyle = `rgba(249, 115, 22, ${alpha})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, ef.r * (1.1 - alpha * 0.25), 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * ef.r, Math.sin(a) * ef.r);
        ctx.stroke();
      }
      ctx.restore();
    } else if (ef.kind === 'arcane_circle') {
      ctx.save();
      ctx.translate(ef.x, ef.y);
      ctx.rotate(animClock * 0.004);
      const alpha = ef.ttl / ef.maxTtl;
      ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, ef.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, ef.r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      for (let t = 0; t < 2; t++) {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = t * (Math.PI / 3) + (i * Math.PI * 2) / 3;
          const px = Math.cos(a) * ef.r * 0.85;
          const py = Math.sin(a) * ef.r * 0.85;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    } else if (ef.kind === 'enemy_aoe') {
      ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, ef.r, 0, Math.PI * 2);
      ctx.fill();
    } else if (ef.kind === 'water_ripple') {
      ctx.save();
      const alpha = Math.max(0, ef.ttl / (ef.maxTtl || 0.5));
      ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.75})`;
      ctx.fillStyle = `rgba(186, 230, 253, ${alpha * 0.22})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(ef.x, ef.y, ef.r * (1.25 - alpha * 0.3), ef.r * 0.55 * (1.25 - alpha * 0.3), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (ef.kind === 'seraphiria_phase2_burst') {
      ctx.save();
      const alpha = Math.max(0, ef.ttl / (ef.maxTtl || 1.2));
      const curR = ef.r * (1.15 - alpha * 0.55);
      ctx.strokeStyle = `rgba(236, 72, 153, ${alpha * 0.9})`;
      ctx.fillStyle = `rgba(56, 189, 248, ${alpha * 0.22})`;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(ef.x, ef.y, curR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // 1) 바닥 조명(횃불 광원) 및 바닥 포털 마법진, 보스 바닥 전조 장판(궤적/원형 장판) 선렌더링
  for (const torch of (z.torches || [])) {
    const flicker = 28 + Math.sin(animClock * 0.012 + torch.x) * 4;
    const grad = ctx.createRadialGradient(torch.x, torch.y, 2, torch.x, torch.y, flicker * 2.2);
    grad.addColorStop(0, 'rgba(251, 191, 36, 0.42)');
    grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(torch.x, torch.y, flicker * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const portal of z.portals) {
    const unlocked = (typeof isPortalUnlocked === 'function') ? isPortalUnlocked(portal) : true;
    ctx.save();
    ctx.translate(Math.round(portal.x), Math.round(portal.y));
    ctx.rotate(animClock * (unlocked ? 0.003 : 0.001));
    ctx.strokeStyle = unlocked ? '#38bdf8' : '#f43f5e';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(0, 0, portal.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = unlocked ? 'rgba(56, 189, 248, 0.25)' : 'rgba(244, 63, 94, 0.18)';
    ctx.beginPath();
    ctx.arc(Math.round(portal.x), Math.round(portal.y), portal.r - 4, 0, Math.PI * 2);
    ctx.fill();

    const pLabel = unlocked ? portal.label : `🔒 ${portal.label}`;
    drawCanvasPill(ctx, pLabel, portal.x, portal.y - portal.r - 14, unlocked ? '#fde047' : '#fda4af', unlocked ? '#38bdf8' : '#f43f5e');
  }

  // 몬스터 바닥 궤적 및 원형 전조 장판 (오브젝트/캐릭터 발밑에 깔리도록 먼저 렌더링)
  for (const m of state.monsters) {
    if (m.zone !== state.zoneId || !m.alive) continue;
    const mx = Math.round(m.x), my = Math.round(m.y);

    if ((m.state === 'ERIK_CHARGE_DASH' || m.state === 'SERAPH_CHARGE_DASH') && m.dashTx != null && m.dashTy != null) {
      ctx.save();
      const ang = Math.atan2(m.dashTy - my, m.dashTx - mx);
      const distLen = Math.hypot(m.dashTx - mx, m.dashTy - my);
      ctx.translate(mx, my);
      ctx.rotate(ang);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 6]);
      ctx.fillRect(0, -28, distLen, 56);
      ctx.strokeRect(0, -28, distLen, 56);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
      ctx.beginPath();
      ctx.moveTo(distLen, 0);
      ctx.lineTo(distLen - 22, -18);
      ctx.lineTo(distLen - 22, 18);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(mx, my);
    if (m.state === 'TELEGRAPH') {
      const r = m.isBoss ? 146 : (['goblin_brute', 'orc_juggernaut'].includes(m.kind) ? 94 : 76);
      ctx.fillStyle = 'rgba(244, 63, 94, 0.26)';
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (m.state === 'ERIK_CHARGE_AXE') {
      const pulseR = m.r + 22 + Math.sin(animClock * 0.015) * 6;
      const rageGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, pulseR);
      rageGrad.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
      rageGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      ctx.fillStyle = rageGrad;
      ctx.beginPath();
      ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (m.state === 'VULNERABLE') {
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, m.r + 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (m.isBoss && m.enraged) {
      ctx.strokeStyle = m.kind === 'boss_seraphiria' ? 'rgba(236, 72, 153, 0.78)' : 'rgba(244, 63, 94, 0.65)';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(0, 0, m.r + 10, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 2) Y-정렬(Depth Sorting) 레이어:
  // 캐릭터(플레이어·NPC·몬스터)가 오브젝트 위에 있으면(y가 작으면) 오브젝트 밑(뒤)에 그려지고,
  // 오브젝트 밑에 있으면(y가 크면) 오브젝트 위(앞)에 그려지도록 sortY 기준 오름차순 렌더링
  const ySortedDrawables = [];

  for (const torch of (z.torches || [])) {
    ySortedDrawables.push({
      sortY: torch.y + 7,
      draw: () => {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(torch.x - 3, torch.y, 6, 14);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(torch.x - 4, torch.y - 6, 8, 7);
      }
    });
  }

  for (const ob of z.obstacles) {
    ySortedDrawables.push({
      sortY: ob.y + ob.h * 0.5,
      draw: () => {
        const spr = getHD64Sprite(ob.kind || 'pillar');
        ctx.drawImage(spr, ob.x - 8, ob.y - 10, ob.w + 16, ob.h + 20);
      }
    });
  }

  for (const chest of z.chests) {
    ySortedDrawables.push({
      sortY: chest.y,
      draw: () => {
        const cSpr = getHD64Sprite(chest.opened ? 'chest_open' : 'chest_closed');
        ctx.drawImage(cSpr, Math.round(chest.x - 24), Math.round(chest.y - 26), 48, 48);
        drawCanvasPill(ctx, chest.opened ? '상자 열림' : '🎁 보물상자 (F)', chest.x, chest.y - 28, chest.opened ? '#94a3b8' : '#fde047', '#f59e0b');
      }
    });
  }

  for (const npc of z.npcs) {
    if (npc.hideAfterQuestCompleted && getQuestState(npc.hideAfterQuestCompleted).status === 'completed') continue;
    ySortedDrawables.push({
      sortY: npc.y,
      draw: () => {
        const spr = getHD64Sprite(npc.sprite || 'mage');
        ctx.drawImage(spr, Math.round(npc.x - 39), Math.round(npc.y - 42), 78, 78);

        const hasTurnIn = QUESTS.some(q => {
          const qs = getQuestState(q.id);
          return qs.status === 'active' && qs.progress >= q.targetCount && q.turnInNpcId === npc.id;
        });
        const hasAvailable = QUESTS.some(q => {
          const qs = getQuestState(q.id);
          return qs.status === 'unaccepted' && q.giverId === npc.id && isQuestPrerequisiteMet(q);
        });

        let npcLabel = `💬 ${npc.name} (Enter/F)`;
        let npcTextColor = '#fde047';
        let npcBorder = '#f59e0b';
        const canSailNow = (typeof canNpcOfferSailing === 'function') && canNpcOfferSailing(npc);
        if (npc.questRole === 'merchant') {
          npcLabel = `🏪 [워프/잡화 상점] ${npc.name} (Enter/F)`;
          npcTextColor = '#a7f3d0';
          npcBorder = '#10b981';
        } else if (hasTurnIn) {
          npcLabel = `🎁 [완료 보고] ${npc.name} (F)`;
          npcTextColor = '#34d399';
          npcBorder = '#10b981';
        } else if (hasAvailable) {
          npcLabel = `❗ [퀘스트 수락] ${npc.name} (F)`;
          npcTextColor = '#38bdf8';
          npcBorder = '#0284c7';
        } else if (canSailNow) {
          npcLabel = `⛵ [섬 항해 가능] ${npc.name} (Enter/F)`;
          npcTextColor = '#7dd3fc';
          npcBorder = '#0ea5e9';
        } else if (npc.questRole === 'blacksmith') {
          npcLabel = `🔨 [장비 제작/교환] ${npc.name} (Enter/F)`;
          npcTextColor = '#fdba74';
          npcBorder = '#f97316';
        }
        drawCanvasPill(ctx, npcLabel, npc.x, npc.y - 50, npcTextColor, npcBorder);
      }
    });
  }

  for (const m of state.monsters) {
    if (m.zone !== state.zoneId || !m.alive) continue;
    ySortedDrawables.push({
      sortY: m.y,
      draw: () => {
        const mx = Math.round(m.x), my = Math.round(m.y);
        ctx.save();
        ctx.translate(mx, my);

        const isAggBody = (m.kind === 'boss_agg_d0');
        const isAggArm = (m.kind === 'boss_agg_d0_arm' || m.kind === 'boss_agg_d0_arm_left' || m.kind === 'boss_agg_d0_arm_right');
        const isFlyingMob = ['mech_mosquito', 'boss_hemodrone', 'bat', 'wisp', 'boss_dragon', 'boss_balrog'].includes(m.kind);
        const isSlimeMob = (m.kind === 'mech_slime' || (m.kind && m.kind.includes('slime')));
        const spr = getHD64Sprite(m.kind, m.flash > 0);
        const drawW = isAggBody ? 380 : (isAggArm ? 210 : ((m.isBoss || m.isCloneOf || m.matchBossSize) ? 144 : 74));
        const drawH = isAggBody ? 340 : (isAggArm ? 210 : ((m.isBoss || m.isCloneOf || m.matchBossSize) ? 144 : 74));
        // 비행형은 공중 부유, 슬라임형은 바닥에 붙어 꾸물거림(squash & stretch), 지상 보행형은 발이 바닥에 닿는 걷기 모션
        const isMoving = (m.state === 'CHASE' || m.state === 'PATROL' || m.state === 'RETURN');
        const gentleBob = isFlyingMob
          ? Math.round(Math.sin(m.animPhase * 1.4) * 5.0 - 4.0)
          : (isAggArm ? Math.round(Math.sin(m.animPhase) * 3.0) : (isAggBody ? 0 : (isSlimeMob ? 0 : (isMoving ? -Math.round(Math.abs(Math.sin(m.animPhase * 1.5)) * 2.5) : 0))));

        if ((m.homingShotsLeft || 0) > 0) {
          for (let i = 0; i < m.homingShotsLeft; i++) {
            const orbAng = animClock * 0.004 + (Math.PI * 2 * i) / Math.max(1, m.homingShotsLeft);
            const ox = Math.cos(orbAng) * 52;
            const oy = Math.sin(orbAng) * 34 - 10;
            ctx.fillStyle = 'rgba(236, 72, 153, 0.85)';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ox, oy, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }

        if (m.stealthed) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, drawH / 2 - 8, 34, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.save();
          ctx.globalAlpha = 0.22;
          if (p.x < m.x) ctx.scale(-1, 1);
          ctx.drawImage(spr, -drawW / 2, -drawH / 2 + gentleBob, drawW, drawH);
          ctx.restore();
          ctx.restore();
          drawCanvasPill(ctx, `Lv.${m.lv} ${m.name}`, mx, my - drawH / 2 - 22, '#fda4af', '#475569');
          return;
        }

        ctx.fillStyle = isFlyingMob ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0.48)';
        ctx.beginPath();
        ctx.ellipse(0, drawH / 2 - 6, drawW * (isFlyingMob ? 0.26 : 0.36), isAggBody ? 16 : (isAggArm ? 10 : 6), 0, 0, Math.PI * 2);
        ctx.fill();

        // AGG-D0 본체와 살아있는 양팔을 연결하는 초대형 기계식 어깨 유압 케이블
        if (isAggBody) {
          const arms = state.monsters.filter(a => a.zone === state.zoneId && a.alive && a.bossPartOf === 'boss_agg_d0');
          for (const arm of arms) {
            const ax = arm.x - m.x;
            const ay = arm.y - m.y;
            const sx = arm.armSide === 'left' ? -135 : 135;
            const sy = 10 + gentleBob;
            ctx.save();
            ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 22; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ax) * 0.5, sy - 35, ax, ay - 20); ctx.stroke();
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 14;
            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ax) * 0.5, sy - 35, ax, ay - 20); ctx.stroke();
            ctx.strokeStyle = m.enraged ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 4;
            ctx.setLineDash([12, 10]); ctx.lineDashOffset = -(animClock * 0.04);
            ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + ax) * 0.5, sy - 35, ax, ay - 20); ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }
        }

        ctx.save();
        const footY = drawH / 2 - 6;
        ctx.translate(0, footY);
        if (!isAggBody && !isAggArm && p.x < m.x) ctx.scale(-1, 1);
        if (isSlimeMob) {
          // 꾸물거리는 슬라임 탄성 변형 (바닥 고정)
          const sq = Math.sin(m.animPhase * (isMoving ? 1.8 : 1.0));
          ctx.scale(1 + sq * 0.13, 1 - sq * 0.11);
        } else if (isAggBody) {
          // 거신 본체는 바닥에 단단히 고정 (미세한 동력 호흡만 적용)
          const br = Math.sin(m.animPhase * 0.8) * 0.012;
          ctx.scale(1, 1 + br);
        } else if (!isFlyingMob && !isAggArm && isMoving) {
          // 지상 보행 몬스터 좌우 뒤뚱/보행 기울기 (발끝 기준 회전)
          ctx.rotate(Math.sin(m.animPhase * 1.5) * 0.065);
        }
        const liftY = m.state === 'ERIK_CHARGE_AXE' ? -8 : 0;
        const isCloneDarkBlink = Boolean(m.isCloneOf && (m.darkBlinkTimer || 0) > 0);
        if (isCloneDarkBlink && typeof ctx.filter !== 'undefined') {
          ctx.filter = 'brightness(0.28) contrast(1.35)';
        }
        ctx.drawImage(spr, -drawW / 2, -drawH + 6 + gentleBob + liftY, drawW, drawH);
        if (isCloneDarkBlink) {
          if (typeof ctx.filter !== 'undefined') ctx.filter = 'none';
          ctx.fillStyle = 'rgba(5, 8, 18, 0.42)';
          ctx.beginPath();
          ctx.arc(0, gentleBob, drawW * 0.36, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        const bw = isAggBody ? 240 : (isAggArm ? 130 : ((m.isBoss || m.isCloneOf || m.matchBossSize) ? 96 : 52));
        const bh = isAggBody ? 11 : (isAggArm ? 8 : 7);
        const ratio = Math.max(0, m.hp / m.maxHp);
        ctx.fillStyle = '#090d16';
        ctx.fillRect(-bw / 2, -drawH / 2 - 12, bw, bh);
        ctx.fillStyle = (m.isBoss || m.isCloneOf || isAggArm) ? '#f43f5e' : (m.lv >= 6 ? '#a855f7' : '#10b981');
        ctx.fillRect(-bw / 2 + 1, -drawH / 2 - 11, Math.round((bw - 2) * ratio), bh - 2);
        ctx.restore();

        const mStun = (typeof isEntityStunned === 'function') && isEntityStunned(m);
        const mVg = (typeof hasVerdantGlow === 'function') && hasVerdantGlow(m);
        const mStatusTags = [];
        if (mStun) mStatusTags.push('💫기절');
        if (mVg) mStatusTags.push('☣️녹광');
        const mTagSuffix = mStatusTags.length > 0 ? ` ${mStatusTags.join(' ')}` : '';
        drawCanvasPill(ctx, `Lv.${m.lv} ${m.name}${mTagSuffix}`, mx, my - drawH / 2 - 22, mVg ? '#86efac' : (mStun ? '#fde047' : (m.isBoss ? '#fda4af' : '#f8fafc')), '#475569');
      }
    });
  }

  // [안전지대 전용] 같은 안전지대(isSafeZone)에 접속 중인 다른 플레이어 캐릭터 Y-정렬 렌더링 (읽기 전용)
  if (z && z.isSafeZone && Array.isArray(state.otherPlayers)) {
    for (const op of state.otherPlayers) {
      if (!op || typeof op.x !== 'number' || typeof op.y !== 'number') continue;
      ySortedDrawables.push({
        sortY: op.y,
        draw: () => {
          const opx = Math.round(op.x), opy = Math.round(op.y);
          const opClass = (op.charClass === 'knight' || op.charClass === 'mage' || op.charClass === 'ranger') ? op.charClass : 'knight';
          const opGender = op.gender === 'female' ? 'female' : 'male';
          const opSpr = getHD64Sprite(opClass, false, opGender);

          ctx.save();
          ctx.translate(opx, opy);
          if ((op.dodgeTimer || 0) > 0) {
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.arc(0, 0, 26, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
          const opBob = Math.round(Math.sin(op.animTick || 0) * 2.0);
          ctx.fillStyle = 'rgba(0,0,0,0.45)';
          ctx.beginPath();
          ctx.ellipse(0, 22, 16, 5, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          if ((op.fx ?? 1) < 0) ctx.scale(-1, 1);
          ctx.drawImage(opSpr, -38, -40 + opBob, 76, 76);
          ctx.restore();

          const opMaxHp = Math.max(1, Number(op.maxHp || 240));
          const opHp = Math.max(0, Math.min(opMaxHp, Number(op.hp ?? opMaxHp)));
          const opRatio = opHp / opMaxHp;
          const barW = 50;
          ctx.fillStyle = '#090d16';
          ctx.fillRect(-barW / 2, -46, barW, 5);
          ctx.fillStyle = '#34d399';
          ctx.fillRect(-barW / 2 + 1, -45, Math.round((barW - 2) * opRatio), 3);
          ctx.restore();

          drawCanvasPill(ctx, `👥 Lv.${op.level || 1} ${op.name || '모험가'}`, opx, opy - 58, '#a7f3d0', '#10b981');
        }
      });
    }
  }

  ySortedDrawables.push({
    sortY: p.y,
    draw: () => {
      const pSpr = getHD64Sprite(state.selectedClass);
      for (const aft of p.afterimages) {
        ctx.save();
        ctx.globalAlpha = (aft.ttl / 0.22) * 0.55;
        ctx.drawImage(pSpr, Math.round(aft.x - 34), Math.round(aft.y - 34), 68, 68);
        ctx.restore();
      }

      const px = Math.round(p.x), py = Math.round(p.y);
      ctx.save();
      ctx.translate(px, py);
      if (p.invulnTimer > 0) {
        ctx.strokeStyle = p.dodgeTimer > 0 ? '#34d399' : '#38bdf8';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const walkBob = Math.round(Math.sin(p.animTick) * 2.0);
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.ellipse(0, 22, 16, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      if (p.invulnTimer > 0 && p.dodgeTimer <= 0) {
        ctx.globalAlpha = (Math.floor(animClock / 95) % 2 === 0) ? 0.45 : 0.95;
      }
      if (p.fx < 0) ctx.scale(-1, 1);
      const pRenderSpr = getHD64Sprite(state.selectedClass, (p.hitFlash || 0) > 0);
      ctx.drawImage(pRenderSpr, -38, -40 + walkBob, 76, 76);
      ctx.restore();

      const pDerived = getDerivedStats();
      const pHpRatio = Math.max(0, Math.min(1, p.hp / Math.max(1, pDerived.maxHp)));
      const pBarW = 54;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(-pBarW / 2, -46, pBarW, 6);
      ctx.fillStyle = pHpRatio > 0.5 ? '#22c55e' : (pHpRatio > 0.25 ? '#f59e0b' : '#f43f5e');
      ctx.fillRect(-pBarW / 2 + 1, -45, Math.round((pBarW - 2) * pHpRatio), 4);
      ctx.restore();

      const pStun = (typeof isEntityStunned === 'function') && isEntityStunned(p);
      const pVg = (typeof hasVerdantGlow === 'function') && hasVerdantGlow(p);
      if ((p.shieldHp || 0) > 0) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(px, py, 30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (pVg) {
        ctx.save();
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (pStun) {
        ctx.save();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.95)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(px, py - 32, 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      const pStatusTags = [];
      if (pStun) pStatusTags.push('💫기절');
      if (pVg) pStatusTags.push('☣️녹광');
      const pStatusSuffix = pStatusTags.length > 0 ? ` ${pStatusTags.join(' ')}` : '';
      drawCanvasPill(ctx, `Lv.${p.level} (${Math.round(p.hp)}/${pDerived.maxHp})${pStatusSuffix}`, px, py - 58, pStun ? '#fde047' : (pVg ? '#86efac' : '#38bdf8'), '#0284c7');
      if (p.equipment && p.equipment.title && p.equipment.title.name) {
        drawCanvasPill(ctx, `🏅 ${p.equipment.title.name}`, px, py - 78, '#fde047', '#b45309');
      }
    }
  });

  // [v2.1 테크노리아 보스 장판/경고/시한폭탄/레이저 기믹 렌더링]
  if (Array.isArray(state.groundHazards)) {
    for (const h of state.groundHazards) {
      if (h.zone && h.zone !== state.zoneId) continue;
      ctx.save();
      if (h.kind === 'laser_beam') {
        if (h.phase === 'warning') {
          ctx.strokeStyle = h.element === 'poison' ? 'rgba(74, 222, 128, 0.65)' : 'rgba(239, 68, 68, 0.65)';
          ctx.lineWidth = Math.max(4, (h.width || 16) * 0.4);
          ctx.setLineDash([10, 8]);
          ctx.beginPath(); ctx.moveTo(h.x1, h.y1); ctx.lineTo(h.x2, h.y2); ctx.stroke();
        } else {
          ctx.strokeStyle = h.element === 'poison' ? '#4ade80' : '#ef4444';
          ctx.lineWidth = h.width || 18;
          ctx.beginPath(); ctx.moveTo(h.x1, h.y1); ctx.lineTo(h.x2, h.y2); ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(4, (h.width || 18) * 0.35);
          ctx.beginPath(); ctx.moveTo(h.x1, h.y1); ctx.lineTo(h.x2, h.y2); ctx.stroke();
        }
      } else if (h.kind === 'time_bomb') {
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = h.timer < 2.5 ? '#ef4444' : '#fbbf24';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`💣${h.timer.toFixed(1)}s`, h.x, h.y - h.r - 6);
      } else if (h.phase === 'warning') {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        const colFill = h.kind === 'poison_mist' ? 'rgba(168, 85, 247, 0.28)' : 'rgba(74, 222, 128, 0.30)';
        const colStroke = h.kind === 'poison_mist' ? '#a855f7' : '#4ade80';
        ctx.fillStyle = colFill;
        ctx.strokeStyle = colStroke;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // 베놈 어보미네이션 낙하 착지 붉은 경고 구역 렌더링
  state.monsters.forEach(m => {
    if (m.zone === state.zoneId && m.alive && m.state === 'ABOM_LEAP_WARN' && m.leapTargetX != null) {
      ctx.save();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.26)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(m.leapTargetX, m.leapTargetY, 105, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  });

  ySortedDrawables.sort((a, b) => a.sortY - b.sortY);
  for (const item of ySortedDrawables) {
    item.draw();
  }

  for (const arc of state.slashArcs) {
    ctx.save();
    ctx.translate(arc.x, arc.y);
    const progress = 1 - arc.ttl / arc.maxTtl;
    const startA = arc.angle - (arc.sweep / 2) * arc.dir;
    const endA = arc.angle + (arc.sweep / 2) * arc.dir;
    ctx.globalAlpha = Math.min(1, (arc.ttl / arc.maxTtl) * 1.4);

    ctx.strokeStyle = arc.color;
    ctx.lineWidth = 14 * (1 - progress * 0.4);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, arc.radius, Math.min(startA, endA), Math.max(startA, endA));
    ctx.stroke();

    ctx.strokeStyle = arc.coreColor;
    ctx.lineWidth = 5 * (1 - progress * 0.5);
    ctx.beginPath();
    ctx.arc(0, 0, arc.radius, Math.min(startA, endA), Math.max(startA, endA));
    ctx.stroke();
    ctx.restore();
  }

  for (const proj of state.projectiles) {
    ctx.save();
    ctx.fillStyle = proj.color || '#f97316';
    ctx.beginPath();
    ctx.arc(proj.x, proj.y, proj.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(proj.x, proj.y, proj.r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const pt of state.particles) {
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.ttl / pt.maxTtl);
    ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
  }
  ctx.globalAlpha = 1.0;

  for (const ef of state.effects) {
    if (ef.kind === 'dmg_text') {
      const ex = Math.round(ef.x);
      const ey = Math.round(ef.y - (0.65 - ef.ttl) * 28);
      drawCanvasPill(ctx, ef.text, ex, ey, ef.color || '#fde047', '#fbbf24');
    }
  }

  // 스크린 공간(카메라 미적용) 복귀 후 야외 안개(Fog) 오버레이, 대화 오버레이 & 비율 연동 미니맵 렌더링
  ctx.setTransform(2, 0, 0, 2, 0, 0);

  // [테크노리아 야외 3개 구역 전용] 안개 속의 고대 섬 — 플레이어 주변만 선명하고 멀수록 짙은 안개로 가려지는 효과
  if (z && (z.theme === 'technoria_camp_outdoor' || z.theme === 'technoria_road_outdoor' || z.theme === 'technoria_entrance_outdoor')) {
    const pScreenX = p.x - camX;
    const pScreenY = p.y - camY;
    const fogGrad = ctx.createRadialGradient(pScreenX, pScreenY, 130, pScreenX, pScreenY, 540);
    const isRoad = z.theme === 'technoria_road_outdoor';
    fogGrad.addColorStop(0, 'rgba(203, 213, 225, 0.00)');
    fogGrad.addColorStop(0.42, isRoad ? 'rgba(186, 206, 224, 0.28)' : 'rgba(186, 206, 224, 0.20)');
    fogGrad.addColorStop(0.75, isRoad ? 'rgba(186, 206, 224, 0.62)' : 'rgba(186, 206, 224, 0.50)');
    fogGrad.addColorStop(1, isRoad ? 'rgba(176, 198, 218, 0.82)' : 'rgba(176, 198, 218, 0.72)');
    ctx.save();
    ctx.fillStyle = fogGrad;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // 경계선 없는 부드러운 방사형 소프트 안개(해무) 레이어
    const tSecFog = animClock * 0.001;
    for (let i = 0; i < 10; i++) {
      const speed = 10 + (i % 4) * 5;
      const mx = ((i * 157 + tSecFog * speed) % (LOGICAL_W + 380)) - 190;
      const my = ((i * 113) % (LOGICAL_H + 120)) - 60 + Math.sin(tSecFog * 0.65 + i * 1.3) * 24;
      const rad = 140 + (i % 3) * 65;
      const alphaCore = isRoad ? 0.19 : 0.14;
      const wispGrad = ctx.createRadialGradient(mx, my, 8, mx, my, rad);
      wispGrad.addColorStop(0, `rgba(220, 232, 244, ${alphaCore})`);
      wispGrad.addColorStop(0.45, `rgba(205, 222, 238, ${alphaCore * 0.52})`);
      wispGrad.addColorStop(1, 'rgba(205, 222, 238, 0)');
      ctx.fillStyle = wispGrad;
      ctx.fillRect(mx - rad, my - rad, rad * 2, rad * 2);
    }
    ctx.restore();
  }

  if (state.isTalkingToNpc) {
    ctx.fillStyle = 'rgba(5, 7, 14, 0.48)';
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
  }

  ctx.save();
  const maxMmW = 148, maxMmH = 90;
  const mmScale = Math.min(maxMmW / bounds.w, maxMmH / bounds.h);
  const mmW = Math.max(42, Math.round(bounds.w * mmScale));
  const mmH = Math.max(28, Math.round(bounds.h * mmScale));
  const mmX = LOGICAL_W - mmW - 12, mmY = 12;
  ctx.fillStyle = 'rgba(9, 13, 22, 0.88)';
  ctx.strokeStyle = (bounds.w > LOGICAL_W || bounds.h > LOGICAL_H) ? '#38bdf8' : '#475569';
  ctx.lineWidth = 2;
  ctx.fillRect(mmX, mmY, mmW, mmH);
  ctx.strokeRect(mmX, mmY, mmW, mmH);
  // 포털 (하늘색)
  ctx.fillStyle = '#38bdf8';
  for (const pt of (z.portals || [])) {
    ctx.fillRect(mmX + (pt.x / bounds.w) * mmW - 2, mmY + (pt.y / bounds.h) * mmH - 2, 4, 4);
  }
  // NPC (연노랑)
  ctx.fillStyle = '#fde047';
  for (const np of (z.npcs || [])) {
    ctx.fillRect(mmX + (np.x / bounds.w) * mmW - 1.5, mmY + (np.y / bounds.h) * mmH - 1.5, 3, 3);
  }
  if (z && z.isSafeZone && Array.isArray(state.otherPlayers)) {
    ctx.fillStyle = '#34d399';
    for (const op of state.otherPlayers) {
      if (op && typeof op.x === 'number' && typeof op.y === 'number') {
        ctx.fillRect(mmX + (op.x / bounds.w) * mmW - 2, mmY + (op.y / bounds.h) * mmH - 2, 4, 4);
      }
    }
  }
  for (const m of state.monsters) {
    if (m.zone === state.zoneId && m.alive) {
      ctx.fillStyle = m.isBoss ? '#f43f5e' : '#fb923c';
      ctx.fillRect(mmX + (m.x / bounds.w) * mmW - 2, mmY + (m.y / bounds.h) * mmH - 2, m.isBoss ? 6 : 4, m.isBoss ? 6 : 4);
    }
  }
  // 플레이어 (밝은 흰색)
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(mmX + (p.x / bounds.w) * mmW - 2.5, mmY + (p.y / bounds.h) * mmH - 2.5, 5, 5);

  ctx.restore();

  ctx.restore();
  syncDomLabelsToScreen();
}

function renderImuBoard() {
  ictx.clearRect(0, 0, imuCanvas.width, imuCanvas.height);
  const cx = imuCanvas.width / 2;
  const cy = imuCanvas.height / 2 + 4;

  const tiltX = state.sensor.joyX * 0.35 + (state.sensor.roll * Math.PI) / 180;
  const tiltY = state.sensor.joyY * 0.35 + (state.sensor.pitch * Math.PI) / 180;

  ictx.save();
  ictx.translate(cx, cy);
  ictx.scale(1, 0.65 + Math.sin(tiltY) * 0.18);
  ictx.rotate(tiltX * 0.6);

  ictx.fillStyle = '#0f5132';
  ictx.strokeStyle = '#34d399';
  ictx.lineWidth = 2;
  ictx.fillRect(-52, -32, 104, 64);
  ictx.strokeRect(-52, -32, 104, 64);

  ictx.fillStyle = '#64748b';
  ictx.fillRect(-44, -22, 34, 30);
  ictx.fillStyle = '#e2e8f0';
  ictx.font = 'bold 8px monospace';
  ictx.fillText('ESP32', -39, -4);

  const imuActive = state.sensor.gyroDeg > 80 || state.sensor.accelG > 1.6;
  ictx.fillStyle = imuActive ? '#f43f5e' : '#1e293b';
  ictx.strokeStyle = '#38bdf8';
  ictx.fillRect(-2, -20, 26, 22);
  ictx.strokeRect(-2, -20, 26, 22);
  ictx.fillStyle = '#38bdf8';
  ictx.fillText('MPU', 2, -6);

  ictx.fillStyle = state.sensor.touch0Active ? '#c084fc' : '#3b0764';
  ictx.fillRect(28, -24, 18, 18);
  ictx.fillStyle = '#ffffff';
  ictx.fillText('T0', 32, -12);

  ictx.fillStyle = state.sensor.touch3Active ? '#818cf8' : '#1e1b4b';
  ictx.fillRect(28, 2, 18, 18);
  ictx.fillStyle = '#ffffff';
  ictx.fillText('T3', 32, 14);

  ictx.restore();
}
