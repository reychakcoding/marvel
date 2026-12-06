const CHARACTERS = [
    // God-Breaker / Omega Tier
    {
        id: 'doom', name: 'Doctor Doom', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'God-Emperor Sorcerer',
        hp: 18000, dmg: 520, armor: 0.65, speed: 2.5, range: 230, move: 'FLY', scale: 1.18, bulk: 1.25, ability: 'DOOM_SYPHON',
        c: { skin: '#7f8c8d', helm: '#bdc3c7', torso: '#1e8449', legs: '#7f8c8d', cape: '#145a32', glow: '#2ecc71', wpn: 'MAGIC' }
    },
    {
        id: 'odinthor', name: 'Odinforce Thor', cat: 'God-Breaker / Omega', side: 'HERO', tier: 'All-Father King',
        hp: 14500, dmg: 460, armor: 0.58, speed: 3.1, range: 200, move: 'FLY', scale: 1.16, bulk: 1.25, ability: 'ODINFORCE',
        c: { skin: '#f5cba7', hair: '#f1c40f', torso: '#1b2631', legs: '#17202a', cape: '#922b21', glow: '#f1c40f', wpn: 'STORMBREAKER' }
    },
    {
        id: 'wanda', name: 'Scarlet Witch', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'Chaos Reality',
        hp: 9500, dmg: 490, armor: 0.40, speed: 2.6, range: 230, move: 'FLY', scale: 0.96, bulk: 0.9, ability: 'CHAOS_WARP',
        c: { skin: '#f5cba7', hair: '#922b21', crown: '#c0392b', torso: '#922b21', legs: '#1c2833', cape: '#641e16', glow: '#ff2e63', wpn: 'MAGIC' }
    },
    {
        id: 'thanos', name: 'Thanos (Warlord)', cat: 'God-Breaker / Omega', side: 'VILLAIN', tier: 'Mad Titan',
        hp: 13500, dmg: 410, armor: 0.55, speed: 2.1, range: 80, move: 'GROUND', scale: 1.45, bulk: 1.55, ability: 'TITAN_CLEAVE',
        c: { skin: '#8e44ad', helm: '#d4ac0d', torso: '#b7950b', legs: '#5b2c6f', glow: '#9b59b6', wpn: 'BLADE' }
    },

    // OG 6 Avengers
    {
        id: 'thor', name: 'Thor (Stormbreaker)', cat: 'OG 6 Avengers', side: 'HERO', tier: 'God of Thunder',
        hp: 4200, dmg: 210, armor: 0.35, speed: 2.8, range: 155, move: 'FLY', scale: 1.12, bulk: 1.2, ability: 'LIGHTNING',
        c: { skin: '#f5cba7', hair: '#d4ac0d', torso: '#2c3e50', legs: '#1b2631', cape: '#c0392b', glow: '#00a8ff', wpn: 'STORMBREAKER' }
    },
    {
        id: 'hulk', name: 'The Hulk', cat: 'OG 6 Avengers', side: 'HERO', tier: 'Gamma Behemoth',
        hp: 4800, dmg: 205, armor: 0.32, speed: 2.4, range: 65, move: 'GROUND', scale: 1.55, bulk: 1.75, ability: 'RAGE',
        c: { skin: '#27ae60', hair: '#145a32', torso: '#27ae60', legs: '#5b2c6f', glow: '#2ecc71', wpn: 'FISTS' }
    },
    {
        id: 'ironman', name: 'Iron Man (Mk 85)', cat: 'OG 6 Avengers', side: 'HERO', tier: 'Nanotech Armor',
        hp: 2400, dmg: 170, armor: 0.30, speed: 3.4, range: 205, move: 'FLY', scale: 1.05, bulk: 1.05, ability: 'NONE',
        c: { skin: '#c0392b', helm: '#f1c40f', torso: '#c0392b', legs: '#c0392b', glow: '#00d2d3', wpn: 'MAGIC' }
    },
    {
        id: 'cap', name: 'Captain America', cat: 'OG 6 Avengers', side: 'HERO', tier: 'Super Soldier',
        hp: 1500, dmg: 95, armor: 0.38, speed: 2.7, range: 85, move: 'GROUND', scale: 1.05, bulk: 1.1, ability: 'NONE',
        c: { skin: '#f5cba7', helm: '#1f618d', torso: '#1f618d', legs: '#154360', glow: '#3498db', wpn: 'SHIELD' }
    },
    {
        id: 'widow', name: 'Black Widow', cat: 'OG 6 Avengers', side: 'HERO', tier: 'Master Assassin',
        hp: 800, dmg: 75, armor: 0.05, speed: 3.5, range: 110, move: 'GROUND', scale: 0.92, bulk: 0.85, ability: 'DODGE',
        c: { skin: '#f5cba7', hair: '#a93226', torso: '#1c2833', legs: '#17202a', glow: '#00a8ff', wpn: 'SWORD' }
    },
    {
        id: 'hawkeye', name: 'Hawkeye', cat: 'OG 6 Avengers', side: 'HERO', tier: 'Master Marksman',
        hp: 780, dmg: 105, armor: 0.05, speed: 3.0, range: 270, move: 'GROUND', scale: 1.02, bulk: 1.0, ability: 'NONE',
        c: { skin: '#f5cba7', hair: '#784212', torso: '#4a235a', legs: '#1c2833', glow: '#9b59b6', wpn: 'NONE' }
    },

    // Mystic & Cosmic
    {
        id: 'strange', name: 'Doctor Strange', cat: 'Mystic & Cosmic', side: 'HERO', tier: 'Sorcerer Supreme',
        hp: 2100, dmg: 185, armor: 0.25, speed: 2.5, range: 215, move: 'FLY', scale: 1.05, bulk: 1.0, ability: 'NONE',
        c: { skin: '#f5cba7', hair: '#2c3e50', torso: '#1f618d', legs: '#154360', cape: '#c0392b', glow: '#f39c12', wpn: 'MAGIC' }
    },
    {
        id: 'captmarvel', name: 'Captain Marvel', cat: 'Mystic & Cosmic', side: 'HERO', tier: 'Binary Cosmic',
        hp: 3800, dmg: 215, armor: 0.35, speed: 3.8, range: 175, move: 'FLY', scale: 0.98, bulk: 0.95, ability: 'NONE',
        c: { skin: '#f5cba7', hair: '#f1c40f', torso: '#c0392b', legs: '#1f618d', glow: '#f1c40f', wpn: 'MAGIC' }
    },

    // Spider-Verse & Symbiotes
    {
        id: 'spidey_mcu', name: 'Spider-Man (MCU)', cat: 'Spider-Verse', side: 'HERO', tier: 'Iron Spider',
        hp: 1550, dmg: 110, armor: 0.20, speed: 3.8, range: 105, move: 'SWING', scale: 0.95, bulk: 0.92, ability: 'DODGE',
        c: { skin: '#e74c3c', helm: '#e74c3c', torso: '#e74c3c', legs: '#2980b9', glow: '#f1c40f', wpn: 'NONE' }
    },
    {
        id: 'spidey_raimi', name: 'Spider-Man (Tobey)', cat: 'Spider-Verse', side: 'HERO', tier: 'Veteran Spider',
        hp: 1700, dmg: 120, armor: 0.18, speed: 3.5, range: 95, move: 'SWING', scale: 0.97, bulk: 0.98, ability: 'DODGE',
        c: { skin: '#c0392b', helm: '#c0392b', torso: '#c0392b', legs: '#1f618d', glow: '#ecf0f1', wpn: 'NONE' }
    },
    {
        id: 'spidey_tasm', name: 'Spider-Man (Andrew)', cat: 'Spider-Verse', side: 'HERO', tier: 'Agile Spider',
        hp: 1500, dmg: 105, armor: 0.15, speed: 4.2, range: 105, move: 'SWING', scale: 0.98, bulk: 0.90, ability: 'DODGE',
        c: { skin: '#e84118', helm: '#e84118', torso: '#e84118', legs: '#192a56', glow: '#ecf0f1', wpn: 'NONE' }
    },
    {
        id: 'venom', name: 'Venom', cat: 'Spider-Verse', side: 'VILLAIN', tier: 'Lethal Protector',
        hp: 2500, dmg: 155, armor: 0.24, speed: 3.1, range: 70, move: 'GROUND', scale: 1.38, bulk: 1.50, ability: 'LEECH',
        c: { skin: '#17202a', helm: '#17202a', torso: '#17202a', legs: '#17202a', glow: '#ffffff', wpn: 'CLAWS' }
    },

    // X-Men & Mutants
    {
        id: 'wolverine', name: 'Wolverine', cat: 'X-Men & Mutants', side: 'HERO', tier: 'Adamantium Mutant',
        hp: 1950, dmg: 130, armor: 0.25, speed: 3.1, range: 55, move: 'GROUND', scale: 0.88, bulk: 1.15, ability: 'REGEN',
        c: { skin: '#f5cba7', helm: '#f1c40f', torso: '#f1c40f', legs: '#2980b9', glow: '#bdc3c7', wpn: 'CLAWS' }
    },
    {
        id: 'magneto', name: 'Magneto', cat: 'X-Men & Mutants', side: 'VILLAIN', tier: 'Omega Mutant',
        hp: 2800, dmg: 225, armor: 0.38, speed: 2.3, range: 220, move: 'FLY', scale: 1.06, bulk: 1.0, ability: 'METAL',
        c: { skin: '#f5cba7', helm: '#922b21', torso: '#922b21', legs: '#5b2c6f', cape: '#641e16', glow: '#a29bfe', wpn: 'MAGIC' }
    },
    {
        id: 'cyclops', name: 'Cyclops', cat: 'X-Men & Mutants', side: 'HERO', tier: 'X-Men Leader',
        hp: 1200, dmg: 155, armor: 0.10, speed: 2.6, range: 260, move: 'GROUND', scale: 1.05, bulk: 1.02, ability: 'NONE',
        c: { skin: '#f5cba7', hair: '#6e2c00', torso: '#1f618d', legs: '#1f618d', glow: '#ff2e63', wpn: 'NONE' }
    },
    {
        id: 'storm', name: 'Storm', cat: 'X-Men & Mutants', side: 'HERO', tier: 'Omega Weather',
        hp: 1500, dmg: 175, armor: 0.12, speed: 2.9, range: 215, move: 'FLY', scale: 1.0, bulk: 0.92, ability: 'LIGHTNING',
        c: { skin: '#8d5524', hair: '#ffffff', torso: '#1c2833', legs: '#1c2833', cape: '#ecf0f1', glow: '#74b9ff', wpn: 'MAGIC' }
    },
    {
        id: 'deadpool', name: 'Deadpool', cat: 'X-Men & Mutants', side: 'HERO', tier: 'Merc with a Mouth',
        hp: 1650, dmg: 115, armor: 0.05, speed: 3.3, range: 115, move: 'GROUND', scale: 1.04, bulk: 1.0, ability: 'REGEN',
        c: { skin: '#c0392b', helm: '#c0392b', torso: '#c0392b', legs: '#1c2833', glow: '#ecf0f1', wpn: 'SWORD' }
    },

    // Major Villains
    {
        id: 'ultron', name: 'Ultron (Vibranium)', cat: 'Major Villains', side: 'VILLAIN', tier: 'Rogue AI',
        hp: 3400, dmg: 175, armor: 0.42, speed: 2.8, range: 185, move: 'FLY', scale: 1.25, bulk: 1.25, ability: 'NONE',
        c: { skin: '#95a5a6', helm: '#95a5a6', torso: '#7f8c8d', legs: '#7f8c8d', glow: '#ff3838', wpn: 'MAGIC' }
    },
    {
        id: 'loki', name: 'Loki', cat: 'Major Villains', side: 'VILLAIN', tier: 'God of Mischief',
        hp: 1700, dmg: 120, armor: 0.15, speed: 3.2, range: 135, move: 'GROUND', scale: 1.05, bulk: 0.96, ability: 'DODGE',
        c: { skin: '#f5cba7', helm: '#d4ac0d', torso: '#145a32', legs: '#1c2833', cape: '#196f3d', glow: '#00a8ff', wpn: 'SWORD' }
    },
    {
        id: 'goblin', name: 'Green Goblin', cat: 'Major Villains', side: 'VILLAIN', tier: 'Oscorp Glider',
        hp: 1550, dmg: 135, armor: 0.18, speed: 3.6, range: 160, move: 'GLIDE', scale: 1.0, bulk: 0.98, ability: 'NONE',
        c: { skin: '#27ae60', helm: '#27ae60', torso: '#27ae60', legs: '#5b2c6f', glow: '#ff7f50', wpn: 'NONE' }
    }
];

const STONES = {
    'Power Stone': { color: '#9b59b6', dmg: 1.65, hp: 800 },
    'Space Stone': { color: '#3498db', spd: 1.5, rng: 65 },
    'Reality Stone': { color: '#e74c3c', bypass: true, hp: 600 },
    'Soul Stone': { color: '#e67e22', leech: 0.25 },
    'Time Stone': { color: '#2ecc71', regen: 2.5 },
    'Mind Stone': { color: '#f1c40f', dmg: 1.4 }
};
