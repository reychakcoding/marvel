// 14x17 Pixel Art Matrix:
// O = Dark Outline, P = Primary Suit, S = Secondary/Chest/Belt, F = Face/Mask, E = Eyes, B = Boots, H = Hair
const SPRITE_GRID = [
    "....OOOOOO....",
    "...OHHHHHHO...",
    "..OOPPPPPPOO..",
    "..OPFFFFFFPO..",
    "..OPFEEFFEPO..",
    "..OPFFFFFFPO..",
    "...OOOOOOOO...",
    "..OOPSSSSPOO..",
    ".OAPPPSSPPPAO.",
    ".OAPPPPPPPPAO.",
    ".OO.OPPPPO.OO.",
    "....OSSSSO....",
    "...OOBB..BBO..",
    "...OBBO..OBBO.",
    "...OOOO..OOOO."
];

function drawPixelSprite(ctx, f, running) {
    const p = f.px; // Pixel scale (e.g., 2.4 for Spider-Man, 3.6 for Hulk)
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const totalH = SPRITE_GRID.length * p;
    const totalW = SPRITE_GRID[0].length * p;
    const startX = Math.round(bx - totalW / 2);
    const startY = Math.round(by - totalH);

    // Floor Shadow & Team Ring
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.45, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = (f.team === 'HERO' || f.team === 'TEAM_A') ? '#00a8ff' : '#e62429';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.55, 5, 0, 0, Math.PI * 2); ctx.stroke();

    // Web Line when leaping
    if (f.move === 'ACROBAT' && f.alt > 12) {
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(bx, startY + 4 * p); ctx.lineTo(bx + f.dir * 32, startY - 40); ctx.stroke();
    }

    // Flight Thruster Flame
    if (f.move === 'FLY' && f.alt > 5) {
        ctx.fillStyle = f.pal.e;
        ctx.fillRect(bx - 3 * p, by, 2 * p, 3 * p + Math.random() * 4);
        ctx.fillRect(bx + 1 * p, by, 2 * p, 3 * p + Math.random() * 4);
    }

    // Goblin Glider
    if (f.move === 'GLIDE') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(startX - 2 * p, by - p, totalW + 4 * p, 2 * p);
    }

    // Cape behind sprite
    if (f.pal.cape) {
        const sway = running ? Math.sin(f.phase) * 2 : 0;
        ctx.fillStyle = '#14181f';
        ctx.fillRect(startX + p - sway, startY + 7 * p, totalW - 2 * p, 7 * p);
        ctx.fillStyle = f.pal.cape;
        ctx.fillRect(startX + 2 * p - sway, startY + 7 * p, totalW - 4 * p, 6 * p);
    }

    // Render Pixel Grid
    const walkBob = (f.move === 'GROUND' && running) ? Math.round(Math.sin(f.phase)) : 0;
    for (let r = 0; r < SPRITE_GRID.length; r++) {
        const row = SPRITE_GRID[r];
        for (let c = 0; c < row.length; c++) {
            const ch = row[c];
            if (ch === '.') continue;

            // Mirror horizontally based on facing direction
            const col = f.dir === 1 ? c : (row.length - 1 - c);
            let drawY = startY + r * p;

            // Subtle leg stride animation on bottom 3 rows
            if (r >= 12 && walkBob !== 0) {
                if (c < 7 && walkBob > 0) drawY -= p;
                if (c >= 7 && walkBob < 0) drawY -= p;
            }

            if (ch === 'O') ctx.fillStyle = '#14181f';
            else if (ch === 'P') ctx.fillStyle = f.pal.p;
            else if (ch === 'S') ctx.fillStyle = f.pal.s;
            else if (ch === 'F') ctx.fillStyle = f.pal.f;
            else if (ch === 'E') ctx.fillStyle = f.pal.e;
            else if (ch === 'A') ctx.fillStyle = f.pal.f;
            else if (ch === 'B') ctx.fillStyle = f.pal.boots || f.pal.s;
            else if (ch === 'H') ctx.fillStyle = f.pal.hair || f.pal.p;

            ctx.fillRect(Math.round(startX + col * p), Math.round(drawY), Math.ceil(p), Math.ceil(p));
        }
    }

    // Orbiting Stones
    f.stones.forEach((st, idx) => {
        const ang = Date.now() / 320 + idx * (Math.PI * 2 / f.stones.length);
        ctx.fillStyle = STONES[st].color;
        ctx.fillRect(bx + Math.cos(ang) * (totalW * 0.65) - 2, (by - totalH * 0.5) + Math.sin(ang) * 5 - 2, 5, 5);
    });

    // Tactical Health Bar & Name
    const barW = Math.max(36, totalW * 1.1);
    const topY = startY - 8;
    ctx.fillStyle = '#080a0d';
    ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
    const pct = Math.max(0, f.curHp / f.maxHp);
    ctx.fillStyle = pct > 0.45 ? '#10b981' : (pct > 0.2 ? '#f59e0b' : '#e62429');
    ctx.fillRect(bx - barW / 2, topY - 4, barW * pct, 3);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(f.name, bx, topY - 8);
}
