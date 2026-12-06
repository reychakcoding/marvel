// Distinct pixel-art silhouettes so Doom, Iron Man, Thor, Hulk, Cap, Spidey, Wolverine, etc. all look unique!
const SHAPES = {
    IRONMAN: [
        "....OOOOOO....",
        "...OPPPPPPO...",
        "..OPPFFFFPPO..",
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
    ],
    DOOM: [
        "....OOOOOO....",
        "...OPPPPPPO...",
        "..OPPPPPPPPO..",
        "..OPPFFFFPPO..",
        "..OPFEEFFEPO..",
        "..OPPFFFFPPO..",
        "...OOOOOOOO...",
        "..OPPPPPPPPO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAO.",
        ".OPPPPPPPPPPO.",
        "..OPPPPPPPPO..",
        "...OOBB..BBO..",
        "...OOOO..OOOO."
    ],
    THOR: [
        "....OOOOOO....",
        "...OHHHHHHO...",
        "..OHFFFFFFHO..",
        "..OHFEEFFEHO..",
        "..OHFFFFFFHO..",
        "...OOOOOOOO...",
        "..OOPSSSSPOO..",
        ".OAPPPPPPPPAOW",
        ".OAPPPSSPPPAOW",
        ".OO.OPPPPO.OOW",
        "....OSSSSO....",
        "...OOBB..BBO..",
        "...OBBO..OBBO.",
        "...OOOO..OOOO."
    ],
    BRUTE: [
        "...OOOOOOOO...",
        "..OHHHHHHHHO..",
        ".OFFFFFFFFFFO.",
        ".OFFEEFFEEFFO.",
        ".OFFFFFFFFFFO.",
        "..OOOOOOOOOO..",
        "OOOPPPPPPPPOOO",
        "OAPPPPPPPPPPAO",
        "OAPPPPPPPPPPAO",
        "OAO.OSSSSO.OAO",
        "OO..OSSSSO..OO",
        "...OOOBBOOO...",
        "..OOBBO.OBBOO.",
        "..OOOO...OOOO."
    ],
    CAP: [
        "....OOOOOO....",
        "...OPPPPPPO...",
        "..OPPPPPPPPO..",
        "..OPFEEFFEPO..",
        "..OPFFFFFFPO..",
        "...OOOOOOOO...",
        "..OOPSSSSPOO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAW.",
        ".OO.OPPPPO.OW.",
        "....OSSSSO....",
        "...OOBB..BBO..",
        "...OBBO..OBBO.",
        "...OOOO..OOOO."
    ],
    SPIDEY: [
        "....OOOOOO....",
        "...OPPPPPPO...",
        "..OPPPPPPPPO..",
        "..OPEEPPEEPO..",
        "..OPPPPPPPPO..",
        "...OOOOOOOO...",
        "..OOPSSSSPOO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAO.",
        ".OO.OSSSSO.OO.",
        "....OSSSSO....",
        "...OOBB..BBO..",
        "...OBBO..OBBO.",
        "...OOOO..OOOO."
    ],
    WOLVERINE: [
        "..OO......OO..",
        ".OHHOOOOOOHHO.",
        ".OHHPPPPPPPHO.",
        "..OPFEEFFEPO..",
        "..OPFFFFFFPO..",
        "...OOOOOOOO...",
        "..OOPSSSSPOO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAO.",
        "WOO.OSSSSO.OOW",
        "W...OSSSSO...W",
        "...OOBB..BBO..",
        "...OOOO..OOOO."
    ],
    ULTRON: [
        "....OOOOOO....",
        "...OSSSSSSO...",
        "..OSSSSSSSSO..",
        "..OSEESSEESO..",
        "..OSSSSSSSSO..",
        "...OOOOOOOO...",
        "..OOPPPPPPOO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAO.",
        ".OO.OPPPPO.OO.",
        "....OSSSSO....",
        "...OOBB..BBO..",
        "...OBBO..OBBO.",
        "...OOOO..OOOO."
    ],
    WANDA: [
        "....OOOOOO....",
        "...OHHHHHHO...",
        "..OHHFFFFHHO..",
        "..OHFEEFFEHO..",
        "..OHFFFFFFHO..",
        "...OOOOOOOO...",
        "..OOPSSSSPOO..",
        ".OAPPPSSPPPAO.",
        ".OAPPPPPPPPAO.",
        ".OO.OPPPPO.OO.",
        "....OPPPPO....",
        "...OOBB..BBO..",
        "...OBBO..OBBO.",
        "...OOOO..OOOO."
    ],
    HERO: [
        "....OOOOOO....",
        "...OHHHHHHO...",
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
    ]
};

function drawPixelSprite(ctx, f, running, is1v1) {
    const grid = SHAPES[f.shape] || SHAPES.HERO;
    const p = f.px * (is1v1 ? 2.1 : 1.0); // Much larger, detailed sprites in 1v1 Duel Mode!
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const totalH = grid.length * p;
    const totalW = grid[0].length * p;
    const startX = Math.round(bx - totalW / 2);
    const startY = Math.round(by - totalH);

    // Shadow & Team Base Ring
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.42, 4 * (is1v1 ? 1.5 : 1), 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = (f.team === 'HERO' || f.team === 'TEAM_A') ? '#00a8ff' : '#e62429';
    ctx.lineWidth = is1v1 ? 2.5 : 1.5;
    ctx.beginPath(); ctx.ellipse(f.x, f.y, totalW * 0.52, 5 * (is1v1 ? 1.5 : 1), 0, 0, Math.PI * 2); ctx.stroke();

    // Only Iron Man gets boot thrusters!
    if (f.move === 'JET' && f.alt > 4) {
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(bx - 3 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
        ctx.fillRect(bx + 1 * p, by, 2 * p, 2.5 * p + Math.random() * 4);
    }

    // Cosmic / Magic Floaters get subtle aura ring instead of jetpack boots
    if (f.move === 'FLOAT' && f.alt > 4) {
        ctx.strokeStyle = f.pal.e;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(bx, by + 2, totalW * 0.35, 3, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Goblin Glider
    if (f.move === 'GLIDE') {
        ctx.fillStyle = '#475569';
        ctx.fillRect(startX - 2 * p, by - p, totalW + 4 * p, 2 * p);
    }

    // Flowing Cape
    if (f.pal.cape) {
        const sway = running ? Math.sin(f.phase) * 3 : 0;
        ctx.fillStyle = '#111318';
        ctx.fillRect(startX + p - sway, startY + 6 * p, totalW - 2 * p, 7 * p);
        ctx.fillStyle = f.pal.cape;
        ctx.fillRect(startX + 2 * p - sway, startY + 6 * p, totalW - 4 * p, 6 * p);
    }

    // Draw Pixel Matrix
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
            else if (ch === 'F') ctx.fillStyle = f.pal.f;
            else if (ch === 'E') ctx.fillStyle = f.pal.e;
            else if (ch === 'A') ctx.fillStyle = f.pal.f;
            else if (ch === 'B') ctx.fillStyle = f.pal.boots || f.pal.s;
            else if (ch === 'H') ctx.fillStyle = f.pal.hair || f.pal.p;
            else if (ch === 'W') ctx.fillStyle = f.shape === 'CAP' ? '#e62429' : '#e2e8f0';

            ctx.fillRect(Math.round(startX + col * p), Math.round(drawY), Math.ceil(p), Math.ceil(p));
        }
    }

    // Orbiting Stones
    f.stones.forEach((st, idx) => {
        const ang = Date.now() / 320 + idx * (Math.PI * 2 / f.stones.length);
        ctx.fillStyle = STONES[st].color;
        ctx.fillRect(bx + Math.cos(ang) * (totalW * 0.65) - 3, (by - totalH * 0.5) + Math.sin(ang) * 6 - 3, 6, 6);
    });

    // Overhead mini HP bar (hidden in 1v1 mode since top arcade bars handle it!)
    if (!is1v1) {
        const barW = Math.max(36, totalW * 1.1);
        const topY = startY - 8;
        ctx.fillStyle = '#080a0d';
        ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
        const pct = Math.max(0, f.curHp / f.maxHp);
        ctx.fillStyle = pct > 0.45 ? '#10b981' : (pct > 0.2 ? '#f59e0b' : '#e62429');
        ctx.fillRect(bx - barW / 2, topY - 4, barW * pct, 3);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 10px "Montserrat", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(f.name, bx, topY - 8);
    }
}
