const CHARACTERS = [
    // OMEGA / GOD-BREAKER
    { id: 'doom', name: 'Doctor Doom', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'GOD-EMPEROR', hp: 19500, dmg: 550, armor: 0.68, speed: 2.3, range: 210, move: 'FLY', atk: 'SYPHON', px: 2.8, pal: { p: '#1e8449', s: '#95a5a6', e: '#2ecc71', f: '#7f8c8d', cape: '#145a32' } },
    { id: 'odinthor', name: 'Odinforce Thor', cat: 'Omega / God-Breaker', side: 'HERO', tier: 'ALL-FATHER', hp: 16000, dmg: 490, armor: 0.60, speed: 2.9, range: 175, move: 'FLY', atk: 'LIGHTNING', px: 2.8, pal: { p: '#1c2833', s: '#f1c40f', e: '#f1c40f', f: '#f5cba7', hair: '#d4ac0d', cape: '#922b21' } },
    { id: 'wanda', name: 'Scarlet Witch', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'CHAOS MAGIC', hp: 11000, dmg: 520, armor: 0.42, speed: 2.5, range: 220, move: 'FLY', atk: 'HEX', px: 2.4, pal: { p: '#922b21', s: '#641e16', e: '#ff2e63', f: '#f5cba7', hair: '#7b241c', cape: '#641e16' } },
    { id: 'thanos', name: 'Thanos', cat: 'Omega / God-Breaker', side: 'VILLAIN', tier: 'MAD TITAN', hp: 15000, dmg: 450, armor: 0.56, speed: 2.0, range: 65, move: 'GROUND', atk: 'CLEAVE', px: 3.4, pal: { p: '#b7950b', s: '#8e44ad', e: '#9b59b6', f: '#8e44ad' } },
    { id: 'sentry', name: 'The Sentry', cat: 'Omega / God-Breaker', side: 'HERO', tier: 'VOID / SOLAR', hp: 14500, dmg: 460, armor: 0.55, speed: 3.4, range: 160, move: 'FLY', atk: 'BEAM', px: 2.7, pal: { p: '#f1c40f', s: '#2980b9', e: '#ffffff', f: '#f5cba7', hair: '#f39c12', cape: '#2980b9' } },

    // HEAVY / COSMIC
    { id: 'thor', name: 'Thor', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'STORMBREAKER', hp: 4600, dmg: 225, armor: 0.36, speed: 2.7, range: 150, move: 'FLY', atk: 'LIGHTNING', px: 2.7, pal: { p: '#2c3e50', s: '#7f8c8d', e: '#00a8ff', f: '#f5cba7', hair: '#d4ac0d', cape: '#c0392b' } },
    { id: 'hulk', name: 'The Hulk', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'GAMMA TITAN', hp: 5400, dmg: 235, armor: 0.35, speed: 2.3, range: 58, move: 'GROUND', atk: 'SLAM', px: 3.6, pal: { p: '#27ae60', s: '#5b2c6f', e: '#2ecc71', f: '#27ae60', hair: '#145a32' } },
    { id: 'captmarvel', name: 'Captain Marvel', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'BINARY', hp: 4300, dmg: 230, armor: 0.36, speed: 3.6, range: 165, move: 'FLY', atk: 'BEAM', px: 2.5, pal: { p: '#c0392b', s: '#1f618d', e: '#f1c40f', f: '#f5cba7', hair: '#f1c40f' } },
    { id: 'ultron', name: 'Ultron', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'VIBRANIUM AI', hp: 3900, dmg: 190, armor: 0.44, speed: 2.7, range: 175, move: 'FLY', atk: 'BEAM', px: 2.9, pal: { p: '#7f8c8d', s: '#bdc3c7', e: '#ff3838', f: '#95a5a6' } },
    { id: 'strange', name: 'Doctor Strange', cat: 'Heavy / Cosmic', side: 'HERO', tier: 'MYSTIC ARTS', hp: 2400, dmg: 200, armor: 0.25, speed: 2.4, range: 205, move: 'FLY', atk: 'BEAM', px: 2.6, pal: { p: '#1f618d', s: '#154360', e: '#f39c12', f: '#f5cba7', hair: '#2c3e50', cape: '#c0392b' } },
    { id: 'magneto', name: 'Magneto', cat: 'Heavy / Cosmic', side: 'VILLAIN', tier: 'OMEGA MUTANT', hp: 3200, dmg: 240, armor: 0.38, speed: 2.3, range: 215, move: 'FLY', atk: 'BEAM', px: 2.6, pal: { p: '#922b21', s: '#5b2c6f', e: '#a29bfe', f: '#f5cba7', cape: '#641e16' } },

    // AVENGERS & X-MEN
    { id: 'ironman', name: 'Iron Man (Mk 85)', cat: 'Avengers & X-Men', side: 'HERO', tier: 'NANOTECH', hp: 2650, dmg: 185, armor: 0.32, speed: 3.3, range: 195, move: 'FLY', atk: 'BEAM', px: 2.6, pal: { p: '#c0392b', s: '#f1c40f', e: '#ffffff', f: '#f1c40f', boots: '#82ccdd' } },
    { id: 'cap', name: 'Captain America', cat: 'Avengers & X-Men', side: 'HERO', tier: 'SUPER SOLDIER', hp: 1700, dmg: 110, armor: 0.40, speed: 2.7, range: 130, move: 'GROUND', atk: 'SHIELD', px: 2.6, pal: { p: '#1f618d', s: '#ecf0f1', e: '#ffffff', f: '#f5cba7' } },
    { id: 'wolverine', name: 'Wolverine', cat: 'Avengers & X-Men', side: 'HERO', tier: 'ADAMANTIUM', hp: 2150, dmg: 145, armor: 0.26, speed: 3.1, range: 48, move: 'GROUND', atk: 'SLASH', px: 2.3, pal: { p: '#f1c40f', s: '#2980b9', e: '#ffffff', f: '#f5cba7' } },
    { id: 'cyclops', name: 'Cyclops', cat: 'Avengers & X-Men', side: 'HERO', tier: 'OPTIC BLAST', hp: 1350, dmg: 170, armor: 0.12, speed: 2.6, range: 245, move: 'GROUND', atk: 'BEAM', px: 2.6, pal: { p: '#1f618d', s: '#f1c40f', e: '#ff2e63', f: '#f5cba7', hair: '#6e2c00' } },
    { id: 'storm', name: 'Storm', cat: 'Avengers & X-Men', side: 'HERO', tier: 'WEATHER GODDESS', hp: 1650, dmg: 190, armor: 0.14, speed: 2.8, range: 210, move: 'FLY', atk: 'LIGHTNING', px: 2.5, pal: { p: '#1c2833', s: '#ecf0f1', e: '#74b9ff', f: '#8d5524', hair: '#ffffff', cape: '#ecf0f1' } },
    { id: 'colossus', name: 'Colossus', cat: 'Avengers & X-Men', side: 'HERO', tier: 'ORGANIC STEEL', hp: 3500, dmg: 165, armor: 0.45, speed: 2.0, range: 55, move: 'GROUND', atk: 'SLAM', px: 3.2, pal: { p: '#bdc3c7', s: '#c0392b', e: '#ffffff', f: '#bdc3c7', hair: '#1c2833' } },

    // SPIDER-VERSE
    { id: 'spidey_mcu', name: 'Spider-Man (MCU)', cat: 'Spider-Verse', side: 'HERO', tier: 'IRON SPIDER', hp: 1700, dmg: 115, armor: 0.20, speed: 3.4, range: 115, move: 'ACROBAT', atk: 'WEB', px: 2.4, pal: { p: '#e74c3c', s: '#2980b9', e: '#ffffff', f: '#e74c3c' } },
    { id: 'spidey_raimi', name: 'Spider-Man (Tobey)', cat: 'Spider-Verse', side: 'HERO', tier: 'VETERAN', hp: 1850, dmg: 125, armor: 0.18, speed: 3.2, range: 110, move: 'ACROBAT', atk: 'WEB', px: 2.45, pal: { p: '#c0392b', s: '#1f618d', e: '#ffffff', f: '#c0392b' } },
    { id: 'spidey_tasm', name: 'Spider-Man (Andrew)', cat: 'Spider-Verse', side: 'HERO', tier: 'AGILE', hp: 1600, dmg: 110, armor: 0.16, speed: 3.7, range: 120, move: 'ACROBAT', atk: 'WEB', px: 2.5, pal: { p: '#e84118', s: '#192a56', e: '#ffffff', f: '#e84118' } },
    { id: 'venom', name: 'Venom', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'SYMBIOTE', hp: 2800, dmg: 170, armor: 0.25, speed: 2.9, range: 62, move: 'GROUND', atk: 'SLASH', px: 3.2, pal: { p: '#17202a', s: '#ffffff', e: '#ffffff', f: '#17202a' } },
    { id: 'goblin', name: 'Green Goblin', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'GLIDER', hp: 1700, dmg: 145, armor: 0.20, speed: 3.4, range: 160, move: 'GLIDE', atk: 'BOMB', px: 2.5, pal: { p: '#27ae60', s: '#5b2c6f', e: '#f1c40f', f: '#27ae60' } },

    // STREET & TACTICAL
    { id: 'deadpool', name: 'Deadpool', cat: 'Street & Tactical', side: 'HERO', tier: 'REGENERATOR', hp: 1800, dmg: 125, armor: 0.08, speed: 3.1, range: 60, move: 'GROUND', atk: 'SLASH', px: 2.55, pal: { p: '#c0392b', s: '#1c2833', e: '#ffffff', f: '#c0392b' } },
    { id: 'blackpanther', name: 'Black Panther', cat: 'Street & Tactical', side: 'HERO', tier: 'VIBRANIUM', hp: 2000, dmg: 135, armor: 0.35, speed: 3.3, range: 52, move: 'GROUND', atk: 'SLASH', px: 2.55, pal: { p: '#1c2833', s: '#9b59b6', e: '#a29bfe', f: '#1c2833' } },
    { id: 'daredevil', name: 'Daredevil', cat: 'Street & Tactical', side: 'HERO', tier: 'ACROBAT', hp: 1100, dmg: 100, armor: 0.12, speed: 3.3, range: 50, move: 'GROUND', atk: 'SLASH', px: 2.5, pal: { p: '#922b21', s: '#641e16', e: '#e74c3c', f: '#922b21' } },
    { id: 'punisher', name: 'The Punisher', cat: 'Street & Tactical', side: 'HERO', tier: 'ARSENAL', hp: 1000, dmg: 120, armor: 0.15, speed: 2.5, range: 210, move: 'GROUND', atk: 'BEAM', px: 2.6, pal: { p: '#1c2833', s: '#ecf0f1', e: '#f1c40f', f: '#f5cba7', hair: '#1c2833' } },
    { id: 'widow', name: 'Black Widow', cat: 'Street & Tactical', side: 'HERO', tier: 'ASSASSIN', hp: 900, dmg: 90, armor: 0.06, speed: 3.4, range: 110, move: 'GROUND', atk: 'BEAM', px: 2.35, pal: { p: '#1c2833', s: '#2c3e50', e: '#00a8ff', f: '#f5cba7', hair: '#a93226' } },
    { id: 'hawkeye', name: 'Hawkeye', cat: 'Street & Tactical', side: 'HERO', tier: 'MARKSMAN', hp: 860, dmg: 115, armor: 0.06, speed: 2.9, range: 260, move: 'GROUND', atk: 'BOMB', px: 2.55, pal: { p: '#4a235a', s: '#1c2833', e: '#9b59b6', f: '#f5cba7', hair: '#784212' } }
];

const STONES = {
    'Power Stone': { color: '#9b59b6', dmg: 1.65, hp: 900 },
    'Space Stone': { color: '#3498db', spd: 1.45, rng: 60 },
    'Reality Stone': { color: '#e74c3c', bypass: true, hp: 700 },
    'Soul Stone': { color: '#e67e22', leech: 0.25 },
    'Time Stone': { color: '#2ecc71', regen: 3.0 },
    'Mind Stone': { color: '#f1c40f', dmg: 1.4 }
};
