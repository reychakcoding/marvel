const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fighters = [], stones = [], hazards = [], vfx = [], floaters = [];
let running = false;
let selected = { type: 'CHAR', id: 'doom', name: 'Doctor Doom' };

function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener('resize', resize);
resize();

const rosterDiv = document.getElementById('roster');
[...new Set(CHARACTERS.map(c => c.cat))].forEach(cat => {
    const lbl = document.createElement('div');
    lbl.className = 'cat-label';
    lbl.textContent = cat;
    rosterDiv.appendChild(lbl);

    const grid = document.createElement('div');
    grid.className = 'char-grid';
    CHARACTERS.filter(c => c.cat === cat).forEach(ch => {
        const card = document.createElement('button');
        card.className = `char-card ${ch.side === 'VILLAIN' ? 'villain' : ''} ${ch.id === 'doom' ? 'selected' : ''}`;
        card.innerHTML = `<span class="char-name">${ch.name}</span><span class="char-sub">${ch.tier}</span>`;
        card.onclick = () => {
            document.querySelectorAll('.char-card').forEach(el => el.classList.remove('selected'));
            card.classList.add('selected');
            pickItem('CHAR', ch.id, ch.name);
        };
        grid.appendChild(card);
    });
    rosterDiv.appendChild(grid);
});

function pickItem(type, id, name = id) {
    selected = { type, id, name };
    document.getElementById('selName').textContent = name;
}

document.getElementById('gameMode').onchange = e => {
    document.getElementById('customTeam').style.display = e.target.value === 'CUSTOM' ? 'inline-block' : 'none';
};

function log(text, color = '#f1f2f6') {
    const box = document.getElementById('log');
    const d = document.createElement('div');
    d.className = 'log-line';
    d.style.color = color;
    d.textContent = text;
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
    if (box.children.length > 50) box.removeChild(box.firstChild);
}

canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;

    if (selected.type === 'CHAR') {
        const t = CHARACTERS.find(c => c.id === selected.id);
        const mode = document.getElementById('gameMode').value;
        const team = mode === 'CUSTOM' ? document.getElementById('customTeam').value : t.side;
        fighters.push({
            uid: Math.random(), ...t, maxHp: t.hp, curHp: t.hp, x, y,
            alt: (t.move === 'FLY' || t.move === 'GLIDE') ? 24 : 0,
            dir: 1, phase: Math.random() * 6, lungeX: 0, lungeY: 0,
            cd: 0, jumpCd: 0, team, stones: []
        });
        document.getElementById('count').textContent = fighters.length;
    } else if (selected.type === 'STONE') {
        stones.push({ name: selected.id, x, y, color: STONES[selected.id].color });
        log(`Dropped ${selected.id}`, '#fbc531');
    } else {
        hazards.push({ type: selected.id, x, y, r: 58, tick: 0 });
        log(`Deployed ${selected.id}`, '#ff7f50');
    }
};

document.getElementById('startBtn').onclick = e => {
    running = !running;
    e.target.textContent = running ? '⏸ PAUSE' : '▶ FIGHT';
    e.target.style.background = running ? '#f39c12' : '#2ecc71';
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; hazards = []; vfx = []; floaters = []; running = false;
    const b = document.getElementById('startBtn');
    b.textContent = '▶ FIGHT'; b.style.background = '#2ecc71';
    document.getElementById('count').textContent = '0';
    log('Battleworld reset.');
};

function addDamageNumber(x, y, dmg, color = '#fff') {
    floaters.push({ x: x + (Math.random() * 16 - 8), y, text: Math.round(dmg), color, life: 28 });
}
function update() {
    if (!running) return;
    const mode = document.getElementById('gameMode').value;

    hazards.forEach(h => {
        h.tick++;
        fighters.forEach(f => {
            if (Math.hypot(f.x - h.x, f.y - h.y) < h.r) {
                if (h.type === 'Lava Pit' && f.alt < 12 && h.tick % 20 === 0) {
                    f.curHp -= 45; addDamageNumber(f.x, f.y - 30, 45, '#ff6b6b');
                }
                if (h.type === 'Chitauri Laser' && h.tick % 16 === 0) {
                    f.curHp -= 60; addDamageNumber(f.x, f.y - 30, 60, '#48dbfb');
                }
                if (h.type === 'Quantum Rift' && h.tick % 45 === 0) {
                    f.x = Math.random() * (canvas.width - 100) + 50;
                    f.y = Math.random() * (canvas.height - 100) + 50;
                }
            }
        });
    });

    fighters.forEach(f => {
        if (f.curHp <= 0) return;
        f.lungeX *= 0.75; f.lungeY *= 0.75;
        if (['wolverine', 'deadpool'].includes(f.id)) f.curHp = Math.min(f.maxHp, f.curHp + 1.5);
        if (f.stones.includes('Time Stone')) f.curHp = Math.min(f.maxHp, f.curHp + 3.0);

        for (let i = stones.length - 1; i >= 0; i--) {
            const s = stones[i];
            if (Math.hypot(f.x - s.x, f.y - s.y) < 34 && !f.stones.includes(s.name)) {
                f.stones.push(s.name);
                const cfg = STONES[s.name];
                if (cfg.hp) { f.maxHp += cfg.hp; f.curHp += cfg.hp; }
                if (cfg.dmg) f.dmg *= cfg.dmg;
                if (cfg.spd) f.speed *= cfg.spd;
                if (cfg.rng) f.range += cfg.rng;
                log(`${f.name} claimed the ${s.name}!`, '#fbc531');
                stones.splice(i, 1);
            }
        }

        let target = null, best = Infinity;
        fighters.forEach(o => {
            if (o.uid === f.uid || o.curHp <= 0) return;
            if (mode !== 'FFA' && o.team === f.team) return;
            const d = Math.hypot(o.x - f.x, o.y - f.y);
            if (d < best) { best = d; target = o; }
        });

        if (!target) return;
        f.dir = target.x >= f.x ? 1 : -1;

        if (best > f.range) {
            const a = Math.atan2(target.y - f.y, target.x - f.x);
            f.x += Math.cos(a) * f.speed;
            f.y += Math.sin(a) * f.speed;
            f.phase += 0.18;

            if (f.move === 'FLY' || f.move === 'GLIDE') {
                f.alt = 24 + Math.sin(f.phase * 0.5) * 4;
            } else if (f.move === 'ACROBAT') {
                if (f.jumpCd > 0) f.jumpCd--;
                if (f.alt <= 0 && f.jumpCd === 0 && best > 140) { f.velZ = 6.5; f.jumpCd = 55; }
                if (f.velZ !== undefined) {
                    f.alt += f.velZ; f.velZ -= 0.45;
                    if (f.alt <= 0) { f.alt = 0; f.velZ = undefined; }
                }
            } else {
                f.alt = Math.abs(Math.sin(f.phase)) * 2;
            }
        } else {
            if (f.alt > 0 && f.move === 'ACROBAT') f.alt = Math.max(0, f.alt - 4);
            if (f.cd <= 0) {
                executeAttack(f, target, mode);
                f.cd = f.stones.includes('Time Stone') ? 28 : 44;
            }
        }
        if (f.cd > 0) f.cd--;
    });

    for (let i = fighters.length - 1; i >= 0; i--) {
        if (fighters[i].curHp <= 0) {
            log(`💀 ${fighters[i].name} was eliminated!`, '#ed1d24');
            fighters.splice(i, 1);
            document.getElementById('count').textContent = fighters.length;
        }
    }
}
function executeAttack(atk, def, mode) {
    if (['spidey_mcu', 'spidey_raimi', 'spidey_tasm', 'daredevil', 'widow'].includes(def.id) && Math.random() < 0.22) {
        addDamageNumber(def.x, def.y - def.h, 0, '#a4b0be');
        return;
    }

    let raw = atk.dmg * (0.9 + Math.random() * 0.2);
    if (atk.id === 'hulk') raw *= (1 + (1 - atk.curHp / atk.maxHp) * 0.9);
    if (atk.id === 'magneto' && ['ironman', 'ultron', 'cap', 'wolverine', 'doom', 'colossus'].includes(def.id)) raw *= 1.45;

    const arm = (atk.atkType === 'CHAOS_HEX' || atk.stones.includes('Reality Stone')) ? def.armor * 0.2 : def.armor;
    const dmg = Math.max(12, raw * (1 - arm));
    def.curHp -= dmg;
    addDamageNumber(def.x, def.y - def.alt - def.h, dmg, atk.c.accent);

    const ay = atk.y - atk.alt - atk.h * 0.55;
    const dy = def.y - def.alt - def.h * 0.55;

    if (['SLASH', 'HEAVY_CLEAVE'].includes(atk.atkType)) {
        atk.lungeX = atk.dir * 14;
        vfx.push({ type: 'SLASH', x: def.x, y: dy, dir: atk.dir, color: atk.c.accent, r: atk.atkType === 'HEAVY_CLEAVE' ? 36 : 22, life: 10 });
    } else if (atk.atkType === 'GROUND_SLAM') {
        atk.lungeX = atk.dir * 10;
        vfx.push({ type: 'RING', x: def.x, y: def.y, color: atk.c.accent, maxR: 75, life: 14 });
    } else if (atk.atkType === 'SKY_LIGHTNING') {
        vfx.push({ type: 'BOLT', x1: def.x + (Math.random()*30-15), y1: 0, x2: def.x, y2: def.y - def.alt, color: atk.c.accent, life: 12 });
    } else if (atk.atkType === 'WEB_ZIP') {
        atk.lungeX = (def.x - atk.x) * 0.35;
        atk.lungeY = (def.y - atk.y) * 0.35;
        vfx.push({ type: 'LINE', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: '#ffffff', w: 2, life: 10 });
    } else if (atk.atkType === 'SHIELD_THROW' || atk.atkType === 'BOMB') {
        vfx.push({ type: 'PROJ', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: atk.c.accent, life: 10 });
    } else {
        vfx.push({ type: 'LINE', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: atk.c.accent, w: atk.hp > 8000 ? 5 : 3, life: 11 });
    }

    if (atk.id === 'venom' || atk.stones.includes('Soul Stone')) {
        atk.curHp = Math.min(atk.maxHp, atk.curHp + dmg * 0.25);
    }

    const aoeTypes = ['SYPHON', 'SKY_LIGHTNING', 'CHAOS_HEX', 'HEAVY_CLEAVE', 'GROUND_SLAM', 'BOMB'];
    if (aoeTypes.includes(atk.atkType)) {
        const aoe = ['SYPHON', 'SKY_LIGHTNING', 'CHAOS_HEX'].includes(atk.atkType) ? 140 : 85;
        fighters.forEach(n => {
            if (n.uid !== def.uid && n.uid !== atk.uid && n.curHp > 0 && (mode === 'FFA' || n.team !== atk.team)) {
                if (Math.hypot(n.x - def.x, n.y - def.y) < aoe) {
                    const splash = dmg * 0.6;
                    n.curHp -= splash;
                    addDamageNumber(n.x, n.y - n.alt - n.h, splash, atk.c.accent);
                    if (atk.atkType === 'SYPHON') atk.curHp = Math.min(atk.maxHp, atk.curHp + splash * 0.25);
                }
            }
        });
    }
}
function drawCharacter(f) {
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const h = f.h, w = f.w;
    const headH = Math.round(h * 0.25);
    const torsoH = Math.round(h * 0.40);
    const legH = h - headH - torsoH;

    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(f.x, f.y, w * 0.65, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = (f.team === 'HERO' || f.team === 'TEAM_A') ? '#00a8ff' : '#ed1d24';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(f.x, f.y, w * 0.75, 5.5, 0, 0, Math.PI * 2); ctx.stroke();

    if (f.move === 'ACROBAT' && f.alt > 12) {
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(bx, by - h + headH); ctx.lineTo(bx + f.dir * 35, by - h - 45); ctx.stroke();
    }

    if (f.move === 'FLY' && f.alt > 5) {
        ctx.fillStyle = f.c.accent;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.moveTo(bx - w * 0.3, by); ctx.lineTo(bx + w * 0.3, by); ctx.lineTo(bx, by + 10 + Math.random() * 6);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    if (f.move === 'GLIDE') {
        ctx.fillStyle = '#576574';
        ctx.fillRect(bx - w * 0.85, by - 2, w * 1.7, 4);
    }

    if (f.c.cape) {
        const sway = Math.sin(f.phase) * 3;
        ctx.fillStyle = f.c.cape;
        ctx.beginPath();
        ctx.moveTo(bx - f.dir * (w * 0.2), by - h + headH);
        ctx.lineTo(bx - f.dir * (w * 0.75) - sway, by - 3);
        ctx.lineTo(bx + f.dir * (w * 0.2), by - 3);
        ctx.fill();
    }

    const stride = (f.move === 'GROUND' && running) ? Math.sin(f.phase) * 3 : 0;
    const legW = Math.round(w * 0.36);
    ctx.fillStyle = f.c.suit;
    ctx.fillRect(bx - w * 0.42, by - legH + stride, legW, legH - stride);
    ctx.fillRect(bx + w * 0.06, by - legH - stride, legW, legH + stride);

    ctx.fillStyle = f.c.suit;
    ctx.fillRect(bx - w * 0.5, by - legH - torsoH, w, torsoH);
    ctx.fillStyle = f.c.armor;
    ctx.fillRect(bx - w * 0.35, by - legH - torsoH + 2, w * 0.7, torsoH * 0.55);

    const headW = Math.round(w * 0.68);
    ctx.fillStyle = f.c.face;
    ctx.fillRect(bx - headW * 0.5, by - h, headW, headH);
    if (f.c.hair) {
        ctx.fillStyle = f.c.hair;
        ctx.fillRect(bx - headW * 0.52, by - h - 2, headW * 1.04, Math.round(headH * 0.38));
    }

    ctx.fillStyle = f.c.accent;
    const eyeX = f.dir === 1 ? bx + 1 : bx - headW * 0.42;
    ctx.fillRect(eyeX, by - h + Math.round(headH * 0.35), Math.round(headW * 0.35), 2.5);

    f.stones.forEach((st, idx) => {
        const ang = Date.now() / 320 + idx * (Math.PI * 2 / f.stones.length);
        ctx.fillStyle = STONES[st].color;
        ctx.beginPath();
        ctx.arc(bx + Math.cos(ang) * (w * 0.85), (by - h * 0.5) + Math.sin(ang) * 6, 3.5, 0, Math.PI * 2);
        ctx.fill();
    });

    const topY = by - h - 10;
    const barW = Math.max(36, w * 1.6);
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(bx - barW / 2 - 1, topY - 6, barW + 2, 6);
    const pct = Math.max(0, f.curHp / f.maxHp);
    ctx.fillStyle = pct > 0.45 ? '#2ecc71' : (pct > 0.2 ? '#fbc531' : '#ed1d24');
    ctx.fillRect(bx - barW / 2, topY - 5, barW * pct, 4);

    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(f.name, bx, topY - 9);
}

function loop() {
    update();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hazards.forEach(h => {
        ctx.fillStyle = h.type === 'Lava Pit' ? 'rgba(237,29,36,0.3)' : (h.type === 'Chitauri Laser' ? 'rgba(0,168,255,0.28)' : 'rgba(155,89,182,0.32)');
        ctx.beginPath(); ctx.ellipse(h.x, h.y, h.r, h.r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '700 10px "Chakra Petch"'; ctx.textAlign = 'center'; ctx.fillText(h.type.toUpperCase(), h.x, h.y + 3);
    });

    stones.forEach(s => {
        const fy = s.y + Math.sin(Date.now() / 220) * 3;
        ctx.fillStyle = s.color; ctx.shadowBlur = 12; ctx.shadowColor = s.color;
        ctx.beginPath(); ctx.arc(s.x, fy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0; ctx.fillStyle = '#fff'; ctx.font = '700 10px "Chakra Petch"'; ctx.textAlign = 'center';
        ctx.fillText(s.name.replace(' Stone', '').toUpperCase(), s.x, fy - 10);
    });

    [...fighters].sort((a, b) => a.y - b.y).forEach(drawCharacter);

    for (let i = vfx.length - 1; i >= 0; i--) {
        const v = vfx[i];
        ctx.save();
        ctx.globalAlpha = v.life / 12;
        if (v.type === 'SLASH') {
            ctx.strokeStyle = v.color; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.arc(v.x, v.y, v.r, v.dir === 1 ? -1 : 2.1, v.dir === 1 ? 1 : 4.2); ctx.stroke();
        } else if (v.type === 'RING') {
            ctx.strokeStyle = v.color; ctx.lineWidth = 3;
            const curR = v.maxR * (1 - v.life / 14);
            ctx.beginPath(); ctx.ellipse(v.x, v.y, curR, curR * 0.5, 0, 0, Math.PI * 2); ctx.stroke();
        } else if (v.type === 'BOLT') {
            ctx.strokeStyle = v.color; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(v.x1, v.y1);
            ctx.lineTo((v.x1+v.x2)/2 + 12, v.y2 * 0.45);
            ctx.lineTo((v.x1+v.x2)/2 - 12, v.y2 * 0.75);
            ctx.lineTo(v.x2, v.y2); ctx.stroke();
        } else if (v.type === 'PROJ') {
            const p = 1 - v.life / 10;
            ctx.fillStyle = v.color;
            ctx.beginPath(); ctx.arc(v.x1 + (v.x2 - v.x1) * p, v.y1 + (v.y2 - v.y1) * p, 6, 0, Math.PI * 2); ctx.fill();
        } else {
            ctx.strokeStyle = v.color; ctx.lineWidth = v.w;
            ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo(v.x2, v.y2); ctx.stroke();
        }
        ctx.restore();
        v.life--;
        if (v.life <= 0) vfx.splice(i, 1);
    }

    for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i];
        ctx.fillStyle = fl.color;
        ctx.globalAlpha = fl.life / 28;
        ctx.font = '700 12px "Chakra Petch"';
        ctx.textAlign = 'center';
        ctx.fillText(fl.text === 0 ? 'DODGE' : `-${fl.text}`, fl.x, fl.y);
        ctx.globalAlpha = 1;
        fl.y -= 0.7; fl.life--;
        if (fl.life <= 0) floaters.splice(i, 1);
    }

    requestAnimationFrame(loop);
}
loop();
