// Compact pixel-grid fighter sprites.
const SHAPES = {
    DOOM: [
        ".....OOOOOO.....",
        "....OPPPPPPO....",
        "...OPPPPPPPPO...",
        "...OPPFFFFPPO...",
        "...OPFEEFFEPO...",
        "...OPPFFFFPPO...",
        "....OOOOOOOO....",
        "..OOPPPPPPPPOO..",
        ".OAPPPSSSSPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OAOPPPPPPPPOAO.",
        ".OAOPPPPPPPPOAO.",
        ".OO.OPPPPPPO.OO.",
        "....OPPPPPPO....",
        "....OPPPPPPO....",
        "....OPPPPPPO....",
        "....OPPPPPPO....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    IRONMAN: [
        ".....OOOOOO.....",
        "....OPPPPPPO....",
        "...OPPFFFFPPO...",
        "...OPFEEFFEPO...",
        "...OPFFFFFFPO...",
        "....OOOOOOOO....",
        "..OOPPSSSSPPOO..",
        ".OAPPPPSSPPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OAOPPPPPPPPOAO.",
        ".OA.OPPPPPPO.AO.",
        ".OO..OSSSSO..OO.",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    THOR: [
        ".....OOOOOO.....",
        "....OHHHHHHO....",
        "...OHFFFFFFHO...",
        "...OHFEEFFEHO...",
        "...OHFFFFFFHO...",
        "....OOOOOOOO....",
        "..OOPPSSSSPPOO..",
        ".OAPPPPPPPPPPAO.",
        ".OAPPPPSSPPPPAO.",
        ".OAOPPPPPPPPOAO.",
        ".OA.OSSSSSSO.AO.",
        ".OO..OPPPPO..OO.",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    BRUTE: [
        "....OOOOOOOO....",
        "...OHHHHHHHHO...",
        "..OFFFFFFFFFFO..",
        "..OFFEEFFEEFFO..",
        "..OFFFFFFFFFFO..",
        "...OOOOOOOOOO...",
        ".OOOPPPPPPPPOOO.",
        "OAAPPPPPPPPPPAAO",
        "OAAPPPPPPPPPPAAO",
        "OAAOPPPPPPPPOAAO",
        "OAA.OPPPPPPO.AAO",
        "OOO..OSSSSO..OOO",
        "....OOSSSSOO....",
        "...OOBBBBBBOO...",
        "...OBBBOOBBBO...",
        "...OBBBOOBBBO...",
        "...OBBBOOBBBO...",
        "...OOOOO.OOOOO.."
    ],
    SPIDEY: [
        ".....OOOOOO.....",
        "....OPPPPPPO....",
        "...OPPPPPPPPO...",
        "...OPEEPPEEPO...",
        "...OPPPPPPPPO...",
        "....OOOOOOOO....",
        "...OOPSSSSPOO...",
        "..OAPPPSSPPPAO..",
        "..OAPPPPPPPPAO..",
        "..OAOPPPPPPOAO..",
        "..OA.OSSSSO.AO..",
        "..OO..OSSO..OO..",
        ".....OOBBOO.....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    WOLVERINE: [
        "...OO......OO...",
        "..OHHOOOOOOHHO..",
        "..OHHPPPPPPPHO..",
        "...OPFEEFFEPO...",
        "...OPFFFFFFPO...",
        "....OOOOOOOO....",
        "..OOPPSSSSPPOO..",
        ".OAPPPPPPPPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OA.OSSSSSSO.AO.",
        ".OO..OPPPPO..OO.",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    CAP: [
        ".....OOOOOO.....",
        "....OPPPPPPO....",
        "...OPPPPPPPPO...",
        "...OPFEEFFEPO...",
        "...OPFFFFFFPO...",
        "....OOOOOOOO....",
        "..OOPPSSSSPPOO..",
        ".OAPPPPSSPPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OA.OSSSSSSO.AO.",
        ".OO..OPPPPO..OO.",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    WANDA: [
        ".....OOOOOO.....",
        "....OHHHHHHO....",
        "...OHHFFFFHHO...",
        "...OHFEEFFEHO...",
        "...OHFFFFFFHO...",
        "....OOOOOOOO....",
        "...OOPSSSSPOO...",
        "..OAPPPSSPPPAO..",
        "..OAPPPPPPPPAO..",
        "..OA.OPPPPO.AO..",
        "..OO.OPPPPO.OO..",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    ULTRON: [
        ".....OOOOOO.....",
        "....OSSSSSSO....",
        "...OSSSSSSSSO...",
        "...OSEESSEESO...",
        "...OSSSSSSSSO...",
        "....OOOOOOOO....",
        "..OOPPPPPPPPOO..",
        ".OAPPPPSSPPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OAOPPPPPPPPOAO.",
        ".OA.OPPPPPPO.AO.",
        ".OO..OSSSSO..OO.",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ],
    HERO: [
        ".....OOOOOO.....",
        "....OHHHHHHO....",
        "...OPFFFFFFPO...",
        "...OPFEEFFEPO...",
        "...OPFFFFFFPO...",
        "....OOOOOOOO....",
        "..OOPPSSSSPPOO..",
        ".OAPPPPPPPPPPAO.",
        ".OAPPPPPPPPPPAO.",
        ".OA.OSSSSSSO.AO.",
        ".OO..OPPPPO..OO.",
        ".....OPPPPO.....",
        "....OOBBBBOO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OBBOOBBO....",
        "....OOOO.OOOO..."
    ]
};

function drawStageBackdrop(ctx, w, h, stageId) {
    if (stageId === 'TITAN') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#231107'); g.addColorStop(0.55, '#4a2310'); g.addColorStop(1, '#160a04');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        ctx.beginPath(); ctx.arc(w * 0.78, h * 0.24, 60, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#140904'; ctx.fillRect(0, h * 0.65, w, h * 0.35);
    } else if (stageId === 'SOKOVIA') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#0f172a'); g.addColorStop(0.6, '#1e293b'); g.addColorStop(1, '#090d16');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#111827'; ctx.fillRect(0, h * 0.62, w, h * 0.38);
    } else if (stageId === 'HELICARRIER') {
        ctx.fillStyle = '#0c192c'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, h * 0.58, w, h * 0.42);
        ctx.fillStyle = '#f59e0b';
        for (let x = 40; x < w; x += 120) ctx.fillRect(x, h * 0.76, 60, 5);
    } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#070b14'); g.addColorStop(0.6, '#111c33'); g.addColorStop(1, '#0a0e17');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0d1424';
        for (let i = 0; i < w; i += 75) {
            const bh = 80 + ((i * 37) % 130);
            ctx.fillRect(i, h * 0.65 - bh, 60, bh);
        }
        ctx.fillStyle = '#141b29'; ctx.fillRect(0, h * 0.64, w, h * 0.36);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.035)'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, h * 0.64); ctx.lineTo(x, h); ctx.stroke(); }
}

function drawStageFeatures(ctx, w, h, stageId, tick, pickup) {
    const floor = h * 0.64;
    ctx.save();

    if (stageId === 'TOWER') {
        const liftX = w / 2 + Math.sin(tick / 95) * w * 0.15;
        [0.51, 0.61].forEach((level, index) => {
            const x = liftX + (index === 0 ? -w * 0.18 : w * 0.18);
            const y = h * level;
            ctx.fillStyle = 'rgba(24, 39, 57, 0.95)';
            ctx.fillRect(x - 48, y, 96, 9);
            ctx.fillStyle = '#42baff';
            ctx.fillRect(x - 48, y + 7, 96, 2);
            ctx.fillStyle = 'rgba(66,186,255,0.12)';
            ctx.fillRect(x - 43, y + 9, 86, 28);
        });
        ctx.fillStyle = 'rgba(54, 112, 149, 0.28)';
        ctx.fillRect(w * 0.49, floor - h * 0.12, w * 0.02, h * 0.12);
    } else if (stageId === 'TITAN') {
        const pulse = tick % 420;
        ctx.fillStyle = '#5c4532';
        [[0.18, 0.58, 24], [0.82, 0.51, 32], [0.36, 0.46, 18], [0.66, 0.61, 22]].forEach(([x, y, r]) => {
            const drift = Math.sin(tick / 50 + x * 12) * 7;
            ctx.beginPath();
            ctx.moveTo(w * x - r, h * y + drift);
            ctx.lineTo(w * x + r * 0.7, h * y - r * 0.4 + drift);
            ctx.lineTo(w * x + r, h * y + r * 0.8 + drift);
            ctx.closePath();
            ctx.fill();
        });
        if (pulse < 72) {
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.5 * (1 - pulse / 72)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(w / 2, floor, w * (0.12 + pulse / 330), h * 0.07, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    } else if (stageId === 'SOKOVIA') {
        [0.29, 0.71].forEach((x, i) => {
            const cx = w * x, cy = h * 0.73;
            ctx.fillStyle = '#343b4b';
            ctx.beginPath();
            ctx.moveTo(cx - 43, cy + 14);
            ctx.lineTo(cx - 35, cy - 15);
            ctx.lineTo(cx - 9, cy - 24);
            ctx.lineTo(cx + 10, cy - 8);
            ctx.lineTo(cx + 36, cy - 18);
            ctx.lineTo(cx + 47, cy + 15);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = i === 0 ? 'rgba(53,169,255,0.65)' : 'rgba(239,52,59,0.65)';
            ctx.fillRect(cx - 23, cy + 8, 46, 3);
            ctx.strokeStyle = 'rgba(255,255,255,0.16)';
            ctx.stroke();
        });
    } else if (stageId === 'HELICARRIER') {
        [0.2, 0.8].forEach((x, i) => {
            const cx = w * x, cy = h * 0.73;
            ctx.fillStyle = '#131f31';
            ctx.fillRect(cx - 42, cy - 5, 84, 18);
            ctx.strokeStyle = 'rgba(56,189,248,0.5)';
            ctx.beginPath();
            ctx.ellipse(cx, cy + 3, 34, 8, 0, 0, Math.PI * 2);
            ctx.stroke();
            const rotor = tick / 12 + i * Math.PI;
            ctx.strokeStyle = 'rgba(125,211,252,0.45)';
            for (let blade = 0; blade < 4; blade++) {
                const angle = rotor + blade * Math.PI / 2;
                ctx.beginPath();
                ctx.moveTo(cx, cy + 3);
                ctx.lineTo(cx + Math.cos(angle) * 27, cy + 3 + Math.sin(angle) * 6);
                ctx.stroke();
            }
        });
        if (tick % 540 > 430) {
            ctx.strokeStyle = 'rgba(125,211,252,0.26)';
            for (let i = 0; i < 5; i++) {
                const y = h * (0.62 + i * 0.055);
                ctx.beginPath();
                ctx.moveTo(w * 0.35, y);
                ctx.lineTo(w * 0.65, y);
                ctx.stroke();
            }
        }
    }

    if (pickup) {
        const pulse = 1 + Math.sin(tick / 7) * 0.12;
        ctx.translate(pickup.x, pickup.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = 'rgba(240,173,67,0.18)';
        ctx.fillRect(-15 * pulse, -15 * pulse, 30 * pulse, 30 * pulse);
        ctx.fillStyle = '#f0ad43';
        ctx.fillRect(-7 * pulse, -7 * pulse, 14 * pulse, 14 * pulse);
        ctx.fillStyle = '#fff4d8';
        ctx.fillRect(-3 * pulse, -3 * pulse, 6 * pulse, 6 * pulse);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    ctx.restore();
}

function drawCustomWeapon(ctx, f, handX, handY, p) {
    const dir = f.dir;
    if (f.id === 'thor' || f.id === 'odinthor') {
        // Pixel Stormbreaker Axe
        ctx.fillStyle = '#111318'; ctx.fillRect(handX - 1, handY - 9 * p, p + 2, 13 * p);
        ctx.fillStyle = '#784212'; ctx.fillRect(handX, handY - 8 * p, p, 11 * p);
        ctx.fillStyle = '#111318'; ctx.fillRect(handX - 2.5 * p, handY - 10 * p, 6 * p, 4 * p);
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(handX - 2 * p, handY - 9.5 * p, 5 * p, 3 * p);
    } else if (f.id === 'cap') {
        // Pixel Round Shield
        const cx = Math.round(handX + dir * p), cy = Math.round(handY);
        ctx.fillStyle = '#111318'; ctx.fillRect(cx - 4 * p, cy - 4 * p, 8 * p, 8 * p);
        ctx.fillStyle = '#e62429'; ctx.fillRect(cx - 3.5 * p, cy - 3.5 * p, 7 * p, 7 * p);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 2.2 * p, cy - 2.2 * p, 4.4 * p, 4.4 * p);
        ctx.fillStyle = '#0284c7'; ctx.fillRect(cx - 1.1 * p, cy - 1.1 * p, 2.2 * p, 2.2 * p);
    } else if (f.id === 'thanos') {
        // Double-Edged Uru Blade
        ctx.fillStyle = '#111318'; ctx.fillRect(handX - 8 * p, handY - 2 * p, 16 * p, 3 * p);
        ctx.fillStyle = '#f1c40f'; ctx.fillRect(handX - 7.5 * p, handY - 1.5 * p, 15 * p, 2 * p);
    } else if (f.id === 'wolverine' || f.id === 'blackpanther') {
        // Triple Claws
        ctx.fillStyle = f.id === 'wolverine' ? '#f8fafc' : '#a855f7';
        for (let i = -1; i <= 1; i++) ctx.fillRect(handX, handY + i * 1.4 * p, dir * 4.5 * p, 0.9 * p);
    } else if (f.id === 'deadpool') {
        // Pixel Katana
        ctx.fillStyle = '#cbd5e1'; ctx.fillRect(handX, handY - 9 * p, 1.3 * p, 10 * p);
    } else if (['doom', 'wanda', 'strange', 'magneto'].includes(f.id)) {
        // Crisp Pixel Energy Spark (no blurry circle!)
        const sx = Math.round(handX + dir * p), sy = Math.round(handY - p);
        ctx.fillStyle = f.pal.e;
        ctx.fillRect(sx - 1.5 * p, sy - 1.5 * p, 3 * p, 3 * p);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx - 0.5 * p, sy - 0.5 * p, p, p);
    }
}

function drawPixelSprite(ctx, f, running, is1v1) {
    const grid = SHAPES[f.shape] || SHAPES.HERO;
    const p = f.px * (is1v1 ? 1.1 : 1.0);
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const totalH = grid.length * p;
    const totalW = grid[0].length * p;
    const startX = Math.round(bx - totalW / 2);
    const startY = Math.round(by - totalH);
    const phase = f.phase || 0;
    const altitude = Math.max(0, f.alt || 0);
    const teamColor = f.covered ? '#f0ad43' :
        ((f.team === 'HERO' || f.team === 'TEAM_A') ? '#35a9ff' : '#ef343b');

    ctx.save();
    if (is1v1 && f.koAttackFrames > 0) {
        const poseAngle = {
            uppercut: -0.22, claw: 0.18, blade: -0.28, lightning: 0.1,
            web: -0.14, rune: -0.1, binary: -0.2, repulsor: -0.16
        }[f.koAttackStyle] || -0.12;
        const poseWeight = f.koAttackFrames / 14;
        const centerY = startY + totalH * 0.52;
        ctx.translate(bx, centerY);
        ctx.rotate(poseAngle * poseWeight * (f.koAttackDirection || 1));
        ctx.translate(-bx, -centerY);
    }

    if (is1v1 && !f.koExecution && (f.duelGuard || f.invulnerable > 0)) {
        ctx.globalAlpha = f.duelGuard ? 0.3 : 0.16;
        ctx.fillStyle = f.duelGuard ? '#8be9f5' : '#ffffff';
        ctx.strokeStyle = f.duelGuard ? '#8be9f5' : '#d9f6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(bx, startY + totalH * 0.52, totalW * 0.72, totalH * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.82;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    const shadowWidth = totalW * (0.38 + Math.min(0.18, altitude / 420));
    const shadow = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, shadowWidth);
    shadow.addColorStop(0, `rgba(0,0,0,${0.46 - Math.min(0.2, altitude / 500)})`);
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, shadowWidth, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.14;
    ctx.fillStyle = teamColor;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, totalW * 0.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = teamColor;
    ctx.lineWidth = is1v1 ? 2 : 1.5;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, totalW * 0.5, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (f.ultActive || f.stageBoostTimer > 0) {
        ctx.globalAlpha = f.ultActive ? 0.42 : 0.28;
        ctx.strokeStyle = f.ultActive ? f.pal.e : '#f0ad43';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(bx, startY + totalH * 0.52, totalW * 0.58, totalH * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    if (f.pal.cape) {
        for (let row = 0; row < 11; row++) {
            const progress = row / 10;
            const inset = Math.round(progress * 3) * p;
            const sway = running ? Math.sin(phase * 0.55 + progress * 2) * p * progress : 0;
            const x = startX + 2 * p + inset - sway;
            const y = startY + (6 + row) * p;
            const width = Math.max(p, totalW - 4 * p - inset * 2);
            ctx.fillStyle = '#111318';
            ctx.fillRect(x, y, width, p);
            ctx.fillStyle = f.pal.cape;
            ctx.fillRect(x + p, y, Math.max(1, width - 2 * p), Math.max(1, p - 1));
        }
    }

    if (f.move === 'JET' && altitude > 4) {
        const flameLength = p * (2.2 + (Math.sin(phase * 2) + 1) * 0.65);
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx - 3 * p, by, 2 * p, flameLength);
        ctx.fillRect(bx + p, by, 2 * p, flameLength);
        ctx.globalAlpha = 1;
    }

    ctx.beginPath();
    const motion = running && f.stunTimer <= 0 ? Math.sin(phase) : 0;
    const midPoint = grid[0].length / 2;
    for (let r = 0; r < grid.length; r++) {
        const row = grid[r];
        for (let c = 0; c < row.length; c++) {
            const ch = row[c];
            if (ch === '.') continue;

            const col = f.dir === 1 ? c : row.length - 1 - c;
            const side = c < midPoint ? -1 : 1;
            let drawX = startX + col * p;
            let drawY = startY + r * p;

            if (r >= 13) {
                drawX += Math.round(motion * p * 0.35) * side;
                drawY -= Math.round(Math.max(0, motion * side) * p * 0.35);
            } else if (r >= 8 && r <= 11 && (c < 3 || c >= row.length - 3)) {
                drawX -= Math.round(motion * p * 0.2) * side;
            }

            const cellX = Math.round(drawX);
            const cellY = Math.round(drawY);
            const cellSize = Math.ceil(p);
            if (ch === 'O') ctx.fillStyle = '#111318';
            else if (ch === 'P') ctx.fillStyle = f.pal.p;
            else if (ch === 'S') ctx.fillStyle = f.pal.s;
            else if (ch === 'F' || ch === 'A') ctx.fillStyle = f.pal.f;
            else if (ch === 'E') ctx.fillStyle = f.pal.e;
            else if (ch === 'B') ctx.fillStyle = f.pal.boots || f.pal.s;
            else if (ch === 'H') ctx.fillStyle = f.pal.hair || f.pal.p;
            ctx.fillRect(cellX, cellY, cellSize, cellSize);

            if (ch !== 'O') ctx.rect(cellX, cellY, cellSize, cellSize);
        }
    }

    ctx.save();
    ctx.clip();
    const lighting = ctx.createLinearGradient(startX, startY, startX + totalW, startY + totalH);
    lighting.addColorStop(0, 'rgba(255,255,255,0.13)');
    lighting.addColorStop(0.48, 'rgba(255,255,255,0)');
    lighting.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = lighting;
    ctx.fillRect(startX, startY, totalW, totalH);
    ctx.restore();

    const handX = bx + f.dir * (totalW * 0.42);
    const handY = by - totalH * 0.42;
    drawCustomWeapon(ctx, f, handX, handY, p);

    f.stones.forEach((stone, index) => {
        const angle = Date.now() / 320 + index * (Math.PI * 2 / f.stones.length);
        const stoneX = bx + Math.cos(angle) * (totalW * 0.65) - 2.5;
        const stoneY = by - totalH * 0.5 + Math.sin(angle) * 6 - 2.5;
        ctx.globalAlpha = 0.22;
        ctx.fillStyle = STONES[stone].color;
        ctx.fillRect(stoneX - 2, stoneY - 2, 9, 9);
        ctx.globalAlpha = 1;
        ctx.fillRect(stoneX, stoneY, 5, 5);
    });

    if (!is1v1) {
        const barW = Math.max(36, totalW * 1.1);
        const topY = startY - 8;
        const health = Math.max(0, f.curHp / f.maxHp);
        ctx.fillStyle = '#080a0d';
        ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
        ctx.fillStyle = health > 0.45 ? '#16a34a' : (health > 0.2 ? '#f59e0b' : '#e62429');
        ctx.fillRect(bx - barW / 2, topY - 4, barW * health, 3);
        ctx.font = '600 10px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.shadowColor = '#080a0d';
        ctx.shadowBlur = 4;
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(f.name, bx, topY - 8);
    }

    ctx.restore();
}
