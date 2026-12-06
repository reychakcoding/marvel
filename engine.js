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

document.getElementById('toggleSidebar').onclick = () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
    setTimeout(resize, 210);
};

const rosterDiv = document.getElementById('roster');
[...new Set(CHARACTERS.map(c => c.cat))].forEach(cat => {
    const lbl = document.createElement('div');
    lbl.className = 'cat-header'; lbl.textContent = cat;
    rosterDiv.appendChild(lbl);
    const list = document.createElement('div');
    list.className = 'char-list';
    CHARACTERS.filter(c => c.cat === cat).forEach(ch => {
        const card = document.createElement('button');
        card.className = `char-card ${ch.side === 'VILLAIN' ? 'villain' : ''} ${ch.id === 'doom' ? 'selected' : ''}`;
        card.innerHTML = `<span class="c-title">${ch.name}</span><span class="c-sub">${ch.tier}</span>`;
        card.onclick = () => {
            document.querySelectorAll('.char-card').forEach(el => el.classList.remove('selected'));
            card.classList.add('selected');
            pickItem('CHAR', ch.id, ch.name);
        };
        list.appendChild(card);
    });
    rosterDiv.appendChild(list);
});

function pickItem(type, id, name = id) {
    selected = { type, id, name };
    document.getElementById('selName').textContent = name;
}

document.getElementById('gameMode').onchange = e => {
    const m = e.target.value;
    document.getElementById('customTeam').style.display = m === 'CUSTOM' ? 'inline-block' : 'none';
    document.getElementById('duelHud').style.display = m === '1V1' ? 'flex' : 'none';
    document.getElementById('sandboxHud').style.display = m === '1V1' ? 'none' : 'flex';
    document.getElementById('stageHint').textContent = m === '1V1'
        ? '1V1 DUEL MODE: Click Left Side for Player 1, Right Side for Player 2.'
        : 'SANDBOX MODE: Click anywhere on the arena to deploy units, stones, or hazards.';
};

function log(text, color = '#f8fafc') {
    const box = document.getElementById('log');
    const d = document.createElement('div');
    d.style.color = color; d.textContent = text;
    box.appendChild(d); box.scrollTop = box.scrollHeight;
    if (box.children.length > 50) box.removeChild(box.firstChild);
}

function triggerUltBanner(text) {
    const b = document.getElementById('ultBanner');
    b.textContent = text;
    b.classList.add('show');
    setTimeout(() => b.classList.remove('show'), 1800);
}
canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const mode = document.getElementById('gameMode').value;

    if (selected.type === 'CHAR') {
        const t = CHARACTERS.find(c => c.id === selected.id);
        let team = mode === 'CUSTOM' ? document.getElementById('customTeam').value : t.side;

        if (mode === '1V1') {
            const isLeft = x < canvas.width / 2;
            team = isLeft ? 'TEAM_A' : 'TEAM_B';
            fighters = fighters.filter(f => f.team !== team);
        }

        fighters.push({
            uid: Math.random(), ...t, maxHp: t.hp, curHp: t.hp, x, y,
            alt: (t.move === 'FLOAT' || t.move === 'JET' || t.move === 'GLIDE') ? 18 : 0,
            dir: x < canvas.width / 2 ? 1 : -1, phase: Math.random() * 6, lungeX: 0, lungeY: 0,
            cd: 0, jumpCd: 0, team, stones: [], ultUsed: false, ultActive: false
        });
        document.getElementById('count').textContent = fighters.length;
        updateDuelHud();
    } else if (selected.type === 'STONE') {
        stones.push({ name: selected.id, x, y, color: STONES[selected.id].color });
        log(`Dropped ${selected.id}`, '#f5b041');
    } else {
        hazards.push({ type: selected.id, x, y, r: 56, tick: 0 });
        log(`Activated ${selected.id}`, '#ff7f50');
    }
};

document.getElementById('startBtn').onclick = e => {
    running = !running;
    e.target.textContent = running ? 'PAUSE' : 'FIGHT';
    e.target.style.background = running ? '#f59e0b' : '#10b981';
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; hazards = []; vfx = []; floaters = []; running = false;
    const b = document.getElementById('startBtn');
    b.textContent = 'FIGHT'; b.style.background = '#10b981';
    document.getElementById('count').textContent = '0';
    updateDuelHud();
    log('Arena cleared.');
};

function updateDuelHud() {
    const p1 = fighters.find(f => f.team === 'TEAM_A');
    const p2 = fighters.find(f => f.team === 'TEAM_B');
    document.getElementById('p1Name').textContent = p1 ? p1.name : 'SELECT P1 (LEFT)';
    document.getElementById('p1HpText').textContent = p1 ? `${Math.max(0, Math.round(p1.curHp))} HP` : '---';
    document.getElementById('p1HpFill').style.width = p1 ? `${Math.max(0, (p1.curHp / p1.maxHp) * 100)}%` : '0%';

    document.getElementById('p2Name').textContent = p2 ? p2.name : 'SELECT P2 (RIGHT)';
    document.getElementById('p2HpText').textContent = p2 ? `${Math.max(0, Math.round(p2.curHp))} HP` : '---';
    document.getElementById('p2HpFill').style.width = p2 ? `${Math.max(0, (p2.curHp / p2.maxHp) * 100)}%` : '0%';
}

function addDamage(x, y, dmg, color = '#fff') {
    floaters.push({ x: x + (Math.random() * 14 - 7), y, text: Math.round(dmg), color, life: 26 });
}
function update() {
    if (!running) return;
    const mode = document.getElementById('gameMode').value;

    hazards.forEach(h => {
        h.tick++;
        fighters.forEach(f => {
            if (Math.hypot(f.x - h.x, f.y - h.y) < h.r) {
                if (h.type === 'Lava Pit' && f.alt < 12 && h.tick % 20 === 0) { f.curHp -= 45; addDamage(f.x, f.y - 30, 45, '#ef4444'); }
                if (h.type === 'Chitauri Laser' && h.tick % 16 === 0) { f.curHp -= 60; addDamage(f.x, f.y - 30, 60, '#38bdf8'); }
                if (h.type === 'Quantum Rift' && h.tick % 45 === 0) { f.x = Math.random() * (canvas.width - 100) + 50; f.y = Math.random() * (canvas.height - 100) + 50; }
            }
        });
    });

    fighters.forEach(f => {
        if (f.curHp <= 0) return;
        f.lungeX *= 0.75; f.lungeY *= 0.75;
        if (['wolverine', 'deadpool'].includes(f.id)) f.curHp = Math.min(f.maxHp, f.curHp + 1.5);
        if (f.stones.includes('Time Stone')) f.curHp = Math.min(f.maxHp, f.curHp + 3.0);

        if (!f.ultUsed && f.curHp < f.maxHp * 0.35) {
            f.ultUsed = true; f.ultActive = true;
            f.dmg *= 1.45; f.speed *= 1.25;
            f.curHp = Math.min(f.maxHp, f.curHp + f.maxHp * 0.18);
            triggerUltBanner(`${f.name}: ULTIMATE AWAKENED!`);
            log(`⚡ ${f.name} unleashed their ULTIMATE!`, '#f5b041');
            vfx.push({ type: 'RING', x: f.x, y: f.y, color: f.pal.e, maxR: 130, life: 18 });
        }

        for (let i = stones.length - 1; i >= 0; i--) {
            const s = stones[i];
            if (Math.hypot(f.x - s.x, f.y - s.y) < 36 && !f.stones.includes(s.name)) {
                f.stones.push(s.name);
                const cfg = STONES[s.name];
                if (cfg.hp) { f.maxHp += cfg.hp; f.curHp += cfg.hp; }
                if (cfg.dmg) f.dmg *= cfg.dmg;
                if (cfg.spd) f.speed *= cfg.spd;
                if (cfg.rng) f.range += cfg.rng;
                log(`${f.name} claimed ${s.name}!`, '#f5b041');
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
            f.x += Math.cos(a) * f.speed; f.y += Math.sin(a) * f.speed; f.phase += 0.18;
            if (['FLOAT', 'JET', 'GLIDE'].includes(f.move)) f.alt = 18 + Math.sin(f.phase * 0.5) * 3;
            else if (f.move === 'ACROBAT') {
                if (f.jumpCd > 0) f.jumpCd--;
                if (f.alt <= 0 && f.jumpCd === 0 && best > 140) { f.velZ = 6.5; f.jumpCd = 55; }
                if (f.velZ !== undefined) { f.alt += f.velZ; f.velZ -= 0.45; if (f.alt <= 0) { f.alt = 0; f.velZ = undefined; } }
            } else f.alt = 0;
        } else {
            if (f.alt > 0 && f.move === 'ACROBAT') f.alt = Math.max(0, f.alt - 4);
            if (f.cd <= 0) { executeAttack(f, target, mode); f.cd = f.stones.includes('Time Stone') ? 28 : 44; }
        }
        if (f.cd > 0) f.cd--;
    });

    if (mode === '1V1') updateDuelHud();

    for (let i = fighters.length - 1; i >= 0; i--) {
        if (fighters[i].curHp <= 0) {
            log(`${fighters[i].name} defeated!`, '#e62429');
            fighters.splice(i, 1); document.getElementById('count').textContent = fighters.length;
            if (mode === '1V1') updateDuelHud();
        }
    }
}
function executeAttack(atk, def, mode) {
    if (['spidey_mcu', 'spidey_raimi', 'spidey_tasm', 'daredevil', 'widow'].includes(def.id) && Math.random() < 0.22) {
        addDamage(def.x, def.y - 35, 0, '#94a3b8'); return;
    }
    let raw = atk.dmg * (0.9 + Math.random() * 0.2);
    if (atk.id === 'hulk') raw *= (1 + (1 - atk.curHp / atk.maxHp) * 0.9);
    if (atk.id === 'magneto' && ['ironman', 'ultron', 'cap', 'wolverine', 'doom', 'colossus'].includes(def.id)) raw *= 1.45;
    const arm = (atk.atk === 'HEX' || atk.stones.includes('Reality Stone')) ? def.armor * 0.2 : def.armor;
    const dmg = Math.max(12, raw * (1 - arm));
    def.curHp -= dmg;
    addDamage(def.x, def.y - def.alt - 35, dmg, atk.pal.e);

    const ay = atk.y - atk.alt - 20, dy = def.y - def.alt - 20;
    if (['SLASH', 'CLEAVE'].includes(atk.atk)) {
        atk.lungeX = atk.dir * 14;
        vfx.push({ type: 'SLASH', x: def.x, y: dy, dir: atk.dir, color: atk.pal.e, r: atk.atk === 'CLEAVE' ? 34 : 20, life: 10 });
    } else if (atk.atk === 'SLAM') {
        atk.lungeX = atk.dir * 10;
        vfx.push({ type: 'RING', x: def.x, y: def.y, color: atk.pal.e, maxR: 75, life: 14 });
    } else if (atk.atk === 'LIGHTNING') {
        vfx.push({ type: 'BOLT', x1: def.x + (Math.random()*26-13), y1: 0, x2: def.x, y2: def.y - def.alt, color: atk.pal.e, life: 12 });
    } else if (atk.atk === 'WEB') {
        atk.lungeX = (def.x - atk.x) * 0.35; atk.lungeY = (def.y - atk.y) * 0.35;
        vfx.push({ type: 'LINE', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: '#ffffff', w: 2, life: 10 });
    } else if (atk.atk === 'SHIELD' || atk.atk === 'BOMB') {
        vfx.push({ type: 'PROJ', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: atk.pal.e, life: 10 });
    } else {
        vfx.push({ type: 'LINE', x1: atk.x, y1: ay, x2: def.x, y2: dy, color: atk.pal.e, w: atk.hp > 8000 ? 5 : 3, life: 11 });
    }

    if (atk.id === 'venom' || atk.stones.includes('Soul Stone')) atk.curHp = Math.min(atk.maxHp, atk.curHp + dmg * 0.25);
    const aoeTypes = ['SYPHON', 'LIGHTNING', 'HEX', 'CLEAVE', 'SLAM', 'BOMB'];
    if (aoeTypes.includes(atk.atk)) {
        const aoe = ['SYPHON', 'LIGHTNING', 'HEX'].includes(atk.atk) ? 140 : 85;
        fighters.forEach(n => {
            if (n.uid !== def.uid && n.uid !== atk.uid && n.curHp > 0 && (mode === 'FFA' || n.team !== atk.team) && Math.hypot(n.x - def.x, n.y - def.y) < aoe) {
                const splash = dmg * 0.6; n.curHp -= splash;
                addDamage(n.x, n.y - n.alt - 35, splash, atk.pal.e);
                if (atk.atk === 'SYPHON') atk.curHp = Math.min(atk.maxHp, atk.curHp + splash * 0.25);
            }
        });
    }
}

function loop() {
    update();
    const stageId = document.getElementById('stageSelect').value;
    drawStageBackdrop(ctx, canvas.width, canvas.height, stageId);

    const is1v1 = document.getElementById('gameMode').value === '1V1';
    if (is1v1) {
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(canvas.width / 2, 70); ctx.lineTo(canvas.width / 2, canvas.height - 40); ctx.stroke();
        ctx.setLineDash([]);
    }

    hazards.forEach(h => {
        ctx.fillStyle = h.type === 'Lava Pit' ? 'rgba(230,36,41,0.32)' : (h.type === 'Chitauri Laser' ? 'rgba(0,168,255,0.28)' : 'rgba(155,89,182,0.32)');
        ctx.beginPath(); ctx.ellipse(h.x, h.y, h.r, h.r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = '700 9px "Montserrat"'; ctx.textAlign = 'center'; ctx.fillText(h.type.toUpperCase(), h.x, h.y + 3);
    });
    stones.forEach(s => {
        const fy = s.y + Math.sin(Date.now() / 220) * 3;
        ctx.fillStyle = s.color; ctx.fillRect(s.x - 5, fy - 5, 10, 10);
        ctx.fillStyle = '#fff'; ctx.font = '700 9px "Montserrat"'; ctx.textAlign = 'center'; ctx.fillText(s.name.replace(' Stone', '').toUpperCase(), s.x, fy - 9);
    });

    [...fighters].sort((a, b) => a.y - b.y).forEach(f => drawPixelSprite(ctx, f, running, is1v1));

    for (let i = vfx.length - 1; i >= 0; i--) {
        const v = vfx[i]; ctx.save(); ctx.globalAlpha = v.life / 12;
        if (v.type === 'SLASH') { ctx.strokeStyle = v.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.x, v.y, v.r, v.dir === 1 ? -1 : 2.1, v.dir === 1 ? 1 : 4.2); ctx.stroke(); }
        else if (v.type === 'RING') { ctx.strokeStyle = v.color; ctx.lineWidth = 3; const curR = v.maxR * (1 - v.life / 14); ctx.beginPath(); ctx.ellipse(v.x, v.y, curR, curR * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); }
        else if (v.type === 'BOLT') { ctx.strokeStyle = v.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo((v.x1+v.x2)/2 + 12, v.y2 * 0.45); ctx.lineTo((v.x1+v.x2)/2 - 12, v.y2 * 0.75); ctx.lineTo(v.x2, v.y2); ctx.stroke(); }
        else if (v.type === 'PROJ') { const p = 1 - v.life / 10; ctx.fillStyle = v.color; ctx.beginPath(); ctx.arc(v.x1 + (v.x2 - v.x1) * p, v.y1 + (v.y2 - v.y1) * p, 5, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.strokeStyle = v.color; ctx.lineWidth = v.w; ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo(v.x2, v.y2); ctx.stroke(); }
        ctx.restore(); v.life--; if (v.life <= 0) vfx.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i]; ctx.fillStyle = fl.color; ctx.globalAlpha = fl.life / 26; ctx.font = '800 12px "Montserrat"'; ctx.textAlign = 'center';
        ctx.fillText(fl.text === 0 ? 'DODGE' : `-${fl.text}`, fl.x, fl.y); ctx.globalAlpha = 1; fl.y -= 0.7; fl.life--; if (fl.life <= 0) floaters.splice(i, 1);
    }
    requestAnimationFrame(loop);
}
loop();
