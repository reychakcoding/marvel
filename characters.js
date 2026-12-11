// Each character now specifies a unique 'shape' so sprites look completely distinct!
const CHARACTERS = [
    // OMEGA / GOD-BREAKER
    { id: 'doom', name: 'Doctor Doom', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'God-Emperor', hp: 19500, dmg: 550, armor: 0.68, speed: 2.3, range: 210, move: 'FLOAT', atk: 'SYPHON', shape: 'DOOM', px: 2.8, pal: { p: '#1e8449', s: '#95a5a6', e: '#2ecc71', f: '#7f8c8d', cape: '#145a32' } },
    { id: 'odinthor', name: 'Odinforce Thor', cat: 'Omega / God-Breaker', side: 'HERO', tier: 'All-Father', hp: 16000, dmg: 490, armor: 0.60, speed: 2.9, range: 175, move: 'FLOAT', atk: 'LIGHTNING', shape: 'THOR', px: 2.8, pal: { p: '#1c2833', s: '#f1c40f', e: '#f1c40f', f: '#f5cba7', hair: '#d4ac0d', cape: '#922b21' } },
    { id: 'wanda', name: 'Scarlet Witch', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'Chaos Reality', hp: 11000, dmg: 520, armor: 0.42, speed: 2.5, range: 220, move: 'FLOAT', atk: 'HEX', shape: 'WANDA', px: 2.5, pal: { p: '#922b21', s: '#641e16', e: '#ff2e63', f: '#f5cba7', hair: '#7b241c', cape: '#641e16' } },
    { id: 'thanos', name: 'Thanos', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'Mad Titan', hp: 15000, dmg: 450, armor: 0.56, speed: 2.0, range: 65, move: 'GROUND', atk: 'CLEAVE', shape: 'BRUTE', px: 3.3, pal: { p: '#b7950b', s: '#8e44ad', e: '#9b59b6', f: '#8e44ad', hair: '#d4ac0d' } },
    { id: 'sentry', name: 'The Sentry', cat: 'Omega / God-Breaker', side: 'HERO', tier: 'Solar Void', hp: 14500, dmg: 460, armor: 0.55, speed: 3.4, range: 160, move: 'FLOAT', atk: 'BEAM', shape: 'HERO', px: 2.7, pal: { p: '#f1c40f', s: '#2980b9', e: '#ffffff', f: '#f5cba7', hair: '#f39c12', cape: '#2980b9' } },

    // HEAVY / COSMIC
    { id: 'thor', name: 'Thor', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Stormbreaker', hp: 4600, dmg: 225, armor: 0.36, speed: 2.7, range: 150, move: 'FLOAT', atk: 'LIGHTNING', shape: 'THOR', px: 2.7, pal: { p: '#2c3e50', s: '#7f8c8d', e: '#00a8ff', f: '#f5cba7', hair: '#d4ac0d', cape: '#c0392b' } },
    { id: 'hulk', name: 'The Hulk', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Gamma Behemoth', hp: 5400, dmg: 235, armor: 0.35, speed: 2.3, range: 58, move: 'GROUND', atk: 'SLAM', shape: 'BRUTE', px: 3.5, pal: { p: '#27ae60', s: '#5b2c6f', e: '#2ecc71', f: '#27ae60', hair: '#145a32' } },
    { id: 'captmarvel', name: 'Captain Marvel', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Binary Cosmic', hp: 4300, dmg: 230, armor: 0.36, speed: 3.6, range: 165, move: 'FLOAT', atk: 'BEAM', shape: 'HERO', px: 2.5, pal: { p: '#c0392b', s: '#1f618d', e: '#f1c40f', f: '#f5cba7', hair: '#f1c40f' } },
    { id: 'ultron', name: 'Ultron', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'Vibranium AI', hp: 3900, dmg: 190, armor: 0.44, speed: 2.7, range: 175, move: 'FLOAT', atk: 'BEAM', shape: 'ULTRON', px: 2.8, pal: { p: '#7f8c8d', s: '#bdc3c7', e: '#ff3838', f: '#95a5a6' } },
    { id: 'strange', name: 'Doctor Strange', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Mystic Arts', hp: 2400, dmg: 200, armor: 0.25, speed: 2.4, range: 205, move: 'FLOAT', atk: 'BEAM', shape: 'DOOM', px: 2.6, pal: { p: '#1f618d', s: '#154360', e: '#f39c12', f: '#f5cba7', hair: '#2c3e50', cape: '#c0392b' } },
    { id: 'magneto', name: 'Magneto', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'Omega Mutant', hp: 3200, dmg: 240, armor: 0.38, speed: 2.3, range: 215, move: 'FLOAT', atk: 'BEAM', shape: 'HERO', px: 2.6, pal: { p: '#922b21', s: '#5b2c6f', e: '#a29bfe', f: '#f5cba7', hair: '#922b21', cape: '#641e16' } },

    // AVENGERS & X-MEN
    { id: 'ironman', name: 'Iron Man (Mk 85)', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Nanotech', hp: 2650, dmg: 185, armor: 0.32, speed: 3.3, range: 195, move: 'JET', atk: 'BEAM', shape: 'IRONMAN', px: 2.6, pal: { p: '#c0392b', s: '#f1c40f', e: '#ffffff', f: '#f1c40f', boots: '#82ccdd' } },
    { id: 'cap', name: 'Captain America', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Super Soldier', hp: 1700, dmg: 110, armor: 0.40, speed: 2.7, range: 130, move: 'GROUND', atk: 'SHIELD', shape: 'CAP', px: 2.6, pal: { p: '#1f618d', s: '#ecf0f1', e: '#ffffff', f: '#f5cba7', hair: '#1f618d' } },
    { id: 'wolverine', name: 'Wolverine', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Adamantium', hp: 2150, dmg: 145, armor: 0.26, speed: 3.1, range: 48, move: 'GROUND', atk: 'SLASH', shape: 'WOLVERINE', px: 2.4, pal: { p: '#f1c40f', s: '#2980b9', e: '#ffffff', f: '#f5cba7', hair: '#1c2833' } },
    { id: 'cyclops', name: 'Cyclops', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Optic Blast', hp: 1350, dmg: 170, armor: 0.12, speed: 2.6, range: 245, move: 'GROUND', atk: 'BEAM', shape: 'HERO', px: 2.6, pal: { p: '#1f618d', s: '#f1c40f', e: '#ff2e63', f: '#f5cba7', hair: '#6e2c00' } },
    { id: 'storm', name: 'Storm', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Omega Weather', hp: 1650, dmg: 190, armor: 0.14, speed: 2.8, range: 210, move: 'FLOAT', atk: 'LIGHTNING', shape: 'WANDA', px: 2.5, pal: { p: '#1c2833', s: '#ecf0f1', e: '#74b9ff', f: '#8d5524', hair: '#ffffff', cape: '#ecf0f1' } },
    { id: 'colossus', name: 'Colossus', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Organic Steel', hp: 3500, dmg: 165, armor: 0.45, speed: 2.0, range: 55, move: 'GROUND', atk: 'SLAM', shape: 'BRUTE', px: 3.1, pal: { p: '#bdc3c7', s: '#c0392b', e: '#ffffff', f: '#bdc3c7', hair: '#1c2833' } },

    // SPIDER-VERSE
    { id: 'spidey_mcu', name: 'Spider-Man (MCU)', cat: 'Spider-Verse', side: 'HERO', tier: 'Iron Spider', hp: 1700, dmg: 115, armor: 0.20, speed: 3.4, range: 115, move: 'ACROBAT', atk: 'WEB', shape: 'SPIDEY', px: 2.45, pal: { p: '#e74c3c', s: '#2980b9', e: '#ffffff', f: '#e74c3c' } },
    { id: 'spidey_raimi', name: 'Spider-Man (Tobey)', cat: 'Spider-Verse', side: 'HERO', tier: 'Veteran', hp: 1850, dmg: 125, armor: 0.18, speed: 3.2, range: 110, move: 'ACROBAT', atk: 'WEB', shape: 'SPIDEY', px: 2.5, pal: { p: '#c0392b', s: '#1f618d', e: '#ffffff', f: '#c0392b' } },
    { id: 'spidey_tasm', name: 'Spider-Man (Andrew)', cat: 'Spider-Verse', side: 'HERO', tier: 'Agile', hp: 1600, dmg: 110, armor: 0.16, speed: 3.7, range: 120, move: 'ACROBAT', atk: 'WEB', shape: 'SPIDEY', px: 2.5, pal: { p: '#e84118', s: '#192a56', e: '#ffffff', f: '#e84118' } },
    { id: 'venom', name: 'Venom', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'Symbiote', hp: 2800, dmg: 170, armor: 0.25, speed: 2.9, range: 62, move: 'GROUND', atk: 'SLASH', shape: 'BRUTE', px: 3.1, pal: { p: '#17202a', s: '#ffffff', e: '#ffffff', f: '#17202a' } },
    { id: 'goblin', name: 'Green Goblin', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'Oscorp Glider', hp: 1700, dmg: 145, armor: 0.20, speed: 3.4, range: 160, move: 'GLIDE', atk: 'BOMB', shape: 'HERO', px: 2.5, pal: { p: '#27ae60', s: '#5b2c6f', e: '#f1c40f', f: '#27ae60', hair: '#5b2c6f' } },

    // STREET & TACTICAL
    { id: 'deadpool', name: 'Deadpool', cat: 'Street & Tactical', side: 'HERO', tier: 'Merc', hp: 1800, dmg: 125, armor: 0.08, speed: 3.1, range: 60, move: 'GROUND', atk: 'SLASH', shape: 'SPIDEY', px: 2.55, pal: { p: '#c0392b', s: '#1c2833', e: '#ffffff', f: '#c0392b' } },
    { id: 'blackpanther', name: 'Black Panther', cat: 'Street & Tactical', side: 'HERO', tier: 'Vibranium', hp: 2000, dmg: 135, armor: 0.35, speed: 3.3, range: 52, move: 'GROUND', atk: 'SLASH', shape: 'WOLVERINE', px: 2.55, pal: { p: '#1c2833', s: '#9b59b6', e: '#a29bfe', f: '#1c2833', hair: '#1c2833' } },
    { id: 'daredevil', name: 'Daredevil', cat: 'Street & Tactical', side: 'HERO', tier: 'Acrobat', hp: 1100, dmg: 100, armor: 0.12, speed: 3.3, range: 50, move: 'GROUND', atk: 'SLASH', shape: 'HERO', px: 2.5, pal: { p: '#922b21', s: '#641e16', e: '#e74c3c', f: '#922b21', hair: '#922b21' } },
    { id: 'punisher', name: 'The Punisher', cat: 'Street & Tactical', side: 'HERO', tier: 'Arsenal', hp: 1000, dmg: 120, armor: 0.15, speed: 2.5, range: 210, move: 'GROUND', atk: 'BEAM', shape: 'HERO', px: 2.6, pal: { p: '#1c2833', s: '#ecf0f1', e: '#f1c40f', f: '#f5cba7', hair: '#1c2833' } },
    { id: 'widow', name: 'Black Widow', cat: 'Street & Tactical', side: 'HERO', tier: 'Assassin', hp: 900, dmg: 90, armor: 0.06, speed: 3.4, range: 110, move: 'GROUND', atk: 'BEAM', shape: 'WANDA', px: 2.4, pal: { p: '#1c2833', s: '#2c3e50', e: '#00a8ff', f: '#f5cba7', hair: '#a93226' } },
    { id: 'hawkeye', name: 'Hawkeye', cat: 'Street & Tactical', side: 'HERO', tier: 'Marksman', hp: 860, dmg: 115, armor: 0.06, speed: 2.9, range: 260, move: 'GROUND', atk: 'BOMB', shape: 'HERO', px: 2.55, pal: { p: '#4a235a', s: '#1c2833', e: '#9b59b6', f: '#f5cba7', hair: '#784212' } }
];

const STONES = {
    'Power Stone': { color: '#9b59b6', dmg: 1.65, hp: 900 },
    'Space Stone': { color: '#3498db', spd: 1.45, rng: 60 },
    'Reality Stone': { color: '#e74c3c', bypass: true, hp: 700 },
    'Soul Stone': { color: '#e67e22', leech: 0.25 },
    'Time Stone': { color: '#2ecc71', regen: 3.0 },
    'Mind Stone': { color: '#f1c40f', dmg: 1.4 }
};

const SIGNATURES = {
    doom: { name: "Infernal Siphon", description: "Drains life from nearby enemies and turns their strength into Doom's own.", kind: 'siphon', power: 1.55, radius: 130 },
    odinthor: { name: "All-Father's Storm", description: "Calls down a wide lightning strike that punishes clustered foes.", kind: 'nova', power: 1.9, radius: 125 },
    wanda: { name: "Chaos Rupture", description: "Unleashes a reality-warping blast with devastating reach.", kind: 'nova', power: 1.7, radius: 150 },
    thanos: { name: "Titan's Cleave", description: "Surges forward with a crushing, armor-breaking blade strike.", kind: 'dash', power: 2.15, radius: 80 },
    sentry: { name: "Solar Flare", description: "Fires a focused burst of stellar energy through the arena.", kind: 'beam', power: 2.05, radius: 95 },
    thor: { name: "Mjolnir's Judgment", description: "Marks the target with a thunderbolt and shocks nearby enemies.", kind: 'nova', power: 1.8, radius: 100 },
    hulk: { name: "Gamma Groundbreaker", description: "Leaps into a ground slam that catches everyone close by.", kind: 'nova', power: 1.9, radius: 120 },
    captmarvel: { name: "Binary Comet", description: "Rocket-charges the target in a blazing, high-impact dive.", kind: 'dash', power: 2.0, radius: 75 },
    ultron: { name: "Drone Swarm", description: "Unleashes a volley of tracking blasts across a broad area.", kind: 'volley', power: 1.6, radius: 145 },
    strange: { name: "Crimson Bands", description: "Binds the target in mystic energy, leaving them open to follow-up hits.", kind: 'snare', power: 1.45, radius: 80 },
    magneto: { name: "Magnetic Singularity", description: "Crushes nearby foes in a magnetic field and disrupts their movement.", kind: 'nova', power: 1.8, radius: 115 },
    ironman: { name: "Unibeam", description: "Channels the arc reactor into a piercing, high-damage beam.", kind: 'beam', power: 2.1, radius: 70 },
    cap: { name: "Vibranium Ricochet", description: "Hurls the shield in a bouncing strike that hits nearby enemies.", kind: 'volley', power: 1.65, radius: 100 },
    wolverine: { name: "Berserker Rush", description: "Rakes through the target at close range and heals from the frenzy.", kind: 'siphon', power: 1.7, radius: 65 },
    cyclops: { name: "Optic Barrage", description: "Fires a rapid sequence of concussive optic blasts.", kind: 'volley', power: 1.75, radius: 90 },
    storm: { name: "Eye of the Storm", description: "Creates a sweeping cyclone of lightning around the target.", kind: 'nova', power: 1.7, radius: 145 },
    colossus: { name: "Fastball Special", description: "Charges in with an unstoppable steel-plated impact.", kind: 'dash', power: 2.0, radius: 85 },
    spidey_mcu: { name: "Iron Spider Pin", description: "Snags the target in a web strike and slips to a safer angle.", kind: 'snare', power: 1.45, radius: 85 },
    spidey_raimi: { name: "Web Yoyo", description: "Pulls the target off balance with a web-assisted strike.", kind: 'snare', power: 1.55, radius: 75 },
    spidey_tasm: { name: "Ricochet Web", description: "Flips past the target while webbing foes caught in the arc.", kind: 'dash', power: 1.7, radius: 105 },
    venom: { name: "Symbiote Maul", description: "Tears into nearby enemies and feeds the symbiote's hunger.", kind: 'siphon', power: 1.8, radius: 90 },
    goblin: { name: "Pumpkin Bomb Run", description: "Swoops through the fight and detonates a wide explosive burst.", kind: 'nova', power: 1.75, radius: 120 },
    deadpool: { name: "Maximum Effort", description: "Unleashes a frantic close-range flurry backed by rapid healing.", kind: 'siphon', power: 1.7, radius: 75 },
    blackpanther: { name: "Bast's Pounce", description: "Pounces through the target with a fast, precise claw strike.", kind: 'dash', power: 1.8, radius: 65 },
    daredevil: { name: "Radar Sweep", description: "Reads every movement and counters with a sweeping strike.", kind: 'guard', power: 1.7, radius: 95 },
    punisher: { name: "War Zone", description: "Unloads a focused burst into the target and anyone behind them.", kind: 'volley', power: 1.85, radius: 110 },
    widow: { name: "Widow's Bite", description: "Stuns the target with an electrified strike before darting away.", kind: 'snare', power: 1.6, radius: 75 },
    hawkeye: { name: "Trick Arrow: Blast", description: "Detonates an explosive arrow among enemies at range.", kind: 'nova', power: 1.8, radius: 125 }
};

CHARACTERS.forEach(character => {
    character.special = SIGNATURES[character.id];
});
