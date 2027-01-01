// Smooth vector arcade fighter sprites and stage renderers.

function drawStageBackdrop(ctx, w, h, stageId) {
    if (stageId === 'TITAN') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#231107'); g.addColorStop(0.55, '#4a2310'); g.addColorStop(1, '#160a04');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        ctx.beginPath(); ctx.arc(w * 0.78, h * 0.24, 60, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#140904'; ctx.fillRect(0, h * 0.65, w, h * 0.35);
    } else if (stageId === 'SOKOVIA') {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#0f172a'); g.addColorStop(0.6, '#1e293b'); g.addColorStop(1, '#090d16');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#111827'; ctx.fillRect(0, h * 0.62, w, h * 0.38);
    } else if (stageId === 'HELICARRIER') {
        ctx.fillStyle = '#0c192c'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, h * 0.58, w, h * 0.42);
        ctx.fillStyle = '#f59e0b';
        for (let x = 40; x < w; x += 120) ctx.fillRect(x, h * 0.76, 60, 5);
    } else {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#070b14'); g.addColorStop(0.6, '#111c33'); g.addColorStop(1, '#0a0e17');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#0d1424';
        for (let i = 0; i < w; i += 75) {
            const bh = 80 + ((i * 37) % 130);
            ctx.fillRect(i, h * 0.65 - bh, 60, bh);
        }
        ctx.fillStyle = '#141b29'; ctx.fillRect(0, h * 0.64, w, h * 0.36);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.035)'; ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, h * 0.64); ctx.lineTo(x, h); ctx.stroke(); }
}

function drawStageFeatures(ctx, w, h, stageId, tick, pickup) {
    const floor = h * 0.64;
    ctx.save();

    if (stageId === 'TOWER') {
        const liftX = w / 2 + Math.sin(tick / 95) * w * 0.15;
        [0.51, 0.61].forEach((level, index) => {
            const x = liftX + (index === 0 ? -w * 0.18 : w * 0.18);
            const y = h * level;
            ctx.fillStyle = 'rgba(24, 39, 57, 0.95)';
            ctx.fillRect(x - 48, y, 96, 9);
            ctx.fillStyle = '#42baff';
            ctx.fillRect(x - 48, y + 7, 96, 2);
            ctx.fillStyle = 'rgba(66,186,255,0.12)';
            ctx.fillRect(x - 43, y + 9, 86, 28);
        });
        ctx.fillStyle = 'rgba(54, 112, 149, 0.28)';
        ctx.fillRect(w * 0.49, floor - h * 0.12, w * 0.02, h * 0.12);
    } else if (stageId === 'TITAN') {
        const pulse = tick % 420;
        ctx.fillStyle = '#5c4532';
        [[0.18, 0.58, 24], [0.82, 0.51, 32], [0.36, 0.46, 18], [0.66, 0.61, 22]].forEach(([x, y, r]) => {
            const drift = Math.sin(tick / 50 + x * 12) * 7;
            ctx.beginPath();
            ctx.moveTo(w * x - r, h * y + drift);
            ctx.lineTo(w * x + r * 0.7, h * y - r * 0.4 + drift);
            ctx.lineTo(w * x + r, h * y + r * 0.8 + drift);
            ctx.closePath();
            ctx.fill();
        });
        if (pulse < 72) {
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.5 * (1 - pulse / 72)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(w / 2, floor, w * (0.12 + pulse / 330), h * 0.07, 0, 0, Math.PI * 2);
            ctx.stroke();
        }
    } else if (stageId === 'SOKOVIA') {
        [0.29, 0.71].forEach((x, i) => {
            const cx = w * x, cy = h * 0.73;
            ctx.fillStyle = '#343b4b';
            ctx.beginPath();
            ctx.moveTo(cx - 43, cy + 14);
            ctx.lineTo(cx - 35, cy - 15);
            ctx.lineTo(cx - 9, cy - 24);
            ctx.lineTo(cx + 10, cy - 8);
            ctx.lineTo(cx + 36, cy - 18);
            ctx.lineTo(cx + 47, cy + 15);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = i === 0 ? 'rgba(53,169,255,0.65)' : 'rgba(239,52,59,0.65)';
            ctx.fillRect(cx - 23, cy + 8, 46, 3);
            ctx.strokeStyle = 'rgba(255,255,255,0.16)';
            ctx.stroke();
        });
    } else if (stageId === 'HELICARRIER') {
        [0.2, 0.8].forEach((x, i) => {
            const cx = w * x, cy = h * 0.73;
            ctx.fillStyle = '#131f31';
            ctx.fillRect(cx - 42, cy - 5, 84, 18);
            ctx.strokeStyle = 'rgba(56,189,248,0.5)';
            ctx.beginPath();
            ctx.ellipse(cx, cy + 3, 34, 8, 0, 0, Math.PI * 2);
            ctx.stroke();
            const rotor = tick / 12 + i * Math.PI;
            ctx.strokeStyle = 'rgba(125,211,252,0.45)';
            for (let blade = 0; blade < 4; blade++) {
                const angle = rotor + blade * Math.PI / 2;
                ctx.beginPath();
                ctx.moveTo(cx, cy + 3);
                ctx.lineTo(cx + Math.cos(angle) * 27, cy + 3 + Math.sin(angle) * 6);
                ctx.stroke();
            }
        });
        if (tick % 540 > 430) {
            ctx.strokeStyle = 'rgba(125,211,252,0.26)';
            for (let i = 0; i < 5; i++) {
                const y = h * (0.62 + i * 0.055);
                ctx.beginPath();
                ctx.moveTo(w * 0.35, y);
                ctx.lineTo(w * 0.65, y);
                ctx.stroke();
            }
        }
    }

    if (pickup) {
        const pulse = 1 + Math.sin(tick / 7) * 0.12;
        ctx.translate(pickup.x, pickup.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = 'rgba(240,173,67,0.18)';
        ctx.fillRect(-15 * pulse, -15 * pulse, 30 * pulse, 30 * pulse);
        ctx.fillStyle = '#f0ad43';
        ctx.fillRect(-7 * pulse, -7 * pulse, 14 * pulse, 14 * pulse);
        ctx.fillStyle = '#fff4d8';
        ctx.fillRect(-3 * pulse, -3 * pulse, 6 * pulse, 6 * pulse);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    ctx.restore();
}

function fillRoundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

function drawLimb(ctx, x1, y1, x2, y2, width, color, cuffColor) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0d1117';
    ctx.lineWidth = width + 3.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (cuffColor) {
        const angle = Math.atan2(y2 - y1, x2 - x1);
        const len = Math.hypot(x2 - x1, y2 - y1);
        const cx = x1 + Math.cos(angle) * (len * 0.58);
        const cy = y1 + Math.sin(angle) * (len * 0.58);
        ctx.strokeStyle = cuffColor;
        ctx.lineWidth = width * 0.92;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
    ctx.restore();
}

function drawCustomWeapon(ctx, f, handX, handY, scale) {
    const dir = f.dir;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (f.id === 'thor' || f.id === 'odinthor') {
        // Stormbreaker Axe
        ctx.strokeStyle = '#111318';
        ctx.lineWidth = 4.5 * scale;
        ctx.beginPath();
        ctx.moveTo(handX - dir * 3 * scale, handY + 9 * scale);
        ctx.lineTo(handX + dir * 7 * scale, handY - 19 * scale);
        ctx.stroke();

        ctx.strokeStyle = '#8b5a2b';
        ctx.lineWidth = 2.6 * scale;
        ctx.beginPath();
        ctx.moveTo(handX - dir * 3 * scale, handY + 9 * scale);
        ctx.lineTo(handX + dir * 7 * scale, handY - 19 * scale);
        ctx.stroke();

        const hx = handX + dir * 6.5 * scale;
        const hy = handY - 18 * scale;
        ctx.fillStyle = '#cbd5e1';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(hx - dir * 5 * scale, hy - 5 * scale);
        ctx.quadraticCurveTo(hx + dir * 8 * scale, hy - 9 * scale, hx + dir * 10 * scale, hy + 1 * scale);
        ctx.quadraticCurveTo(hx + dir * 7 * scale, hy + 7 * scale, hx - dir * 5 * scale, hy + 3 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (f.id === 'cap') {
        // Round Vibranium Shield
        const cx = handX + dir * 3 * scale;
        const cy = handY - 1 * scale;
        const r = 10.5 * scale;
        const rings = [
            { r: r, color: '#e62429' },
            { r: r * 0.74, color: '#f8fafc' },
            { r: r * 0.5, color: '#e62429' },
            { r: r * 0.28, color: '#0284c7' }
        ];
        rings.forEach((ring, i) => {
            ctx.fillStyle = ring.color;
            ctx.beginPath();
            ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
            ctx.fill();
            if (i === 0) {
                ctx.strokeStyle = '#0d1117';
                ctx.lineWidth = 1.8;
                ctx.stroke();
            }
        });
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    } else if (f.id === 'thanos') {
        // Double-Edged Uru Blade
        ctx.save();
        ctx.translate(handX + dir * 2 * scale, handY - 2 * scale);
        ctx.rotate(dir * -0.25);
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#0d1117';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-22 * scale, 0);
        ctx.lineTo(-14 * scale, -3.5 * scale);
        ctx.lineTo(14 * scale, -3.5 * scale);
        ctx.lineTo(22 * scale, 0);
        ctx.lineTo(14 * scale, 3.5 * scale);
        ctx.lineTo(-14 * scale, 3.5 * scale);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    } else if (f.id === 'wolverine' || f.id === 'blackpanther') {
        // Triple Curved Claws
        ctx.strokeStyle = f.id === 'wolverine' ? '#f8fafc' : '#c084fc';
        ctx.shadowColor = f.id === 'wolverine' ? 'rgba(255,255,255,0.5)' : '#a855f7';
        ctx.shadowBlur = 5;
        ctx.lineWidth = 1.6 * scale;
        for (let i = -1; i <= 1; i++) {
            ctx.beginPath();
            ctx.moveTo(handX, handY + i * 2.5 * scale);
            ctx.quadraticCurveTo(
                handX + dir * 7 * scale,
                handY + i * 2.2 * scale - 1.5 * scale,
                handX + dir * 13 * scale,
                handY + i * 2.8 * scale + 1 * scale
            );
            ctx.stroke();
        }
    } else if (f.id === 'deadpool') {
        // Twin Katana
        ctx.strokeStyle = '#0d1117';
        ctx.lineWidth = 3.6 * scale;
        ctx.beginPath();
        ctx.moveTo(handX, handY + 2 * scale);
        ctx.lineTo(handX + dir * 14 * scale, handY - 18 * scale);
        ctx.stroke();

        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.8 * scale;
        ctx.beginPath();
        ctx.moveTo(handX, handY + 2 * scale);
        ctx.lineTo(handX + dir * 14 * scale, handY - 18 * scale);
        ctx.stroke();
    } else if (['doom', 'wanda', 'strange', 'magneto'].includes(f.id)) {
        // Glowing Mystic / Cosmic Orb
        const sx = handX + dir * 3 * scale;
        const sy = handY - 2 * scale;
        ctx.shadowBlur = 12;
        ctx.shadowColor = f.pal.e;
        ctx.fillStyle = f.pal.e;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.2 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.8 * scale, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

function drawFighterHead(ctx, f, headX, headY, headR, dir, scale) {
    const pal = f.pal;
    const isBrute = f.shape === 'BRUTE';
    const isHooded = f.shape === 'DOOM';
    const isMaskedFull = ['SPIDEY', 'IRONMAN', 'ULTRON', 'CAP', 'WOLVERINE'].includes(f.shape) || f.id === 'blackpanther' || f.id === 'daredevil';

    ctx.save();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = '#0d1117';

    // Hair / Hood Back Layer
    if (isHooded) {
        ctx.fillStyle = pal.cape || pal.p;
        ctx.beginPath();
        ctx.arc(headX, headY - 1 * scale, headR * 1.24, Math.PI * 0.85, Math.PI * 2.15);
        ctx.lineTo(headX + headR * 1.15, headY + headR * 1.1);
        ctx.lineTo(headX - headR * 1.15, headY + headR * 1.1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (!isMaskedFull && pal.hair) {
        ctx.fillStyle = pal.hair;
        ctx.beginPath();
        ctx.arc(headX - dir * 1 * scale, headY - 1.5 * scale, headR * 1.14, Math.PI * 0.72, Math.PI * 2.18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }

    // Main Head / Helmet / Cowl
    let headFill = pal.f;
    if (f.shape === 'DOOM') headFill = pal.s || '#94a5a6';
    else if (f.shape === 'IRONMAN') headFill = pal.p;
    else if (f.shape === 'ULTRON') headFill = pal.s || '#bdc3c7';
    else if (['SPIDEY', 'CAP'].includes(f.shape) || f.id === 'blackpanther' || f.id === 'daredevil') headFill = pal.p;
    else if (f.shape === 'WOLVERINE') headFill = pal.p;

    ctx.fillStyle = headFill;
    ctx.beginPath();
    if (isBrute) {
        ctx.ellipse(headX, headY, headR * 1.12, headR * 0.96, 0, 0, Math.PI * 2);
    } else {
        ctx.ellipse(headX, headY, headR * 0.95, headR * 1.06, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Lower Face Jaw Cutout (Cap, Wolverine, Iron Man)
    if (f.shape === 'CAP' || f.shape === 'WOLVERINE') {
        ctx.fillStyle = pal.f;
        ctx.beginPath();
        ctx.arc(headX + dir * 1.2 * scale, headY + headR * 0.28, headR * 0.68, 0.05 * Math.PI, 0.95 * Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (f.shape === 'IRONMAN') {
        ctx.fillStyle = pal.f || '#f1c40f';
        ctx.beginPath();
        ctx.ellipse(headX + dir * 1.6 * scale, headY + 0.5 * scale, headR * 0.68, headR * 0.76, 0, -0.5, 0.95);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }

    // Wolverine Mask Ears / Fins
    if (f.shape === 'WOLVERINE') {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(headX - headR * 0.55, headY - headR * 0.45);
        ctx.lineTo(headX - headR * 1.15, headY - headR * 1.35);
        ctx.lineTo(headX - headR * 0.15, headY - headR * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(headX + headR * 0.45, headY - headR * 0.45);
        ctx.lineTo(headX + headR * 1.05, headY - headR * 1.35);
        ctx.lineTo(headX + headR * 0.15, headY - headR * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }

    // Scarlet Witch / Thor Crown or Helmet
    if (f.id === 'wanda') {
        ctx.fillStyle = pal.p;
        ctx.beginPath();
        ctx.moveTo(headX - headR * 0.8, headY - headR * 0.35);
        ctx.lineTo(headX - headR * 0.45, headY - headR * 1.25);
        ctx.lineTo(headX, headY - headR * 0.65);
        ctx.lineTo(headX + headR * 0.45, headY - headR * 1.25);
        ctx.lineTo(headX + headR * 0.8, headY - headR * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (f.shape === 'THOR') {
        ctx.fillStyle = pal.s || '#cbd5e1';
        ctx.beginPath();
        ctx.arc(headX, headY - 1 * scale, headR * 1.02, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }

    // Eyes / Lenses / Visor
    const eyeCenterX = headX + dir * (headR * 0.34);
    const eyeY = headY - headR * 0.12;
    ctx.shadowBlur = ['SPIDEY', 'IRONMAN', 'ULTRON', 'DOOM'].includes(f.shape) || f.id === 'cyclops' ? 7 : 0;
    ctx.shadowColor = pal.e;
    ctx.fillStyle = pal.e;

    if (f.id === 'cyclops') {
        // Ruby-quartz visor
        ctx.fillStyle = '#facc15';
        ctx.fillRect(headX - headR * 0.1, eyeY - 2.3 * scale, headR * 1.05 * dir, 4.6 * scale);
        ctx.fillStyle = pal.e;
        ctx.fillRect(headX + dir * 1.5 * scale, eyeY - 1.3 * scale, headR * 0.85 * dir, 2.6 * scale);
    } else if (f.shape === 'SPIDEY') {
        // Expressive Spider-Man lenses
        [-1, 1].forEach(offset => {
            const ex = eyeCenterX + offset * 3.2 * scale;
            ctx.beginPath();
            ctx.ellipse(ex, eyeY, 2.5 * scale, 1.5 * scale, dir * offset * -0.35, 0, Math.PI * 2);
            ctx.fill();
        });
    } else {
        [-1, 1].forEach(offset => {
            const ex = eyeCenterX + offset * 2.9 * scale;
            ctx.beginPath();
            ctx.ellipse(ex, eyeY, 1.9 * scale, 1.25 * scale, 0, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    ctx.restore();
}

function drawPixelSprite(ctx, f, running, is1v1) {
    const isBrute = f.shape === 'BRUTE';
    const scale = (f.px / 2.6) * (is1v1 ? 1.12 : 1.0);
    const bx = Math.round(f.x + f.lungeX);
    const by = Math.round(f.y + f.lungeY - f.alt);
    const bodyW = (isBrute ? 28 : 20) * scale;
    const bodyH = (isBrute ? 56 : 50) * scale;
    const startY = by - bodyH;
    const phase = f.phase || 0;
    const altitude = Math.max(0, f.alt || 0);
    const teamColor = f.covered ? '#f0ad43' :
        ((f.team === 'HERO' || f.team === 'TEAM_A') ? '#35a9ff' : '#ef343b');
    const motion = running && f.stunTimer <= 0 ? Math.sin(phase) : 0;

    ctx.save();

    // KO Attack Tilt
    if (is1v1 && f.koAttackFrames > 0) {
        const poseAngle = {
            uppercut: -0.22, claw: 0.18, blade: -0.28, lightning: 0.1,
            web: -0.14, rune: -0.1, binary: -0.2, repulsor: -0.16
        }[f.koAttackStyle] || -0.12;
        const poseWeight = f.koAttackFrames / 14;
        const centerY = by - bodyH * 0.5;
        ctx.translate(bx, centerY);
        ctx.rotate(poseAngle * poseWeight * (f.koAttackDirection || 1));
        ctx.translate(-bx, -centerY);
    }

    // Guard / Invulnerability Aura
    if (is1v1 && !f.koExecution && (f.duelGuard || f.invulnerable > 0)) {
        ctx.globalAlpha = f.duelGuard ? 0.28 : 0.16;
        ctx.fillStyle = f.duelGuard ? '#8be9f5' : '#ffffff';
        ctx.strokeStyle = f.duelGuard ? '#8be9f5' : '#d9f6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(bx, by - bodyH * 0.5, bodyW * 0.95, bodyH * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85;
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Ground Shadow & Team Ring
    const shadowWidth = bodyW * (0.62 + Math.min(0.22, altitude / 420));
    const shadow = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, shadowWidth);
    shadow.addColorStop(0, `rgba(0,0,0,${0.48 - Math.min(0.2, altitude / 500)})`);
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, shadowWidth, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 0.14;
    ctx.fillStyle = teamColor;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, bodyW * 0.72, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = teamColor;
    ctx.lineWidth = is1v1 ? 2 : 1.5;
    ctx.beginPath();
    ctx.ellipse(f.x, f.y, bodyW * 0.72, 5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Ultimate / Stage Boost Ring
    if (f.ultActive || f.stageBoostTimer > 0) {
        ctx.globalAlpha = f.ultActive ? 0.45 : 0.3;
        ctx.strokeStyle = f.ultActive ? f.pal.e : '#f0ad43';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(bx, by - bodyH * 0.5, bodyW * 0.82, bodyH * 0.55, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }

    // Jet Thrusters
    if (f.move === 'JET' && altitude > 4) {
        const flameLength = (8 + (Math.sin(phase * 2) + 1) * 3) * scale;
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#38bdf8';
        ctx.fillStyle = '#38bdf8';
        [-5 * scale, 5 * scale].forEach(offset => {
            ctx.beginPath();
            ctx.moveTo(bx + offset - 2.5 * scale, by - 2 * scale);
            ctx.lineTo(bx + offset + 2.5 * scale, by - 2 * scale);
            ctx.lineTo(bx + offset, by + flameLength);
            ctx.closePath();
            ctx.fill();
        });
        ctx.restore();
    }

    // Flowing Vector Cape (Behind Body)
    if (f.pal.cape) {
        const shoulderY = by - bodyH * 0.68;
        const capeBottomY = by - 5 * scale;
        const sway = running ? Math.sin(phase * 0.65) * 6 * scale : 0;
        const trail = -f.dir * (8 * scale + Math.abs(motion) * 3 * scale);

        ctx.save();
        ctx.fillStyle = f.pal.cape;
        ctx.strokeStyle = '#0d1117';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx - bodyW * 0.42, shoulderY);
        ctx.lineTo(bx + bodyW * 0.42, shoulderY);
        ctx.quadraticCurveTo(
            bx + bodyW * 0.55 + trail * 0.5,
            (shoulderY + capeBottomY) * 0.5,
            bx + bodyW * 0.58 + trail + sway,
            capeBottomY
        );
        ctx.quadraticCurveTo(
            bx + trail * 0.8,
            capeBottomY + 3 * scale,
            bx - bodyW * 0.58 + trail - sway,
            capeBottomY
        );
        ctx.quadraticCurveTo(
            bx - bodyW * 0.55 + trail * 0.5,
            (shoulderY + capeBottomY) * 0.5,
            bx - bodyW * 0.42,
            shoulderY
        );
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    }

    // Joint Coordinates
    const hipY = by - bodyH * 0.34;
    const shoulderY = by - bodyH * 0.66;
    const legSwing = motion * (isBrute ? 5.5 : 7) * scale;
    const legLift = Math.abs(motion) * 2.5 * scale;
    const armSwing = motion * 6 * scale;
    const limbW = (isBrute ? 6.8 : 4.8) * scale;
    const armW = (isBrute ? 6.2 : 4.3) * scale;
    const legColor = f.shape === 'DOOM' ? f.pal.p : (f.pal.s || f.pal.p);
    const bootColor = f.pal.boots || f.pal.s || f.pal.p;

    // Back Arm
    const backShoulderX = bx - f.dir * (bodyW * 0.38);
    const backHandX = backShoulderX - armSwing * 0.85;
    const backHandY = shoulderY + 13 * scale;
    drawLimb(ctx, backShoulderX, shoulderY, backHandX, backHandY, armW, f.pal.p, f.pal.s);

    // Back Leg
    const backHipX = bx - f.dir * (bodyW * 0.18);
    const backFootX = backHipX - legSwing;
    const backFootY = by - 2 * scale - (motion < 0 ? legLift : 0);
    drawLimb(ctx, backHipX, hipY, backFootX, backFootY, limbW, legColor, bootColor);

    // Front Leg
    const frontHipX = bx + f.dir * (bodyW * 0.18);
    const frontFootX = frontHipX + legSwing;
    const frontFootY = by - 2 * scale - (motion > 0 ? legLift : 0);
    drawLimb(ctx, frontHipX, hipY, frontFootX, frontFootY, limbW, legColor, bootColor);

    // Torso & Chest Detail
    const torsoW = bodyW * 0.86;
    const torsoH = bodyH * 0.38;
    const torsoX = bx - torsoW / 2;
    const torsoY = by - bodyH * 0.71;

    ctx.save();
    ctx.fillStyle = f.pal.p;
    ctx.strokeStyle = '#0d1117';
    ctx.lineWidth = 1.9;
    fillRoundRect(ctx, torsoX, torsoY, torsoW, torsoH, 6 * scale);

    // Secondary Chest Accent / Belt
    ctx.fillStyle = f.pal.s || f.pal.p;
    fillRoundRect(ctx, torsoX + torsoW * 0.18, torsoY + torsoH * 0.14, torsoW * 0.64, torsoH * 0.34, 3 * scale);

    // Belt
    ctx.fillStyle = f.pal.s || '#1e293b';
    ctx.fillRect(torsoX + 1, torsoY + torsoH - 4 * scale, torsoW - 2, 3.5 * scale);

    // Arc Reactor Glow (Iron Man / Ultron)
    if (f.shape === 'IRONMAN' || f.shape === 'ULTRON') {
        ctx.shadowBlur = 10;
        ctx.shadowColor = f.pal.e;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx + f.dir * 2 * scale, torsoY + torsoH * 0.32, 2.6 * scale, 0, Math.PI * 2);
        ctx.fill();
    }

    // Subtle 3D Rim Lighting on Torso
    const grad = ctx.createLinearGradient(torsoX, torsoY, torsoX + torsoW, torsoY + torsoH);
    grad.addColorStop(0, 'rgba(255,255,255,0.18)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = grad;
    ctx.fillRect(torsoX, torsoY, torsoW, torsoH);
    ctx.restore();

    // Head
    const headR = (isBrute ? 8.8 : 7.8) * scale;
    const headX = bx + f.dir * 1.2 * scale;
    const headY = torsoY - headR * 0.88;
    drawFighterHead(ctx, f, headX, headY, headR, f.dir, scale);

    // Front Arm (Weapon Arm)
    const frontShoulderX = bx + f.dir * (bodyW * 0.36);
    const frontHandX = frontShoulderX + f.dir * (5 * scale) + armSwing * 0.75;
    const frontHandY = shoulderY + 11 * scale;
    drawLimb(ctx, frontShoulderX, shoulderY, frontHandX, frontHandY, armW, f.pal.p, f.pal.s);

    // Custom Weapon / Energy Effect in Front Hand
    drawCustomWeapon(ctx, f, frontHandX, frontHandY, scale);

    // Orbiting Infinity Stones (Sandbox Modes)
    f.stones.forEach((stone, index) => {
        const angle = Date.now() / 320 + index * (Math.PI * 2 / f.stones.length);
        const stoneX = bx + Math.cos(angle) * (bodyW * 0.95);
        const stoneY = by - bodyH * 0.55 + Math.sin(angle) * 6;
        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = STONES[stone].color;
        ctx.fillStyle = STONES[stone].color;
        ctx.beginPath();
        ctx.ellipse(stoneX, stoneY, 3.2, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(stoneX - 0.8, stoneY - 1.2, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    // Sandbox HP Bar & Nameplate
    if (!is1v1) {
        const barW = Math.max(40, bodyW * 1.45);
        const topY = headY - headR - 8;
        const health = Math.max(0, f.curHp / f.maxHp);
        ctx.fillStyle = '#080a0d';
        ctx.fillRect(bx - barW / 2 - 1, topY - 5, barW + 2, 5);
        ctx.fillStyle = health > 0.45 ? '#16a34a' : (health > 0.2 ? '#f59e0b' : '#e62429');
        ctx.fillRect(bx - barW / 2, topY - 4, barW * health, 3);
        ctx.font = '600 10px "Space Grotesk", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        ctx.shadowColor = '#080a0d';
        ctx.shadowBlur = 4;
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(f.name, bx, topY - 8);
    }

    ctx.restore();
}
