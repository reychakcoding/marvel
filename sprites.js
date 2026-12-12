// 16x26 Athletic Heroic Pixel Grids (No more square "Dr. Food" proportions!)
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
    const p = f.px * (is1v1 ? 1.85 : 1.0);
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const totalH = grid.length * p;
    const totalW = grid[0].length * p;
    const startX = Math.round(bx - totalW / 2);
    const startY = Math.round(by - totalH);

    // Shadow & Team Base Ring
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.4, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = f.covered ? '#f0ad43' : ((f.team === 'HERO' || f.team === 'TEAM_A') ? '#0095ff' : '#e62429');
    ctx.lineWidth = is1v1 ? 2 : 1.5;
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.5, 5, 0, 0, Math.PI * 2); ctx.stroke();
// Only Iron Man has jet boots
if (f.move === 'JET' && f.alt > 4) {
ctx.fillStyle = '#38bdf8';
ctx.fillRect(bx - 3 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
ctx.fillRect(bx + 1 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
}
// Flowing Cape behind body
if (f.pal.cape) {
const sway = running ? Math.sin(f.phase) * 2.5 : 0;
ctx.fillStyle = '#111318';
ctx.fillRect(startX + 2 * p - sway, startY + 6 * p, totalW - 4 * p, 11 * p);
ctx.fillStyle = f.pal.cape;
ctx.fillRect(startX + 3 * p - sway, startY + 6 * p, totalW - 6 * p, 10 * p);
}
// Pixel Grid Rendering
const walkBob = (f.move === 'GROUND' && running) ? Math.round(Math.sin(f.phase)) : 0;
for (let r = 0; r < grid.length; r++) {
const row = grid[r];
for (let c = 0; c < row.length; c++) {
const ch = row[c];
if (ch === '.') continue;
const col = f.dir === 1 ? c : (row.length - 1 - c);
let drawY = startY + r * p;
if (r >= 13 && walkBob !== 0) {
if (c < 8 && walkBob > 0) drawY -= p;
if (c >= 8 && walkBob < 0) drawY -= p;
}
if (ch === 'O') ctx.fillStyle = '#111318';
else if (ch === 'P') ctx.fillStyle = f.pal.p;
else if (ch === 'S') ctx.fillStyle = f.pal.s;
else if (ch === 'F' || ch === 'A') ctx.fillStyle = f.pal.f;
else if (ch === 'E') ctx.fillStyle = f.pal.e;
else if (ch === 'B') ctx.fillStyle = f.pal.boots || f.pal.s;
else if (ch === 'H') ctx.fillStyle = f.pal.hair || f.pal.p;
ctx.fillRect(Math.round(startX + col * p), Math.round(drawY), Math.ceil(p), Math.ceil(p));
}
}
const handX = bx + f.dir * (totalW * 0.42);
const handY = by - totalH * 0.42;
drawCustomWeapon(ctx, f, handX, handY, p);
// Orbiting Stones
f.stones.forEach((st, idx) => {
const ang = Date.now() / 320 + idx * (Math.PI * 2 / f.stones.length);
ctx.fillStyle = STONES[st].color;
ctx.fillRect(bx + Math.cos(ang) * (totalW * 0.65) - 3, (by - totalH * 0.5) + Math.sin(ang) * 6 - 3, 5, 5);
});
if (!is1v1) {
const barW = Math.max(36, totalW * 1.1);
const topY = startY - 8;
ctx.fillStyle = '#080a0d';
ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
const pct = Math.max(0, f.curHp / f.maxHp);
ctx.fillStyle = pct > 0.45 ? '#16a34a' : (pct > 0.2 ? '#f59e0b' : '#e62429');
ctx.fillRect(bx - barW / 2, topY - 4, barW * pct, 3);
ctx.fillStyle = '#f8fafc'; ctx.font = '700 10px "Inter", sans-serif'; ctx.textAlign = 'center';
ctx.fillText(f.name, bx, topY - 8);
}
}
