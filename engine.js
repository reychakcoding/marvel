const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fighters = [], stones = [], vfx = [], floaters = [], duelItems = [];
let running = false;
let activeDuelTeam = 'TEAM_A';
let matchOver = false;
let duelItemCooldown = 300;
let duelCoreCooldown = 360;
let duelSuperCooldown = 660;
let duelStageLocked = false;
let screenShake = 0;
const duelPlayerSettings = {
    TEAM_A: { control: 'HUMAN', level: '5' },
    TEAM_B: { control: 'CPU', level: 'ADAPTIVE' }
};
const pressedKeys = new Set();
const justPressedKeys = new Set();
const DUEL_STOCKS = 3;
const DUEL_KO_PERCENT = 165;
const DUEL_KO_MAX_CHANCE = 0.22;
const DUEL_FLYERS = new Set(['ironman', 'thor', 'odinthor', 'captmarvel', 'ultron', 'sentry', 'goblin', 'wanda', 'strange']);
const DUEL_AGILE_IDS = new Set(['wolverine', 'storm', 'spidey_mcu', 'spidey_raimi', 'spidey_tasm', 'deadpool', 'blackpanther', 'daredevil', 'widow']);
const DUEL_RANGED_ATTACKS = new Set(['BEAM', 'LIGHTNING', 'HEX', 'BOMB']);
const DUEL_FX_STYLES = {
    doom: { up: 'rune', ko: 'rune' },
    odinthor: { up: 'lightning', ko: 'lightning' },
    wanda: { up: 'chaos', ko: 'chaos' },
    thanos: { up: 'cosmic', ko: 'blade' },
    sentry: { up: 'solar', ko: 'solar' },
    thor: { up: 'lightning', ko: 'lightning' },
    hulk: { up: 'gamma', ko: 'uppercut' },
    captmarvel: { up: 'binary', ko: 'binary' },
    ultron: { up: 'ion', ko: 'ion' },
    strange: { up: 'rune', ko: 'rune' },
    magneto: { up: 'magnetic', ko: 'magnetic' },
    ironman: { up: 'repulsor', ko: 'repulsor' },
    cap: { up: 'shield', ko: 'shield' },
    wolverine: { up: 'claw', ko: 'claw' },
    cyclops: { up: 'optic', ko: 'beam' },
    storm: { up: 'lightning', ko: 'lightning' },
    colossus: { up: 'steel', ko: 'uppercut' },
    spidey_mcu: { up: 'web', ko: 'web' },
    spidey_raimi: { up: 'web', ko: 'web' },
    spidey_tasm: { up: 'web', ko: 'web' },
    venom: { up: 'symbiote', ko: 'claw' },
    goblin: { up: 'glider', ko: 'glider' },
    deadpool: { up: 'blade', ko: 'blade' },
    blackpanther: { up: 'claw', ko: 'claw' },
    daredevil: { up: 'staff', ko: 'staff' },
    punisher: { up: 'kinetic', ko: 'beam' },
    widow: { up: 'acrobat', ko: 'claw' },
    hawkeye: { up: 'arrow', ko: 'arrow' }
};
const DUEL_UP_MOTIONS = {
    ironman: { velocity: -17.5, drift: 0.7 },
    odinthor: { velocity: -15.8, drift: 1.2 },
    thor: { velocity: -15.8, drift: 1.2 },
    hulk: { velocity: -18.2, drift: 0.35 },
    captmarvel: { velocity: -17.8, drift: 0.8 },
    spidey_mcu: { velocity: -14.8, drift: 2.4 },
    spidey_raimi: { velocity: -14.8, drift: 2.4 },
    spidey_tasm: { velocity: -14.8, drift: 2.4 },
    goblin: { velocity: -16.2, drift: 2 },
    cap: { velocity: -15.2, drift: 1.1 }
};
const DUEL_UP_NAMES = {
    doom: 'Arcane Ascension',
    odinthor: 'Bifrost Breaker',
    wanda: 'Chaos Ascension',
    thanos: 'Titan Meteor',
    sentry: 'Solar Flare Lift',
    thor: 'Stormbreaker Rise',
    hulk: 'Gamma Uppercut',
    captmarvel: 'Binary Flight',
    ultron: 'Repulsor Vector',
    strange: 'Crimson Step',
    magneto: 'Magnetic Launch',
    ironman: 'Repulsor Ascent',
    cap: 'Shield Vault',
    wolverine: 'Adamantium Climb',
    cyclops: 'Optic Recoil',
    storm: 'Tempest Lift',
    colossus: 'Steel Vault',
    spidey_mcu: 'Web Zip',
    spidey_raimi: 'Web Swing',
    spidey_tasm: 'Ricochet Zip',
    venom: 'Symbiote Surge',
    goblin: 'Glider Climb',
    deadpool: 'Katana Vault',
    blackpanther: "Bast's Pounce",
    daredevil: 'Radar Vault',
    punisher: 'Tactical Recoil',
    widow: "Widow's Vault",
    hawkeye: 'Trick Arrow Lift'
};
const DUEL_CORES = [
    { name: 'Power Stone', short: 'P', color: '#a855f7', kind: 'power' },
    { name: 'Space Stone', short: 'Sp', color: '#38bdf8', kind: 'space' },
    { name: 'Reality Stone', short: 'R', color: '#ef4444', kind: 'reality' },
    { name: 'Soul Stone', short: 'So', color: '#f97316', kind: 'soul' },
    { name: 'Time Stone', short: 'T', color: '#22c55e', kind: 'time' },
    { name: 'Mind Stone', short: 'M', color: '#eab308', kind: 'mind' }
];

const DUEL_CONTROLS = {
    TEAM_A: { left: 'KeyA', right: 'KeyD', up: 'KeyW', down: 'KeyS', attack: 'KeyF', special: 'KeyG', guard: 'KeyH', super: 'KeyR', coreNext: 'KeyC', coreUse: 'KeyV' },
    TEAM_B: { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', attack: 'Enter', special: 'ShiftRight', guard: 'ControlRight', super: 'KeyU', coreNext: 'KeyJ', coreUse: 'KeyK' }
};
const DUEL_KEYS = new Set(Object.values(DUEL_CONTROLS).flatMap(controls => Object.values(controls)));
let selected = { type: 'CHAR', id: 'doom', name: 'Doctor Doom' };
let selectedCharacterId = 'doom';
let stageClock = 0, stagePickup = null, stagePickupCooldown = 150;
const STAGE_RULES = {
    BATTLEFIELD: { title: 'Battlefield', detail: 'Three upper platforms reward aerial routes. Fighters can be launched beyond the stage and lose a stock.' },
    OMEGA: { title: 'Omega', detail: 'A low deck with a high center platform and two side routes. The open edges make recovery and knockouts matter.' },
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

function getDuelFxStyle(fighter, action) {
    const profile = DUEL_FX_STYLES[fighter.id] || { up: 'aura', ko: 'uppercut' };
    return profile[action];
}

function addDuelUpEffect(fighter, life = 22) {
    vfx.push({
        type: 'DUEL_UP', x: fighter.x, y: fighter.y - 20,
        color: fighter.pal.e, accent: fighter.pal.s || fighter.pal.p || '#ffffff',
        style: getDuelFxStyle(fighter, 'up'), seed: stageClock,
        life, maxLife: life
    });
}

function getDuelUpMotion(fighter) {
    return DUEL_UP_MOTIONS[fighter.id] || { velocity: -16, drift: 0.8 };
}

function getDuelMoveKit(character) {
    const stats = getDuelStats(character);
    const custom = character.duelKit || {};
    const side = custom.side || {
        name: stats.ranged ? 'Linebreaker Shot' : 'Power Drive',
        desc: 'Drives forward with an advancing attack.',
        style: stats.ranged ? 'beam' : 'dash',
        reach: stats.reach,
        travel: 80
    };
    const up = custom.up || {
        name: DUEL_UP_NAMES[character.id] || 'Rising Dash',
        desc: 'Launches upward with a character-specific trail.',
        trait: 'standard'
    };
    const down = custom.down || {
        name: 'Impact Wave',
        desc: 'Strikes the floor and launches nearby opponents.',
        trait: 'slam'
    };
    return {
        neutral: {
            name: character.special.name,
            description: character.special.description,
            damage: stats.neutralDamage,
            cooldown: character.special.kind === 'guard' ? 24 : 22
        },
        side: {
            name: side.name,
            damage: stats.sideDamage,
            cooldown: side.style === 'beam' ? 22 : 18,
            style: side.style,
            reach: side.reach || stats.reach + 35,
            travel: side.travel || 84
        },
        up: {
            name: up.name,
            damage: 3.8,
            cooldown: 24,
            trait: up.trait || 'standard'
        },
        down: {
            name: down.name,
            damage: 6,
            cooldown: 22,
            trait: down.trait || 'slam'
        },
        neutralDescription: character.special.description,
        sideDescription: side.desc,
        upDescription: up.desc,
        downDescription: down.desc
    };
}

function getDuelSuperKit(character) {
    const stats = getDuelStats(character);
    const customSuper = character.duelKit && character.duelKit.super;
    const kind = customSuper ? customSuper.kind : (stats.ranged ? 'beam' : stats.heavy ? 'slam' : stats.agile ? 'rush' : stats.midrange ? 'control' : 'area');
    const name = customSuper ? customSuper.name : 'Impact Surge';
    const description = customSuper ? customSuper.desc : 'Releases a broad close-range burst with strong knockback.';
    return { name, kind, style: getDuelFxStyle(character, 'up'), description };
}


function updateDuelMoveKit(character) {
    if (!character) return;
    const kit = getDuelMoveKit(character);
    const superKit = getDuelSuperKit(character);
    document.getElementById('duelNeutralName').textContent = kit.neutral.name;
    document.getElementById('duelNeutralDescription').textContent = kit.neutralDescription;
    document.getElementById('duelSideName').textContent = kit.side.name;
    document.getElementById('duelSideDescription').textContent = kit.sideDescription;
    document.getElementById('duelUpName').textContent = kit.up.name;
    document.getElementById('duelUpDescription').textContent = kit.upDescription;
    document.getElementById('duelDownName').textContent = kit.down.name;
    document.getElementById('duelDownDescription').textContent = kit.downDescription;
    document.getElementById('duelSuperName').textContent = superKit.name;
    document.getElementById('duelSuperDescription').textContent = superKit.description;
}

function resize() {
    const arenaWidth = canvas.parentElement.clientWidth;
    const savedWidth = Number(canvas.dataset.stageWidth) || arenaWidth;
    canvas.width = duelStageLocked ? Math.min(savedWidth, arenaWidth) : arenaWidth;
    canvas.height = canvas.parentElement.clientHeight;
    canvas.style.width = duelStageLocked ? `${canvas.width}px` : '';
}

function setDuelStageLocked(locked) {
    if (locked && !duelStageLocked) canvas.dataset.stageWidth = String(canvas.width);
    duelStageLocked = locked;
    if (!locked) delete canvas.dataset.stageWidth;
    resize();
}
window.addEventListener('resize', resize);
resize();

document.getElementById('toggleSidebar').onclick = () => {
    document.getElementById('sidebar').classList.toggle('collapsed');
    setTimeout(resize, 210);
};
if (window.matchMedia('(max-width: 580px)').matches) {
    document.getElementById('sidebar').classList.add('collapsed');
    setTimeout(resize, 210);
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
        ? 'Recover with Up Special. Full duel controls are listed beside the roster.'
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
    document.getElementById('randomFighter').textContent = `Random fighter for ${team === 'TEAM_A' ? 'P1' : 'P2'}`;
}

function updateDuelSlotSettings(team) {
    const prefix = team === 'TEAM_A' ? 'p1' : 'p2';
    const control = document.getElementById(`${prefix}ControlType`).value;
    const level = document.getElementById(`${prefix}CpuLevel`).value;
    duelPlayerSettings[team] = { control, level };
    document.getElementById(`${prefix}CpuLevel`).hidden = control !== 'CPU';
    updateDuelHud();
}

['TEAM_A', 'TEAM_B'].forEach(team => {
    const prefix = team === 'TEAM_A' ? 'p1' : 'p2';
    const control = document.getElementById(`${prefix}ControlType`);
    const level = document.getElementById(`${prefix}CpuLevel`);
    control.value = duelPlayerSettings[team].control;
    level.value = duelPlayerSettings[team].level;
    control.onchange = () => updateDuelSlotSettings(team);
    level.onchange = () => updateDuelSlotSettings(team);
    updateDuelSlotSettings(team);
});

document.getElementById('randomFighter').onclick = () => {
    if (running) {
        log('Pause the match before changing fighters.', '#f0ad43');
        return;
    }
    const character = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    document.querySelectorAll('.char-card').forEach(card => {
        card.classList.toggle('selected', card.querySelector('.c-title').textContent === character.name);
    });
    pickItem('CHAR', character.id, character.name);
    if (document.getElementById('gameMode').value === '1V1') assignDuelFighter(character, activeDuelTeam);
};

document.getElementById('toggleFighterPanel').onclick = event => {
    const main = document.querySelector('.main');
    const closed = main.classList.toggle('fighter-panel-closed');
    event.currentTarget.setAttribute('aria-expanded', String(!closed));
    event.currentTarget.textContent = closed ? 'Show fighter panel' : 'Hide fighter panel';
    setDuelStageLocked(closed);
    setTimeout(resize, 210);
};

window.addEventListener('keydown', event => {
    if (document.getElementById('gameMode').value === '1V1' && DUEL_KEYS.has(event.code)) {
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
document.getElementById('gameMode').addEventListener('change', event => {
    if (event.target.value !== '1V1') {
        document.querySelector('.main').classList.remove('fighter-panel-closed');
        setDuelStageLocked(false);
        document.getElementById('toggleFighterPanel').hidden = true;
        document.getElementById('arenaPrompt').hidden = false;
    }
});

function triggerUltBanner(text) {
    const b = document.getElementById('ultBanner');
    b.textContent = text;
    b.classList.add('show');
    setTimeout(() => b.classList.remove('show'), 1800);
}

function duelFloorY() {
    return canvas.height * 0.62;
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
        flightFuel: 70, flightLocked: false, upSpecialFrames: 0, downSpecialFrames: 0,
        duelCores: [], selectedCore: 0, coreCooldowns: {},
        superReady: false, coreDamageTimer: 0, cpuBrain: { thinkFrames: 0 }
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
            f.koExecution = null;
            f.koAttackFrames = 0;
            f.koAttackStyle = null;
            f.stunTimer = 0;
            f.grounded = true;
            f.invulnerable = 0;
            f.duelGuard = false;
            f.duelGuardTimer = 0;
            f.flightFuel = 70;
            f.flightLocked = false;
            f.upSpecialFrames = 0;
            f.upSpecialSide = 0;
            f.upSpecialVelocity = 0;
            f.upSpecialDrift = 0;
            f.downSpecialFrames = 0;
            f.downSpecialPending = null;
            f.duelCounterTimer = 0;
            f.shieldTimer = 0;
            f.itemDamageTimer = 0;
            f.itemKnockbackTimer = 0;
            f.specialCooldowns = { neutral: 0, side: 0, up: 0, down: 0 };
            f.duelCores = [];
            f.coreCooldowns = {};
            f.selectedCore = 0;
            f.superReady = false;
            f.coreDamageTimer = 0;
        });
        duelItems = [];
        duelItemCooldown = 300;
        duelCoreCooldown = 360;
        duelSuperCooldown = 660;
        matchOver = false;
        updateDuelHud();
        log('Rematch — stocks restored.', '#f0ad43');
    }
    pressedKeys.clear();
    justPressedKeys.clear();
    running = !running;
    e.target.textContent = running ? 'Pause' : 'Resume';
    e.target.style.background = running ? '#d49131' : '#bb3039';
    document.getElementById('toggleFighterPanel').hidden = !isDuel || fighters.length < 2;
    document.getElementById('arenaPrompt').hidden = running;
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; vfx = []; floaters = []; duelItems = []; stagePickup = null; stagePickupCooldown = 150; stageClock = 0; running = false; matchOver = false;
    duelItemCooldown = 300;
    duelCoreCooldown = 360;
    duelSuperCooldown = 660;
    setDuelStageLocked(false);
    document.querySelector('.main').classList.remove('fighter-panel-closed');
    const panelToggle = document.getElementById('toggleFighterPanel');
    panelToggle.hidden = true;
    panelToggle.textContent = 'Hide fighter panel';
    panelToggle.setAttribute('aria-expanded', 'true');
    document.getElementById('arenaPrompt').hidden = false;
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
    const playerLabel = fighter => {
        if (!fighter) return 'Choose a fighter';
        const settings = duelPlayerSettings[fighter.team];
        return settings.control === 'CPU' ? `${fighter.name} · CPU L${getCpuLevel(fighter)}` : fighter.name;
    };
    const updateInventory = (fighter, team) => {
        const holder = document.getElementById(team === 'TEAM_B' ? 'p2CoreInventory' : 'p1CoreInventory');
        holder.replaceChildren();
        if (!fighter) return;
        fighter.duelCores.forEach((name, index) => {
            const core = DUEL_CORES.find(candidate => candidate.name === name);
            if (!core) return;
            const gem = document.createElement('span');
            gem.className = `core-chip${index === fighter.selectedCore ? ' selected' : ''}`;
            gem.style.backgroundColor = core.color;
            gem.style.color = core.color;
            const cooldown = fighter.coreCooldowns[name] || 0;
            gem.title = `${name}${cooldown > 0 ? ` · ${Math.ceil(cooldown / 60)}s cooldown` : ' · ready'}`;
            holder.appendChild(gem);
        });
    };
    const updateSuper = (fighter, team) => {
        const id = team === 'TEAM_B' ? 'p2SuperStatus' : 'p1SuperStatus';
        const status = document.getElementById(id);
        const kit = fighter ? getDuelSuperKit(fighter) : null;
        status.textContent = fighter && fighter.superReady ? 'SUPER READY' : 'SUPER: FIND ORB';
        const key = team === 'TEAM_B' ? 'U' : 'R';
        status.title = kit ? `${kit.name} · ${key} to activate` : 'Collect the rainbow Super Orb';
        status.classList.toggle('ready', Boolean(fighter && fighter.superReady));
    };
    document.getElementById('p1Name').textContent = playerLabel(p1);
    document.getElementById('p1Stocks').textContent = p1 ? '◆ '.repeat(p1.stocks).trim() || 'OUT' : '◆ ◆ ◆';
    document.getElementById('p1Percent').textContent = `${Math.floor(p1 ? p1.percent : 0)}%`;
    document.getElementById('p1Power').textContent = p1 ? `${availableSpecials(p1)}/4 MOVES READY` : 'Ready';
    document.getElementById('p1FlightFill').style.width = p1 && p1.duelCanFly ? `${Math.max(0, p1.flightFuel / 70 * 100)}%` : '0%';
    document.getElementById('p1Flight').classList.toggle('available', Boolean(p1 && p1.duelCanFly));

    document.getElementById('p2Name').textContent = playerLabel(p2);
    document.getElementById('p2Stocks').textContent = p2 ? '◆ '.repeat(p2.stocks).trim() || 'OUT' : '◆ ◆ ◆';
    document.getElementById('p2Percent').textContent = `${Math.floor(p2 ? p2.percent : 0)}%`;
    document.getElementById('p2Power').textContent = p2 ? `${availableSpecials(p2)}/4 MOVES READY` : 'Ready';
    document.getElementById('p2FlightFill').style.width = p2 && p2.duelCanFly ? `${Math.max(0, p2.flightFuel / 70 * 100)}%` : '0%';
    document.getElementById('p2Flight').classList.toggle('available', Boolean(p2 && p2.duelCanFly));
    updateInventory(p1, 'TEAM_A');
    updateInventory(p2, 'TEAM_B');
    updateSuper(p1, 'TEAM_A');
    updateSuper(p2, 'TEAM_B');
}

function duelPlatforms(stageId) {
    const floor = duelFloorY();
    const platforms = [{ left: canvas.width * 0.16, right: canvas.width * 0.84, top: floor }];
    if (stageId === 'BATTLEFIELD') {
        platforms.push(
            { left: canvas.width * 0.2, right: canvas.width * 0.38, top: canvas.height * 0.5 },
            { left: canvas.width * 0.405, right: canvas.width * 0.595, top: canvas.height * 0.38 },
            { left: canvas.width * 0.62, right: canvas.width * 0.8, top: canvas.height * 0.5 }
        );
    } else {
        platforms.push(
            { left: canvas.width * 0.22, right: canvas.width * 0.37, top: canvas.height * 0.5 },
            { left: canvas.width * 0.37, right: canvas.width * 0.63, top: canvas.height * 0.39 },
            { left: canvas.width * 0.63, right: canvas.width * 0.78, top: canvas.height * 0.5 }
        );
    }
    return platforms;
}

function getCpuLevel(fighter) {
    const settings = duelPlayerSettings[fighter.team];
    if (settings.level !== 'ADAPTIVE') return Number(settings.level);
    const opponent = fighters.find(other => other.team !== fighter.team && other.stocks > 0);
    if (!opponent) return 5;
    const stockAdvantage = opponent.stocks - fighter.stocks;
    const damageAdvantage = (opponent.percent - fighter.percent) / 38;
    return Math.max(1, Math.min(9, Math.round(5 + stockAdvantage * 2 + damageAdvantage)));
}

function getCpuDuelInput(fighter) {
    const opponent = fighters.find(other => other.team !== fighter.team && other.stocks > 0);
    if (!opponent) return {};
    const level = getCpuLevel(fighter);
    const dx = opponent.x - fighter.x;
    const dy = opponent.y - fighter.y;
    const distance = Math.abs(dx);
    const attackRange = fighter.duelStats.reach;
    const wantsSpace = distance < Math.max(48, attackRange * (fighter.duelStats.ranged ? 0.55 : 0.42));
    const approach = wantsSpace ? -Math.sign(dx) : Math.sign(dx);
    const attackChance = 0.006 + level * 0.003;
    const specialChance = 0.004 + level * 0.004;
    const controls = {
        left: approach < 0,
        right: approach > 0,
        up: dy < -28,
        down: dy > 32,
        jump: fighter.grounded && (dy < -32 || (distance < 180 && Math.random() < 0.002 + level * 0.002)),
        attack: distance < attackRange + 20 && Math.random() < attackChance,
        special: distance < attackRange + 170 && Math.random() < specialChance,
        guard: false,
        guardPressed: false,
        super: fighter.superReady && (opponent.percent > 75 || distance < 190) && Math.random() < 0.002 + level * 0.004,
        coreNext: false,
        coreUse: false
    };
    controls.guardPressed = distance < 145 && opponent.cd <= 2 && Math.random() < 0.008 + level * 0.009;
    controls.guard = controls.guardPressed && Math.random() < 0.55;
    if (fighter.duelCores.length) {
        const available = fighter.duelCores.findIndex(name => (fighter.coreCooldowns[name] || 0) <= 0);
        if (available >= 0 && Math.random() < 0.002 + level * 0.003) {
            fighter.selectedCore = available;
            controls.coreUse = true;
        }
    }
    return controls;
}

function activeDuelInput(fighter) {
    if (duelPlayerSettings[fighter.team].control === 'CPU') return getCpuDuelInput(fighter);
    const controls = DUEL_CONTROLS[fighter.team];
    return {
        left: pressedKeys.has(controls.left),
        right: pressedKeys.has(controls.right),
        up: pressedKeys.has(controls.up),
        down: pressedKeys.has(controls.down),
        jump: justPressedKeys.has(controls.up),
        attack: justPressedKeys.has(controls.attack),
        special: justPressedKeys.has(controls.special),
        guardPressed: justPressedKeys.has(controls.guard),
        guard: pressedKeys.has(controls.guard),
        super: justPressedKeys.has(controls.super),
        coreNext: justPressedKeys.has(controls.coreNext),
        coreUse: justPressedKeys.has(controls.coreUse)
    };
}

function duelKnockbackScale(percent) {
    return Math.min(5.2, 1 + Math.pow(Math.max(0, percent) / 100, 1.15) * 1.25);
}

function startDuelExecution(attacker, defender, direction, styleOverride) {
    const style = styleOverride || getDuelFxStyle(attacker, 'ko');
    const frames = 22;
    defender.koExecution = {
        style, direction, frames, maxFrames: frames,
        velX: direction * (style === 'uppercut' ? 4.2 : 7.2),
        velY: style === 'uppercut' ? -14 : -11.5
    };
    defender.invulnerable = frames;
    attacker.koAttackFrames = 14;
    attacker.koAttackStyle = style;
    attacker.koAttackDirection = direction;
    vfx.push({
        type: 'DUEL_KO', x1: attacker.x, y1: attacker.y - 34,
        x2: defender.x, y2: defender.y - 32, style,
        color: attacker.pal.e, accent: attacker.pal.s || attacker.pal.p || '#ffffff',
        life: 32, maxLife: 32
    });
    screenShake = Math.max(screenShake, 12);
}
function duelHit(attacker, defender, moveType, direction, damageOverride, extraEffect = null) {
    if (defender.invulnerable > 0 || defender.stocks <= 0 || defender.koExecution) return false;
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
        screenShake = Math.max(screenShake, 4);
        return false;
    }
    const specialMove = moveType !== 'attack';
    const baseDamage = damageOverride || attacker.duelStats.attackDamage;
    const coreBoost = attacker.coreDamageTimer > 0 ? 1.2 : 1;
    const damage = baseDamage * (attacker.itemDamageTimer > 0 ? 1.2 : 1) * coreBoost;
    defender.percent += damage;
    const horizontalDirection = typeof direction === 'number'
        ? direction
        : (direction === 'LEFT' ? -1 : direction === 'RIGHT' ? 1 : (defender.x >= attacker.x ? 1 : -1));
    const impactScale = duelKnockbackScale(defender.percent);
    const itemForce = attacker.itemKnockbackTimer > 0 ? 1.25 : 1;
    const moveForce = moveType === 'up' ? 0.7 : moveType === 'attack' ? 0.9 : 1.12;
    let launchX = horizontalDirection * 5.1 * impactScale * moveForce * itemForce / defender.duelStats.weight;
    let launchY = -Math.max(2.8, 4.3 * impactScale * moveForce / defender.duelStats.weight);
    if (moveType === 'up') {
        const launchBonus = extraEffect === 'launch' ? 1.3 : 1;
        launchY = -6.4 * impactScale * launchBonus / defender.duelStats.weight;
    }
    if (moveType === 'down') launchY = -5.3 * impactScale / defender.duelStats.weight;
    if (defender.duelGuard) {
        defender.percent -= damage * 0.45;
        launchX *= 0.38;
        launchY *= 0.38;
        defender.shieldTimer = 8;
    } else {
        const appliesSnare = (specialMove && attacker.special.kind === 'snare') || extraEffect === 'snare';
        defender.stunTimer = appliesSnare ? 19 : 9;
    }
    if ((specialMove && attacker.special.kind === 'siphon') || extraEffect === 'siphon') {
        attacker.percent = Math.max(0, attacker.percent - Math.min(2.5, damage * 0.35));
    }
    addDamage(defender.x, defender.y - 30, damage, attacker.pal.e);
    if (!defender.duelGuard && defender.percent >= DUEL_KO_PERCENT) {
        const chance = Math.min(DUEL_KO_MAX_CHANCE, 0.015 + (defender.percent - DUEL_KO_PERCENT) * 0.0013 + (specialMove ? 0.02 : 0));
        if (Math.random() < chance) {
            startDuelExecution(attacker, defender, horizontalDirection);
            return true;
        }
    }
    defender.velY = launchY;
    defender.velX = (defender.velX || 0) + launchX;
    defender.grounded = false;
    defender.invulnerable = 12;
    vfx.push({ type: 'DUEL_HIT', x: defender.x, y: defender.y - 30, color: attacker.pal.e, life: 15, maxLife: 15 });
    screenShake = Math.max(screenShake, Math.min(6, impactScale * 1.2));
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
        const motion = getDuelUpMotion(attacker);
        const trait = move.trait || 'standard';
        attacker.upSpecialSide = side;
        attacker.upSpecialVelocity = motion.velocity;
        attacker.upSpecialDrift = motion.drift * (trait === 'carry' ? 1.45 : 1);
        attacker.upSpecialFrames = 9;
        attacker.velY = motion.velocity;
        if (trait === 'recoil') attacker.velX = -side * 4.5;
        if (trait === 'guard') {
            attacker.duelGuardTimer = Math.max(attacker.duelGuardTimer, 24);
            attacker.invulnerable = Math.max(attacker.invulnerable, 10);
        } else {
            attacker.invulnerable = Math.max(attacker.invulnerable, 5);
        }
        attacker.grounded = false;
        addDuelUpEffect(attacker, 100);
        if (Math.abs(dx) < 84 && Math.abs(dy) < 132) {
            duelHit(attacker, target, 'up', side, move.damage, trait);
        }
    } else if (moveType === 'down') {
        const trait = move.trait || 'slam';
        if (trait === 'guard') {
            attacker.duelGuardTimer = 105;
            if (attacker.id === 'daredevil' || attacker.id === 'widow' || attacker.id === 'cap') {
                attacker.duelCounterTimer = 90;
            }
            vfx.push({ type: 'DUEL_NEUTRAL', x: attacker.x, y: attacker.y - 35, color: attacker.pal.e, life: 24, maxLife: 24 });
        } else {
            if (!attacker.grounded) {
                attacker.downSpecialFrames = 8;
                attacker.downSpecialPending = { damage: move.damage, trait };
                attacker.velY = Math.max(attacker.velY, 8.5);
                vfx.push({ type: 'DUEL_DIVE', x: attacker.x, y: attacker.y - 20, color: attacker.pal.e, life: 15, maxLife: 15 });
            } else {
                if (Math.hypot(dx, dy) < (attacker.duelStats.ranged ? 150 : 126)) {
                    duelHit(attacker, target, 'down', side, move.damage, trait === 'snare' ? 'snare' : null);
                }
            }
            vfx.push({ type: 'DUEL_DOWN', x: attacker.x, y: attacker.y - 8, color: attacker.pal.e, life: 24, maxLife: 24 });
        }
    } else if (moveType === 'side') {
        attacker.dir = side;
        if (move.style === 'beam') {
            const reach = move.reach;
            const canHit = dx * side > 0 && Math.abs(dx) < reach && Math.abs(dy) < 120;
            vfx.push({ type: 'SPECIAL_PROJECTILE', x1: attacker.x + side * 20, y1: attacker.y - 35, x2: attacker.x + side * reach, y2: attacker.y - 35, color: attacker.pal.e, life: 18, maxLife: 18 });
            if (canHit) duelHit(attacker, target, 'side', side, move.damage, attacker.id === 'spidey_tasm' ? 'snare' : null);
        } else {
            const travel = Math.min(move.travel, Math.max(0, Math.abs(dx) - 48));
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
        } else if (kind === 'beam' || kind === 'volley') {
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
}

function performDuelCore(fighter, target) {
    if (!fighter.duelCores.length) return;
    const index = Math.min(fighter.selectedCore, fighter.duelCores.length - 1);
    const name = fighter.duelCores[index];
    const stone = DUEL_CORES.find(candidate => candidate.name === name);
    if (!stone || (fighter.coreCooldowns[name] || 0) > 0) return;
    const direction = target.x >= fighter.x ? 1 : -1;
    const originX = fighter.x, originY = fighter.y - 30;
    fighter.coreCooldowns[name] = 540;

    if (stone.kind === 'power') {
        fighter.coreDamageTimer = 420;
        fighter.itemKnockbackTimer = Math.max(fighter.itemKnockbackTimer, 420);
        vfx.push({ type: 'DUEL_SUPER', x: originX, y: originY, color: stone.color, accent: '#f3e8ff', style: 'area', life: 26, maxLife: 26 });
    } else if (stone.kind === 'space') {
        const destX = Math.max(canvas.width * 0.14, Math.min(canvas.width * 0.86, target.x + direction * 54));
        fighter.x = destX;
        fighter.y = Math.min(duelFloorY(), target.y);
        fighter.velY = 0;
        fighter.dir = -direction;
        fighter.invulnerable = Math.max(fighter.invulnerable, 16);
        vfx.push({ type: 'DUEL_DASH', x1: originX, y1: originY, x2: fighter.x, y2: fighter.y - 30, color: stone.color, life: 22, maxLife: 22 });
        vfx.push({ type: 'DUEL_NEUTRAL', x: fighter.x, y: fighter.y - 30, color: stone.color, life: 20, maxLife: 20 });
    } else if (stone.kind === 'reality') {
        fighter.shieldTimer = Math.max(fighter.shieldTimer, 220);
        target.duelGuardTimer = 0;
        target.shieldTimer = 0;
        vfx.push({ type: 'DUEL_SUPER', x: originX, y: originY, color: stone.color, accent: '#fee2e2', style: 'control', life: 26, maxLife: 26 });
    } else if (stone.kind === 'soul') {
        if (Math.hypot(target.x - fighter.x, target.y - fighter.y) < 220) {
            fighter.percent = Math.max(0, fighter.percent - 15);
            target.percent += 15;
            addDamage(target.x, target.y - 34, 15, stone.color);
            vfx.push({ type: 'SPECIAL_PROJECTILE', x1: target.x, y1: target.y - 30, x2: originX, y2: originY, color: stone.color, life: 20, maxLife: 20 });
        } else {
            fighter.percent = Math.max(0, fighter.percent - 12);
            vfx.push({ type: 'DUEL_NEUTRAL', x: originX, y: originY, color: stone.color, life: 22, maxLife: 22 });
        }
    } else if (stone.kind === 'time') {
        fighter.percent = Math.max(0, fighter.percent - 30);
        Object.keys(fighter.specialCooldowns).forEach(move => { fighter.specialCooldowns[move] = 0; });
        vfx.push({ type: 'DUEL_SUPER', x: originX, y: originY, color: stone.color, accent: '#dcfce7', style: 'control', life: 28, maxLife: 28 });
    } else if (stone.kind === 'mind') {
        if (Math.hypot(target.x - fighter.x, target.y - fighter.y) < 210) {
            target.stunTimer = Math.max(target.stunTimer, 42);
            duelHit(fighter, target, 'neutral', direction, 8);
        }
        vfx.push({ type: 'DUEL_NEUTRAL', x: originX, y: originY, color: stone.color, life: 26, maxLife: 26 });
    }

    log(`${fighter.name} channeled the ${name}!`, stone.color);
    updateDuelHud();
}
function performDuelSuper(fighter, target) {
    if (!fighter.superReady || target.invulnerable > 0) return;
    const kit = getDuelSuperKit(fighter);
    fighter.superReady = false;
    triggerUltBanner(`${fighter.name} — ${kit.name}`);
    log(`${fighter.name} unleashed ${kit.name}.`, fighter.pal.e);
    const dx = target.x - fighter.x;
    const dy = target.y - fighter.y;
    const distance = Math.hypot(dx, dy);
    const direction = dx >= 0 ? 1 : -1;
    const range = kit.kind === 'beam' ? 510 : kit.kind === 'control' ? 340 : 285;
    if (kit.kind === 'rush' && distance < 390) {
        const fromX = fighter.x;
        fighter.x = Math.max(canvas.width * 0.08, Math.min(canvas.width * 0.92, target.x - direction * 46));
        fighter.lungeX = direction * 18;
        vfx.push({ type: 'DUEL_DASH', x1: fromX, y1: fighter.y - 30, x2: fighter.x, y2: fighter.y - 30, color: fighter.pal.e, life: 26, maxLife: 26 });
    }
    if (distance <= range && Math.abs(dy) < (kit.kind === 'beam' ? 170 : 190)) {
        if (kit.kind === 'slam') {
            duelHit(fighter, target, 'down', direction, 25);
            vfx.push({ type: 'DUEL_DOWN', x: target.x, y: target.y, color: fighter.pal.e, life: 28, maxLife: 28 });
        } else {
            if (kit.kind === 'control') target.stunTimer = Math.max(target.stunTimer, 12);
            duelHit(fighter, target, 'neutral', direction, kit.kind === 'beam' ? 19 : kit.kind === 'rush' ? 22 : 21);
        }
    }
    const style = kit.kind;
    vfx.push({ type: 'DUEL_SUPER', x: target.x, y: target.y - 30, color: fighter.pal.e, accent: fighter.pal.s || '#ffffff', style, life: 38, maxLife: 38 });
    if (kit.kind === 'slam') screenShake = Math.max(screenShake, 9);
}

function performInfinitySnap(snapper) {
    const victim = fighters.find(other => other.team !== snapper.team && other.stocks > 0);
    snapper.duelCores = [];
    snapper.coreCooldowns = {};
    snapper.selectedCore = 0;
    snapper.invulnerable = Math.max(snapper.invulnerable, 50);
    screenShake = Math.max(screenShake, 22);
    triggerUltBanner(`${snapper.name} — INFINITY SNAP!`);
    log(`${snapper.name} assembled all 6 Infinity Stones and SNAPPED!`, '#facc15');

    const dustMotes = [];
    if (victim) {
        for (let i = 0; i < 42; i++) {
            dustMotes.push({
                x: victim.x + (Math.random() - 0.5) * 34,
                y: victim.y - Math.random() * 58,
                vx: (Math.random() - 0.25) * 2.6,
                vy: -0.6 - Math.random() * 2.2,
                size: 2 + Math.random() * 3,
                color: i % 3 === 0 ? '#facc15' : (i % 2 === 0 ? '#a855f7' : '#94a3b8')
            });
        }
    }

    vfx.push({
        type: 'DUEL_SNAP',
        x: snapper.x,
        y: snapper.y - 34,
        tx: victim ? victim.x : canvas.width / 2,
        ty: victim ? victim.y - 32 : duelFloorY() - 32,
        motes: dustMotes,
        life: 52,
        maxLife: 52
    });

    if (victim) {
        loseDuelStock(victim);
    }
    updateDuelHud();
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
    if (duelCoreCooldown > 0) duelCoreCooldown--;
    if (duelCoreCooldown <= 0 && duelItems.filter(item => item.type === 'CORE').length < 2) {
        const claimed = new Set([
            ...fighters.flatMap(fighter => fighter.duelCores || []),
            ...duelItems.filter(item => item.type === 'CORE').map(item => item.core)
        ]);
        const available = DUEL_CORES.filter(stone => !claimed.has(stone.name));
        if (available.length) {
            const stone = available[Math.floor(Math.random() * available.length)];
            duelItems.push({
                type: 'CORE', core: stone.name, color: stone.color,
                x: canvas.width * (0.2 + Math.random() * 0.6),
                y: -24, vy: 1.15, landed: false
            });
        }
        duelCoreCooldown = 360 + Math.floor(Math.random() * 210);
    }
    if (duelSuperCooldown > 0) duelSuperCooldown--;
    if (duelSuperCooldown <= 0 &&
        !duelItems.some(item => item.type === 'SUPER') &&
        fighters.some(fighter => fighter.stocks > 0 && !fighter.superReady)) {
        duelItems.push({
            type: 'SUPER', x: canvas.width * (0.25 + Math.random() * 0.5),
            y: -24, vy: 0.9, landed: false
        });
        duelSuperCooldown = 780 + Math.floor(Math.random() * 360);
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
        const collector = fighters.find(f => {
            if (f.stocks <= 0 || Math.hypot(f.x - item.x, f.y - item.y) >= 34) return false;
            if (item.type === 'CORE' && f.duelCores.includes(item.core)) return false;
            if (item.type === 'SUPER' && f.superReady) return false;
            return true;
        });
        if (!collector) continue;
        if (item.type === 'POWER') collector.itemDamageTimer = 600;
        if (item.type === 'LAUNCH') collector.itemKnockbackTimer = 600;
        if (item.type === 'SHIELD') collector.shieldTimer = 300;
        if (item.type === 'CORE') {
            collector.duelCores.push(item.core);
            collector.selectedCore = collector.duelCores.length - 1;
            log(`${collector.name} claimed the ${item.core} (${collector.duelCores.length}/6).`, item.color);
            vfx.push({ type: 'RING', x: item.x, y: item.y, color: item.color, maxR: 62, life: 16 });
            duelItems.splice(i, 1);
            if (collector.duelCores.length >= 6) {
                performInfinitySnap(collector);
            }
            continue;
        } else if (item.type === 'SUPER') {
            collector.superReady = true;
            log(`${collector.name} caught a Super Orb. ${getDuelSuperKit(collector).name} is ready.`, '#f4d15b');
        } else {
            log(`${collector.name} picked up ${item.type.toLowerCase()} gear.`, '#e8b866');
        }
        vfx.push({ type: 'RING', x: item.x, y: item.y, color: item.color || (item.type === 'SUPER' ? '#f4d15b' : '#e8b866'), maxR: 62, life: 16 });
        duelItems.splice(i, 1);
    }
    updateDuelHud();
}

function loseDuelStock(fighter) {
    fighter.stocks--;
    fighter.koExecution = null;
    fighter.koAttackFrames = 0;
    if (fighter.stocks > 0 && fighter.duelCores.length) {
        const dropX = Math.max(26, Math.min(canvas.width - 26, fighter.x));
        const dropY = Math.max(36, Math.min(duelFloorY() - 24, fighter.y));
        fighter.duelCores.forEach((stoneName, index) => {
            const stone = DUEL_CORES.find(candidate => candidate.name === stoneName);
            if (!stone) return;
            duelItems.push({
                type: 'CORE', core: stoneName, color: stone.color,
                x: Math.max(22, Math.min(canvas.width - 22, dropX + (index - 2.5) * 14)),
                y: dropY, vy: -1.8, landed: false
            });
        });
        fighter.duelCores = [];
        fighter.coreCooldowns = {};
        fighter.selectedCore = 0;
        log(`${fighter.name} scattered their Infinity Stones on KO!`, '#e8b866');
    }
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
        fighter.upSpecialVelocity = 0;
        fighter.upSpecialDrift = 0;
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
        if (f.koAttackFrames > 0) f.koAttackFrames--;
        if (f.koExecution) {
            const execution = f.koExecution;
            const previousX = f.x, previousY = f.y - 30;
            f.x += execution.velX;
            f.y += execution.velY;
            execution.velX *= 0.96;
            execution.velY += 0.38;
            execution.frames--;
            if (execution.frames % 3 === 0) {
                vfx.push({
                    type: 'DUEL_KO_TRAIL', x1: previousX, y1: previousY,
                    x2: f.x, y2: f.y - 30, style: execution.style,
                    color: f.pal.e, accent: f.pal.s || f.pal.p || '#ffffff',
                    life: 12, maxLife: 12
                });
            }
            if (execution.frames <= 0) loseDuelStock(f);
            return;
        }
        const controls = activeDuelInput(f);
        f.phase += 0.11;
        f.lungeX *= 0.72;
        if (f.coreDamageTimer > 0) f.coreDamageTimer--;
        if (f.cd > 0) f.cd--;
        Object.keys(f.specialCooldowns).forEach(move => {
            if (f.specialCooldowns[move] > 0) f.specialCooldowns[move]--;
        });
        Object.keys(f.coreCooldowns).forEach(core => {
            if (f.coreCooldowns[core] > 0) f.coreCooldowns[core]--;
        });
        if (f.stunTimer > 0) f.stunTimer--;
        if (f.invulnerable > 0) f.invulnerable--;
        if (f.shieldTimer > 0) f.shieldTimer--;
        if (f.itemDamageTimer > 0) f.itemDamageTimer--;
        if (f.itemKnockbackTimer > 0) f.itemKnockbackTimer--;
        if (f.duelGuardTimer > 0) f.duelGuardTimer--;
        if (f.duelCounterTimer > 0) f.duelCounterTimer--;
        f.duelGuard = (controls.guard && f.stunTimer === 0) || f.duelGuardTimer > 0 || f.shieldTimer > 0;

        if (controls.coreNext && f.duelCores.length) {
            f.selectedCore = (f.selectedCore + 1) % f.duelCores.length;
            updateDuelHud();
        }
        const opponent = fighters.find(other => other.team !== f.team && other.stocks > 0);
        if (opponent && controls.coreUse && f.stunTimer === 0) performDuelCore(f, opponent);
        if (opponent && controls.super && f.stunTimer === 0) performDuelSuper(f, opponent);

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
            f.velY = f.upSpecialVelocity || -16;
            f.velX = (f.velX || 0) * 0.5 + f.upSpecialSide * (f.upSpecialDrift || 0.8);
            f.upSpecialFrames--;
            addDuelUpEffect(f, 70);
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
        f.y = Math.max(-canvas.height * 0.36, f.y);

        if (f.duelGuard) f.shieldTimer = Math.max(f.shieldTimer, 2);
        if (controls.attack && f.stunTimer === 0) {
            if (opponent) performDuelAttack(f, opponent);
        }
        if (controls.special && f.stunTimer === 0) {
            if (opponent) performDuelSpecial(f, opponent, controls);
        }
        if (f.y > canvas.height + 24 || f.x < -45 || f.x > canvas.width + 45 || f.y < -canvas.height * 0.34) {
            loseDuelStock(f);
        }
    });
    fighters.forEach(f => {
        const opponent = fighters.find(other => other.team !== f.team && other.stocks > 0);
        if (!opponent || f.stocks <= 0 || f.koExecution || opponent.koExecution) return;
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
    const haze = context.createLinearGradient(0, floor + 22, 0, height + height * 0.4);
    haze.addColorStop(0, 'rgba(4,8,12,0.1)');
    haze.addColorStop(1, 'rgba(4,8,12,0.86)');
    context.fillStyle = haze;
    context.fillRect(0, floor + 22, width, height - floor + height * 0.4);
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
        const color = item.color || colors[item.type] || '#ffffff';
        const pulse = 1 + Math.sin(stageClock / 8) * 0.08;
        context.save();
        context.translate(item.x, item.y);
        context.scale(pulse, pulse);
        context.shadowBlur = 18;
        context.shadowColor = color;
        if (item.type === 'SUPER') {
            const rainbow = context.createLinearGradient(-14, -14, 14, 14);
            ['#ff4d5a', '#ffb84d', '#fff36a', '#54dc78', '#4bb9ff', '#bd71ff'].forEach((hue, index, list) => {
                rainbow.addColorStop(index / (list.length - 1), hue);
            });
            context.fillStyle = rainbow;
            context.beginPath(); context.arc(0, 0, 12, 0, Math.PI * 2); context.fill();
            context.strokeStyle = '#ffffff'; context.lineWidth = 2;
            context.beginPath(); context.arc(0, 0, 17 + Math.sin(stageClock / 5) * 2, 0, Math.PI * 2); context.stroke();
            context.fillStyle = '#ffffff'; context.font = '700 10px "IBM Plex Mono", monospace';
            context.textAlign = 'center'; context.textBaseline = 'middle'; context.fillText('S', 0, 0);
        } else if (item.type === 'CORE') {
            context.fillStyle = color;
            context.beginPath();
            context.ellipse(0, 0, 8.5, 11.5, 0, 0, Math.PI * 2);
            context.fill();

            context.shadowBlur = 0;
            context.strokeStyle = 'rgba(255,255,255,0.65)';
            context.lineWidth = 1.2;
            context.beginPath();
            context.ellipse(0, 0, 5, 7.5, 0, 0, Math.PI * 2);
            context.stroke();

            context.fillStyle = 'rgba(255,255,255,0.88)';
            context.beginPath();
            context.ellipse(-2.5, -4, 2, 3.5, -0.35, 0, Math.PI * 2);
            context.fill();
        } else {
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
        }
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

function drawDuelUpEffect(context, effect, progress) {
    const tail = 92 + progress * 78;
    const sway = Math.sin((stageClock + effect.seed) * 0.16) * 8;
    const x = effect.x, y = effect.y;
    const style = effect.style;
    context.save();
    context.globalAlpha *= 1 - progress * 0.58;
    context.lineCap = 'round';
    context.shadowBlur = 28;
    context.shadowColor = effect.color;
    context.strokeStyle = effect.color;
    context.lineWidth = 9 * (1 - progress * 0.4);
    const plume = context.createLinearGradient(0, y + 4, 0, y + tail);
    plume.addColorStop(0, '#ffffff');
    plume.addColorStop(0.1, effect.accent);
    plume.addColorStop(0.24, effect.color);
    plume.addColorStop(0.48, 'rgba(255,255,255,0.84)');
    plume.addColorStop(0.72, effect.color);
    plume.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = plume;
    context.beginPath();
    context.moveTo(x - 8, y + 4);
    context.lineTo(x + 8, y + 4);
    for (let edge = 1; edge <= 8; edge++) {
        const t = edge / 8;
        const wave = Math.sin(edge * 2.4 + effect.seed + stageClock * 0.28) * (8 + t * 15);
        context.lineTo(x + 8 + wave, y + 4 + tail * t);
    }
    for (let edge = 8; edge >= 1; edge--) {
        const t = edge / 8;
        const wave = Math.sin(edge * 2.4 + effect.seed + stageClock * 0.28 + 1.4) * (8 + t * 15);
        context.lineTo(x - 8 + wave, y + 4 + tail * t);
    }
    context.closePath();
    context.fill();

    if (style === 'lightning') {
        context.beginPath();
        context.moveTo(x, y + 10);
        for (let point = 1; point <= 7; point++) {
            const t = point / 7;
            context.lineTo(x + Math.sin(point * 4 + effect.seed) * (8 + t * 7), y + 10 + tail * t);
        }
        context.stroke();
        context.strokeStyle = effect.accent;
        context.lineWidth = 2;
        context.stroke();
    } else if (style === 'web') {
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(x, y + 10); context.lineTo(x - 25, y + tail);
        context.moveTo(x, y + 10); context.lineTo(x + 25, y + tail);
        context.moveTo(x - 25, y + tail); context.lineTo(x + 25, y + tail);
        for (let strand = 1; strand < 5; strand++) {
            const t = strand / 5;
            context.moveTo(x - 25 * t, y + 10 + tail * t);
            context.lineTo(x + 25 * t, y + 10 + tail * t);
        }
        context.stroke();
    } else if (style === 'claw' || style === 'blade' || style === 'staff') {
        for (let slash = -1; slash <= 1; slash++) {
            context.beginPath();
            context.moveTo(x + slash * 9, y + 5);
            context.lineTo(x + slash * 23 + sway, y + tail);
            context.stroke();
        }
    } else if (style === 'rune' || style === 'chaos' || style === 'magnetic') {
        context.lineWidth = 3;
        for (let ring = 0; ring < 3; ring++) {
            const radius = 15 + ring * 9 + progress * 8;
            const centerY = y + 22 + ring * tail * 0.27;
            context.beginPath();
            context.ellipse(x + Math.sin(progress * 7 + ring) * 6, centerY, radius, radius * 0.42, progress * 1.8 + ring, 0.25, Math.PI * 1.8);
            context.stroke();
        }
    } else if (style === 'shield') {
        context.beginPath();
        context.ellipse(x, y + tail * 0.54, 25 + progress * 5, tail * 0.42, 0, Math.PI, Math.PI * 2);
        context.moveTo(x, y + 10); context.lineTo(x, y + tail);
        context.stroke();
    } else {
        const jets = style === 'repulsor' || style === 'binary' || style === 'solar' ? 4 : 3;
        for (let jet = 0; jet < jets; jet++) {
            const offset = (jet - (jets - 1) / 2) * 7;
            context.beginPath();
            context.moveTo(x + offset * 0.3, y + 8);
            context.lineTo(x + offset + sway * (jet % 2 ? 0.5 : -0.5), y + tail * (0.78 + (jet % 2) * 0.12));
            context.stroke();
        }
        context.strokeStyle = effect.accent;
        context.lineWidth = 2.5;
        context.beginPath();
        context.moveTo(x, y + 6);
        context.lineTo(x - sway * 0.4, y + tail * 0.82);
        context.stroke();
    }

    context.fillStyle = effect.accent;
    context.shadowBlur = 12;
    for (let spark = 0; spark < 6; spark++) {
        const t = (spark + progress * 2) / 7;
        const spread = Math.sin(spark * 8 + effect.seed + stageClock * 0.2) * 19;
        context.fillRect(x + spread - 2, y + 14 + tail * t, 3, 5);
    }
    context.strokeStyle = 'rgba(255,255,255,0.84)';
    context.lineWidth = 2;
    context.shadowBlur = 8;
    context.beginPath();
    context.moveTo(x, y + 5);
    context.lineTo(x - sway * 0.35, y + tail * 0.78);
    context.stroke();
    context.restore();
}

function drawDuelKoEffect(context, effect, progress) {
    const x = effect.x1 + (effect.x2 - effect.x1) * progress;
    const y = effect.y1 + (effect.y2 - effect.y1) * progress;
    const dx = effect.x2 - effect.x1, dy = effect.y2 - effect.y1;
    const angle = Math.atan2(dy, dx);
    const radius = 20 + progress * 40;
    context.save();
    context.globalAlpha *= 1 - progress * 0.52;
    context.lineCap = 'round';
    context.shadowBlur = 24;
    context.shadowColor = effect.color;
    context.strokeStyle = effect.color;
    context.lineWidth = 9 * (1 - progress * 0.45);

    if (effect.style === 'lightning') {
        context.beginPath(); context.moveTo(effect.x1, effect.y1);
        for (let point = 1; point <= 8; point++) {
            const t = point / 8;
            context.lineTo(effect.x1 + dx * t + Math.sin(point * 7 + effect.x1) * 13, effect.y1 + dy * t);
        }
        context.stroke();
    } else if (effect.style === 'web') {
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(effect.x1, effect.y1); context.lineTo(effect.x2, effect.y2);
        context.moveTo(effect.x1 - 14, effect.y1 - 10); context.lineTo(effect.x2 + 14, effect.y2 + 10);
        context.moveTo(effect.x1 + 14, effect.y1 + 10); context.lineTo(effect.x2 - 14, effect.y2 - 10);
        context.stroke();
    } else if (['claw', 'blade', 'staff'].includes(effect.style)) {
        for (let slash = -1; slash <= 1; slash++) {
            context.beginPath();
            context.moveTo(x - Math.cos(angle) * radius + slash * 8, y - Math.sin(angle) * radius - 18);
            context.lineTo(x + Math.cos(angle) * radius + slash * 8, y + Math.sin(angle) * radius + 18);
            context.stroke();
        }
    } else if (['rune', 'chaos', 'magnetic'].includes(effect.style)) {
        for (let ring = 0; ring < 3; ring++) {
            context.beginPath();
            context.ellipse(x, y, radius + ring * 10, (radius + ring * 10) * 0.55, angle + ring * 0.5, 0, Math.PI * 1.7);
            context.stroke();
        }
    } else if (effect.style === 'uppercut') {
        context.beginPath();
        context.moveTo(x - radius, y + 24);
        context.quadraticCurveTo(x + radius * 0.5, y - radius * 1.5, x + radius * 0.35, y - radius * 2.4);
        context.stroke();
        context.strokeStyle = effect.accent;
        context.lineWidth = 3;
        context.beginPath(); context.moveTo(x - radius * 0.55, y + 25); context.lineTo(x + radius * 0.2, y - radius * 1.5); context.stroke();
    } else {
        context.beginPath();
        context.moveTo(effect.x1, effect.y1); context.lineTo(x, y); context.stroke();
        context.strokeStyle = effect.accent;
        context.lineWidth = 3;
        context.beginPath(); context.moveTo(x - radius, y); context.lineTo(x + radius, y); context.stroke();
    }

    context.fillStyle = '#ffffff';
    context.beginPath(); context.arc(x, y, 4 + (1 - progress) * 8, 0, Math.PI * 2); context.fill();
    context.restore();
}

function drawDuelKoTrail(context, effect) {
    context.save();
    context.globalAlpha *= effect.life / effect.maxLife;
    context.lineCap = 'round';
    context.shadowBlur = 14;
    context.shadowColor = effect.color;
    context.strokeStyle = effect.color;
    context.lineWidth = 7;
    context.beginPath(); context.moveTo(effect.x1, effect.y1); context.lineTo(effect.x2, effect.y2); context.stroke();
    context.strokeStyle = effect.accent;
    context.lineWidth = 2;
    context.beginPath(); context.moveTo(effect.x1, effect.y1); context.lineTo(effect.x2, effect.y2); context.stroke();
    context.restore();
}

function drawDuelSuperEffect(context, effect, progress) {
    const radius = 18 + progress * 74;
    context.save();
    context.lineCap = 'round';
    context.shadowBlur = 18;
    context.shadowColor = effect.color;
    context.strokeStyle = effect.color;
    context.lineWidth = 3 + (1 - progress) * 2;
    if (effect.style === 'storm') {
        for (let bolt = 0; bolt < 3; bolt++) {
            const x = effect.x + (bolt - 1) * 34;
            context.beginPath();
            context.moveTo(x, effect.y - radius);
            context.lineTo(x + 10, effect.y - radius * 0.25);
            context.lineTo(x - 9, effect.y + radius * 0.1);
            context.lineTo(x + 4, effect.y + radius);
            context.stroke();
        }
    } else if (effect.style === 'beam') {
        context.beginPath(); context.moveTo(effect.x - radius, effect.y - 20); context.lineTo(effect.x + radius, effect.y + 20); context.stroke();
        context.strokeStyle = effect.accent; context.lineWidth = 5;
        context.beginPath(); context.moveTo(effect.x - radius * 0.7, effect.y - 9); context.lineTo(effect.x + radius * 0.7, effect.y + 9); context.stroke();
    } else {
        for (let ring = 0; ring < 3; ring++) {
            const spin = stageClock * (ring % 2 ? -0.035 : 0.035) + ring * 0.9;
            context.beginPath();
            context.ellipse(effect.x, effect.y, radius + ring * 7, (radius + ring * 7) * 0.42, spin, 0, Math.PI * 1.65);
            context.stroke();
        }
        context.fillStyle = effect.accent;
        for (let spark = 0; spark < 6; spark++) {
            const angle = stageClock * 0.08 + spark * Math.PI / 3;
            context.beginPath();
            context.arc(effect.x + Math.cos(angle) * radius, effect.y + Math.sin(angle) * radius * 0.55, 2.5, 0, Math.PI * 2);
            context.fill();
        }
    }
    context.restore();
}
function drawDuelSnapEffect(context, effect, progress) {
    const stoneColors = ['#a855f7', '#38bdf8', '#ef4444', '#f97316', '#22c55e', '#eab308'];
    context.save();

    if (progress < 0.24) {
        const flashAlpha = (1 - progress / 0.24) * 0.55;
        context.fillStyle = `rgba(255, 248, 214, ${flashAlpha})`;
        context.fillRect(0, 0, canvas.width, canvas.height);
    }

    const orbitRadius = (1 - Math.min(1, progress * 1.6)) * 56 + 10;
    stoneColors.forEach((color, idx) => {
        const angle = progress * 9 + (idx * Math.PI * 2) / 6;
        const sx = effect.x + Math.cos(angle) * orbitRadius;
        const sy = effect.y + Math.sin(angle) * (orbitRadius * 0.65);

        context.strokeStyle = color;
        context.shadowBlur = 16;
        context.shadowColor = color;
        context.lineWidth = 3.5 * (1 - progress * 0.6);
        context.beginPath();
        context.moveTo(sx, sy);
        context.quadraticCurveTo(
            (sx + effect.tx) * 0.5 + Math.sin(angle * 2) * 35,
            (sy + effect.ty) * 0.5 - 45,
            effect.tx,
            effect.ty
        );
        context.stroke();

        context.fillStyle = '#ffffff';
        context.beginPath();
        context.arc(sx, sy, 4 * (1 - progress * 0.4), 0, Math.PI * 2);
        context.fill();
    });

    const shockR = 14 + progress * 240;
    context.strokeStyle = '#facc15';
    context.shadowColor = '#facc15';
    context.shadowBlur = 24;
    context.lineWidth = 5 * (1 - progress);
    context.beginPath();
    context.arc(effect.x, effect.y, shockR, 0, Math.PI * 2);
    context.stroke();

    if (effect.motes) {
        effect.motes.forEach(mote => {
            mote.x += mote.vx;
            mote.y += mote.vy;
            mote.vx *= 0.98;
            context.globalAlpha = Math.max(0, 1 - progress * 1.15);
            context.fillStyle = mote.color;
            context.shadowColor = mote.color;
            context.shadowBlur = 8;
            context.fillRect(mote.x, mote.y, mote.size, mote.size);
        });
    }

    context.restore();
}

function loop() {
    update();
    const stageId = document.getElementById('stageSelect').value;
    const is1v1 = document.getElementById('gameMode').value === '1V1';
    const shake = is1v1 ? screenShake : 0;
    screenShake *= 0.82;
    ctx.save();
    if (shake > 0.5) {
        ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
    }
    if (is1v1) {
        const omega = stageId === 'OMEGA';
        const backdrop = ctx.createLinearGradient(0, 0, 0, canvas.height);
        backdrop.addColorStop(0, omega ? '#071421' : '#17151a');
        backdrop.addColorStop(0.58, omega ? '#102a3b' : '#493126');
        backdrop.addColorStop(1, omega ? '#1c2028' : '#201c20');
        ctx.fillStyle = backdrop;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.scale(0.9, 0.9);
        ctx.translate(-canvas.width / 2, -canvas.height / 2);
    }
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
            drawDuelUpEffect(ctx, v, progress);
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
            const radius = 4 + progress * 26;
            ctx.beginPath(); ctx.arc(v.x, v.y, radius, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.stroke();
            ctx.strokeStyle = v.color; ctx.lineWidth = 2.5;
            for (let ray = 0; ray < 8; ray++) {
                const angle = ray * Math.PI / 4 + stageClock * 0.04;
                ctx.beginPath();
                ctx.moveTo(v.x + Math.cos(angle) * radius * 0.7, v.y + Math.sin(angle) * radius * 0.7);
                ctx.lineTo(v.x + Math.cos(angle) * (radius + 12), v.y + Math.sin(angle) * (radius + 12));
                ctx.stroke();
            }
        }
        else if (v.type === 'DUEL_KO') {
            const progress = 1 - v.life / v.maxLife;
            drawDuelKoEffect(ctx, v, progress);
        }
        else if (v.type === 'DUEL_SUPER') {
            const progress = 1 - v.life / v.maxLife;
            drawDuelSuperEffect(ctx, v, progress);
        }
        else if (v.type === 'DUEL_KO_TRAIL') drawDuelKoTrail(ctx, v);
                else if (v.type === 'DUEL_SNAP') {
            const progress = 1 - v.life / v.maxLife;
            drawDuelSnapEffect(ctx, v, progress);
        }
    
        else { ctx.strokeStyle = v.color; ctx.lineWidth = v.w; ctx.beginPath(); ctx.moveTo(v.x1, v.y1); ctx.lineTo(v.x2, v.y2); ctx.stroke(); }
        ctx.restore(); v.life--; if (v.life <= 0) vfx.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
        const fl = floaters[i]; ctx.fillStyle = fl.color; ctx.globalAlpha = fl.life / 26; ctx.font = '800 12px "Montserrat"'; ctx.textAlign = 'center';
        ctx.fillText(fl.text === 0 ? 'DODGE' : `-${fl.text}`, fl.x, fl.y); ctx.globalAlpha = 1; fl.y -= 0.7; fl.life--; if (fl.life <= 0) floaters.splice(i, 1);
    }
    ctx.restore();
    requestAnimationFrame(loop);
}
loop();
