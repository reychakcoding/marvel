const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let fighters = [], stones = [], hazards = [], beams = [];
let running = false;
let selected = { type: 'CHAR', id: 'doom', name: 'Doctor Doom' };

function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener('resize', resize);
resize();

// Build Roster Buttons
const rosterDiv = document.getElementById('roster');
[...new Set(CHARACTERS.map(c => c.cat))].forEach(cat => {
    const h = document.createElement('div');
    h.className = 'cat-title';
    h.textContent = cat;
    rosterDiv.appendChild(h);

    const grid = document.createElement('div');
    grid.className = 'grid';
    CHARACTERS.filter(c => c.cat === cat).forEach(ch => {
        const b = document.createElement('button');
        b.className = 'char-btn' + (ch.id === 'doom' ? ' selected' : '');
        b.innerHTML = `<strong style="color:${ch.c.glow}">${ch.name}</strong><span class="tier">${ch.tier}</span>`;
        b.onclick = () => {
            document.querySelectorAll('.char-btn').forEach(el => el.classList.remove('selected'));
            b.classList.add('selected');
            pickItem('CHAR', ch.id, ch.name);
        };
        grid.appendChild(b);
    });
    rosterDiv.appendChild(grid);
});

function pickItem(type, id, name = id) {
    selected = { type, id, name };
    document.getElementById('selName').textContent = name;
}

document.getElementById('gameMode').onchange = e => {
    document.getElementById('customTeam').style.display = e.target.value === 'CUSTOM' ? 'inline-block' : 'none';
};

function log(text, color = '#f5f6fa') {
    const box = document.getElementById('log');
    const d = document.createElement('div');
    d.style.color = color;
    d.textContent = text;
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
    if (box.children.length > 50) box.removeChild(box.firstChild);
}

canvas.onclick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;

    if (selected.type === 'CHAR') {
        const t = CHARACTERS.find(c => c.id === selected.id);
        const mode = document.getElementById('gameMode').value;
        const team = mode === 'CUSTOM' ? document.getElementById('customTeam').value : t.side;
        fighters.push({
            uid: Math.random(), ...t, maxHp: t.hp, curHp: t.hp, x, y,
            alt: (t.move === 'FLY' || t.move === 'GLIDE') ? 26 : 0,
            dir: 1, phase: Math.random() * 6, atkAnim: 0, cd: 0, team, stones: []
        });
        document.getElementById('count').textContent = fighters.length;
    } else if (selected.type === 'STONE') {
        stones.push({ name: selected.id, x, y, color: STONES[selected.id].color });
        log(`Dropped ${selected.id}`, '#eccc68');
    } else {
        hazards.push({ type: selected.id, x, y, r: 55, tick: 0 });
        log(`Placed ${selected.id}`, '#ff7f50');
    }
};

document.getElementById('startBtn').onclick = e => {
    running = !running;
    e.target.textContent = running ? '⏸ PAUSE' : '▶ RESUME';
    e.target.style.background = running ? '#f39c12' : '#2ecc71';
};

document.getElementById('clearBtn').onclick = () => {
    fighters = []; stones = []; hazards = []; beams = []; running = false;
    const b = document.getElementById('startBtn');
    b.textContent = '▶ START BATTLE'; b.style.background = '#2ecc71';
    document.getElementById('count').textContent = '0';
    log('Arena cleared.');
};
