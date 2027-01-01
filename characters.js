const SIGNATURES = {
    doom: { name: "Doom's Syphon", description: "Drains cosmic and mystic energy from nearby foes to heal Doom.", kind: 'siphon', power: 1.55, radius: 130 },
    odinthor: { name: "Odinforce Tempest", description: "Calls down the wrath of Asgard in a devastating lightning storm.", kind: 'nova', power: 1.9, radius: 125 },
    wanda: { name: "Hex Bolt", description: "Unleashes unpredictable chaos magic that warps probability.", kind: 'nova', power: 1.7, radius: 150 },
    thanos: { name: "Titan's Wrath", description: "Charges forward with his double-edged Uru blade to shatter defenses.", kind: 'dash', power: 2.15, radius: 80 },
    sentry: { name: "Solar Flare", description: "Releases the power of a million exploding suns in a focused beam.", kind: 'beam', power: 2.05, radius: 95 },
    thor: { name: "God of Thunder", description: "Channels Mjolnir to call down a heavy lightning strike.", kind: 'nova', power: 1.8, radius: 100 },
    hulk: { name: "Thunderclap", description: "Slams his palms together to create a deafening sonic shockwave.", kind: 'nova', power: 1.9, radius: 120 },
    captmarvel: { name: "Photon Blast", description: "Surges with Binary energy and rockets into the opponent.", kind: 'dash', power: 2.0, radius: 75 },
    ultron: { name: "Encephalo-Beam", description: "Fires a multi-vector plasma volley from his drones.", kind: 'volley', power: 1.6, radius: 145 },
    strange: { name: "Crimson Bands of Cyttorak", description: "Conjures mystical crimson bands that bind the opponent in place.", kind: 'snare', power: 1.45, radius: 80 },
    magneto: { name: "Magnetic Tempest", description: "Crushes nearby foes inside a field of warped magnetic force.", kind: 'nova', power: 1.8, radius: 115 },
    ironman: { name: "Unibeam", description: "Fires a concentrated chest-mounted repulsor beam.", kind: 'beam', power: 2.1, radius: 70 },
    cap: { name: "Shield Toss", description: "Hurls his Vibranium shield across the arena to strike from afar.", kind: 'volley', power: 1.65, radius: 100 },
    wolverine: { name: "Berserker Barrage", description: "Lunges forward in a feral claw frenzy that restores stamina.", kind: 'siphon', power: 1.7, radius: 65 },
    cyclops: { name: "Optic Blast", description: "Unleashes a rapid, high-velocity concussive ruby-quartz beam.", kind: 'volley', power: 1.75, radius: 90 },
    storm: { name: "Lightning Strike", description: "Summons a localized tempest that shocks nearby opponents.", kind: 'nova', power: 1.7, radius: 145 },
    colossus: { name: "Juggernaut Charge", description: "Barrels forward like a living locomotive of organic steel.", kind: 'dash', power: 2.0, radius: 85 },
    spidey_mcu: { name: "Taser Web", description: "Fires an electrified web shot that locks the target down.", kind: 'snare', power: 1.45, radius: 85 },
    spidey_raimi: { name: "Impact Webbing", description: "Fires a heavy web ball that yanks the opponent off balance.", kind: 'snare', power: 1.55, radius: 75 },
    spidey_tasm: { name: "Web-Line Dash", description: "Zips through the opponent in a blur of acrobatic webbing.", kind: 'dash', power: 1.7, radius: 105 },
    venom: { name: "Symbiote Tendrils", description: "Lashes out with living tendrils and feeds on the target.", kind: 'siphon', power: 1.8, radius: 90 },
    goblin: { name: "Pumpkin Bomb", description: "Hurls an incendiary Oscorp pumpkin bomb into the fray.", kind: 'nova', power: 1.75, radius: 120 },
    deadpool: { name: "Katana-Rama!", description: "Slices wildly with dual katanas while his healing factor kicks in.", kind: 'siphon', power: 1.7, radius: 75 },
    blackpanther: { name: "Panther Pounce", description: "Leaps forward with anti-metal Vibranium claws.", kind: 'dash', power: 1.8, radius: 65 },
    daredevil: { name: "Radar Sense", description: "Reads the opponent's heartbeat to parry and counter incoming blows.", kind: 'guard', power: 1.7, radius: 95 },
    punisher: { name: "Heavy Ordnance", description: "Unloads a suppressing burst of armor-piercing fire.", kind: 'volley', power: 1.85, radius: 110 },
    widow: { name: "Widow's Bite", description: "Delivers a high-voltage electroshock wrist blast that stuns.", kind: 'snare', power: 1.6, radius: 75 },
    hawkeye: { name: "Explosive Arrow", description: "Fires a Stark-tech explosive tip arrow that detonates on impact.", kind: 'nova', power: 1.8, radius: 125 }
};

const DUEL_KITS = {
    doom: {
        side: { name: 'Plasma Beam', desc: 'Fires an emerald gauntlet blast across the stage.', style: 'beam', reach: 330 },
        up: { name: 'Latverian Lift', desc: 'Ascends on arcane jet-thrusters while draining nearby foes.', trait: 'siphon' },
        down: { name: 'Mystic Force Field', desc: 'Projects a sorcerous barrier that absorbs incoming hits.', trait: 'guard' },
        super: { name: "God-Emperor's Decree", desc: 'Unleashes an overwhelming surge of stolen Beyonder power.', kind: 'area' }
    },
    odinthor: {
        side: { name: 'Stormbreaker Throw', desc: 'Hurls Stormbreaker forward in a crackling arc of lightning.', style: 'beam', reach: 280 },
        up: { name: 'Bifrost Ascent', desc: 'Rockets skyward on rainbow-bridge energy with heavy launch.', trait: 'launch' },
        down: { name: 'Odinforce Slam', desc: 'Drives Stormbreaker into the ground, releasing a golden shockwave.', trait: 'slam' },
        super: { name: 'Wrath of the All-Father', desc: 'Calls down a cataclysmic pillar of Odinsleep lightning.', kind: 'slam' }
    },
    wanda: {
        side: { name: 'Chaos Reality Bolt', desc: 'Launches a twisting bolt of crimson hex energy down the lane.', style: 'beam', reach: 340 },
        up: { name: 'Scarlet Levitation', desc: 'Rises in a spiral of chaos magic that leeches opponent energy.', trait: 'siphon' },
        down: { name: 'Probability Field', desc: 'Warps the ground beneath her to detonate a close-range hex.', trait: 'slam' },
        super: { name: 'No More Mutants', desc: 'Tears open reality in a massive wave of pure chaos energy.', kind: 'area' }
    },
    thanos: {
        side: { name: 'Cosmic Projection', desc: 'Fires a purple blast of cosmic energy from his gauntleted fist.', style: 'beam', reach: 260 },
        up: { name: 'Titan Uppercut', desc: 'Leaps upward with a brutal armored strike that launches foes.', trait: 'launch' },
        down: { name: 'Mad Titan Stomp', desc: 'Slams the deck with enough force to crack the arena floor.', trait: 'slam' },
        super: { name: 'Infinity Rupture', desc: 'Channels raw cosmic might into a crushing downward slam.', kind: 'slam' }
    },
    sentry: {
        side: { name: 'Photonic Surge', desc: 'Dashes forward cloaked in blinding golden solar energy.', style: 'dash', travel: 95 },
        up: { name: 'Solar Flare Ascent', desc: 'Blasts skyward in a golden trail with strong aerial drift.', trait: 'carry' },
        down: { name: 'Void Tendrils', desc: 'Releases dark tendrils around himself that snare nearby foes.', trait: 'snare' },
        super: { name: 'Million Exploding Suns', desc: 'Fires a screen-spanning solar beam with devastating knockback.', kind: 'beam' }
    },
    thor: {
        side: { name: 'Mjolnir Strike', desc: 'Flies forward behind Mjolnir for a heavy hammer blow.', style: 'dash', travel: 85 },
        up: { name: 'Stormbreaker Rise', desc: 'Spins his hammer to rocket upward and launch foes skyward.', trait: 'launch' },
        down: { name: 'Lightning Grounding', desc: 'Calls lightning onto himself to shock anyone nearby.', trait: 'slam' },
        super: { name: 'Bring Me Thanos!', desc: 'Crashes down from the heavens in a blinding lightning slam.', kind: 'slam' }
    },
    hulk: {
        side: { name: 'Gamma Charge', desc: 'Barrels forward like a runaway freight train.', style: 'dash', travel: 75 },
        up: { name: 'Gamma Leap', desc: 'Springs skyward with a crushing uppercut that sends foes flying.', trait: 'launch' },
        down: { name: 'Hulk Smash!', desc: 'Pounds the ground with both fists to launch nearby rivals.', trait: 'slam' },
        super: { name: 'Worldbreaker', desc: 'Unleashes a seismic gamma shockwave that shakes the entire stage.', kind: 'slam' }
    },
    captmarvel: {
        side: { name: 'Binary Rush', desc: 'Streaks across the stage wreathed in cosmic fire.', style: 'dash', travel: 95 },
        up: { name: 'Starforce Lift', desc: 'Rockets upward on Binary thrusters with strong horizontal carry.', trait: 'carry' },
        down: { name: 'Energy Absorption', desc: 'Raises an energy aura that deflects incoming attacks.', trait: 'guard' },
        super: { name: 'Binary Nova', desc: 'Detonates a blazing cosmic burst that blasts foes away.', kind: 'area' }
    },
    ultron: {
        side: { name: 'Concussion Blaster', desc: 'Fires a crimson molecular-rearranger beam from his palm.', style: 'beam', reach: 320 },
        up: { name: 'Thruster Vector', desc: 'Engages boot-jets for a controlled aerial recovery.', trait: 'carry' },
        down: { name: 'Gravity Well', desc: 'Pulses anti-gravity emitters to knock back surrounding foes.', trait: 'slam' },
        super: { name: 'Age of Ultron', desc: 'Calls in a coordinated orbital beam bombardment.', kind: 'beam' }
    },
    strange: {
        side: { name: 'Bolts of Balthakk', desc: 'Fires crackling bolts of eldritch lightning down the lane.', style: 'beam', reach: 335 },
        up: { name: 'Rings of Raggadorr', desc: 'Ascends through mystic portals while snaring close foes.', trait: 'snare' },
        down: { name: 'Shield of the Seraphim', desc: 'Conjures a rotating mandala that blocks incoming strikes.', trait: 'guard' },
        super: { name: 'Images of Ikonn', desc: 'Traps the foe in an astral snare before blasting them away.', kind: 'control' }
    },
    magneto: {
        side: { name: 'Electromagnetic Pulse', desc: 'Fires a high-speed lance of compressed magnetic force.', style: 'beam', reach: 340 },
        up: { name: 'Magnetic Levitation', desc: 'Rises on Earth’s magnetic field lines with wide drift.', trait: 'carry' },
        down: { name: 'Polarizing Forcefield', desc: 'Surrounds himself in a magnetic dome that repels attacks.', trait: 'guard' },
        super: { name: 'Asteroid M', desc: 'Crushes the target under immense gravimetric pressure.', kind: 'area' }
    },
    ironman: {
        side: { name: 'Repulsor Ray', desc: 'Fires a rapid blue repulsor blast from his palm.', style: 'beam', reach: 320 },
        up: { name: 'Flight Thrusters', desc: 'Ignites boot-jets to soar upward with strong horizontal control.', trait: 'carry' },
        down: { name: 'Smart Micro-Missiles', desc: 'Fires a spread of micro-ordnance at the ground below.', trait: 'slam' },
        super: { name: 'Proton Cannon', desc: 'Deploys a heavy shoulder-mounted cannon for a massive beam.', kind: 'beam' }
    },
    cap: {
        side: { name: 'Charging Star', desc: 'Dashes forward behind his shield to bowl over opponents.', style: 'dash', travel: 85 },
        up: { name: 'Stars & Stripes', desc: 'Leaps upward shield-first, deflecting hits as he rises.', trait: 'guard' },
        down: { name: 'Shield Guard', desc: 'Plants his Vibranium shield to block and counter incoming blows.', trait: 'guard' },
        super: { name: 'Final Justice', desc: 'Rushes the foe with a relentless shield-and-fist combo.', kind: 'rush' }
    },
    wolverine: {
        side: { name: 'Tornado Claw', desc: 'Lunges forward in a spinning slash of Adamantium claws.', style: 'dash', travel: 85 },
        up: { name: 'Drill Claw', desc: 'Rockets diagonally upward with spinning claws.', trait: 'launch' },
        down: { name: 'Healing Factor', desc: 'Steels himself against pain, reducing incoming damage.', trait: 'guard' },
        super: { name: 'Weapon X', desc: 'Blitzes across the stage in an unstoppable feral slash combo.', kind: 'rush' }
    },
    cyclops: {
        side: { name: 'Gene Splice Beam', desc: 'Fires a wide horizontal optic beam across the arena.', style: 'beam', reach: 350 },
        up: { name: 'Optic Recoil', desc: 'Fires his visor downward to rocket skyward and push back.', trait: 'recoil' },
        down: { name: 'Ricochet Sweep', desc: 'Bounces an optic beam off the floor to catch nearby foes.', trait: 'slam' },
        super: { name: 'Mega Optic Blast', desc: 'Opens his visor completely to unleash a colossal crimson beam.', kind: 'beam' }
    },
    storm: {
        side: { name: 'Whirlwind', desc: 'Sends a miniature tornado surging forward across the deck.', style: 'beam', reach: 315 },
        up: { name: 'Tempest Lift', desc: 'Rides a sudden updraft skyward with wide wind drift.', trait: 'carry' },
        down: { name: 'Hailstorm', desc: 'Drops freezing hail around herself to stun nearby foes.', trait: 'snare' },
        super: { name: 'Elemental Fury', desc: 'Unleashes hurricane winds and lightning across the arena.', kind: 'area' }
    },
    colossus: {
        side: { name: 'Steel Shoulder Tackle', desc: 'Charges forward with unstoppable organic-steel momentum.', style: 'dash', travel: 72 },
        up: { name: 'Titan Vault', desc: 'Launches upward with a heavy two-handed uppercut.', trait: 'launch' },
        down: { name: 'Armor Brace', desc: 'Hardens his steel form to shrug off incoming attacks.', trait: 'guard' },
        super: { name: 'Siberian Express', desc: 'Tramples across the stage and slams the target into the floor.', kind: 'slam' }
    },
    spidey_mcu: {
        side: { name: 'Web-Zip', desc: 'Fires a web-line forward and rockets into a flying kick.', style: 'dash', travel: 92 },
        up: { name: 'Iron Spider Launch', desc: 'Launches skyward using mechanical legs and web-lines, snaring foes.', trait: 'snare' },
        down: { name: 'Spider-Sense', desc: 'Enters a heightened counter stance that punishes attackers.', trait: 'guard' },
        super: { name: 'Instant Kill Protocol', desc: 'Blitzes the target with Iron Spider legs and a web-slingshot finish.', kind: 'rush' }
    },
    spidey_raimi: {
        side: { name: 'Web Swing Kick', desc: 'Swings forward on organic webbing for a heavy double kick.', style: 'dash', travel: 88 },
        up: { name: 'Web-Sling Ascent', desc: 'Fires an organic web-line overhead to swing upward and snare foes.', trait: 'snare' },
        down: { name: 'Spider Reflexes', desc: 'Dodges low and braces to counter close-range strikes.', trait: 'guard' },
        super: { name: 'Maximum Spider', desc: 'Bounces around the arena in a blur of relentless web-strikes.', kind: 'rush' }
    },
    spidey_tasm: {
        side: { name: 'Web-Shooter Burst', desc: 'Fires rapid web-fluid shots that slow and control midrange.', style: 'beam', reach: 230 },
        up: { name: 'Acrobatic Vault', desc: 'Springs high into the air with unmatched horizontal web-swinging.', trait: 'snare' },
        down: { name: 'Web Cocoon', desc: 'Traps nearby opponents in sticky web-fluid on landing.', trait: 'snare' },
        super: { name: 'Crawler Assault', desc: 'Pummels the opponent with rapid acrobatic strikes and webbing.', kind: 'rush' }
    },
    venom: {
        side: { name: 'Venom Fang', desc: 'Lunges forward as a monstrous symbiote jaw.', style: 'dash', travel: 88 },
        up: { name: 'Symbiote Whip', desc: 'Launches upward on tendrils while draining nearby foes.', trait: 'siphon' },
        down: { name: 'Klyntar Spike', desc: 'Erupts symbiote spikes from the ground around himself.', trait: 'slam' },
        super: { name: 'We Are Venom', desc: 'Engulfs the opponent in a ferocious symbiote mauling.', kind: 'rush' }
    },
    goblin: {
        side: { name: 'Glider Ram', desc: 'Swoops forward on the Goblin Glider with blades extended.', style: 'dash', travel: 95 },
        up: { name: 'Oscorp Thruster', desc: 'Boosts his glider skyward with sharp aerial maneuvering.', trait: 'carry' },
        down: { name: 'Razor Bats', desc: 'Scatters homing razor-bats around himself to stagger foes.', trait: 'snare' },
        super: { name: 'Goblin Bombing Run', desc: 'Saturates the arena with high-yield Oscorp explosives.', kind: 'area' }
    },
    deadpool: {
        side: { name: 'Trigger Happy', desc: 'Fires dual pistols down the lane while breaking the fourth wall.', style: 'beam', reach: 290 },
        up: { name: 'Shoryuken!', desc: 'Performs a rising katana uppercut while backing out of danger.', trait: 'recoil' },
        down: { name: 'Teleport Belt', desc: 'Blinks briefly out of harm’s way to dodge incoming attacks.', trait: 'guard' },
        super: { name: '4th Wall Crisis', desc: 'Beats the opponent senseless with his own health bar and katanas.', kind: 'rush' }
    },
    blackpanther: {
        side: { name: 'Vibranium Slash', desc: 'Dashes forward in a violet streak of kinetic claw slashes.', style: 'dash', travel: 92 },
        up: { name: "Bast's Leap", desc: 'Bounds gracefully skyward with Vibranium weave protection.', trait: 'guard' },
        down: { name: 'Kinetic Pulse', desc: 'Releases stored kinetic energy from his suit in a purple shockwave.', trait: 'slam' },
        super: { name: 'King of Wakanda', desc: 'Unleashes a lightning-fast flurry of Vibranium claw strikes.', kind: 'rush' }
    },
    daredevil: {
        side: { name: 'Billy Club Toss', desc: 'Whips his billy club forward on its cable to strike at midrange.', style: 'beam', reach: 220 },
        up: { name: 'Devil’s Grapple', desc: 'Hooks his billy-club cable overhead to swing up while guarding.', trait: 'guard' },
        down: { name: 'Man Without Fear', desc: 'Calms his breathing to parry and counter incoming attacks.', trait: 'guard' },
        super: { name: 'Guardian Devil', desc: 'Overwhelms the foe with acrobatic strikes and billy-club combos.', kind: 'rush' }
    },
    punisher: {
        side: { name: 'M16 Burst', desc: 'Fires a disciplined three-round burst down the lane.', style: 'beam', reach: 335 },
        up: { name: 'Flashbang Escape', desc: 'Drops a flashbang to launch upward and create distance.', trait: 'recoil' },
        down: { name: 'Claymore Mine', desc: 'Plants a directional explosive charge at his feet.', trait: 'slam' },
        super: { name: 'One Batch, Two Batch', desc: 'Unleashes a devastating barrage of heavy weaponry.', kind: 'beam' }
    },
    widow: {
        side: { name: 'Grapple Line', desc: 'Fires a wrist-line and swings forward into a scissor kick.', style: 'dash', travel: 90 },
        up: { name: 'Red Room Vault', desc: 'Flips skyward while firing a brief stunning shock behind her.', trait: 'snare' },
        down: { name: 'Espionage Counter', desc: 'Baits the opponent into an acrobatic counter-throw.', trait: 'guard' },
        super: { name: 'Black Widow Strike', desc: 'Closes in at blinding speed for a high-voltage finisher.', kind: 'rush' }
    },
    hawkeye: {
        side: { name: 'Piercing Arrow', desc: 'Fires a high-velocity carbon-fiber arrow across the stage.', style: 'beam', reach: 360 },
        up: { name: 'Grapple Arrow', desc: 'Shoots a cable arrow upward to hoist himself out of danger.', trait: 'recoil' },
        down: { name: 'Net Arrow', desc: 'Fires a restraint-net arrow at the ground to snare nearby foes.', trait: 'snare' },
        super: { name: 'Pym Particle Volley', desc: 'Fires a shower of shrinking and enlarging trick arrows.', kind: 'beam' }
    }
};

CHARACTERS.forEach(character => {
    character.special = SIGNATURES[character.id];
    character.duelKit = DUEL_KITS[character.id];
});
