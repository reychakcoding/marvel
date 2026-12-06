function update() {
    if (!running) return;
    const mode = document.getElementById('gameMode').value;

    hazards.forEach(h => {
        h.tick++;
        fighters.forEach(f => {
            if (Math.hypot(f.x - h.x, f.y - h.y) < h.r) {
                if (h.type === 'Lava Pit' && f.alt < 12 && h.tick % 20 === 0) f.curHp -= 40;
                if (h.type === 'Chitauri Laser' && h.tick % 15 === 0) f.curHp -= 55;
                if (h.type === 'Quantum Rift' && h.tick % 45 === 0) {
                    f.x = Math.random() * (canvas.width - 80) + 40;
                    f.y = Math.random() * (canvas.height - 80) + 40;
                }
            }
        });
    });

    fighters.forEach(f => {
        if (f.curHp <= 0) return;
        if (f.atkAnim > 0) f.atkAnim--;
        if (f.ability === 'REGEN') f.curHp = Math.min(f.maxHp, f.curHp + 1.2);
        if (f.stones.includes('Time Stone')) f.curHp = Math.min(f.maxHp, f.curHp + 2.5);

        for (let i = stones.length - 1; i >= 0; i--) {
            const s = stones[i];
            if (Math.hypot(f.x - s.x, f.y - s.y) < 32 && !f.stones.includes(s.name)) {
                f.stones.push(s.name);
                const cfg = STONES[s.name];
                if (cfg.hp) { f.maxHp += cfg.hp; f.curHp += cfg.hp; }
                if (cfg.dmg) f.dmg *= cfg.dmg;
                if (cfg.spd) f.speed *= cfg.spd;
                if (cfg.rng) f.range += cfg.rng;
                log(`${f.name} claimed ${s.name}!`, '#eccc68');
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
            f.phase += 0.22;
            if (f.move === 'FLY' || f.move === 'GLIDE') f.alt = 28 + Math.sin(f.phase * 0.6) * 6;
            else if (f.move === 'SWING') f.alt = Math.abs(Math.sin(f.phase * 0.7)) * 34;
            else f.alt = Math.abs(Math.sin(f.phase)) * 3;
        } else {
            if (f.move === 'SWING') f.alt = Math.max(0, f.alt - 3);
            if (f.cd <= 0) {
                attack(f, target, mode);
                f.atkAnim = 10;
                f.cd = f.stones.includes('Time Stone') ? 26 : 40;
            }
        }
        if (f.cd > 0) f.cd--;
    });

    for (let i = fighters.length - 1; i >= 0; i--) {
        if (fighters[i].curHp <= 0) {
            log(`💀 ${fighters[i].name} defeated!`, '#ff4757');
            fighters.splice(i, 1);
            document.getElementById('count').textContent = fighters.length;
        }
    }
}

function attack(atk, def, mode) {
    if (def.ability === 'DODGE' && Math.random() < 0.22) return;
    let raw = atk.dmg * (0.9 + Math.random() * 0.2);
    if (atk.ability === 'RAGE') raw *= (1 + (1 - atk.curHp / atk.maxHp));
    if (atk.ability === 'METAL' && ['ironman', 'ultron', 'cap', 'wolverine', 'doom'].includes(def.id)) raw *= 1.4;

    const arm = (atk.ability === 'CHAOS_WARP' || atk.stones.includes('Reality Stone')) ? def.armor * 0.2 : def.armor;
    const dmg = Math.max(12, raw * (1 - arm));
    def.curHp -= dmg;

    const ay = atk.y - atk.alt - 20 * atk.scale;
    const dy = def.y - def.alt - 20 * def.scale;
    beams.push({ x1: atk.x, y1: ay, x2: def.x, y2: dy, color: atk.c.glow, w: atk.hp > 8000 ? 5 : 3, life: 12 });

    if (atk.ability === 'LEECH' || atk.stones.includes('Soul Stone')) {
        atk.curHp = Math.min(atk.maxHp, atk.curHp + dmg * 0.25);
    }

    if (['DOOM_SYPHON', 'ODINFORCE', 'CHAOS_WARP', 'TITAN_CLEAVE', 'LIGHTNING'].includes(atk.ability)) {
        const aoeRad = ['DOOM_SYPHON', 'ODINFORCE'].includes(atk.ability) ? 145 : 100;
        fighters.forEach(n => {
            if (n.uid !== def.uid && n.uid !== atk.uid && n.curHp > 0) {
                if (mode === 'FFA' || n.team !== atk.team) {
                    if (Math.hypot(n.x - def.x, n.y - def.y) < aoeRad) {
                        const splash = dmg * 0.65;
                        n.curHp -= splash;
                        beams.push({ x1: def.x, y1: dy, x2: n.x, y2: n.y - n.alt - 20, color: atk.c.glow, w: 2.5, life: 10 });
                        if (atk.ability === 'DOOM_SYPHON') atk.curHp = Math.min(atk.maxHp, atk.curHp + splash * 0.25);
                    }
                }
            }
        });
    }
}

function drawPixelChar(f) {
    const sx = 3 * f.bulk, sy = 3 * f.scale;
    const bx = Math.round(f.x), by = Math.round(f.y - f.alt);

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath(); ctx.ellipse(bx, f.y, 4 * sx, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = (f.team === 'HERO' || f.team === 'TEAM_A') ? '#00a8ff' : '#e62429';
    ctx.beginPath(); ctx.ellipse(bx, f.y, 4.5 * sx, 4, 0, 0, Math.PI * 2); ctx.stroke();

    if (f.move === 'SWING' && f.alt > 6) {
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath(); ctx.moveTo(bx + f.dir * 5, by - 11 * sy); ctx.lineTo(bx + f.dir * 25, by - 60); ctx.stroke();
    }
    if (f.move === 'FLY' && f.alt > 5) {
        ctx.fillStyle = f.c.glow;
        ctx.fillRect(bx - 2 * sx, by, 4 * sx, 5 + Math.random() * 5);
    }
    if (f.move === 'GLIDE') {
        ctx.fillStyle = '#576574'; ctx.fillRect(bx - 7 * sx, by - sy, 14 * sx, 2 * sy);
    }

    if (f.c.cape) {
        ctx.fillStyle = f.c.cape;
        ctx.fillRect(bx - (f.dir === 1 ? 4.5 * sx : 1.5 * sx), by - 11 * sy, 6 * sx, 9.5 * sy);
    }

    const stride = (f.move === 'GROUND' && running) ? Math.sin(f.phase) * 2.5 : 0;
    ctx.fillStyle = f.c.legs;
    ctx.fillRect(bx - 3 * sx, by - 5 * sy + stride, 2.4 * sx, 5 * sy - stride);
    ctx.fillRect(bx + 0.6 * sx, by - 5 * sy - stride, 2.4 * sx, 5 * sy + stride);
    ctx.fillStyle = f.c.torso;
    ctx.fillRect(bx - 3.5 * sx, by - 11 * sy, 7 * sx, 6 * sy);

    ctx.fillStyle = f.c.helm || f.c.skin;
    ctx.fillRect(bx - 2.5 * sx, by - 15.5 * sy, 5 * sx, 4.5 * sy);
    if (f.c.hair) { ctx.fillStyle = f.c.hair; ctx.fillRect(bx - 2.6 * sx, by - 16.5 * sy, 5.2 * sx, 2 * sy); }
    ctx.fillStyle = f.c.glow;
    ctx.fillRect(f.dir === 1 ? bx + 0.5 * sx : bx - 2.2 * sx, by - 14.2 * sy, 1.8 * sx, 1.1 * sy);

    const hx = bx + f.dir * 4 * sx + (f.atkAnim > 0 ? f.dir * 4 * sx : 0);
    const hy = by - 8 * sy;
    if (f.c.wpn === 'MAGIC') {
        ctx.fillStyle = f.c.glow; ctx.beginPath(); ctx.arc(hx, hy, 2.8 * sy, 0, Math.PI * 2); ctx.fill();
    } else if (f.c.wpn === 'SHIELD') {
        ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(hx, hy, 3.5 * sy, 0, Math.PI * 2); ctx.fill();
    } else if (f.c.wpn !== 'NONE' && f.c.wpn !== 'FISTS') {
        ctx.fillStyle = '#bdc3c7'; ctx.fillRect(hx, hy - 5 * sy, 1.4 * sx, 7 * sy);
    }

    f.stones.forEach((st, idx) => {
        const ang = Date.now() / 300 + idx * (Math.PI * 2 / f.stones.length);
        ctx.fillStyle = STONES[st].color;
        ctx.fillRect(bx + Math.cos(ang) * 8 * sx - 2, (by - 8 * sy) + Math.sin(ang) * 4 * sy - 2, 4, 4);
    });

    const top = by - 17 * sy, bw = Math.max(32, 12 * sx);
    ctx.fillStyle = '#000'; ctx.fillRect(bx - bw / 2, top - 8, bw, 5);
    ctx.fillStyle = f.curHp / f.maxHp > 0.4 ? '#2ecc71' : '#e74c3c';
    ctx.fillRect(bx - bw / 2, top - 8, bw * Math.max(0, f.curHp / f.maxHp), 5);
    ctx.fillStyle = '#fff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(f.name, bx, top - 11);
}

function loop() {
    update();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hazards.forEach(h => {
        ctx.fillStyle = h.type === 'Lava Pit' ? 'rgba(231,76,60,0.35)' : 'rgba(0,168,255,0.3)';
        ctx.beginPath(); ctx.ellipse(h.x, h.y, h.r, h.r * 0.65, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(h.type, h.x, h.y);
    });

    stones.forEach(s => {
        ctx.fillStyle = s.color; ctx.fillRect(s.x - 5, s.y - 5, 10, 10);
        ctx.fillStyle = '#fff'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(s.name.replace(' Stone', ''), s.x, s.y - 9);
    });

    [...fighters].sort((a, b) => a.y - b.y).forEach(drawPixelChar);

    for (let i = beams.length - 1; i >= 0; i--) {
        const b = beams[i];
        ctx.strokeStyle = b.color; ctx.lineWidth = b.w; ctx.globalAlpha = b.life / 12;
        ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
        ctx.globalAlpha = 1; b.life--;
        if (b.life <= 0) beams.splice(i, 1);
    }
    requestAnimationFrame(loop);
}
loop();
