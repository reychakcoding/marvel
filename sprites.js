// Comic-accurate vector fighter sprites and stage renderers.

const APPEARANCE = {
    doom: { body: '#145a32', accent: '#7f8c8d', skin: '#7f8c8d', eyes: '#2ecc71', cape: '#196f3d', boots: '#566573', bodyType: 'armored', headType: 'doom', emblem: 'doom', weapon: 'mystic' },
    odinthor: { body: '#17202a', accent: '#f1c40f', skin: '#f5cba7', hair: '#f4d03f', eyes: '#38bdf8', cape: '#922b21', boots: '#1c2833', bodyType: 'heavy', headType: 'thor', emblem: 'asgard', weapon: 'stormbreaker' },
    wanda: { body: '#922b21', accent: '#641e16', skin: '#f5cba7', hair: '#6e2c00', eyes: '#ff2e63', cape: '#7b241c', boots: '#4a1212', bodyType: 'slim', headType: 'wanda', emblem: 'wanda', weapon: 'mystic' },
    thanos: { body: '#1e272e', accent: '#d4ac0d', skin: '#8e44ad', eyes: '#f4d03f', boots: '#b7950b', bodyType: 'brute', headType: 'thanos', emblem: 'thanos', weapon: 'urublade' },
    sentry: { body: '#f1c40f', accent: '#1f618d', skin: '#f5cba7', hair: '#f39c12', eyes: '#ffffff', cape: '#1f618d', boots: '#1f618d', bodyType: 'hero', headType: 'hair', emblem: 'sentry', weapon: 'energy' },
    thor: { body: '#1f2937', accent: '#94a3b8', skin: '#f5cba7', hair: '#f4d03f', eyes: '#38bdf8', cape: '#c0392b', boots: '#1e293b', bodyType: 'heavy', headType: 'thor', emblem: 'thor', weapon: 'stormbreaker' },
    hulk: { body: '#4a235a', accent: '#27ae60', skin: '#27ae60', hair: '#145a32', eyes: '#2ecc71', boots: '#27ae60', bodyType: 'brute', headType: 'hulk', emblem: 'none', weapon: 'none' },
    captmarvel: { body: '#1b4f72', accent: '#c0392b', skin: '#f5cba7', hair: '#f4d03f', eyes: '#f1c40f', boots: '#c0392b', bodyType: 'slim', headType: 'hair', emblem: 'captmarvel', weapon: 'energy' },
    ultron: { body: '#64748b', accent: '#cbd5e1', skin: '#94a3b8', eyes: '#ff2e2e', boots: '#475569', bodyType: 'armored', headType: 'ultron', emblem: 'ultron', weapon: 'energy' },
    strange: { body: '#1b4f72', accent: '#c0392b', skin: '#f5cba7', hair: '#1c2833', eyes: '#f39c12', cape: '#c0392b', boots: '#154360', bodyType: 'hero', headType: 'strange', emblem: 'strange', weapon: 'mystic' },
    magneto: { body: '#922b21', accent: '#5b2c6f', skin: '#f5cba7', hair: '#e2e8f0', eyes: '#a29bfe', cape: '#5b2c6f', boots: '#5b2c6f', bodyType: 'hero', headType: 'magneto', emblem: 'magneto', weapon: 'mystic' },
    ironman: { body: '#b91c1c', accent: '#facc15', skin: '#facc15', eyes: '#7dd3fc', boots: '#b91c1c', bodyType: 'armored', headType: 'ironman', emblem: 'ironman', weapon: 'repulsor' },
    cap: { body: '#1d4ed8', accent: '#f8fafc', skin: '#f5cba7', eyes: '#1e293b', boots: '#991b1b', bodyType: 'hero', headType: 'cap', emblem: 'cap', weapon: 'shield' },
    wolverine: { body: '#eab308', accent: '#1d4ed8', skin: '#f5cba7', eyes: '#ffffff', boots: '#1d4ed8', bodyType: 'stocky', headType: 'wolverine', emblem: 'wolverine', weapon: 'claws' },
    cyclops: { body: '#1d4ed8', accent: '#eab308', skin: '#f5cba7', hair: '#5c2c06', eyes: '#ff1e42', boots: '#eab308', bodyType: 'hero', headType: 'cyclops', emblem: 'xmen', weapon: 'none' },
    storm: { body: '#111827', accent: '#facc15', skin: '#7c4a2d', hair: '#f8fafc', eyes: '#bae6fd', cape: '#f8fafc', boots: '#111827', bodyType: 'slim', headType: 'storm', emblem: 'storm', weapon: 'lightning' },
    colossus: { body: '#cbd5e1', accent: '#dc2626', skin: '#cbd5e1', hair: '#0f172a', eyes: '#ffffff', boots: '#dc2626', bodyType: 'brute', headType: 'hair', emblem: 'colossus', weapon: 'none' },
    spidey_mcu: { body: '#dc2626', accent: '#1e3a8a', skin: '#dc2626', eyes: '#ffffff', boots: '#dc2626', bodyType: 'agile', headType: 'spidey', emblem: 'spidey_gold', weapon: 'web' },
    spidey_raimi: { body: '#b91c1c', accent: '#1d4ed8', skin: '#b91c1c', eyes: '#f8fafc', boots: '#b91c1c', bodyType: 'agile', headType: 'spidey', emblem: 'spidey', weapon: 'web' },
    spidey_tasm: { body: '#e11d48', accent: '#172554', skin: '#e11d48', eyes: '#facc15', boots: '#e11d48', bodyType: 'agile', headType: 'spidey', emblem: 'spidey', weapon: 'web' },
    venom: { body: '#0f172a', accent: '#ffffff', skin: '#0f172a', eyes: '#ffffff', boots: '#0f172a', bodyType: 'brute', headType: 'venom', emblem: 'venom', weapon: 'claws' },
    goblin: { body: '#6b21a8', accent: '#16a34a', skin: '#16a34a', eyes: '#facc15', boots: '#6b21a8', bodyType: 'agile', headType: 'goblin', emblem: 'goblin', weapon: 'pumpkin' },
    deadpool: { body: '#b91c1c', accent: '#18181b', skin: '#b91c1c', eyes: '#ffffff', boots: '#18181b', bodyType: 'agile', headType: 'deadpool', emblem: 'deadpool', weapon: 'katana' },
    blackpanther: { body: '#111827', accent: '#a855f7', skin: '#111827', eyes: '#e9d5ff', boots: '#111827', bodyType: 'agile', headType: 'panther', emblem: 'panther', weapon: 'claws' },
    daredevil: { body: '#991b1b', accent: '#450a0a', skin: '#f5cba7', eyes: '#ef4444', boots: '#450a0a', bodyType: 'agile', headType: 'daredevil', emblem: 'daredevil', weapon: 'billyclub' },
    punisher: { body: '#18181b', accent: '#f8fafc', skin: '#f5cba7', hair: '#09090b', eyes: '#1e293b', boots: '#f8fafc', bodyType: 'heavy', headType: 'hair', emblem: 'punisher', weapon: 'rifle' },
    widow: { body: '#111827', accent: '#38bdf8', skin: '#f5cba7', hair: '#991b1b', eyes: '#1e293b', boots: '#111827', bodyType: 'slim', headType: 'hair', emblem: 'widow', weapon: 'widowbite' },
    hawkeye: { body: '#4c1d95', accent: '#18181b', skin: '#f5cba7', hair: '#78350f', eyes: '#1e293b', boots: '#4c1d95', bodyType: 'hero', headType: 'hawkeye', emblem: 'hawkeye', weapon: 'bow' }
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

function drawLimb(ctx, x1, y1, x2, y2, width, color, cuffColor) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = width + 2.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (cuffColor && cuffColor !== color) {
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const len = Math.hypot(x2 - x1, y2 - y1);
        const cx = x1 + Math.cos(angle) * (len * 0.55);
        const cy = y1 + Math.sin(angle) * (len * 0.55);
        ctx.strokeStyle = cuffColor;
        ctx.lineWidth = width * 0.96;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
    ctx.restore();
}

function drawGoblinGlider(ctx, bx, by, dir, scale) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18 * scale, 1 * scale);
    ctx.lineTo(-10 * scale, -3 * scale);
    ctx.lineTo(10 * scale, -3 * scale);
    ctx.lineTo(18 * scale, 1 * scale);
    ctx.lineTo(12 * scale, 4 * scale);
    ctx.lineTo(-12 * scale, 4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 10;
    ctx.shadowColor = '#f97316';
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(-dir * 15 * scale, 1.5 * scale, 3 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function drawWeapon(ctx, f, app, handX, handY, shoulderX, shoulderY, scale) {
    const dir = f.dir;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    switch (app.weapon) {
        case 'stormbreaker': {
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 4.2 * scale;
            ctx.beginPath();
            ctx.moveTo(handX - dir * 3 * scale, handY + 9 * scale);
            ctx.lineTo(handX + dir * 7 * scale, handY - 20 * scale);
            ctx.stroke();

            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 2.4 * scale;
            ctx.beginPath();
            ctx.moveTo(handX - dir * 3 * scale, handY + 9 * scale);
            ctx.lineTo(handX + dir * 7 * scale, handY - 20 * scale);
            ctx.stroke();

            const hx = handX + dir * 6.5 * scale;
            const hy = handY - 19 * scale;
            ctx.fillStyle = '#e2e8f0';
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(hx - dir * 5 * scale, hy - 5 * scale);
            ctx.quadraticCurveTo(hx + dir * 9 * scale, hy - 10 * scale, hx + dir * 11 * scale, hy + 1 * scale);
            ctx.quadraticCurveTo(hx + dir * 8 * scale, hy + 8 * scale, hx - dir * 5 * scale, hy + 3 * scale);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'shield': {
            const cx = handX + dir * 3 * scale;
            const cy = handY - 1 * scale;
            const r = 10.5 * scale;
            [
                { r: r, color: '#dc2626' },
                { r: r * 0.74, color: '#f8fafc' },
                { r: r * 0.5, color: '#dc2626' },
                { r: r * 0.28, color: '#1d4ed8' }
            ].forEach((ring, i) => {
                ctx.fillStyle = ring.color;
                ctx.beginPath();
                ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
                ctx.fill();
                if (i === 0) {
                    ctx.strokeStyle = '#090d16';
                    ctx.lineWidth = 1.7;
                    ctx.stroke();
                }
            });
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(cx, cy, r * 0.13, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 'urublade': {
            ctx.translate(handX + dir * 2 * scale, handY - 2 * scale);
            ctx.rotate(dir * -0.22);
            ctx.fillStyle = '#eab308';
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(-23 * scale, 0);
            ctx.lineTo(-15 * scale, -3.5 * scale);
            ctx.lineTo(15 * scale, -3.5 * scale);
            ctx.lineTo(23 * scale, 0);
            ctx.lineTo(15 * scale, 3.5 * scale);
            ctx.lineTo(-15 * scale, 3.5 * scale);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'claws': {
            const isWolv = f.id === 'wolverine';
            const isPanther = f.id === 'blackpanther';
            ctx.strokeStyle = isWolv ? '#f8fafc' : isPanther ? '#c084fc' : '#e2e8f0';
            ctx.shadowColor = isPanther ? '#a855f7' : 'rgba(255,255,255,0.4)';
            ctx.shadowBlur = isPanther ? 6 : 2;
            ctx.lineWidth = 1.6 * scale;
            for (let i = -1; i <= 1; i++) {
                ctx.beginPath();
                ctx.moveTo(handX, handY + i * 2.4 * scale);
                ctx.quadraticCurveTo(
                    handX + dir * 7 * scale,
                    handY + i * 2.1 * scale - 1.5 * scale,
                    handX + dir * 13 * scale,
                    handY + i * 2.7 * scale + 1 * scale
                );
                ctx.stroke();
            }
            break;
        }
        case 'katana': {
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 3.5 * scale;
            ctx.beginPath();
            ctx.moveTo(handX, handY + 2 * scale);
            ctx.lineTo(handX + dir * 15 * scale, handY - 19 * scale);
            ctx.stroke();

            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1.8 * scale;
            ctx.beginPath();
            ctx.moveTo(handX, handY + 2 * scale);
            ctx.lineTo(handX + dir * 15 * scale, handY - 19 * scale);
            ctx.stroke();
            break;
        }
        case 'billyclub': {
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 2.6 * scale;
            ctx.beginPath();
            ctx.moveTo(handX - dir * 3 * scale, handY + 4 * scale);
            ctx.lineTo(handX + dir * 11 * scale, handY - 10 * scale);
            ctx.stroke();
            break;
        }
        case 'bow': {
            ctx.strokeStyle = '#6b21a8';
            ctx.lineWidth = 2.4 * scale;
            ctx.beginPath();
            ctx.arc(handX + dir * 2 * scale, handY - 2 * scale, 12 * scale, dir === 1 ? -1.1 : Math.PI - 1.1, dir === 1 ? 1.1 : Math.PI + 1.1);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(255,255,255,0.65)';
            ctx.lineWidth = 1 * scale;
            ctx.beginPath();
            ctx.moveTo(handX + dir * 6 * scale, handY - 12 * scale);
            ctx.lineTo(handX + dir * 6 * scale, handY + 8 * scale);
            ctx.stroke();
            break;
        }
        case 'rifle': {
            ctx.fillStyle = '#27272a';
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 1.4;
            ctx.fillRect(handX - dir * 4 * scale, handY - 3 * scale, dir * 18 * scale, 4 * scale);
            ctx.strokeRect(handX - dir * 4 * scale, handY - 3 * scale, dir * 18 * scale, 4 * scale);
            break;
        }
        case 'pumpkin': {
            const px = handX + dir * 3 * scale;
            const py = handY - 2 * scale;
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#f97316';
            ctx.fillStyle = '#ea580c';
            ctx.beginPath();
            ctx.arc(px, py, 4.4 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(px + dir * 1.2 * scale, py - 0.8 * scale, 1.5 * scale, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 'web': {
            ctx.strokeStyle = 'rgba(255,255,255,0.8)';
            ctx.lineWidth = 1.4 * scale;
            ctx.beginPath();
            ctx.moveTo(handX, handY);
            ctx.lineTo(handX + dir * 10 * scale, handY - 4 * scale);
            ctx.stroke();
            break;
        }
        case 'mystic':
        case 'repulsor':
        case 'lightning':
        case 'widowbite':
        case 'energy': {
            const sx = handX + dir * 3 * scale;
            const sy = handY - 1.5 * scale;
            ctx.shadowBlur = 12;
            ctx.shadowColor = app.eyes;
            ctx.fillStyle = app.eyes;
            ctx.beginPath();
            ctx.arc(sx, sy, 4 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(sx, sy, 1.7 * scale, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
    }
    ctx.restore();
}

function drawHead(ctx, f, app, headX, headY, headR, dir, scale) {
    ctx.save();
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = '#090d16';

    // Back Hair / Hood Layer
    if (app.headType === 'doom') {
        ctx.fillStyle = app.cape || app.body;
        ctx.beginPath();
        ctx.arc(headX, headY - 1 * scale, headR * 1.25, Math.PI * 0.82, Math.PI * 2.18);
        ctx.lineTo(headX + headR * 1.15, headY + headR * 1.15);
        ctx.lineTo(headX - headR * 1.15, headY + headR * 1.15);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (app.headType === 'goblin') {
        ctx.fillStyle = app.body;
        ctx.beginPath();
        ctx.arc(headX, headY, headR * 1.05, Math.PI * 0.9, Math.PI * 2.1);
        ctx.lineTo(headX - dir * headR * 1.7, headY + headR * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (app.hair) {
        ctx.fillStyle = app.hair;
        if (app.headType === 'wanda' || app.headType === 'storm' || f.id === 'widow' || f.id === 'captmarvel') {
            ctx.beginPath();
            ctx.arc(headX - dir * 1 * scale, headY - 1 * scale, headR * 1.15, Math.PI * 0.75, Math.PI * 2.15);
            ctx.lineTo(headX - dir * headR * 1.2, headY + headR * 1.55);
            ctx.lineTo(headX - dir * headR * 0.2, headY + headR * 1.45);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(headX - dir * 0.8 * scale, headY - 1.5 * scale, headR * 1.12, Math.PI * 0.75, Math.PI * 2.15);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
    }

    // Main Head Shape
    ctx.fillStyle = app.skin;
    ctx.beginPath();
    if (app.bodyType === 'brute') {
        ctx.ellipse(headX, headY, headR * 1.1, headR * 0.95, 0, 0, Math.PI * 2);
    } else {
        ctx.ellipse(headX, headY, headR * 0.92, headR * 1.05, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Character-Specific Masks, Helmets & Facial Details
    switch (app.headType) {
        case 'strange': {
            ctx.fillStyle = '#e2e8f0';
            ctx.beginPath();
            ctx.arc(headX - dir * headR * 0.62, headY - headR * 0.1, 2.1 * scale, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#1c2833';
            ctx.lineWidth = 1.5 * scale;
            ctx.beginPath();
            ctx.arc(headX + dir * headR * 0.45, headY + headR * 0.56, 2.3 * scale, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
            break;
        }
        case 'wanda': {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.moveTo(headX - headR * 0.78, headY - headR * 0.35);
            ctx.lineTo(headX - headR * 0.45, headY - headR * 1.28);
            ctx.lineTo(headX, headY - headR * 0.65);
            ctx.lineTo(headX + headR * 0.45, headY - headR * 1.28);
            ctx.lineTo(headX + headR * 0.78, headY - headR * 0.35);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'thor': {
            ctx.fillStyle = '#cbd5e1';
            ctx.beginPath();
            ctx.arc(headX, headY - 1 * scale, headR * 1.02, Math.PI, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.moveTo(headX - dir * headR * 0.3, headY - headR * 0.3);
            ctx.lineTo(headX - dir * headR * 1.15, headY - headR * 1.05);
            ctx.lineTo(headX - dir * headR * 0.55, headY - headR * 0.1);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'magneto': {
            ctx.fillStyle = '#922b21';
            ctx.beginPath();
            ctx.arc(headX, headY, headR * 1.06, Math.PI * 0.8, Math.PI * 2.2);
            ctx.lineTo(headX + headR * 0.7, headY + headR * 0.65);
            ctx.lineTo(headX + headR * 0.25, headY + headR * 0.1);
            ctx.lineTo(headX - headR * 0.25, headY + headR * 0.1);
            ctx.lineTo(headX - headR * 0.7, headY + headR * 0.65);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'ironman': {
            ctx.fillStyle = '#b91c1c';
            ctx.beginPath();
            ctx.arc(headX, headY, headR * 1.02, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.ellipse(headX + dir * 1.8 * scale, headY + 0.5 * scale, headR * 0.68, headR * 0.76, 0, -0.55, 0.95);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'cap': {
            ctx.fillStyle = '#f5cba7';
            ctx.beginPath();
            ctx.arc(headX + dir * 1.2 * scale, headY + headR * 0.28, headR * 0.68, 0.05 * Math.PI, 0.95 * Math.PI);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            ctx.font = `700 ${Math.round(6 * scale)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillText('A', headX + dir * 2.5 * scale, headY - headR * 0.42);
            break;
        }
        case 'wolverine': {
            ctx.fillStyle = '#f5cba7';
            ctx.beginPath();
            ctx.arc(headX + dir * 1.2 * scale, headY + headR * 0.28, headR * 0.68, 0.05 * Math.PI, 0.95 * Math.PI);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            [[-0.55, -1.25, -0.15], [0.45, 1.15, 0.15]].forEach(([x1, x2, x3]) => {
                ctx.beginPath();
                ctx.moveTo(headX + headR * x1, headY - headR * 0.4);
                ctx.lineTo(headX + headR * x2, headY - headR * 1.38);
                ctx.lineTo(headX + headR * x3, headY - headR * 0.85);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            });
            break;
        }
        case 'panther':
        case 'daredevil': {
            ctx.fillStyle = app.body;
            [-0.45, 0.45].forEach(offset => {
                ctx.beginPath();
                ctx.moveTo(headX + headR * (offset - 0.2), headY - headR * 0.65);
                ctx.lineTo(headX + headR * offset, headY - headR * 1.28);
                ctx.lineTo(headX + headR * (offset + 0.2), headY - headR * 0.65);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            });
            if (app.headType === 'daredevil') {
                ctx.fillStyle = '#f5cba7';
                ctx.beginPath();
                ctx.arc(headX + dir * 1.2 * scale, headY + headR * 0.28, headR * 0.66, 0.05 * Math.PI, 0.95 * Math.PI);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
            break;
        }
        case 'hawkeye': {
            ctx.fillStyle = '#581c87';
            ctx.beginPath();
            ctx.arc(headX, headY - headR * 0.15, headR * 0.98, Math.PI, Math.PI * 2);
            ctx.lineTo(headX + headR * 0.95, headY + headR * 0.12);
            ctx.lineTo(headX - headR * 0.95, headY + headR * 0.12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
        case 'venom': {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath();
            ctx.ellipse(headX + dir * 2.5 * scale, headY + headR * 0.35, headR * 0.65, headR * 0.36, 0, 0, Math.PI);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            for (let t = -2; t <= 2; t++) {
                ctx.fillRect(headX + dir * 2 * scale + t * 2.1 * scale, headY + headR * 0.32, 1.2 * scale, 2.2 * scale);
            }
            break;
        }
        case 'goblin': {
            ctx.fillStyle = app.skin;
            ctx.beginPath();
            ctx.moveTo(headX - dir * headR * 0.2, headY);
            ctx.lineTo(headX - dir * headR * 1.15, headY - headR * 0.35);
            ctx.lineTo(headX - dir * headR * 0.3, headY + headR * 0.25);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            break;
        }
    }

    // Eyes / Lenses / Visors
    const eyeCenterX = headX + dir * (headR * 0.34);
    const eyeY = headY - headR * 0.12;
    const glowing = ['spidey', 'ironman', 'ultron', 'doom', 'cyclops', 'venom', 'panther'].includes(app.headType) || ['storm', 'sentry'].includes(f.id);
    ctx.shadowBlur = glowing ? 7 : 0;
    ctx.shadowColor = app.eyes;
    ctx.fillStyle = app.eyes;

    if (app.headType === 'cyclops') {
        ctx.fillStyle = '#eab308';
        ctx.fillRect(headX - headR * 0.05, eyeY - 2.3 * scale, headR * 1.02 * dir, 4.6 * scale);
        ctx.fillStyle = '#ff1e42';
        ctx.fillRect(headX + dir * 1.5 * scale, eyeY - 1.3 * scale, headR * 0.85 * dir, 2.6 * scale);
    } else if (app.headType === 'spidey' || app.headType === 'deadpool' || app.headType === 'venom') {
        [-1, 1].forEach(offset => {
            const ex = eyeCenterX + offset * 3.1 * scale;
            if (app.headType === 'deadpool') {
                ctx.fillStyle = '#090d16';
                ctx.beginPath();
                ctx.ellipse(ex, eyeY, 3.1 * scale, 2.1 * scale, dir * offset * -0.35, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = app.eyes;
            ctx.beginPath();
            ctx.ellipse(ex, eyeY, 2.3 * scale, 1.35 * scale, dir * offset * -0.35, 0, Math.PI * 2);
            ctx.fill();
        });
    } else {
        [-1, 1].forEach(offset => {
            const ex = eyeCenterX + offset * 2.8 * scale;
            ctx.beginPath();
            ctx.arc(ex, eyeY, 1.45 * scale, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    ctx.restore();
}

function drawEmblem(ctx, f, app, bx, torsoX, torsoY, topW, waistW, torsoH, dir, scale) {
    const cx = bx + dir * (1.8 * scale);
    const cy = torsoY + torsoH * 0.36;
    ctx.save();

    switch (app.emblem) {
        case 'strange': {
            ctx.fillStyle = '#c0392b';
            ctx.strokeStyle = '#090d16';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(torsoX, torsoY + 2 * scale);
            ctx.lineTo(torsoX - 3.5 * scale, torsoY - 5.5 * scale);
            ctx.lineTo(torsoX + topW + 3.5 * scale, torsoY - 5.5 * scale);
            ctx.lineTo(torsoX + topW, torsoY + 2 * scale);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(cx, cy, 3.1 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.shadowBlur = 8;
            ctx.shadowColor = '#22c55e';
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(cx, cy, 1.5 * scale, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 'doom': {
            ctx.fillStyle = '#facc15';
            [-topW * 0.32, topW * 0.32].forEach(offset => {
                ctx.beginPath();
                ctx.arc(bx + offset, torsoY + 4 * scale, 2.2 * scale, 0, Math.PI * 2);
                ctx.fill();
            });
            break;
        }
        case 'ironman':
        case 'ultron': {
            ctx.shadowBlur = 10;
            ctx.shadowColor = app.eyes;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(cx, cy, 2.8 * scale, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 'cap': {
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(bx - waistW * 0.45, torsoY + torsoH * 0.55, waistW * 0.9, torsoH * 0.35);
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(bx - waistW * 0.15, torsoY + torsoH * 0.55, waistW * 0.3, torsoH * 0.35);
            ctx.beginPath();
            ctx.arc(cx, cy - 1 * scale, 2.6 * scale, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 'spidey':
        case 'spidey_gold':
        case 'venom': {
            const color = app.emblem === 'spidey_gold' ? '#facc15' : app.emblem === 'venom' ? '#ffffff' : '#090d16';
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(cx, cy, 2.1 * scale, 3 * scale, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.2 * scale;
            [-1, 1].forEach(side => {
                ctx.beginPath();
                ctx.moveTo(cx, cy - 1 * scale);
                ctx.lineTo(cx + side * 5 * scale, cy - 3.2 * scale);
                ctx.moveTo(cx, cy + 1 * scale);
                ctx.lineTo(cx + side * 5 * scale, cy + 3.2 * scale);
                ctx.stroke();
            });
            break;
        }
        case 'punisher': {
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.arc(cx, cy - 0.6 * scale, 2.8 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(cx - 1.5 * scale, cy + 1.2 * scale, 3 * scale, 2.2 * scale);
            break;
        }
        case 'wolverine': {
            ctx.fillStyle = '#090d16';
            [-1, 1].forEach(side => {
                ctx.beginPath();
                ctx.moveTo(bx + side * topW * 0.45, torsoY + torsoH * 0.32);
                ctx.lineTo(bx + side * topW * 0.15, torsoY + torsoH * 0.42);
                ctx.lineTo(bx + side * topW * 0.45, torsoY + torsoH * 0.52);
                ctx.closePath();
                ctx.fill();
            });
            break;
        }
        case 'panther': {
            ctx.strokeStyle = '#c084fc';
            ctx.lineWidth = 2 * scale;
            ctx.beginPath();
            ctx.arc(bx + dir * 1 * scale, torsoY + 1 * scale, topW * 0.34, 0.15 * Math.PI, 0.85 * Math.PI);
            ctx.stroke();
            break;
        }
        case 'captmarvel':
        case 'sentry': {
            ctx.fillStyle = app.emblem === 'captmarvel' ? '#facc15' : '#1f618d';
            ctx.beginPath();
            ctx.moveTo(cx, cy - 3.5 * scale);
            ctx.lineTo(cx + 3 * scale, cy);
            ctx.lineTo(cx, cy + 3.5 * scale);
            ctx.lineTo(cx - 3 * scale, cy);
            ctx.closePath();
            ctx.fill();
            break;
        }
        case 'thor':
        case 'asgard':
        case 'thanos': {
            ctx.fillStyle = app.accent;
            if (app.emblem === 'thanos') {
                ctx.strokeStyle = '#eab308';
                ctx.lineWidth = 2.2 * scale;
                ctx.beginPath();
                ctx.moveTo(torsoX + 2 * scale, torsoY + 2 * scale);
                ctx.lineTo(cx, cy + 2.5 * scale);
                ctx.lineTo(torsoX + topW - 2 * scale, torsoY + 2 * scale);
                ctx.stroke();
            } else {
                [-topW * 0.24, topW * 0.24].forEach(offset => {
                    ctx.beginPath();
                    ctx.arc(bx + offset, cy - 1 * scale, 2.1 * scale, 0, Math.PI * 2);
                    ctx.fill();
                });
            }
            break;
        }
        case 'xmen':
        case 'colossus':
        case 'wanda':
        case 'daredevil':
        case 'hawkeye':
        case 'widow':
        case 'goblin':
        case 'deadpool': {
            ctx.strokeStyle = app.accent;
            ctx.lineWidth = 1.8 * scale;
            ctx.beginPath();
            ctx.moveTo(torsoX + 2 * scale, torsoY + 2 * scale);
            ctx.lineTo(bx + waistW * 0.35, torsoY + torsoH - 3 * scale);
            ctx.stroke();
            break;
        }
    }

    ctx.restore();
}

function drawPixelSprite(ctx, f, running, is1v1) {
    const app = APPEARANCE[f.id] || {
        body: f.pal.p, accent: f.pal.s || f.pal.p, skin: f.pal.f, hair: f.pal.hair,
        eyes: f.pal.e, cape: f.pal.cape, boots: f.pal.boots || f.pal.s,
        bodyType: f.shape === 'BRUTE' ? 'brute' : 'hero', headType: 'hair', emblem: 'none', weapon: 'none'
    };

    const isBrute = app.bodyType === 'brute';
    const isHeavy = app.bodyType === 'heavy' || app.bodyType === 'armored';
    const isSlim = app.bodyType === 'slim';
    const scale = (f.px / 2.6) * (is1v1 ? 1.12 : 1.0);
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const bodyW = (isBrute ? 29 : isHeavy ? 23 : isSlim ? 17 : 20) * scale;
    const bodyH = (isBrute ? 57 : 51) * scale;
    const phase = f.phase || 0;
    const altitude = Math.max(0, f.alt || 0);
    const teamColor = f.covered ? '#f0ad43' :
        ((f.team === 'HERO' || f.team === 'TEAM_A') ? '#35a9ff' : '#ef343b');
    const motion = running && f.stunTimer <= 0 ? Math.sin(phase) : 0;

    ctx.save();

    // KO Attack Tilt
    if (is1v1 && f.koAttackFrames > 0) {
        const poseAngle = {
            uppercut: -0.22, claw: 0.18, blade: -0.28, lightning: 0.1,
            web: -0.14, rune: -0.1, binary: -0.2, repulsor: -0.16
        }[f.koAttackStyle] || -0.12;
        const poseWeight = f.koAttackFrames / 14;
        const centerY = by - bodyH * 0.5;
        ctx.translate(bx, centerY);
        ctx.rotate(poseAngle * poseWeight * (f.koAttackDirection || 1));
        ctx.translate(-bx, -centerY);
    }

    // Guard / Invulnerability Aura
    if (is1v1 && !f.koExecution && (f.duelGuard || f.invulnerable > 0)) {
        ctx.globalAlpha = f.duelGuard ? 0.28 : 0.16;
        ctx.fillStyle = f.duelGuard ? '#8be9f5' : '#ffffff';
        ctx.strokeStyle = f.duelGuard ? '#8be9f5' : '#d9f6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(bx, by - bodyH * 0.5, bodyW * 0.95, bodyH * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Ground Shadow & Team Ring
    const shadowWidth = bodyW * (0.62 + Math.min(0.22, altitude / 420));
    const shadow = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, shadowWidth);
    shadow.addColorStop(0, `rgba(0,0,0,${0.48 - Math.min(0.2, altitude / 500)})`);
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, shadowWidth, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.14;
    ctx.fillStyle = teamColor;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, bodyW * 0.72, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = teamColor;
    ctx.lineWidth = is1v1 ? 2 : 1.5;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, bodyW * 0.72, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Ultimate / Stage Boost Ring
    if (f.ultActive || f.stageBoostTimer > 0) {
        ctx.globalAlpha = f.ultActive ? 0.45 : 0.3;
        ctx.strokeStyle = f.ultActive ? app.eyes : '#f0ad43';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(bx, by - bodyH * 0.5, bodyW * 0.82, bodyH * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Jet Thrusters
    if (f.move === 'JET' && altitude > 4) {
        const flameLength = (8 + (Math.sin(phase * 2) + 1) * 3) * scale;
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#38bdf8';
        ctx.fillStyle = '#38bdf8';
        [-5 * scale, 5 * scale].forEach(offset => {
            ctx.beginPath();
            ctx.moveTo(bx + offset - 2.5 * scale, by - 2 * scale);
            ctx.lineTo(bx + offset + 2.5 * scale, by - 2 * scale);
            ctx.lineTo(bx + offset, by + flameLength);
            ctx.closePath();
            ctx.fill();
        });
        ctx.restore();
    }

    // Flowing Cape
    if (app.cape) {
        const shoulderY = by - bodyH * 0.68;
        const capeBottomY = by - 5 * scale;
        const sway = running ? Math.sin(phase * 0.65) * 6 * scale : 0;
        const trail = -f.dir * (8 * scale + Math.abs(motion) * 3 * scale);

        ctx.save();
        ctx.fillStyle = app.cape;
        ctx.strokeStyle = '#090d16';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(bx - bodyW * 0.42, shoulderY);
        ctx.lineTo(bx + bodyW * 0.42, shoulderY);
        ctx.quadraticCurveTo(bx + bodyW * 0.55 + trail * 0.5, (shoulderY + capeBottomY) * 0.5, bx + bodyW * 0.58 + trail + sway, capeBottomY);
        ctx.quadraticCurveTo(bx + trail * 0.8, capeBottomY + 3 * scale, bx - bodyW * 0.58 + trail - sway, capeBottomY);
        ctx.quadraticCurveTo(bx - bodyW * 0.55 + trail * 0.5, (shoulderY + capeBottomY) * 0.5, bx - bodyW * 0.42, shoulderY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    // Green Goblin Glider
    if (f.id === 'goblin') {
        drawGoblinGlider(ctx, bx, by - 2 * scale, f.dir, scale);
    }

    // Joint Coordinates
    const hipY = by - bodyH * 0.34;
    const shoulderY = by - bodyH * 0.66;
    const legSwing = f.id === 'goblin' ? 0 : motion * (isBrute ? 5.5 : 7) * scale;
    const legLift = f.id === 'goblin' ? 0 : Math.abs(motion) * 2.5 * scale;
    const armSwing = motion * 6 * scale;
    const limbW = (isBrute ? 6.8 : isSlim ? 3.8 : 4.6) * scale;
    const armW = (isBrute ? 6.2 : isSlim ? 3.4 : 4.1) * scale;
    const legColor = f.id === 'hulk' ? '#4a235a' : app.body;
    const bootColor = app.boots || app.accent;

    // Back Arm
    const backShoulderX = bx - f.dir * (bodyW * 0.38);
    const backHandX = backShoulderX - armSwing * 0.85;
    const backHandY = shoulderY + 13 * scale;
    drawLimb(ctx, backShoulderX, shoulderY, backHandX, backHandY, armW, app.body, app.accent);

    // Back Leg
    const backHipX = bx - f.dir * (bodyW * 0.18);
    const backFootX = backHipX - legSwing;
    const backFootY = by - 3 * scale - (motion < 0 ? legLift : 0);
    drawLimb(ctx, backHipX, hipY, backFootX, backFootY, limbW, legColor, bootColor);

    // Front Leg
    const frontHipX = bx + f.dir * (bodyW * 0.18);
    const frontFootX = frontHipX + legSwing;
    const frontFootY = by - 3 * scale - (motion > 0 ? legLift : 0);
    drawLimb(ctx, frontHipX, hipY, frontFootX, frontFootY, limbW, legColor, bootColor);

    // Tapered Athletic Torso
    const topW = bodyW * 0.94;
    const waistW = bodyW * (isSlim ? 0.56 : 0.68);
    const torsoH = bodyH * 0.38;
const torsoX = bx - topW / 2;
const torsoY = by - bodyH * 0.71;
ctx.save();
ctx.fillStyle = app.body;
ctx.strokeStyle = '#090d16';
ctx.lineWidth = 1.8;
ctx.beginPath();
ctx.moveTo(bx - topW / 2, torsoY + 3 * scale);
ctx.quadraticCurveTo(bx, torsoY, bx + topW / 2, torsoY + 3 * scale);
ctx.lineTo(bx + waistW / 2, torsoY + torsoH);
ctx.lineTo(bx - waistW / 2, torsoY + torsoH);
ctx.closePath();
ctx.fill();
ctx.stroke();
// Waist Belt / Sash
if (!['hulk', 'venom', 'spidey_mcu', 'spidey_raimi', 'spidey_tasm'].includes(f.id)) {
ctx.fillStyle = app.accent;
ctx.fillRect(bx - waistW / 2, torsoY + torsoH - 3.5 * scale, waistW, 3.2 * scale);
}
// Custom Character Chest Emblem / Collar
drawEmblem(ctx, f, app, bx, torsoX, torsoY, topW, waistW, torsoH, f.dir, scale);
// 3D Rim Shading
const grad = ctx.createLinearGradient(torsoX, torsoY, torsoX + topW, torsoY + torsoH);
grad.addColorStop(0, 'rgba(255,255,255,0.16)');
grad.addColorStop(0.5, 'rgba(255,255,255,0)');
grad.addColorStop(1, 'rgba(0,0,0,0.22)');
ctx.fillStyle = grad;
ctx.fillRect(torsoX, torsoY, topW, torsoH);
ctx.restore();
// Head
const headR = (isBrute ? 8.6 : isSlim ? 7.1 : 7.5) * scale;
const headX = bx + f.dir * 1.2 * scale;
const headY = torsoY - headR * 0.9;
drawHead(ctx, f, app, headX, headY, headR, f.dir, scale);
// Front Arm
const frontShoulderX = bx + f.dir * (bodyW * 0.36);
const frontHandX = frontShoulderX + f.dir * (5 * scale) + armSwing * 0.75;
const frontHandY = shoulderY + 11 * scale;
drawLimb(ctx, frontShoulderX, shoulderY, frontHandX, frontHandY, armW, app.body, app.accent);
// Custom Weapon / Energy Effect
drawWeapon(ctx, f, app, frontHandX, frontHandY, frontShoulderX, shoulderY, scale);
// Orbiting Infinity Stones (Sandbox Modes)
f.stones.forEach((stone, index) => {
const angle = Date.now() / 320 + index * (Math.PI * 2 / f.stones.length);
const stoneX = bx + Math.cos(angle) * (bodyW * 0.95);
const stoneY = by - bodyH * 0.55 + Math.sin(angle) * 6;
ctx.save();
ctx.shadowBlur = 10;
ctx.shadowColor = STONES[stone].color;
ctx.fillStyle = STONES[stone].color;
ctx.beginPath();
ctx.ellipse(stoneX, stoneY, 3.2, 4.5, 0, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#ffffff';
ctx.beginPath();
ctx.arc(stoneX - 0.8, stoneY - 1.2, 1.1, 0, Math.PI * 2);
ctx.fill();
ctx.restore();
});
// Sandbox HP Bar & Nameplate
if (!is1v1) {
const barW = Math.max(40, bodyW * 1.45);
const topY = headY - headR - 8;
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
