const CHARACTERS = [
    // GOD-BREAKER / OMEGA TIER
    {
        id: 'doom', name: 'Doctor Doom', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'God-Emperor Sorcerer',
        hp: 19000, dmg: 540, armor: 0.66, speed: 2.3, range: 210, move: 'FLY', atkType: 'SYPHON',
        h: 44, w: 20, c: { suit: '#1e8449', armor: '#95a5a6', cape: '#145a32', accent: '#2ecc71', face: '#7f8c8d' }
    },
    {
        id: 'odinthor', name: 'Odinforce Thor', cat: 'God-Breaker / Omega', side: 'HERO', tier: 'All-Father King',
        hp: 15500, dmg: 480, armor: 0.60, speed: 2.9, range: 175, move: 'FLY', atkType: 'SKY_LIGHTNING',
        h: 44, w: 21, c: { suit: '#1c2833', armor: '#f1c40f', cape: '#922b21', accent: '#f1c40f', face: '#f5cba7', hair: '#d4ac0d' }
    },
    {
        id: 'wanda', name: 'Scarlet Witch', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'Chaos Reality',
        hp: 10500, dmg: 510, armor: 0.42, speed: 2.5, range: 220, move: 'FLY', atkType: 'CHAOS_HEX',
        h: 38, w: 15, c: { suit: '#922b21', armor: '#641e16', cape: '#7b241c', accent: '#ff2e63', face: '#f5cba7', hair: '#922b21' }
    },
    {
        id: 'thanos', name: 'Thanos (Warlord)', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'Mad Titan',
        hp: 14500, dmg: 440, armor: 0.56, speed: 2.0, range: 65, move: 'GROUND', atkType: 'HEAVY_CLEAVE',
        h: 54, w: 28, c: { suit: '#b7950b', armor: '#d4ac0d', accent: '#9b59b6', face: '#8e44ad' }
    },
    {
        id: 'sentry', name: 'The Sentry', cat: 'God-Breaker / Omega', side: 'HERO', tier: 'Million Exploding Suns',
        hp: 14000, dmg: 450, armor: 0.55, speed: 3.4, range: 160, move: 'FLY', atkType: 'SOLAR_BLITZ',
        h: 43, w: 20, c: { suit: '#f1c40f', armor: '#2980b9', cape: '#2980b9', accent: '#fff200', face: '#f5cba7', hair: '#f39c12' }
    },

    // HEAVY / COSMIC TIER
    {
        id: 'thor', name: 'Thor (Stormbreaker)', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'God of Thunder',
        hp: 4500, dmg: 220, armor: 0.36, speed: 2.7, range: 150, move: 'FLY', atkType: 'SKY_LIGHTNING',
        h: 43, w: 20, c: { suit: '#2c3e50', armor: '#7f8c8d', cape: '#c0392b', accent: '#00a8ff', face: '#f5cba7', hair: '#d4ac0d' }
    },
    {
        id: 'hulk', name: 'The Hulk', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Gamma Behemoth',
        hp: 5200, dmg: 230, armor: 0.34, speed: 2.3, range: 58, move: 'GROUND', atkType: 'GROUND_SLAM',
        h: 58, w: 32, c: { suit: '#5b2c6f', armor: '#27ae60', accent: '#2ecc71', face: '#27ae60', hair: '#145a32' }
    },
    {
        id: 'captmarvel', name: 'Captain Marvel', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Binary Cosmic',
        hp: 4200, dmg: 225, armor: 0.36, speed: 3.6, range: 165, move: 'FLY', atkType: 'SOLAR_BLITZ',
        h: 39, w: 16, c: { suit: '#c0392b', armor: '#1f618d', accent: '#f1c40f', face: '#f5cba7', hair: '#f1c40f' }
    },
    {
        id: 'ultron', name: 'Ultron (Vibranium)', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'Rogue AI',
        hp: 3800, dmg: 185, armor: 0.44, speed: 2.7, range: 175, move: 'FLY', atkType: 'BEAM',
        h: 48, w: 22, c: { suit: '#7f8c8d', armor: '#bdc3c7', accent: '#ff3838', face: '#95a5a6' }
    },
    {
        id: 'strange', name: 'Doctor Strange', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'Sorcerer Supreme',
        hp: 2300, dmg: 195, armor: 0.25, speed: 2.4, range: 205, move: 'FLY', atkType: 'ELDRITCH_WHIP',
        h: 41, w: 17, c: { suit: '#1f618d', armor: '#154360', cape: '#c0392b', accent: '#f39c12', face: '#f5cba7', hair: '#2c3e50' }
    },
    {
        id: 'magneto', name: 'Magneto', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'Master of Magnetism',
        hp: 3100, dmg: 235, armor: 0.38, speed: 2.3, range: 215, move: 'FLY', atkType: 'MAGNETIC_CRUSH',
        h: 41, w: 18, c: { suit: '#922b21', armor: '#5b2c6f', cape: '#641e16', accent: '#a29bfe', face: '#f5cba7' }
    },

    // AVENGERS & MUTANTS
    {
        id: 'ironman', name: 'Iron Man (Mk 85)', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Nanotech Genius',
        hp: 2600, dmg: 180, armor: 0.32, speed: 3.3, range: 195, move: 'FLY', atkType: 'BEAM',
        h: 41, w: 18, c: { suit: '#c0392b', armor: '#f1c40f', accent: '#00d2d3', face: '#f1c40f' }
    },
    {
        id: 'cap', name: 'Captain America', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Super Soldier',
        hp: 1650, dmg: 105, armor: 0.40, speed: 2.7, range: 130, move: 'GROUND', atkType: 'SHIELD_THROW',
        h: 41, w: 18, c: { suit: '#1f618d', armor: '#ecf0f1', accent: '#e74c3c', face: '#f5cba7' }
    },
    {
        id: 'wolverine', name: 'Wolverine', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Adamantium Mutant',
        hp: 2100, dmg: 140, armor: 0.26, speed: 3.1, range: 48, move: 'GROUND', atkType: 'SLASH',
        h: 35, w: 19, c: { suit: '#f1c40f', armor: '#2980b9', accent: '#ecf0f1', face: '#f5cba7' }
    },
    {
        id: 'cyclops', name: 'Cyclops', cat: 'Avengers & X-Men', side: 'HERO', tier: 'X-Men Leader',
        hp: 1300, dmg: 165, armor: 0.12, speed: 2.6, range: 245, move: 'GROUND', atkType: 'BEAM',
        h: 41, w: 17, c: { suit: '#1f618d', armor: '#f1c40f', accent: '#ff2e63', face: '#f5cba7', hair: '#6e2c00' }
    },
    {
        id: 'storm', name: 'Storm', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Omega Weather',
        hp: 1600, dmg: 185, armor: 0.14, speed: 2.8, range: 210, move: 'FLY', atkType: 'SKY_LIGHTNING',
        h: 39, w: 16, c: { suit: '#1c2833', armor: '#ecf0f1', cape: '#ecf0f1', accent: '#74b9ff', face: '#8d5524', hair: '#ffffff' }
    },
    {
        id: 'colossus', name: 'Colossus', cat: 'Avengers & X-Men', side: 'HERO', tier: 'Organic Steel',
        hp: 3400, dmg: 160, armor: 0.45, speed: 2.0, range: 55, move: 'GROUND', atkType: 'GROUND_SLAM',
        h: 52, w: 26, c: { suit: '#c0392b', armor: '#bdc3c7', accent: '#ecf0f1', face: '#bdc3c7' }
    },

    // SPIDER-VERSE & SYMBIOTES
    {
        id: 'spidey_mcu', name: 'Spider-Man (MCU)', cat: 'Spider-Verse', side: 'HERO', tier: 'Iron Spider',
        hp: 1650, dmg: 115, armor: 0.20, speed: 3.4, range: 115, move: 'ACROBAT', atkType: 'WEB_ZIP',
        h: 37, w: 15, c: { suit: '#e74c3c', armor: '#2980b9', accent: '#f1c40f', face: '#e74c3c' }
    },
    {
        id: 'spidey_raimi', name: 'Spider-Man (Tobey)', cat: 'Spider-Verse', side: 'HERO', tier: 'Veteran Strength',
        hp: 1800, dmg: 125, armor: 0.18, speed: 3.2, range: 110, move: 'ACROBAT', atkType: 'WEB_ZIP',
        h: 38, w: 16, c: { suit: '#c0392b', armor: '#1f618d', accent: '#ecf0f1', face: '#c0392b' }
    },
    {
        id: 'spidey_tasm', name: 'Spider-Man (Andrew)', cat: 'Spider-Verse', side: 'HERO', tier: 'Hyper-Reflexes',
        hp: 1550, dmg: 110, armor: 0.16, speed: 3.7, range: 120, move: 'ACROBAT', atkType: 'WEB_ZIP',
        h: 39, w: 15, c: { suit: '#e84118', armor: '#192a56', accent: '#ecf0f1', face: '#e84118' }
    },
    {
        id: 'venom', name: 'Venom', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'Lethal Protector',
        hp: 2700, dmg: 165, armor: 0.25, speed: 2.9, range: 62, move: 'GROUND', atkType: 'SLASH',
        h: 51, w: 26, c: { suit: '#17202a', armor: '#ffffff', accent: '#ffffff', face: '#17202a' }
    },
    {
        id: 'goblin', name: 'Green Goblin', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'Oscorp Glider',
        hp: 1650, dmg: 140, armor: 0.20, speed: 3.4, range: 160, move: 'GLIDE', atkType: 'BOMB',
        h: 39, w: 17, c: { suit: '#27ae60', armor: '#5b2c6f', accent: '#ff7f50', face: '#27ae60' }
    },

    // STREET LEVEL & TACTICAL
    {
        id: 'deadpool', name: 'Deadpool', cat: 'Street & Tactical', side: 'HERO', tier: 'Merc with a Mouth',
        hp: 1750, dmg: 120, armor: 0.08, speed: 3.1, range: 60, move: 'GROUND', atkType: 'SLASH',
        h: 40, w: 17, c: { suit: '#c0392b', armor: '#1c2833', accent: '#ecf0f1', face: '#c0392b' }
    },
    {
        id: 'blackpanther', name: 'Black Panther', cat: 'Street & Tactical', side: 'HERO', tier: 'Vibranium King',
        hp: 1950, dmg: 130, armor: 0.35, speed: 3.3, range: 52, move: 'GROUND', atkType: 'SLASH',
        h: 40, w: 17, c: { suit: '#1c2833', armor: '#9b59b6', accent: '#a29bfe', face: '#1c2833' }
    },
    {
        id: 'daredevil', name: 'Daredevil', cat: 'Street & Tactical', side: 'HERO', tier: 'Man Without Fear',
        hp: 1050, dmg: 95, armor: 0.12, speed: 3.3, range: 50, move: 'GROUND', atkType: 'SLASH',
        h: 39, w: 16, c: { suit: '#922b21', armor: '#641e16', accent: '#e74c3c', face: '#922b21' }
    },
    {
        id: 'punisher', name: 'The Punisher', cat: 'Street & Tactical', side: 'HERO', tier: 'One-Man Army',
        hp: 950, dmg: 115, armor: 0.15, speed: 2.5, range: 210, move: 'GROUND', atkType: 'BULLET',
        h: 41, w: 18, c: { suit: '#1c2833', armor: '#ecf0f1', accent: '#f1c40f', face: '#f5cba7', hair: '#1c2833' }
    },
    {
        id: 'widow', name: 'Black Widow', cat: 'Street & Tactical', side: 'HERO', tier: 'Master Assassin',
        hp: 850, dmg: 85, armor: 0.06, speed: 3.4, range: 110, move: 'GROUND', atkType: 'BULLET',
        h: 37, w: 14, c: { suit: '#1c2833', armor: '#2c3e50', accent: '#00a8ff', face: '#f5cba7', hair: '#a93226' }
    },
    {
        id: 'hawkeye', name: 'Hawkeye', cat: 'Street & Tactical', side: 'HERO', tier: 'Master Marksman',
        hp: 820, dmg: 110, armor: 0.06, speed: 2.9, range: 260, move: 'GROUND', atkType: 'BOMB',
        h: 40, w: 17, c: { suit: '#4a235a', armor: '#1c2833', accent: '#9b59b6', face: '#f5cba7', hair: '#784212' }
    }
];

const STONES = {
    'Power Stone': { color: '#9b59b6', dmg: 1.65, hp: 900 },
    'Space Stone': { color: '#3498db', spd: 1.45, rng: 60 },
    'Reality Stone': { color: '#e74c3c', bypass: true, hp: 700 },
    'Soul Stone': { color: '#e67e22', leech: 0.25 },
    'Time Stone': { color: '#2ecc71', regen: 3.0 },
    'Mind Stone': { color: '#f1c40f', dmg: 1.4 }
};
