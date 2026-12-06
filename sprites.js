const SHAPES = {
    IRONMAN: [
        "....OOOOOO....", "...OPPPPPPO...", "..OPPFFFFPPO..", "..OPFEEFFEPO..", "..OPFFFFFFPO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OPPPPO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    DOOM: [
        "....OOOOOO....", "...OPPPPPPO...", "..OPPPPPPPPO..", "..OPPFFFFPPO..", "..OPFEEFFEPO..",
        "..OPPFFFFPPO..", "...OOOOOOOO...", "..OPPPPPPPPO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.",
        ".OPPPPPPPPPPO.", "..OPPPPPPPPO..", "...OOBB..BBO..", "...OOOO..OOOO."
    ],
    THOR: [
        "....OOOOOO....", "...OHHHHHHO...", "..OHFFFFFFHO..", "..OHFEEFFEHO..", "..OHFFFFFFHO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPPPPPPAO.", ".OAPPPSSPPPAO.", ".OO.OPPPPO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    BRUTE: [
        "...OOOOOOOO...", "..OHHHHHHHHO..", ".OFFFFFFFFFFO.", ".OFFEEFFEEFFO.", ".OFFFFFFFFFFO.",
        "..OOOOOOOOOO..", "OOOPPPPPPPPOOO", "OAPPPPPPPPPPAO", "OAPPPPPPPPPPAO", "OAO.OSSSSO.OAO",
        "OO..OSSSSO..OO", "...OOOBBOOO...", "..OOBBO.OBBOO.", "..OOOO...OOOO."
    ],
    CAP: [
        "....OOOOOO....", "...OPPPPPPO...", "..OPPPPPPPPO..", "..OPFEEFFEPO..", "..OPFFFFFFPO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OPPPPO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    SPIDEY: [
        "....OOOOOO....", "...OPPPPPPO...", "..OPPPPPPPPO..", "..OPEEPPEEPO..", "..OPPPPPPPPO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OSSSSO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    WOLVERINE: [
        "..OO......OO..", ".OHHOOOOOOHHO.", ".OHHPPPPPPPHO.", "..OPFEEFFEPO..", "..OPFFFFFFPO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OSSSSO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OOOO..OOOO."
    ],
    ULTRON: [
        "....OOOOOO....", "...OSSSSSSO...", "..OSSSSSSSSO..", "..OSEESSEESO..", "..OSSSSSSSSO..",
        "...OOOOOOOO...", "..OOPPPPPPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OPPPPO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    WANDA: [
        "....OOOOOO....", "...OHHHHHHO...", "..OHHFFFFHHO..", "..OHFEEFFEHO..", "..OHFFFFFFHO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OPPPPO.OO.",
        "....OPPPPO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ],
    HERO: [
        "....OOOOOO....", "...OHHHHHHO...", "..OPFFFFFFPO..", "..OPFEEFFEPO..", "..OPFFFFFFPO..",
        "...OOOOOOOO...", "..OOPSSSSPOO..", ".OAPPPSSPPPAO.", ".OAPPPPPPPPAO.", ".OO.OPPPPO.OO.",
        "....OSSSSO....", "...OOBB..BBO..", "...OBBO..OBBO.", "...OOOO..OOOO."
    ]
};

function drawStageBackdrop(ctx, w, h, stageId) {
    if (stageId === 'TITAN') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#2c1608'); g.addColorStop(0.55, '#5e2c14'); g.addColorStop(1, '#1c0d06');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // Shattered Moon in sky
        ctx.fillStyle = 'rgba(245, 176, 65, 0.25)';
        ctx.beginPath(); ctx.arc(w * 0.78, h * 0.22, 65, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#180c06';
        ctx.fillRect(0, h * 0.65, w, h * 0.35);
    } else if (stageId === 'SOKOVIA') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#0f172a'); g.addColorStop(0.6, '#1e293b'); g.addColorStop(1, '#090d16');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#111827';
        ctx.fillRect(0, h * 0.62, w, h * 0.38);
    } else if (stageId === 'HELICARRIER') {
        ctx.fillStyle = '#0c192c'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, h * 0.58, w, h * 0.42);
        // Runway Stripes
        ctx.fillStyle = '#f59e0b';
        for (let x = 40; x < w; x += 120) ctx.fillRect(x, h * 0.76, 60, 6);
    } else {
        // AVENGERS TOWER ROOFTOP
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#070b14'); g.addColorStop(0.6, '#111c33'); g.addColorStop(1, '#0a0e17');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // NYC Skyline silhouettes
        ctx.fillStyle = '#0d1424';
        for (let i = 0; i < w; i += 75) {
            const bh = 80 + ((i * 37) % 130);
            ctx.fillRect(i, h * 0.65 - bh, 60, bh);
        }
        ctx.fillStyle = '#141b29';
        ctx.fillRect(0, h * 0.64, w, h * 0.36);
    }
    // Subtle Tactical Floor Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, h * 0.64); ctx.lineTo(x, h); ctx.stroke(); }
}

function drawCustomWeapon(ctx, f, handX, handY, p) {
    const dir = f.dir;
    ctx.save();
    if (f.id === 'thor' || f.id === 'odinthor') {
        // Stormbreaker Uru Axe & Groot Handle
        ctx.fillStyle = '#784212';
        ctx.fillRect(handX, handY - 7 * p, 1.5 * p, 10 * p);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(handX - 2 * p, handY - 8 * p, 5.5 * p, 3 * p);
        if (f.id === 'odinthor' || f.ultActive) {
            ctx.strokeStyle = '#f1c40f'; ctx.lineWidth = 2;
            ctx.strokeRect(handX - 2.5 * p, handY - 8.5 * p, 6.5 * p, 4 * p);
        }
    } else if (f.id === 'cap') {
        // Vibranium Round Star Shield
        const r = 4.2 * p;
        ctx.fillStyle = '#e62429'; ctx.beginPath(); ctx.arc(handX + dir * p, handY, r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(handX + dir * p, handY, r * 0.68, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(handX + dir * p, handY, r * 0.36, 0, Math.PI * 2); ctx.fill();
    } else if (f.id === 'thanos') {
        // Double-Edged Uru Sword
        ctx.fillStyle = '#f1c40f';
        ctx.fillRect(handX - 6 * p, handY - 2 * p, 13 * p, 2 * p);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(handX - 8 * p, handY - 2.5 * p, 4 * p, 3 * p);
        ctx.fillRect(handX + 5 * p, handY - 2.5 * p, 4 * p, 3 * p);
    } else if (f.id === 'wolverine' || f.id === 'blackpanther') {
        // Triple Adamantium / Vibranium Claws
        ctx.fillStyle = f.id === 'wolverine' ? '#f8fafc' : '#a855f7';
        for (let i = -1; i <= 1; i++) {
            ctx.fillRect(handX, handY + i * 1.3 * p, dir * 4.5 * p, 0.9 * p);
        }
    } else if (f.id === 'deadpool') {
        // Dual Katanas
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(handX, handY - 8 * p, 1.4 * p, 9 * p);
    } else if (['doom', 'wanda', 'strange', 'magneto'].includes(f.id)) {
        // Glowing Arcane / Chaos / Magnetic Energy Sphere in Hand
        ctx.fillStyle = f.pal.e;
        ctx.shadowBlur = 12; ctx.shadowColor = f.pal.e;
        ctx.beginPath(); ctx.arc(handX + dir * p, handY - p, 3 * p, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
}

function drawPixelSprite(ctx, f, running, is1v1) {
    const grid = SHAPES[f.shape] || SHAPES.HERO;
    const p = f.px * (is1v1 ? 2.1 : 1.0);
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const totalH = grid.length * p;
    const totalW = grid[0].length * p;
    const startX = Math.round(bx - totalW / 2);
    const startY = Math.round(by - totalH);

    // Ultimate Super-Aura Glow
    if (f.ultActive) {
        ctx.save();
        ctx.strokeStyle = f.pal.e;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 18; ctx.shadowColor = f.pal.e;
        ctx.beginPath(); ctx.ellipse(bx, by - totalH * 0.45, totalW * 0.7, totalH * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
    }

    // Shadow & Team Base Ring
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.42, 4 * (is1v1 ? 1.5 : 1), 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = (f.team === 'HERO' || f.team === 'TEAM_A') ? '#00a8ff' : '#e62429';
    ctx.lineWidth = is1v1 ? 2.5 : 1.5;
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.52, 5 * (is1v1 ? 1.5 : 1), 0, 0, Math.PI * 2); ctx.stroke();

    if (f.move === 'JET' && f.alt > 4) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx - 3 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
        ctx.fillRect(bx + 1 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
    }

    if (f.pal.cape) {
        const sway = running ? Math.sin(f.phase) * 3 : 0;
        ctx.fillStyle = '#111318';
        ctx.fillRect(startX + p - sway, startY + 6 * p, totalW - 2 * p, 7 * p);
        ctx.fillStyle = f.pal.cape;
        ctx.fillRect(startX + 2 * p - sway, startY + 6 * p, totalW - 4 * p, 6 * p);
    }

    const walkBob = (f.move === 'GROUND' && running) ? Math.round(Math.sin(f.phase)) : 0;
    for (let r = 0; r < grid.length; r++) {
        const row = grid[r];
        for (let c = 0; c < row.length; c++) {
            const ch = row[c];
            if (ch === '.') continue;
            const col = f.dir === 1 ? c : (row.length - 1 - c);
            let drawY = startY + r * p;
            if (r >= 11 && walkBob !== 0) {
                if (c < 7 && walkBob > 0) drawY -= p;
                if (c >= 7 && walkBob < 0) drawY -= p;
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
// Draw Signature Weapon in Hand
const handX = bx + f.dir * (totalW * 0.42);
const handY = by - totalH * 0.38;
drawCustomWeapon(ctx, f, handX, handY, p);
// Orbiting Infinity Stones
f.stones.forEach((st, idx) => {
const ang = Date.now() / 320 + idx * (Math.PI * 2 / f.stones.length);
ctx.fillStyle = STONES[st].color;
ctx.fillRect(bx + Math.cos(ang) * (totalW * 0.65) - 3, (by - totalH * 0.5) + Math.sin(ang) * 6 - 3, 6, 6);
});
if (!is1v1) {
const barW = Math.max(36, totalW * 1.1);
const topY = startY - 8;
ctx.fillStyle = '#080a0d';
ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
const pct = Math.max(0, f.curHp / f.maxHp);
ctx.fillStyle = pct > 0.45 ? '#10b981' : (pct > 0.2 ? '#f59e0b' : '#e62429');
ctx.fillRect(bx - barW / 2, topY - 4, barW * pct, 3);
ctx.fillStyle = '#f8fafc'; ctx.font = '700 10px "Montserrat", sans-serif'; ctx.textAlign = 'center';
ctx.fillText(f.name, bx, topY - 8);
}
}
