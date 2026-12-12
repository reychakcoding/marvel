const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fighters = [], stones = [], vfx = [], floaters = [];
let running = false;
let selected = { type: 'CHAR', id: 'doom', name: 'Doctor Doom' };
let selectedCharacterId = 'doom';
let stageClock = 0, stagePickup = null, stagePickupCooldown = 150;
const STAGE_RULES = {
    TOWER: { title: 'Moving platforms', detail: 'Platforms lift fighters as they cross the arena. Energy caches grant a temporary boost.' },
    TITAN: { title: 'Low gravity', detail: 'Timed pulses launch fighters farther through the air. Energy caches grant a temporary boost.' },
    SOKOVIA: { title: 'Rubble cover', detail: 'Fighters near rubble take less damage. Energy caches grant a temporary boost.' },
    HELICARRIER: { title: 'Vent gusts', detail: 'Deck vents push fighters sideways in bursts. Energy caches grant a temporary boost.' }
};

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
if (window.matchMedia('(max-width: 580px)').matches) {
    document.getElementById('sidebar').classList.add('collapsed');
}

const rosterDiv = document.getElementById('roster');
function getPowerTier(character) {
    const tier = POWER_TIERS.find(candidate => candidate.ids.includes(character.id));
    if (!tier) throw new Error(`Missing power tier for ${character.id}.`);
    return tier;
}

POWER_TIERS.forEach(tier => {
    const lbl = document.createElement('div');
    lbl.className = 'cat-header'; lbl.textContent = tier.label;
    rosterDiv.appendChild(lbl);
    const list = document.createElement('div');
    list.className = 'char-list';
    CHARACTERS.filter(ch => tier.ids.includes(ch.id)).forEach(ch => {
        const card = document.createElement('button');
        card.className = `char-card ${ch.side === 'VILLAIN' ? 'villain' : ''} ${ch.id === selectedCharacterId ? 'selected' : ''}`;
        const sideLabel = ch.side === 'VILLAIN' ? 'Villain' : 'Hero';
        card.innerHTML = `<span class="c-copy"><span class="c-title">${ch.name}</span><span class="c-sub">${ch.tier}</span></span><span class="c-side">${sideLabel}</span>`;
        card.onclick = () => {
            document.querySelectorAll('.char-card').forEach(el => el.classList.remove('selected'));
            card.classList.add('selected');
            pickItem('CHAR', ch.id, ch.name);
            if (window.matchMedia('(max-width: 580px)').matches) {
                document.getElementById('sidebar').classList.add('collapsed');
                setTimeout(resize, 210);
            }
        };
        list.appendChild(card);
    });
    rosterDiv.appendChild(list);
});

function pickItem(type, id, name = id) {
    selected = { type, id, name };
    if (type === 'CHAR') {
        selectedCharacterId = id;
        updateProfile(CHARACTERS.find(c => c.id === id));
        document.querySelectorAll('.char-card').forEach(card => {
            card.classList.toggle('selected', card.querySelector('.c-title').textContent === name);
        });
    } else if (type === 'STONE') {
        document.getElementById('selName').textContent = name;
    }
}

function updateProfile(character) {
    if (!character) return;
    document.getElementById('profileName').textContent = character.name;
    document.getElementById('profileTier').textContent = `Tier ${getPowerTier(character).rank} · ${character.tier}`;
    document.getElementById('profilePower').textContent = character.special.name;
    document.getElementById('profileDescription').textContent = character.special.description;
    document.getElementById('statHpValue').textContent = character.hp.toLocaleString();
    document.getElementById('statDamageValue').textContent = character.dmg.toLocaleString();
    document.getElementById('statSpeedValue').textContent = character.speed.toFixed(1);
    document.getElementById('statArmorValue').textContent = `${Math.round(character.armor * 100)}%`;
    document.getElementById('statRangeValue').textContent = character.range;
    document.getElementById('statHp').style.width = `${Math.max(8, Math.min(100, character.hp / 55))}%`;
    document.getElementById('statDamage').style.width = `${Math.max(8, Math.min(100, character.dmg / 2.8))}%`;
    document.getElementById('statSpeed').style.width = `${Math.max(8, Math.min(100, character.speed * 24))}%`;
    document.getElementById('selName').textContent = character.name;
}

function updateStagePanel() {
    const stage = document.getElementById('stageSelect').value;
    const rule = STAGE_RULES[stage];
    document.getElementById('stageEffectName').textContent = rule.title;
    document.getElementById('stageEffectDescription').textContent = rule.detail;
    document.getElementById('arenaStage').textContent = document.getElementById('stageSelect').selectedOptions[0].text;
}

updateProfile(CHARACTERS.find(c => c.id === selectedCharacterId));
updateStagePanel();

document.getElementById('gameMode').onchange = e => {
    const m = e.target.value;
    document.getElementById('customTeam').style.display = m === 'CUSTOM' ? 'inline-block' : 'none';
    document.getElementById('duelHud').style.display = m === '1V1' ? 'flex' : 'none';
    document.getElementById('sandboxHud').style.display = m === '1V1' ? 'none' : 'flex';
    document.getElementById('arenaMode').textContent = e.target.options[e.target.selectedIndex].text;
    document.getElementById('stageHint').textContent = m === '1V1'
        ? 'Place one fighter on each side, then start the match.'
        : 'Choose a fighter and click the arena to place them.';
};
document.getElementById('stageSelect').onchange = e => {
    stageClock = 0;
    stagePickup = null;
    stagePickupCooldown = 150;
    updateStagePanel();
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
            alt: 0, velZ: 0, canFly: ['FLOAT', 'JET', 'GLIDE'].includes(t.move),
            dir: x < canvas.width / 2 ? 1 : -1, phase: Math.random() * 6, lungeX: 0, lungeY: 0,
            cd: 0, specialCd: 85 + Math.random() * 50, dodgeCd: 0, dodgeTimer: 0,
            strafeDir: Math.random() < 0.5 ? -1 : 1, evade: Math.min(0.24, 0.04 + Math.max(0, t.speed - 2) * 0.045 + (t.move === 'ACROBAT' ? 0.08 : 0)),
            stunTimer: 0, shieldTimer: 0, stageBoostTimer: 0, jumpCd: 0, team, stones: [], ultUsed: false, ultActive: false
        });
        document.getElementById('count').textContent = fighters.length;
        updateDuelHud();
    } else if (selected.type === 'STONE') {
        stones.push({ name: selected.id, x, y, color: STONES[selected.id].color });
        log(`Placed ${selected.name}.`, '#f5b041');
    }
};

document.getElementById('startBtn').onclick = e => {
    if (!running && fighters.length < 2) {
        log('Place two fighters before starting the match.', '#f0ad43');
        return;
    }
    running = !running;
    e.target.textContent = running ? 'Pause' : 'Resume';
    e.target.style.background = running ? '#d49131' : '#bb3039';
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; vfx = []; floaters = []; stagePickup = null; stagePickupCooldown = 150; stageClock = 0; running = false;
    const b = document.getElementById('startBtn');
    b.textContent = 'Start'; b.style.background = '#bb3039';
    document.getElementById('count').textContent = '0';
    updateDuelHud();
    log('Arena reset.');
};

function updateDuelHud() {
    const p1 = fighters.find(f => f.team === 'TEAM_A');
    const p2 = fighters.find(f => f.team === 'TEAM_B');
    document.getElementById('p1Name').textContent = p1 ? p1.name : 'Player 1 · Left';
    document.getElementById('p1HpText').textContent = p1 ? `${Math.max(0, Math.round(p1.curHp))} HP` : '-';
    document.getElementById('p1HpFill').style.width = p1 ? `${Math.max(0, (p1.curHp / p1.maxHp) * 100)}%` : '0%';
    document.getElementById('p1Power').textContent = p1 ? p1.special.name : '-';

    document.getElementById('p2Name').textContent = p2 ? p2.name : 'Player 2 · Right';
    document.getElementById('p2HpText').textContent = p2 ? `${Math.max(0, Math.round(p2.curHp))} HP` : '-';
    document.getElementById('p2HpFill').style.width = p2 ? `${Math.max(0, (p2.curHp / p2.maxHp) * 100)}%` : '0%';
    document.getElementById('p2Power').textContent = p2 ? p2.special.name : '-';
}

function addDamage(x, y, dmg, color = '#fff') {
    floaters.push({ x: x + (Math.random() * 14 - 7), y, text: Math.round(dmg), color, life: 26 });
}

function tickStage(stageId) {
    stageClock++;
    if (stageId === 'TITAN' && stageClock > 15 && stageClock % 420 === 0) {
        vfx.push({ type: 'RING', x: canvas.width / 2, y: canvas.height * 0.68, color: '#f0ad43', maxR: canvas.width * 0.34, life: 18 });
    }

    if (!stagePickup) {
        if (stagePickupCooldown > 0) stagePickupCooldown--;
        else {
            const cycle = Math.floor(stageClock / 500);
            stagePickup = {
                x: canvas.width * (cycle % 2 === 0 ? 0.32 : 0.68),
                y: canvas.height * 0.69,
                originX: canvas.width * (cycle % 2 === 0 ? 0.32 : 0.68),
                phase: Math.random() * Math.PI * 2
            };
            log('An energy cache appeared.', '#f0ad43');
        }
    } else {
        const drift = stageId === 'TITAN' || stageId === 'HELICARRIER' ? 44 : 14;
        stagePickup.x = Math.max(50, Math.min(canvas.width - 50, stagePickup.originX + Math.sin(stageClock / 42 + stagePickup.phase) * drift));
        stagePickup.y = canvas.height * 0.69 + Math.sin(stageClock / 24) * 8;
    }
}

function applyStageDynamics(f, stageId) {
    f.covered = false;
    if (stageId === 'TOWER') {
        const liftX = canvas.width / 2 + Math.sin(stageClock / 95) * canvas.width * 0.15;
        const onLift = Math.abs(f.x - (liftX - canvas.width * 0.18)) < 48 ||
            Math.abs(f.x - (liftX + canvas.width * 0.18)) < 48;
        if (onLift && f.y > canvas.height * 0.52) {
            f.y = Math.max(canvas.height * 0.48, f.y - 1.4);
            f.alt = Math.max(f.alt, 12);
        }
    } else if (stageId === 'TITAN') {
        const pulse = Math.floor(stageClock / 420);
        if (stageClock > 15 && stageClock % 420 < 15 && f.lastGravityPulse !== pulse) {
            const dx = f.x - canvas.width / 2, dy = f.y - canvas.height * 0.68;
            const distance = Math.hypot(dx, dy) || 1;
            f.x += dx / distance * 25;
            f.y += dy / distance * 14;
            f.velZ = Math.max(f.velZ || 0, 5.2);
            f.lastGravityPulse = pulse;
        }
    } else if (stageId === 'SOKOVIA') {
        const coverY = canvas.height * 0.73;
        f.covered = f.y > canvas.height * 0.58 &&
            (Math.hypot(f.x - canvas.width * 0.29, f.y - coverY) < 66 ||
             Math.hypot(f.x - canvas.width * 0.71, f.y - coverY) < 66);
    } else if (stageId === 'HELICARRIER') {
        const gustPhase = stageClock % 540;
        if (gustPhase > 430 && f.y > canvas.height * 0.52) {
            f.x += (Math.floor(stageClock / 540) % 2 === 0 ? 1 : -1) * 2.5;
        }
    }
}

function applyGravity(f, stageId) {
    const gravity = stageId === 'TITAN' ? 0.18 : 0.42;
    const velocity = f.velZ || 0;
    if (f.canFly) {
        const hoverHeight = f.move === 'JET' ? 44 : (f.move === 'GLIDE' ? 30 : 36);
        const lift = gravity * (f.move === 'JET' ? 1.1 : (f.move === 'GLIDE' ? 0.65 : 1));
        f.velZ = velocity + lift - gravity + (hoverHeight - f.alt) * 0.045 - velocity * 0.2;
    } else {
        f.velZ = velocity - gravity;
    }
    f.alt = Math.max(0, f.alt + f.velZ);
    if (f.alt === 0 && f.velZ < 0) f.velZ = 0;
}

function stageDefenseFactor(defender) {
    if (document.getElementById('stageSelect').value !== 'SOKOVIA') return 1;
    const coverY = canvas.height * 0.73;
    const inCover = defender.y > canvas.height * 0.58 &&
        (Math.hypot(defender.x - canvas.width * 0.29, defender.y - coverY) < 66 ||
         Math.hypot(defender.x - canvas.width * 0.71, defender.y - coverY) < 66);
    return inCover ? 0.72 : 1;
}

function update() {
    if (!running) return;
    const mode = document.getElementById('gameMode').value;
    const stageId = document.getElementById('stageSelect').value;
    tickStage(stageId);

    fighters.forEach(f => {
        if (f.curHp <= 0) return;
        f.lungeX *= 0.75; f.lungeY *= 0.75;
        if (f.cd > 0) f.cd--;
        if (f.specialCd > 0) f.specialCd--;
        if (f.dodgeCd > 0) f.dodgeCd--;
        if (f.dodgeTimer > 0) f.dodgeTimer--;
        if (f.stunTimer > 0) f.stunTimer--;
        if (f.shieldTimer > 0) f.shieldTimer--;
        if (f.slowTimer > 0) f.slowTimer--;
        if (f.stageBoostTimer > 0) f.stageBoostTimer--;
        applyGravity(f, stageId);
        if (['wolverine', 'deadpool'].includes(f.id)) f.curHp = Math.min(f.maxHp, f.curHp + 1.5);
        if (f.stones.includes('Time Stone')) f.curHp = Math.min(f.maxHp, f.curHp + 3.0);

        if (!f.ultUsed && f.curHp < f.maxHp * 0.35) {
            f.ultUsed = true; f.ultActive = true;
            f.dmg *= 1.45; f.speed *= 1.25;
            f.curHp = Math.min(f.maxHp, f.curHp + f.maxHp * 0.18);
            triggerUltBanner(`${f.name} — Ultimate`);
            log(`${f.name} used Ultimate.`, '#f5b041');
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
                log(`${f.name} picked up the ${s.name}.`, '#f5b041');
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
        if (stagePickup && Math.hypot(f.x - stagePickup.x, f.y - stagePickup.y) < 38) {
            stagePickup = null;
            stagePickupCooldown = 420;
            f.stageBoostTimer = 300;
            f.curHp = Math.min(f.maxHp, f.curHp + f.maxHp * 0.1);
            log(`${f.name} collected the energy cache.`, '#f0ad43');
            vfx.push({ type: 'RING', x: f.x, y: f.y, color: '#f0ad43', maxR: 80, life: 18 });
        }

        const enemyDistance = best;
        const pickupDistance = stagePickup ? Math.hypot(f.x - stagePickup.x, f.y - stagePickup.y) : Infinity;
        const chasingPickup = stagePickup && pickupDistance + 64 < enemyDistance;
        const moveTarget = chasingPickup ? stagePickup : target;
        const dx = moveTarget.x - f.x, dy = moveTarget.y - f.y;
        const angle = Math.atan2(dy, dx);
        const preferredRange = Math.max(34, f.range * (f.range > 150 ? 0.84 : 0.7));

        if (f.stunTimer > 0) {
            return;
        }

        if (f.dodgeTimer > 0) {
            const dodgeAngle = f.dodgeAngle + f.strafeDir * Math.PI / 2;
            const dodgeSpeed = f.speed * 1.8 * (f.dodgeTimer / 11);
            f.x += Math.cos(dodgeAngle) * dodgeSpeed;
            f.y += Math.sin(dodgeAngle) * dodgeSpeed;
        } else {
            let radial = 0;
            if (chasingPickup) radial = pickupDistance > 38 ? 1 : 0;
            else if (best > preferredRange + 12) radial = 1;
            else if (best < preferredRange - 14) radial = -0.72;
            const strafe = chasingPickup ? 0.08 : (best < f.range * 1.3 ? 0.58 : 0.24);
            let moveX = Math.cos(angle) * radial - Math.sin(angle) * f.strafeDir * strafe;
            let moveY = Math.sin(angle) * radial + Math.cos(angle) * f.strafeDir * strafe;
            const magnitude = Math.hypot(moveX, moveY) || 1;
            const movement = f.speed * (f.slowTimer > 0 ? 0.52 : 1) * (f.stageBoostTimer > 0 ? 1.18 : 1);
            f.x += moveX / magnitude * movement;
            f.y += moveY / magnitude * movement;
            f.phase += 0.16;
            if (Math.random() < 0.012) f.strafeDir *= -1;
        }

        f.x = Math.max(28, Math.min(canvas.width - 28, f.x));
        f.y = Math.max(canvas.height * 0.26, Math.min(canvas.height - 32, f.y));
        if (f.move === 'ACROBAT') {
            if (f.jumpCd > 0) f.jumpCd--;
            if (f.alt <= 0 && f.jumpCd === 0 && best > 140) { f.velZ = stageId === 'TITAN' ? 8.5 : 6.5; f.jumpCd = stageId === 'TITAN' ? 38 : 55; }
        }

        applyStageDynamics(f, stageId);
        f.x = Math.max(28, Math.min(canvas.width - 28, f.x));
        f.y = Math.max(canvas.height * 0.26, Math.min(canvas.height - 32, f.y));
        if (best <= Math.max(f.range + 28, f.special.radius) && f.specialCd <= 0) {
            executeSpecial(f, target, mode);
            f.specialCd = 245 + Math.random() * 45;
        }
        if (best <= f.range && f.cd <= 0) {
            executeAttack(f, target, mode);
            f.cd = f.stones.includes('Time Stone') ? 28 : 44;
        }
    });

    if (mode === '1V1') updateDuelHud();

    for (let i = fighters.length - 1; i >= 0; i--) {
        if (fighters[i].curHp <= 0) {
            log(`${fighters[i].name} was defeated.`, '#e62429');
            fighters.splice(i, 1); document.getElementById('count').textContent = fighters.length;
            if (mode === '1V1') updateDuelHud();
        }
    }
    if (mode === '1V1' && fighters.length < 2) {
        running = false;
        const start = document.getElementById('startBtn');
        start.textContent = 'Start';
        start.style.background = '#bb3039';
    }
}

function tryDodge(defender, attacker) {
    if (defender.dodgeCd > 0 || Math.random() >= defender.evade) return false;
    defender.dodgeCd = 28;
    defender.dodgeTimer = 11;
    defender.dodgeAngle = Math.atan2(defender.y - attacker.y, defender.x - attacker.x);
    defender.strafeDir = Math.random() < 0.5 ? -1 : 1;
    addDamage(defender.x, defender.y - defender.alt - 34, 0, '#9bdcff');
    return true;
}

function executeSpecial(attacker, target, mode) {
    const special = attacker.special;
    const enemies = fighters.filter(f =>
        f.uid !== attacker.uid && f.curHp > 0 &&
        (mode === 'FFA' || f.team !== attacker.team)
    );
    const splashKinds = ['nova', 'volley', 'siphon'];
    const victims = enemies.filter(f =>
        f.uid === target.uid ||
        (splashKinds.includes(special.kind) && Math.hypot(f.x - target.x, f.y - target.y) <= special.radius)
    ).filter(f => Math.abs(f.alt - attacker.alt) <= (special.kind === 'beam' || special.kind === 'volley' ? 100 : 68));

    if (special.kind === 'dash') {
        const distance = Math.hypot(target.x - attacker.x, target.y - attacker.y) || 1;
        const travel = Math.min(64, Math.max(0, distance - 34));
        attacker.x += (target.x - attacker.x) / distance * travel;
        attacker.y += (target.y - attacker.y) / distance * travel;
        attacker.lungeX = attacker.dir * 15;
    } else if (special.kind === 'guard') {
        attacker.shieldTimer = 90;
        attacker.curHp = Math.min(attacker.maxHp, attacker.curHp + attacker.maxHp * 0.08);
    }

    let totalDamage = 0;
    victims.forEach(victim => {
        if (victim.uid === target.uid && tryDodge(victim, attacker)) return;
        const raw = attacker.dmg * (attacker.stageBoostTimer > 0 ? 1.2 : 1) * special.power * (0.92 + Math.random() * 0.16);
        const armor = attacker.atk === 'HEX' || attacker.stones.includes('Reality Stone') ? victim.armor * 0.2 : victim.armor;
        const damage = Math.max(10, raw * (1 - armor)) * (victim.shieldTimer > 0 ? 0.58 : 1) * stageDefenseFactor(victim);
        victim.curHp -= damage;
        totalDamage += damage;
        addDamage(victim.x, victim.y - victim.alt - 38, damage, attacker.pal.e);
        if (special.kind === 'snare') {
            victim.stunTimer = 26;
            victim.slowTimer = 55;
        }
    });

    if (special.kind === 'siphon') attacker.curHp = Math.min(attacker.maxHp, attacker.curHp + totalDamage * 0.32);
    if (special.kind === 'siphon' || special.kind === 'nova') {
        vfx.push({ type: 'RING', x: target.x, y: target.y, color: attacker.pal.e, maxR: special.radius, life: 18 });
    } else if (special.kind === 'beam' || special.kind === 'volley') {
        vfx.push({ type: 'PROJ', x1: attacker.x, y1: attacker.y - attacker.alt - 20, x2: target.x, y2: target.y - target.alt - 20, color: attacker.pal.e, life: 12 });
    } else {
        vfx.push({ type: 'SLASH', x: target.x, y: target.y - target.alt - 20, dir: attacker.dir, color: attacker.pal.e, r: 30, life: 14 });
    }
    if (totalDamage > 0 || special.kind === 'guard') {
        triggerUltBanner(`${attacker.name} — ${special.name}`);
        log(`${attacker.name} used ${special.name}.`, '#f0ad43');
    }
}

function executeAttack(atk, def, mode) {
    const ranged = ['BEAM', 'LIGHTNING', 'HEX', 'BOMB', 'WEB'].includes(atk.atk);
    if (Math.abs(atk.alt - def.alt) > (ranged ? 100 : 36)) return;
    if (tryDodge(def, atk)) return;
    let raw = atk.dmg * (atk.stageBoostTimer > 0 ? 1.2 : 1) * (0.9 + Math.random() * 0.2);
    if (atk.id === 'hulk') raw *= (1 + (1 - atk.curHp / atk.maxHp) * 0.9);
    if (atk.id === 'magneto' && ['ironman', 'ultron', 'cap', 'wolverine', 'doom', 'colossus'].includes(def.id)) raw *= 1.45;
    const arm = (atk.atk === 'HEX' || atk.stones.includes('Reality Stone')) ? def.armor * 0.2 : def.armor;
    const dmg = Math.max(12, raw * (1 - arm)) * (def.shieldTimer > 0 ? 0.58 : 1) * stageDefenseFactor(def);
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
                const splash = dmg * 0.6 * (n.shieldTimer > 0 ? 0.58 : 1) * stageDefenseFactor(n); n.curHp -= splash;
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
    drawStageFeatures(ctx, canvas.width, canvas.height, stageId, stageClock, stagePickup);

    const is1v1 = document.getElementById('gameMode').value === '1V1';
    if (is1v1) {
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(canvas.width / 2, 70); ctx.lineTo(canvas.width / 2, canvas.height - 40); ctx.stroke();
        ctx.setLineDash([]);
    }

    stones.forEach(s => {
        const fy = s.y + Math.sin(Date.now() / 220) * 3;
        ctx.fillStyle = s.color; ctx.fillRect(s.x - 5, fy - 5, 10, 10);
        ctx.fillStyle = '#fff'; ctx.font = '700 9px "Montserrat"'; ctx.textAlign = 'center';         ctx.fillText(s.name.replace(' Stone', ''), s.x, fy - 9);
    });

    [...fighters].sort((a, b) => a.y - b.y).forEach(f => drawPixelSprite(ctx, f, running, is1v1));

    for (let i = vfx.length - 1; i >= 0; i--) {
        const v = vfx[i]; ctx.save(); ctx.globalAlpha = v.life / 12;
        if (v.type === 'SLASH') { ctx.strokeStyle = v.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.x, v.y, v.r, v.dir === 1 ? -1 : 2.1, v.dir === 1 ? 1 : 4.2); ctx.stroke(); }
        else if (v.type === 'RING') { ctx.strokeStyle = v.color; ctx.lineWidth = 3; const curR = Math.max(0, v.maxR * (1 - v.life / 18)); ctx.beginPath(); ctx.ellipse(v.x, v.y, curR, curR * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); }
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
