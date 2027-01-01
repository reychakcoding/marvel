const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fighters = [], stones = [], vfx = [], floaters = [], duelItems = [];
let running = false;
let activeDuelTeam = 'TEAM_A';
let matchOver = false;
let duelItemCooldown = 300;
const pressedKeys = new Set();
const justPressedKeys = new Set();
const DUEL_STOCKS = 3;
const DUEL_FLYERS = new Set(['ironman', 'thor', 'odinthor', 'captmarvel', 'ultron', 'sentry', 'goblin', 'wanda', 'strange']);
const DUEL_AGILE_IDS = new Set(['wolverine', 'storm', 'spidey_mcu', 'spidey_raimi', 'spidey_tasm', 'deadpool', 'blackpanther', 'daredevil', 'widow']);
const DUEL_RANGED_ATTACKS = new Set(['BEAM', 'LIGHTNING', 'HEX', 'BOMB']);
const DUEL_CONTROLS = {
    TEAM_A: { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', attack: 'KeyF', special: 'KeyG', guard: 'KeyH' },
    TEAM_B: { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', attack: 'Enter', special: 'ShiftRight', guard: 'ControlRight' }
};
let selected = { type: 'CHAR', id: 'doom', name: 'Doctor Doom' };
let selectedCharacterId = 'doom';
let stageClock = 0, stagePickup = null, stagePickupCooldown = 150;
const STAGE_RULES = {
    BATTLEFIELD: { title: 'Battlefield', detail: 'Three upper platforms reward aerial routes. Fighters can be launched beyond the stage and lose a stock.' },
    OMEGA: { title: 'Omega', detail: 'A wide, open combat deck with a clean runway for fast approaches, edge guards, and knockouts.' },
    TOWER: { title: 'Moving platforms', detail: 'Platforms lift fighters as they cross the arena. Energy caches grant a temporary boost.' },
    TITAN: { title: 'Low gravity', detail: 'Timed pulses launch fighters farther through the air. Energy caches grant a temporary boost.' },
    SOKOVIA: { title: 'Rubble cover', detail: 'Fighters near rubble take less damage. Energy caches grant a temporary boost.' },
    HELICARRIER: { title: 'Vent gusts', detail: 'Deck vents push fighters sideways in bursts. Energy caches grant a temporary boost.' }
};

function getDuelStats(character) {
    const ranged = DUEL_RANGED_ATTACKS.has(character.atk);
    const midrange = ['WEB', 'SHIELD'].includes(character.atk);
    const heavy = character.shape === 'BRUTE' || ['CLEAVE', 'SLAM'].includes(character.atk);
    const agile = DUEL_AGILE_IDS.has(character.id) || character.move === 'ACROBAT';
    const archetype = ranged ? 'ranged' : midrange ? 'midrange' : heavy ? 'heavy' : agile ? 'agile' : 'balanced';
    const profiles = {
        ranged: { speed: 3.65, reach: 300, attackDamage: 3.5, attackCooldown: 37, weight: 0.94, neutralDamage: 5.5, sideDamage: 4.5 },
        midrange: { speed: 3.9, reach: 190, attackDamage: 3.9, attackCooldown: 31, weight: 0.96, neutralDamage: 5.8, sideDamage: 4.8 },
        heavy: { speed: 3.55, reach: 96, attackDamage: 5.3, attackCooldown: 32, weight: 1.18, neutralDamage: 7, sideDamage: 6.1 },
        agile: { speed: 4.45, reach: 86, attackDamage: 4.1, attackCooldown: 21, weight: 0.88, neutralDamage: 6, sideDamage: 5.2 },
        balanced: { speed: 4.0, reach: 102, attackDamage: 4.7, attackCooldown: 26, weight: 1, neutralDamage: 6.3, sideDamage: 5.6 }
    };
    const profile = profiles[archetype];
    return {
        ...profile,
        archetype,
        ranged,
        midrange,
        heavy,
        agile,
        speed: Math.max(3.2, profile.speed - (DUEL_FLYERS.has(character.id) ? 0.24 : 0)),
        weight: profile.weight + (DUEL_FLYERS.has(character.id) ? 0.03 : 0)
    };
}

function getDuelMoveKit(character) {
    const stats = getDuelStats(character);
    const sideName = stats.ranged ? 'Linebreaker Shot'
        : stats.midrange ? (character.atk === 'WEB' ? 'Webline Swing' : 'Shield Ricochet')
            : stats.heavy ? 'Breaker Rush'
                : stats.agile ? 'Quickstep Strike' : 'Power Drive';
    const upName = character.id === 'ironman' ? 'Repulsor Ascent'
        : character.id === 'goblin' ? 'Glider Climb'
            : character.id === 'captmarvel' ? 'Binary Rise'
                : character.id === 'thor' || character.id === 'odinthor' ? 'Stormbreak Rise'
                    : 'Rising Dash';
    const downName = character.special.kind === 'guard' ? 'Guard Field'
        : character.special.kind === 'snare' ? 'Binding Drop'
            : character.special.kind === 'siphon' ? 'Siphon Slam'
                : stats.ranged ? 'Ground Burst' : 'Impact Wave';
    const downDescription = character.special.kind === 'guard' ? 'Brace behind a brief field that blocks incoming hits.'
        : character.special.kind === 'snare' ? 'Drop a short-lived trap that locks down a nearby foe.'
            : character.special.kind === 'siphon' ? 'Send a ground shockwave and recover a little damage.'
                : stats.ranged ? 'Detonate a low blast to catch nearby opponents.'
                    : 'Strike the floor and launch nearby opponents.';
    return {
        neutral: { name: character.special.name, description: character.special.description, damage: stats.neutralDamage, cooldown: character.special.kind === 'guard' ? 360 : 420 },
        side: { name: sideName, damage: stats.sideDamage, cooldown: stats.ranged ? 340 : 300 },
        up: { name: upName, damage: 3.8, cooldown: 360 },
        down: { name: downName, damage: 6, cooldown: 390 },
        sideDescription: stats.ranged ? 'Fire a quick shot down the chosen lane; longer reach, lighter launch.'
            : stats.midrange ? 'Send a fast signature tool forward to control space.'
                : stats.heavy ? 'Push into close range with a slower, heavier strike.'
                    : stats.agile ? 'Slip forward with a fast, low-commitment attack.'
                        : 'Drive forward with a balanced advancing hit.',
        neutralDescription: character.special.kind === 'guard'
            ? 'Set a brief guard that counters a nearby attack.'
            : character.special.description,
        upDescription: 'Dash sharply upward to contest the air or recover once; continuous flight cannot rescue a fall.',
        downDescription
    };
}

function updateDuelMoveKit(character) {
    if (!character) return;
    const kit = getDuelMoveKit(character);
    document.getElementById('duelNeutralName').textContent = kit.neutral.name;
    document.getElementById('duelNeutralDescription').textContent = kit.neutralDescription;
    document.getElementById('duelSideName').textContent = kit.side.name;
    document.getElementById('duelSideDescription').textContent = kit.sideDescription;
    document.getElementById('duelUpName').textContent = kit.up.name;
    document.getElementById('duelUpDescription').textContent = kit.upDescription;
    document.getElementById('duelDownName').textContent = kit.down.name;
    document.getElementById('duelDownDescription').textContent = kit.downDescription;
}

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
            if (document.getElementById('gameMode').value === '1V1' && running) {
                log('Pause the match before changing fighters.', '#f0ad43');
                return;
            }
            document.querySelectorAll('.char-card').forEach(el => el.classList.remove('selected'));
            card.classList.add('selected');
            pickItem('CHAR', ch.id, ch.name);
            if (document.getElementById('gameMode').value === '1V1') {
                assignDuelFighter(ch, activeDuelTeam);
            }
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
    updateDuelMoveKit(character);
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
    pressedKeys.clear();
    justPressedKeys.clear();
    const m = e.target.value;
    if (running) {
        running = false;
        const start = document.getElementById('startBtn');
        start.textContent = 'Start';
        start.style.background = '#bb3039';
    }
    if (m === '1V1' && fighters.some(f => typeof f.stocks !== 'number')) {
        fighters = [];
        stones = [];
        vfx = [];
        floaters = [];
        duelItems = [];
        document.getElementById('count').textContent = '0';
        updateDuelHud();
        log('Duel setup cleared. Choose a fighter for each player.', '#f0ad43');
    } else if (m !== '1V1') {
        fighters.forEach(f => {
            f.canFly = ['FLOAT', 'JET', 'GLIDE'].includes(f.move);
            if (typeof f.stocks === 'number') f.specialCd = 85 + Math.random() * 50;
        });
    }
    document.getElementById('customTeam').style.display = m === 'CUSTOM' ? 'inline-block' : 'none';
    document.getElementById('duelHud').style.display = m === '1V1' ? 'flex' : 'none';
    document.getElementById('sandboxHud').style.display = m === '1V1' ? 'none' : 'flex';
    document.getElementById('duelPicker').style.display = m === '1V1' ? 'grid' : 'none';
    document.getElementById('standardPower').style.display = m === '1V1' ? 'none' : '';
    document.getElementById('duelMoveKit').style.display = m === '1V1' ? 'block' : 'none';
    document.getElementById('stoneSection').style.display = m === '1V1' ? 'none' : '';
    document.getElementById('rosterHint').textContent = m === '1V1'
        ? 'Choose a player, then pick their fighter.'
        : 'Choose a fighter, then click the arena.';
    document.querySelectorAll('#stageSelect option').forEach(option => {
        const unavailable = option.dataset.mode !== (m === '1V1' ? 'DUEL' : 'OTHER');
        option.hidden = unavailable;
        option.disabled = unavailable;
    });
    const stage = document.getElementById('stageSelect');
    if (stage.selectedOptions[0].hidden) {
        stage.value = m === '1V1' ? 'BATTLEFIELD' : 'TOWER';
        stage.dispatchEvent(new Event('change'));
    }
    document.getElementById('arenaMode').textContent = e.target.options[e.target.selectedIndex].text;
    document.getElementById('stageHint').textContent = m === '1V1'
        ? 'P1: WASD · F attack · G special · H guard / air dodge  |  P2: Arrows · Enter attack · Right Shift special · Right Ctrl guard / air dodge'
        : 'Choose a fighter and click the arena to place them.';
};
document.getElementById('pickP1').onclick = () => setDuelPicker('TEAM_A');
document.getElementById('pickP2').onclick = () => setDuelPicker('TEAM_B');
document.getElementById('stageSelect').onchange = e => {
    stageClock = 0;
    stagePickup = null;
    stagePickupCooldown = 150;
    updateStagePanel();
};

function setDuelPicker(team) {
    activeDuelTeam = team;
    document.getElementById('pickP1').classList.toggle('active', team === 'TEAM_A');
    document.getElementById('pickP2').classList.toggle('active', team === 'TEAM_B');
}

window.addEventListener('keydown', event => {
    const duelKeys = new Set(Object.values(DUEL_CONTROLS).flatMap(controls => Object.values(controls)));
    if (document.getElementById('gameMode').value === '1V1' && duelKeys.has(event.code)) {
        event.preventDefault();
        if (!pressedKeys.has(event.code)) justPressedKeys.add(event.code);
        pressedKeys.add(event.code);
    }
});
window.addEventListener('keyup', event => {
    pressedKeys.delete(event.code);
});
window.addEventListener('blur', () => {
    pressedKeys.clear();
    justPressedKeys.clear();
});

function log(text, color = '#f8fafc') {
    const box = document.getElementById('log');
    const d = document.createElement('div');
    d.style.color = color; d.textContent = text;
    box.appendChild(d); box.scrollTop = box.scrollHeight;
    if (box.children.length > 50) box.removeChild(box.firstChild);
}
document.getElementById('gameMode').dispatchEvent(new Event('change'));

function triggerUltBanner(text) {
    const b = document.getElementById('ultBanner');
    b.textContent = text;
    b.classList.add('show');
    setTimeout(() => b.classList.remove('show'), 1800);
}

function duelFloorY() {
    return canvas.height * 0.64;
}

function assignDuelFighter(character, team) {
    if (running) {
        log('Pause the match before changing fighters.', '#f0ad43');
        return;
    }
    const spawnX = canvas.width * (team === 'TEAM_A' ? 0.3 : 0.7);
    const duelStats = getDuelStats(character);
    const duelMoveSet = getDuelMoveKit(character);
    const fighter = {
        uid: Math.random(), ...character, maxHp: character.hp, curHp: character.hp,
        x: spawnX, y: duelFloorY(), alt: 0, velZ: 0, velY: 0, velX: 0,
        duelCanFly: DUEL_FLYERS.has(character.id), dir: team === 'TEAM_A' ? 1 : -1,
        phase: 0, lungeX: 0, lungeY: 0, cd: 0, specialCd: 0, dodgeCd: 0,
        dodgeTimer: 0, stunTimer: 0, shieldTimer: 0, stageBoostTimer: 0,
        team, stones: [], ultUsed: false, ultActive: false, stocks: DUEL_STOCKS,
        percent: 0, grounded: true, invulnerable: 0, itemDamageTimer: 0,
        itemKnockbackTimer: 0, duelGuard: false, duelGuardTimer: 0, duelCounterTimer: 0,
        duelStats, duelMoveSet, specialCooldowns: { neutral: 0, side: 0, up: 0, down: 0 },
        flightFuel: 70, flightLocked: false, upSpecialFrames: 0, downSpecialFrames: 0
    };
    fighters = fighters.filter(existing => existing.team !== team);
    fighters.push(fighter);
    matchOver = false;
    document.getElementById('count').textContent = fighters.length;
    updateDuelHud();
    log(`${character.name} is Player ${team === 'TEAM_A' ? '1' : '2'}.`, team === 'TEAM_A' ? '#48c8e8' : '#ef7770');
}

canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    const mode = document.getElementById('gameMode').value;

    if (selected.type === 'CHAR') {
        const t = CHARACTERS.find(c => c.id === selected.id);
        if (mode === '1V1') return;
        let team = mode === 'CUSTOM' ? document.getElementById('customTeam').value : t.side;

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
        if (mode === '1V1') return;
        stones.push({ name: selected.id, x, y, color: STONES[selected.id].color });
        log(`Placed ${selected.name}.`, '#f5b041');
    }
};

document.getElementById('startBtn').onclick = e => {
    const isDuel = document.getElementById('gameMode').value === '1V1';
    if (!running && isDuel && fighters.length < 2) {
        log('Choose a fighter for both players before starting.', '#f0ad43');
        return;
    }
    if (!running && !isDuel && fighters.length < 2) {
        log('Place two fighters before starting the match.', '#f0ad43');
        return;
    }
    if (isDuel && !running && matchOver) {
        fighters.forEach(f => {
            f.stocks = DUEL_STOCKS;
            f.percent = 0;
            f.x = canvas.width * (f.team === 'TEAM_A' ? 0.3 : 0.7);
            f.y = duelFloorY();
            f.velY = 0;
            f.velX = 0;
            f.lungeX = 0;
            f.lungeY = 0;
            f.stunTimer = 0;
            f.grounded = true;
            f.invulnerable = 0;
            f.duelGuard = false;
            f.duelGuardTimer = 0;
            f.flightFuel = 70;
            f.flightLocked = false;
            f.upSpecialFrames = 0;
            f.upSpecialSide = 0;
            f.downSpecialFrames = 0;
            f.downSpecialPending = null;
            f.duelCounterTimer = 0;
            f.shieldTimer = 0;
            f.itemDamageTimer = 0;
            f.itemKnockbackTimer = 0;
            f.specialCooldowns = { neutral: 0, side: 0, up: 0, down: 0 };
        });
        matchOver = false;
        updateDuelHud();
        log('Rematch — stocks restored.', '#f0ad43');
    }
    pressedKeys.clear();
    justPressedKeys.clear();
    running = !running;
    e.target.textContent = running ? 'Pause' : 'Resume';
    e.target.style.background = running ? '#d49131' : '#bb3039';
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; vfx = []; floaters = []; duelItems = []; stagePickup = null; stagePickupCooldown = 150; stageClock = 0; running = false; matchOver = false;
    duelItemCooldown = 300;
    pressedKeys.clear();
    justPressedKeys.clear();
    const b = document.getElementById('startBtn');
    b.textContent = 'Start'; b.style.background = '#bb3039';
    document.getElementById('count').textContent = '0';
    updateDuelHud();
    log('Arena reset.');
};

function updateDuelHud() {
    const p1 = fighters.find(f => f.team === 'TEAM_A');
    const p2 = fighters.find(f => f.team === 'TEAM_B');
    const availableSpecials = fighter => fighter && fighter.specialCooldowns
        ? Object.values(fighter.specialCooldowns).filter(cooldown => cooldown <= 0).length
        : 0;
    document.getElementById('p1Name').textContent = p1 ? p1.name : 'Choose a fighter';
    document.getElementById('p1Stocks').textContent = p1 ? '◆ '.repeat(p1.stocks).trim() || 'OUT' : '◆ ◆ ◆';
    document.getElementById('p1Percent').textContent = `${Math.floor(p1 ? p1.percent : 0)}%`;
    document.getElementById('p1Power').textContent = p1 ? `${availableSpecials(p1)}/4 MOVES READY` : 'Ready';
    document.getElementById('p1FlightFill').style.width = p1 && p1.duelCanFly ? `${Math.max(0, p1.flightFuel / 70 * 100)}%` : '0%';
    document.getElementById('p1Flight').classList.toggle('available', Boolean(p1 && p1.duelCanFly));

    document.getElementById('p2Name').textContent = p2 ? p2.name : 'Choose a fighter';
    document.getElementById('p2Stocks').textContent = p2 ? '◆ '.repeat(p2.stocks).trim() || 'OUT' : '◆ ◆ ◆';
    document.getElementById('p2Percent').textContent = `${Math.floor(p2 ? p2.percent : 0)}%`;
    document.getElementById('p2Power').textContent = p2 ? `${availableSpecials(p2)}/4 MOVES READY` : 'Ready';
    document.getElementById('p2FlightFill').style.width = p2 && p2.duelCanFly ? `${Math.max(0, p2.flightFuel / 70 * 100)}%` : '0%';
    document.getElementById('p2Flight').classList.toggle('available', Boolean(p2 && p2.duelCanFly));
}

function duelPlatforms(stageId) {
    const floor = duelFloorY();
    const platforms = [{ left: canvas.width * 0.14, right: canvas.width * 0.86, top: floor }];
    if (stageId === 'BATTLEFIELD') {
        platforms.push(
            { left: canvas.width * 0.2, right: canvas.width * 0.39, top: canvas.height * 0.52 },
            { left: canvas.width * 0.405, right: canvas.width * 0.595, top: canvas.height * 0.4 },
            { left: canvas.width * 0.61, right: canvas.width * 0.8, top: canvas.height * 0.52 }
        );
    } else {
        platforms.push(
            { left: canvas.width * 0.29, right: canvas.width * 0.43, top: canvas.height * 0.51 },
            { left: canvas.width * 0.57, right: canvas.width * 0.71, top: canvas.height * 0.51 }
        );
    }
    return platforms;
}

function activeDuelInput(team) {
    const controls = DUEL_CONTROLS[team];
    return {
        left: pressedKeys.has(controls.left),
        right: pressedKeys.has(controls.right),
        up: pressedKeys.has(controls.up),
        down: pressedKeys.has(controls.down),
        jump: justPressedKeys.has(controls.up),
        attack: justPressedKeys.has(controls.attack),
        special: justPressedKeys.has(controls.special),
        guardPressed: justPressedKeys.has(controls.guard),
        guard: pressedKeys.has(controls.guard)
    };
}

function duelHit(attacker, defender, moveType, direction, damageOverride) {
    if (defender.invulnerable > 0 || defender.stocks <= 0) return false;
    if (defender.duelCounterTimer > 0 && Math.abs(attacker.x - defender.x) < 135) {
        defender.duelCounterTimer = 0;
        defender.duelGuardTimer = 0;
        const counterDamage = Math.max(4, defender.duelStats.attackDamage * 1.15);
        attacker.percent += counterDamage;
        attacker.velX = (attacker.x >= defender.x ? 1 : -1) * 5.2;
        attacker.velY = -4.4;
        attacker.grounded = false;
        attacker.stunTimer = 16;
        attacker.invulnerable = 12;
        addDamage(attacker.x, attacker.y - 30, counterDamage, defender.pal.e);
        vfx.push({ type: 'DUEL_HIT', x: attacker.x, y: attacker.y - 30, color: defender.pal.e, life: 15, maxLife: 15 });
        return false;
    }
    const specialMove = moveType !== 'attack';
    const baseDamage = damageOverride || attacker.duelStats.attackDamage;
    const damage = baseDamage * (attacker.itemDamageTimer > 0 ? 1.2 : 1);
    defender.percent += damage;
    const impactScale = Math.min(2.35, 0.9 + defender.percent / 115);
    const horizontalDirection = typeof direction === 'number'
        ? direction
        : (direction === 'LEFT' ? -1 : direction === 'RIGHT' ? 1 : (defender.x >= attacker.x ? 1 : -1));
    const itemForce = attacker.itemKnockbackTimer > 0 ? 1.25 : 1;
    const moveForce = moveType === 'up' ? 0.7 : moveType === 'attack' ? 0.9 : 1.12;
    let launchX = horizontalDirection * 5.1 * impactScale * moveForce * itemForce / defender.duelStats.weight;
    let launchY = -Math.max(2.8, 4.3 * impactScale * moveForce / defender.duelStats.weight);
    if (moveType === 'up') launchY = -6.4 * impactScale / defender.duelStats.weight;
    if (moveType === 'down') launchY = -5.3 * impactScale / defender.duelStats.weight;
    if (defender.duelGuard) {
        defender.percent -= damage * 0.45;
        launchX *= 0.38;
        launchY *= 0.38;
        defender.shieldTimer = 8;
    } else {
        defender.stunTimer = specialMove && attacker.special.kind === 'snare' ? 19 : 9;
    }
    if (specialMove && attacker.special.kind === 'siphon') {
        attacker.percent = Math.max(0, attacker.percent - Math.min(2.5, damage * 0.35));
    }
    defender.velY = launchY;
    defender.velX = (defender.velX || 0) + launchX;
    defender.grounded = false;
    defender.invulnerable = 12;
    addDamage(defender.x, defender.y - 30, damage, attacker.pal.e);
    vfx.push({ type: 'DUEL_HIT', x: defender.x, y: defender.y - 30, color: attacker.pal.e, life: 15, maxLife: 15 });
    return true;
}

function performDuelAttack(attacker, target) {
    if (attacker.cd > 0) return;
    const { ranged, midrange, reach, attackCooldown } = attacker.duelStats;
    const dx = target.x - attacker.x;
    if (Math.abs(dx) > reach || Math.abs(target.y - attacker.y) > (ranged ? 125 : 88) || dx * attacker.dir < -8) {
        attacker.cd = 12;
        return;
    }
    if (duelHit(attacker, target, 'attack', attacker.dir)) {
        attacker.cd = attackCooldown;
        attacker.phase += 0.7;
    } else {
        attacker.cd = 8;
    }
    if (ranged || midrange) {
        vfx.push({ type: 'SPECIAL_PROJECTILE', x1: attacker.x + attacker.dir * 15, y1: attacker.y - 34, x2: target.x, y2: target.y - 28, color: attacker.pal.e, life: 12, maxLife: 12 });
    } else {
        vfx.push({ type: 'SLASH', x: target.x, y: target.y - 26, dir: attacker.dir, color: attacker.pal.e, r: 24, life: 10 });
    }
}

function performDuelSpecial(attacker, target, input) {
    let moveType = 'neutral';
    if (input.down) moveType = 'down';
    else if (input.up) moveType = 'up';
    else if (input.left || input.right) moveType = 'side';
    if (attacker.specialCooldowns[moveType] > 0) return;
    const move = attacker.duelMoveSet[moveType];
    const side = input.left ? -1 : input.right ? 1 : attacker.dir;
    attacker.lastDuelSpecial = move.name;
    attacker.specialCooldowns[moveType] = move.cooldown;

    const dx = target.x - attacker.x;
    const dy = target.y - attacker.y;
    if (moveType === 'up') {
        attacker.upSpecialSide = side;
        attacker.upSpecialFrames = 12;
        attacker.velY = -11.5;
        attacker.grounded = false;
        vfx.push({ type: 'DUEL_UP', x: attacker.x, y: attacker.y - 25, color: attacker.pal.e, life: 22, maxLife: 22 });
        if (Math.abs(dx) < 78 && Math.abs(dy) < 128) duelHit(attacker, target, 'up', side, move.damage);
    } else if (moveType === 'down') {
        if (attacker.special.kind === 'guard') {
            attacker.duelGuardTimer = 105;
            vfx.push({ type: 'DUEL_NEUTRAL', x: attacker.x, y: attacker.y - 35, color: attacker.pal.e, life: 24, maxLife: 24 });
        } else {
            if (!attacker.grounded) {
                attacker.downSpecialFrames = 8;
                attacker.downSpecialPending = { damage: move.damage };
                attacker.velY = Math.max(attacker.velY, 8.5);
                vfx.push({ type: 'DUEL_DIVE', x: attacker.x, y: attacker.y - 20, color: attacker.pal.e, life: 15, maxLife: 15 });
            } else {
                if (Math.hypot(dx, dy) < (attacker.duelStats.ranged ? 150 : 126)) {
                    duelHit(attacker, target, 'down', side, move.damage);
                }
            }
            vfx.push({ type: 'DUEL_DOWN', x: attacker.x, y: attacker.y - 8, color: attacker.pal.e, life: 24, maxLife: 24 });
        }
    } else if (moveType === 'side') {
        attacker.dir = side;
        if (attacker.duelStats.ranged || attacker.duelStats.midrange) {
            const reach = attacker.duelStats.reach + (attacker.duelStats.ranged ? 45 : 20);
            const canHit = dx * side > 0 && Math.abs(dx) < reach && Math.abs(dy) < 120;
            vfx.push({ type: 'SPECIAL_PROJECTILE', x1: attacker.x + side * 20, y1: attacker.y - 35, x2: attacker.x + side * reach, y2: attacker.y - 35, color: attacker.pal.e, life: 18, maxLife: 18 });
            if (canHit) duelHit(attacker, target, 'side', side, move.damage);
        } else {
            const travel = Math.min(attacker.duelStats.heavy ? 58 : 88, Math.max(0, Math.abs(dx) - 52));
            const fromX = attacker.x, fromY = attacker.y - 30;
            attacker.x += side * travel;
            attacker.lungeX = side * 14;
            vfx.push({ type: 'DUEL_DASH', x1: fromX, y1: fromY, x2: attacker.x, y2: attacker.y - 30, color: attacker.pal.e, life: 18, maxLife: 18 });
            const canHit = dx * side > 0 && Math.abs(dx) < attacker.duelStats.reach + travel && Math.abs(dy) < 100;
            if (canHit) duelHit(attacker, target, 'side', side, move.damage);
        }
    } else {
        const kind = attacker.special.kind;
        let canHit = false;
        if (kind === 'guard') {
            attacker.duelGuardTimer = 120;
            attacker.duelCounterTimer = 120;
            vfx.push({ type: 'DUEL_NEUTRAL', x: attacker.x, y: attacker.y - 35, color: attacker.pal.e, life: 24, maxLife: 24 });
        } else if (attacker.duelStats.ranged || attacker.duelStats.midrange || kind === 'beam' || kind === 'volley') {
            const reach = attacker.duelStats.reach + 70;
            canHit = dx * attacker.dir > 0 && Math.abs(dx) < reach && Math.abs(dy) < 120;
            vfx.push({ type: 'SPECIAL_PROJECTILE', x1: attacker.x + attacker.dir * 20, y1: attacker.y - 40, x2: attacker.x + attacker.dir * reach, y2: attacker.y - 40, color: attacker.pal.e, life: 20, maxLife: 20 });
        } else if (kind === 'dash') {
            const travel = Math.min(100, Math.max(0, Math.abs(dx) - 48));
            const fromX = attacker.x;
            attacker.x += attacker.dir * travel;
            attacker.lungeX = attacker.dir * 14;
            canHit = Math.abs(dx) < 175 && Math.abs(dy) < 100;
            vfx.push({ type: 'DUEL_DASH', x1: fromX, y1: attacker.y - 30, x2: attacker.x, y2: attacker.y - 30, color: attacker.pal.e, life: 18, maxLife: 18 });
        } else {
            const radius = kind === 'snare' ? 175 : 140;
            canHit = Math.hypot(dx, dy) < radius;
            vfx.push({ type: 'DUEL_NEUTRAL', x: attacker.x, y: attacker.y - 35, color: attacker.pal.e, life: 24, maxLife: 24 });
        }
        if (canHit) duelHit(attacker, target, 'neutral', attacker.dir, move.damage);
    }

    triggerUltBanner(`${attacker.name} · ${move.name}`);
    log(`${attacker.name} used ${move.name}.`, '#f0ad43');
}

function tickDuelItems() {
    duelItemCooldown--;
    if (duelItemCooldown <= 0 && duelItems.length < 2) {
        duelItems.push({
            x: canvas.width * (0.2 + Math.random() * 0.6),
            y: -24, vy: 1.2 + Math.random() * 0.8,
            type: ['POWER', 'LAUNCH', 'SHIELD'][Math.floor(Math.random() * 3)],
            landed: false
        });
        duelItemCooldown = 420 + Math.floor(Math.random() * 300);
    }
    for (let i = duelItems.length - 1; i >= 0; i--) {
        const item = duelItems[i];
        if (!item.landed) {
            item.vy += 0.08;
            item.y += item.vy;
            if (item.y >= duelFloorY() - 13) {
                item.y = duelFloorY() - 13;
                item.landed = true;
            }
        }
        const collector = fighters.find(f => f.stocks > 0 && Math.hypot(f.x - item.x, f.y - item.y) < 34);
        if (!collector) continue;
        if (item.type === 'POWER') collector.itemDamageTimer = 600;
        if (item.type === 'LAUNCH') collector.itemKnockbackTimer = 600;
        if (item.type === 'SHIELD') collector.shieldTimer = 300;
        log(`${collector.name} picked up ${item.type.toLowerCase()} gear.`, '#e8b866');
        vfx.push({ type: 'RING', x: item.x, y: item.y, color: '#e8b866', maxR: 62, life: 16 });
        duelItems.splice(i, 1);
    }
}

function loseDuelStock(fighter) {
    fighter.stocks--;
    if (fighter.stocks > 0) {
        fighter.percent = 0;
        fighter.x = canvas.width * (fighter.team === 'TEAM_A' ? 0.3 : 0.7);
        fighter.y = duelFloorY();
        fighter.velY = 0;
        fighter.velX = 0;
        fighter.stunTimer = 0;
        fighter.grounded = true;
        fighter.invulnerable = 120;
        fighter.duelGuard = false;
        fighter.duelGuardTimer = 0;
        fighter.duelCounterTimer = 0;
        fighter.shieldTimer = 0;
        fighter.itemDamageTimer = 0;
        fighter.itemKnockbackTimer = 0;
        fighter.flightFuel = 70;
        fighter.flightLocked = false;
        fighter.upSpecialFrames = 0;
        fighter.upSpecialSide = 0;
        fighter.downSpecialFrames = 0;
        fighter.downSpecialPending = null;
        fighter.lungeX = 0;
        fighter.lungeY = 0;
        fighter.specialCooldowns = { neutral: 0, side: 0, up: 0, down: 0 };
        log(`${fighter.name} lost a stock. ${fighter.stocks} remain.`, '#ef7770');
    } else {
        log(`${fighter.name} is out!`, '#ef353b');
    }
    updateDuelHud();
}

function updateDuel() {
    const stageId = document.getElementById('stageSelect').value;
    const platforms = duelPlatforms(stageId);
    stageClock++;
    tickDuelItems();
    fighters.forEach(f => {
        if (f.stocks <= 0) return;
        const controls = activeDuelInput(f.team);
        f.phase += 0.11;
        f.lungeX *= 0.72;
        if (f.cd > 0) f.cd--;
        Object.keys(f.specialCooldowns).forEach(move => {
            if (f.specialCooldowns[move] > 0) f.specialCooldowns[move]--;
        });
        if (f.stunTimer > 0) f.stunTimer--;
        if (f.invulnerable > 0) f.invulnerable--;
        if (f.shieldTimer > 0) f.shieldTimer--;
        if (f.itemDamageTimer > 0) f.itemDamageTimer--;
        if (f.itemKnockbackTimer > 0) f.itemKnockbackTimer--;
        if (f.duelGuardTimer > 0) f.duelGuardTimer--;
        if (f.duelCounterTimer > 0) f.duelCounterTimer--;
        f.duelGuard = (controls.guard && f.stunTimer === 0) || f.duelGuardTimer > 0 || f.shieldTimer > 0;

        const horizontal = (controls.right ? 1 : 0) - (controls.left ? 1 : 0);
        if (horizontal && f.stunTimer === 0) {
            f.dir = horizontal;
            const airNerf = f.duelCanFly && !f.grounded ? 0.9 : 1;
            f.x += horizontal * f.duelStats.speed * airNerf;
        }
        const wasGrounded = f.grounded;
        const previousY = f.y;
        if (f.stunTimer === 0 && controls.jump && wasGrounded) {
            f.velY = -10.2;
            f.grounded = false;
        }
        if (f.stunTimer === 0 && controls.guardPressed && !wasGrounded) {
            f.invulnerable = Math.max(f.invulnerable, 18);
            f.velX = (controls.right ? 1 : controls.left ? -1 : f.dir) * 7;
            f.velY = controls.down ? 4 : -2;
        }
        if (f.grounded) f.flightFuel = Math.min(70, f.flightFuel + 1.1);
        if (f.y >= duelFloorY() + 22) f.flightLocked = true;
        if (f.upSpecialFrames > 0 && f.stunTimer === 0) {
            f.velY = -11.5;
            f.velX = (f.velX || 0) * 0.5 + f.upSpecialSide * 0.8;
            f.upSpecialFrames--;
            if (f.upSpecialFrames % 2 === 0) {
                vfx.push({ type: 'DUEL_UP', x: f.x, y: f.y - 30, color: f.pal.e, life: 15, maxLife: 15 });
            }
        } else if (f.duelCanFly && controls.up && !wasGrounded && !f.flightLocked && f.flightFuel > 0 && f.stunTimer === 0) {
            f.flightFuel = Math.max(0, f.flightFuel - 1.15);
            f.velY = Math.max(-3.2, f.velY - 0.58);
        } else if (f.downSpecialFrames > 0 && f.stunTimer === 0) {
            f.velY = Math.max(8.5, f.velY);
            f.downSpecialFrames--;
        } else {
            const gravity = 0.56 * (f.duelStats.weight > 1.1 ? 1.08 : 1);
            f.velY = Math.min(13, f.velY + gravity);
        }
        f.y += f.velY;
        f.grounded = false;
        if (f.velY >= 0) {
            const platform = platforms.find(p =>
                f.x >= p.left - 14 && f.x <= p.right + 14 &&
                previousY <= p.top && f.y >= p.top
            );
            if (platform) {
                f.y = platform.top;
                f.velY = 0;
                f.grounded = true;
                f.downSpecialFrames = 0;
                f.flightLocked = false;
                if (f.downSpecialPending) {
                    const target = fighters.find(other => other.team !== f.team && other.stocks > 0);
                    if (target && Math.hypot(target.x - f.x, target.y - f.y) < 150) {
                        duelHit(f, target, 'down', target.x >= f.x ? 1 : -1, f.downSpecialPending.damage);
                    }
                    vfx.push({ type: 'DUEL_DOWN', x: f.x, y: platform.top - 5, color: f.pal.e, life: 24, maxLife: 24 });
                    f.downSpecialPending = null;
                }
            }
        }
        f.x += f.velX || 0;
        f.velX = (f.velX || 0) * 0.84;
        f.y = Math.max(-160, f.y);

        if (f.duelGuard) f.shieldTimer = Math.max(f.shieldTimer, 2);
        if (controls.attack && f.stunTimer === 0) {
            const opponent = fighters.find(other => other.team !== f.team && other.stocks > 0);
            if (opponent) performDuelAttack(f, opponent);
        }
        if (controls.special && f.stunTimer === 0) {
            const opponent = fighters.find(other => other.team !== f.team && other.stocks > 0);
            if (opponent) performDuelSpecial(f, opponent, controls);
        }
        if (f.y > canvas.height + 70 || f.x < -90 || f.x > canvas.width + 90 || f.y < -115) {
            loseDuelStock(f);
        }
    });
    fighters.forEach(f => {
        const opponent = fighters.find(other => other.team !== f.team && other.stocks > 0);
        if (!opponent || f.stocks <= 0) return;
        if (Math.hypot(f.x - opponent.x, f.y - opponent.y) < 48) {
            const push = f.x <= opponent.x ? -1 : 1;
            f.x += push * 0.7;
            opponent.x -= push * 0.7;
        }
    });
    justPressedKeys.clear();
    updateDuelHud();
    if (fighters.filter(f => f.stocks > 0).length < 2) {
        const winner = fighters.find(f => f.stocks > 0);
        running = false;
        matchOver = true;
        const start = document.getElementById('startBtn');
        start.textContent = 'Rematch';
        start.style.background = '#bb3039';
        if (winner) triggerUltBanner(`${winner.name} WINS`);
    }
}

function drawDuelStage(context, width, height, stageId) {
    const omega = stageId === 'OMEGA';
    const sky = context.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, omega ? '#071421' : '#17151a');
    sky.addColorStop(0.58, omega ? '#102a3b' : '#493126');
    sky.addColorStop(1, omega ? '#1c2028' : '#201c20');
    context.fillStyle = sky;
    context.fillRect(0, 0, width, height);

    for (let i = 0; i < 54; i++) {
        const x = ((i * 197) % 997) / 997 * width;
        const y = ((i * 83) % 541) / 541 * height * 0.62;
        context.globalAlpha = 0.18 + (i % 4) * 0.09;
        context.fillStyle = omega ? '#b9ecff' : '#f6d4ad';
        context.fillRect(x, y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
    }
    context.globalAlpha = 1;

    if (omega) {
        const glow = context.createRadialGradient(width * 0.5, height * 0.38, 8, width * 0.5, height * 0.38, width * 0.45);
        glow.addColorStop(0, 'rgba(57,201,223,0.2)');
        glow.addColorStop(1, 'rgba(57,201,223,0)');
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height * 0.8);
        context.strokeStyle = 'rgba(121,208,225,0.14)';
        context.lineWidth = 2;
        context.beginPath();
        context.ellipse(width * 0.5, height * 0.42, width * 0.28, height * 0.15, 0, Math.PI, Math.PI * 2);
        context.stroke();
    } else {
        context.fillStyle = 'rgba(241,157,92,0.08)';
        context.beginPath();
        context.ellipse(width * 0.5, height * 0.46, width * 0.42, height * 0.24, 0, Math.PI, Math.PI * 2);
        context.fill();
    }

    duelPlatforms(stageId).forEach((platform, index) => {
        const depth = index === 0 ? 22 : 14;
        const top = context.createLinearGradient(0, platform.top, 0, platform.top + depth);
        top.addColorStop(0, omega ? '#354c59' : '#51423b');
        top.addColorStop(0.34, omega ? '#243b48' : '#3b302d');
        top.addColorStop(1, '#10151b');
        context.fillStyle = top;
        context.fillRect(platform.left, platform.top, platform.right - platform.left, depth);
        context.fillStyle = omega ? '#5ce0e8' : '#e5a56d';
        context.fillRect(platform.left, platform.top, platform.right - platform.left, 3);
        context.strokeStyle = omega ? 'rgba(106,202,222,0.48)' : 'rgba(222,160,111,0.42)';
        context.lineWidth = 1;
        context.strokeRect(platform.left + 0.5, platform.top + 0.5, platform.right - platform.left - 1, depth);
        context.globalAlpha = 0.22;
        context.fillStyle = '#d9e8e8';
        for (let x = platform.left + 18; x < platform.right - 10; x += 54) {
            context.fillRect(x, platform.top + depth - 4, 22, 1);
        }
        context.globalAlpha = 1;
    });

    const floor = duelFloorY();
    const haze = context.createLinearGradient(0, floor + 22, 0, height);
    haze.addColorStop(0, 'rgba(4,8,12,0.1)');
    haze.addColorStop(1, 'rgba(4,8,12,0.86)');
    context.fillStyle = haze;
    context.fillRect(0, floor + 22, width, height - floor);
    context.strokeStyle = 'rgba(255,255,255,0.08)';
    context.setLineDash([6, 8]);
    context.beginPath();
    context.moveTo(width * 0.5, 65);
    context.lineTo(width * 0.5, floor - 20);
    context.stroke();
    context.setLineDash([]);
}

function drawDuelItems(context) {
    duelItems.forEach(item => {
        const colors = { POWER: '#ffd166', LAUNCH: '#ff795e', SHIELD: '#64d8df' };
        const color = colors[item.type];
        const pulse = 1 + Math.sin(stageClock / 8) * 0.08;
        context.save();
        context.translate(item.x, item.y);
        context.scale(pulse, pulse);
        context.shadowBlur = 16;
        context.shadowColor = color;
        context.fillStyle = '#121820';
        context.fillRect(-12, -12, 24, 24);
        context.shadowBlur = 0;
        context.strokeStyle = color;
        context.lineWidth = 2;
        context.strokeRect(-11, -11, 22, 22);
        context.fillStyle = color;
        context.font = '700 11px "IBM Plex Mono", monospace';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(item.type === 'POWER' ? '+' : item.type === 'LAUNCH' ? '↗' : 'S', 0, 0);
        context.restore();
    });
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
    if (mode === '1V1') {
        updateDuel();
        return;
    }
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
    const is1v1 = document.getElementById('gameMode').value === '1V1';
    if (is1v1) {
        drawDuelStage(ctx, canvas.width, canvas.height, stageId);
        drawDuelItems(ctx);
    } else {
        drawStageBackdrop(ctx, canvas.width, canvas.height, stageId);
        drawStageFeatures(ctx, canvas.width, canvas.height, stageId, stageClock, stagePickup);
    }

    if (!is1v1) stones.forEach(s => {
        const fy = s.y + Math.sin(Date.now() / 220) * 3;
        ctx.fillStyle = s.color; ctx.fillRect(s.x - 5, fy - 5, 10, 10);
        ctx.fillStyle = '#fff'; ctx.font = '700 9px "Montserrat"'; ctx.textAlign = 'center';         ctx.fillText(s.name.replace(' Stone', ''), s.x, fy - 9);
    });

    [...fighters].filter(f => !is1v1 || f.stocks > 0).sort((a, b) => a.y - b.y).forEach(f => drawPixelSprite(ctx, f, running, is1v1));

    for (let i = vfx.length - 1; i >= 0; i--) {
        const v = vfx[i]; ctx.save(); ctx.globalAlpha = Math.min(1, v.life / (v.maxLife || 12));
        if (v.type === 'SLASH') { ctx.strokeStyle = v.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(v.x, v.y, v.r, v.dir === 1 ? -1 : 2.1, v.dir === 1 ? 1 : 4.2); ctx.stroke(); }
        else if (v.type === 'RING') { ctx.strokeStyle = v.color; ctx.lineWidth = 3; const curR = Math.max(0, v.maxR * (1 - v.life / 18)); ctx.beginPath(); ctx.ellipse(v.x, v.y, curR, curR * 0.5, 0, 0, Math.PI * 2); ctx.stroke(); }
        else if (v.type === 'BOLT') { ctx.strokeStyle = v.color; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo((v.x1+v.x2)/2 + 12, v.y2 * 0.45); ctx.lineTo((v.x1+v.x2)/2 - 12, v.y2 * 0.75); ctx.lineTo(v.x2, v.y2); ctx.stroke(); }
        else if (v.type === 'PROJ') { const p = 1 - v.life / 10; ctx.fillStyle = v.color; ctx.beginPath(); ctx.arc(v.x1 + (v.x2 - v.x1) * p, v.y1 + (v.y2 - v.y1) * p, 5, 0, Math.PI * 2); ctx.fill(); }
        else if (v.type === 'SPECIAL_PROJECTILE') {
            const progress = 1 - v.life / v.maxLife;
            const x = v.x1 + (v.x2 - v.x1) * progress;
            const y = v.y1 + (v.y2 - v.y1) * progress;
            ctx.shadowBlur = 18; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo(x, y); ctx.stroke();
            ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, y, 4 + Math.sin(stageClock) * 1.5, 0, Math.PI * 2); ctx.fill();
        }
        else if (v.type === 'DUEL_UP') {
            const progress = 1 - v.life / v.maxLife;
            ctx.shadowBlur = 14; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 5 * (1 - progress * 0.45);
            ctx.beginPath(); ctx.moveTo(v.x, v.y + 32); ctx.lineTo(v.x + Math.sin(stageClock * 0.5) * 8, v.y - 24 - progress * 72); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(v.x - 6, v.y + 22); ctx.lineTo(v.x - 4, v.y - progress * 50); ctx.stroke();
        }
        else if (v.type === 'DUEL_DIVE') {
            const progress = 1 - v.life / v.maxLife;
            ctx.shadowBlur = 14; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 6 * (1 - progress * 0.45);
            ctx.beginPath(); ctx.moveTo(v.x, v.y - 22); ctx.lineTo(v.x + Math.sin(stageClock * 0.4) * 5, v.y + progress * 82); ctx.stroke();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(v.x + 7, v.y - 12); ctx.lineTo(v.x + 6, v.y + progress * 55); ctx.stroke();
        }
        else if (v.type === 'DUEL_DOWN') {
            const progress = 1 - v.life / v.maxLife;
            const radius = 18 + progress * 118;
            ctx.shadowBlur = 12; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 4 * (1 - progress * 0.45);
            ctx.beginPath(); ctx.ellipse(v.x, v.y + 8, radius, radius * 0.24, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = v.color; ctx.globalAlpha *= 0.65;
            ctx.fillRect(v.x - radius, v.y + 7, radius * 2, 2);
        }
        else if (v.type === 'DUEL_NEUTRAL') {
            const progress = 1 - v.life / v.maxLife;
            const radius = 14 + progress * 62;
            ctx.shadowBlur = 16; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.arc(v.x, v.y, radius, 0.2 + progress, Math.PI * 1.8 + progress); ctx.stroke();
            for (let spark = 0; spark < 4; spark++) {
                const angle = progress * 6 + spark * Math.PI / 2;
                ctx.fillStyle = '#ffffff'; ctx.fillRect(v.x + Math.cos(angle) * radius - 2, v.y + Math.sin(angle) * radius - 2, 4, 4);
            }
        }
        else if (v.type === 'DUEL_DASH') {
            const progress = 1 - v.life / v.maxLife;
            ctx.shadowBlur = 15; ctx.shadowColor = v.color; ctx.strokeStyle = v.color; ctx.lineWidth = 10 * (1 - progress * 0.5);
            ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo(v.x1 + (v.x2 - v.x1) * progress, v.y1 + (v.y2 - v.y1) * progress); ctx.stroke();
            ctx.globalAlpha *= 0.48; ctx.lineWidth = 3; ctx.strokeStyle = '#ffffff'; ctx.stroke();
        }
        else if (v.type === 'DUEL_HIT') {
            const progress = 1 - v.life / v.maxLife;
            ctx.shadowBlur = 15; ctx.shadowColor = v.color; ctx.fillStyle = v.color;
            ctx.beginPath(); ctx.arc(v.x, v.y, 5 + progress * 25, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
        }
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
