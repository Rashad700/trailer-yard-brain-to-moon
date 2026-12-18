// Plush guinea pig mascot v2. Modes: idle (hop + wave), dance (beat-synced), astro (low-gravity bunny hop in an EVA suit).
// Options: size, mode, bpm, vest, sign:[lines], seed. Uses window.__clock (seconds) when set, for frame-exact video capture.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  let PX = 0.5, PY = 0.4, HAS = false;
  addEventListener('pointermove', e => { PX = e.clientX / innerWidth; PY = e.clientY / innerHeight; HAS = true; });
  const now = () => (window.__clock != null ? window.__clock : performance.now() / 1000);
  const ease = u => u < 0 ? 0 : u > 1 ? 1 : u * u * (3 - 2 * u);
  const glove = (fill, cuff) => {
    let f = '';
    [-48, -18, 12, 42].forEach((ang, k) => {
      const r = (ang - 90) * Math.PI / 180, x0 = -44 + 8 * Math.cos(r), y0 = -36 + 8 * Math.sin(r), L = [10, 12, 12, 10][k], x1 = x0 + L * Math.cos(r), y1 = y0 + L * Math.sin(r);
      f += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="${fill}" stroke-width="6.5" stroke-linecap="round"/>`;
    });
    return `<ellipse cx="-44" cy="-33" rx="12.5" ry="10.5" fill="${fill}"/>${f}<path d="M-52 -36 q8 -5 16 0" stroke="rgba(255,255,255,.25)" stroke-width="1.6" fill="none"/><rect x="-55" y="-26" width="22" height="7" rx="2.5" fill="${cuff}"/>`;
  };
  const boot = (x, c1, c2) => `<path d="M${x - 18} -6 q0 -18 14 -18 h10 q6 0 6 8 v12 q0 6 -6 6 h-26 q-4 0 -4 -4 z" fill="${c1}" stroke="${c2}" stroke-width="2"/><rect x="${x - 20}" y="-2" width="32" height="5" rx="2" fill="${c2}"/>`;
  const tpl = (id, o) => {
    const A = o.mode === 'astro' || o.mode === 'astrodance';
    const GL = A ? glove('#eceef2', '#8a8f99') : glove('#141416', '#ff8a1f');
    const c1 = A ? '#e9ebef' : '#5a3a1c', c2 = A ? '#8a8f99' : '#1d130a';
    const BT = `<g class="bootL">${boot(-30, c1, c2)}</g><g class="bootR"><g transform="scale(-1 1)">${boot(-30, c1, c2)}</g></g>`;
    const sign = o.sign ? `<g class="sign"><rect x="-82" y="-88" width="164" height="${20 + o.sign.length * 14}" rx="10" fill="#fffdf6" stroke="#f0b429" stroke-width="3.5"/>${o.sign.map((l, i) => `<text x="0" y="${-70 + i * 14}" text-anchor="middle" font-family="'Baloo 2',Inter,sans-serif" font-weight="700" font-size="${i === o.sign.length - 1 ? 9.5 : 12}" fill="${i === o.sign.length - 1 ? '#c2410c' : '#1b1738'}">${l}</text>`).join('')}</g>` : '';
    return `
  <defs>
   <filter id="gpfur${id}" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
   <radialGradient id="gpgb${id}" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#f6b46e"/><stop offset=".65" stop-color="#e08a3e"/><stop offset="1" stop-color="#b8662a"/></radialGradient>
   <radialGradient id="gpgw${id}" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#fffdf8"/><stop offset="1" stop-color="#efe3d2"/></radialGradient>
   <radialGradient id="gpgs${id}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e6e8ee"/><stop offset="1" stop-color="#b9bec9"/></radialGradient>
   <radialGradient id="gpge${id}" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#3a2418"/><stop offset="1" stop-color="#0b0604"/></radialGradient>
   <linearGradient id="gpgv${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#dcff3a"/><stop offset="1" stop-color="#b6e000"/></linearGradient>
   <linearGradient id="gpgd${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".95"/><stop offset="1" stop-color="#d9932a" stop-opacity=".75"/></linearGradient>
   <clipPath id="gpcb${id}"><ellipse cx="0" cy="-52" rx="63" ry="54"/></clipPath><clipPath id="gpch${id}"><circle cx="0" cy="-104" r="61"/></clipPath>
  </defs>
  <ellipse class="sh" cx="0" cy="3" rx="58" ry="9" fill="#000" opacity=".35"/>
  <g class="dust"></g>
  <g class="root">
   ${A ? `<rect x="-58" y="-112" width="116" height="92" rx="16" fill="#c9cdd6" stroke="#8a8f99" stroke-width="2"/>` : ''}
   <g class="body" ${A ? '' : `filter="url(#gpfur${id})"`}>
    <ellipse cx="0" cy="-52" rx="63" ry="54" fill="url(#gp${A ? 'gs' : 'gb'}${id})" ${A ? 'stroke="#9aa0ab" stroke-width="2"' : ''}/>
    ${A ? '' : `<ellipse cx="0" cy="-34" rx="40" ry="32" fill="url(#gpgw${id})"/>`}
   </g>
   <g class="boots">${BT}</g>
   ${A ? `<rect x="-24" y="-70" width="48" height="22" rx="5" fill="#d5d9e0" stroke="#8a8f99"/><circle cx="-12" cy="-59" r="3" fill="#2ecc71"/><circle cx="0" cy="-59" r="3" fill="#f1c40f"/><circle cx="12" cy="-59" r="3" fill="#e74c3c"/><rect x="-60" y="-78" width="14" height="8" fill="#ff7a1a"/><rect x="46" y="-78" width="14" height="8" fill="#1f4fbf"/>`
      : (o.vest ? `<g clip-path="url(#gpcb${id})"><path d="M-70 -70 L-24 -78 L-14 -10 L-70 -10 Z M70 -70 L24 -78 L14 -10 L70 -10 Z" fill="url(#gpgv${id})"/><rect x="-70" y="-46" width="56" height="7" fill="#d8dde6"/><rect x="14" y="-46" width="56" height="7" fill="#d8dde6"/><rect x="-70" y="-30" width="56" height="7" fill="#d8dde6"/><rect x="14" y="-30" width="56" height="7" fill="#d8dde6"/></g>` : '')}
   <g class="head">
    <g class="earL"><ellipse cx="-36" cy="-128" rx="15" ry="11" fill="#d67f3a" transform="rotate(-25 -36 -128)"/><ellipse cx="-36" cy="-127" rx="9" ry="6" fill="#f2a89a" transform="rotate(-25 -36 -127)"/></g>
    <g class="earR"><ellipse cx="36" cy="-128" rx="15" ry="11" fill="#d67f3a" transform="rotate(25 36 -128)"/><ellipse cx="36" cy="-127" rx="9" ry="6" fill="#f2a89a" transform="rotate(25 36 -127)"/></g>
    <g filter="url(#gpfur${id})"><ellipse cx="0" cy="-100" rx="50" ry="40" fill="url(#gpgb${id})"/>
     <path d="M-9 -140 Q0 -146 9 -140 L12 -104 Q0 -96 -12 -104 Z" fill="url(#gpgw${id})"/>
     <ellipse cx="0" cy="-80" rx="27" ry="18" fill="url(#gpgw${id})"/></g>
    <ellipse cx="-30" cy="-84" rx="9" ry="6" fill="#ff7a8a" opacity=".45"/><ellipse cx="30" cy="-84" rx="9" ry="6" fill="#ff7a8a" opacity=".45"/>
    <g class="eyes">
     <g><ellipse cx="-22" cy="-104" rx="11" ry="12" fill="url(#gpge${id})"/><g class="pl"><circle cx="-25" cy="-109" r="4.2" fill="#fff"/><circle cx="-18" cy="-100" r="2" fill="#fff" opacity=".8"/></g></g>
     <g><ellipse cx="22" cy="-104" rx="11" ry="12" fill="url(#gpge${id})"/><g class="pr"><circle cx="19" cy="-109" r="4.2" fill="#fff"/><circle cx="26" cy="-100" r="2" fill="#fff" opacity=".8"/></g></g>
     <rect class="lidL" x="-34" y="-117" width="24" height="0" fill="#e08a3e"/><rect class="lidR" x="10" y="-117" width="24" height="0" fill="#e08a3e"/>
    </g>
    <path d="M-5 -88 Q0 -84 5 -88 Q3 -82 0 -82 Q-3 -82 -5 -88Z" fill="#e8848f"/>
    <path class="mouth" d="M-7 -78 Q-3.5 -74 0 -78 Q3.5 -74 7 -78" fill="none" stroke="#6b3a24" stroke-width="2" stroke-linecap="round"/>
    <g stroke="#caa58a" stroke-width="1.2" opacity=".7"><path d="M-14 -82 L-40 -86 M-14 -80 L-40 -78 M14 -82 L40 -86 M14 -80 L40 -78"/></g>
    ${A ? `<circle cx="0" cy="-104" r="61" fill="rgba(190,215,255,.13)" stroke="#dfe8ff" stroke-width="3"/>
     <g clip-path="url(#gpch${id})"><rect x="-62" y="-166" width="124" height="30" fill="url(#gpgd${id})"/></g>
     <path d="M-44 -140 A56 56 0 0 1 -10 -158" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/>
     <rect x="-40" y="-171" width="14" height="9" rx="2" fill="#c9cdd6"/><rect x="26" y="-171" width="14" height="9" rx="2" fill="#c9cdd6"/><circle cx="-33" cy="-166" r="2.6" fill="#fffbe0"/><circle cx="33" cy="-166" r="2.6" fill="#fffbe0"/><rect x="-6" y="-173" width="12" height="8" rx="2" fill="#1a1a1f"/>
     <ellipse cx="0" cy="-44" rx="44" ry="9" fill="none" stroke="#b9bec9" stroke-width="6"/>` : ''}
   </g>
   ${sign}
   <g class="gloveL">${GL}</g>
   <g class="gloveR"><g transform="scale(-1 1)">${GL}</g></g>
  </g>`;
  };
  let N = 0;
  window.mountPig = function (el, o = {}) {
    o = Object.assign({ size: 200, mode: 'idle', bpm: 124, vest: true, hopEvery: 5.2, waveEvery: 7.7, seed: 0, sign: null }, o);
    const id = ++N, svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '-95 -185 190 195'); svg.style.width = o.size + 'px'; svg.style.height = o.size * 195 / 190 + 'px'; svg.style.overflow = 'visible';
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', o.mode === 'astro' ? 'Guinea pig astronaut bounding in low gravity' : o.mode === 'astrodance' ? 'Guinea pig astronaut dancing in low gravity' : (o.mode === 'dance' || o.mode === 'funky') ? 'Guinea pig in a hi-vis vest dancing' : 'Guinea pig mascot in a hi-vis vest, gloves and work boots');
    svg.innerHTML = tpl(id, o); el.appendChild(svg);
    const q = s => svg.querySelector(s), R = q('.root'), H = q('.head'), SH = q('.sh'), EL = q('.earL'), ER = q('.earR'), DU = q('.dust'),
      PL = q('.pl'), PR = q('.pr'), LL = q('.lidL'), LR = q('.lidR'), GL = q('.gloveL'), GR = q('.gloveR'), MO = q('.mouth'), BL = q('.bootL'), BR = q('.bootR');
    let nextBlink = 1.5, blinkT = -9, ear = 0, earV = 0, lastY = 0, lastT = null;
    const puffs = []; for (let i = 0; i < 10; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 0); c.setAttribute('fill', '#b9b4aa'); DU.appendChild(c); puffs.push(c); }
    const tick = () => {
      const t = now() + o.seed, dt = lastT == null ? 0.016 : Math.min(0.05, Math.max(0.001, t - lastT)); lastT = t;
      let y = 0, sx = 1, sy = 1, rot = 0, gl = [0, 0, 0], gr = [0, 0, 0], happy = false, headBob = 0, bl = [0, 0, 0], br_ = [0, 0, 0];
      if (o.mode === 'dance') {
        const bt = t * o.bpm / 60, b = bt % 1, beat = Math.floor(bt), side = beat % 2 ? 1 : -1, bar = Math.floor(bt / 4) % 4;
        const k = Math.exp(-b * 6);
        y = -14 * Math.sin(Math.PI * b) ** 2; sy = 1 - 0.12 * k + 0.04 * Math.sin(Math.PI * b); sx = 1 + 0.1 * k;
        rot = side * 7 * Math.sin(Math.PI * b);
        if (bar === 3 && beat % 4 === 0) { y = -48 * Math.sin(Math.PI * b); rot = 360 * ease(b) * 0; gl = [-40, 0, -30]; gr = [-40, 0, -30]; }
        const up = Math.max(0, Math.sin(Math.PI * b));
        if (side > 0) { gr = [-95 * up, 10, -40 * up]; gl = [15, 0, 4]; } else { gl = [-95 * up, 10, -40 * up]; gr = [15, 0, 4]; }
        headBob = -side * 6 * Math.sin(Math.PI * b); happy = true;
        const kk = Math.sin(Math.PI * b); if (side > 0) br_ = [-14 * kk, 3 * kk, -8 * kk]; else bl = [-14 * kk, 3 * kk, -8 * kk];
      } else if (o.mode === 'bye') {
        // goodbye: right hand raised high, waving side to side; gentle sway and smile
        const w = Math.sin(t * 9);
        gr = [-20 + 30 * w, 30 + 6 * w, -88]; gl = [8, 4, 6]; rot = 3 * Math.sin(t * 2.2); headBob = 4 * Math.sin(t * 2.2); happy = true;
        y = -3 * Math.abs(Math.sin(t * 2.2));
      } else if (o.mode === 'funky') {
        // goofy party dance: arms pump overhead, raise-the-roof and wave; boots step, kick and tap on the beat
        const bt = t * o.bpm / 60, b = bt % 1, beat = Math.floor(bt), side = beat % 2 ? 1 : -1, bar = Math.floor(bt / 4) % 4, k = Math.exp(-b * 6), up = Math.sin(Math.PI * b);
        y = -18 * up ** 2; sy = 1 - 0.14 * k + 0.05 * up; sx = 1 + 0.12 * k; rot = side * 9 * up; headBob = -side * 9 * up; happy = true;
        // gloves: [tilt, outward px, vertical px]; big overhead moves read clearly at small sizes
        if (bar === 0) { const r = 20 * up; gl = [-30 - r, 22, -78 * up - 10]; gr = [-30 - r, 22, -78 * up - 10]; }               // raise the roof
        else if (bar === 1) { gl = side < 0 ? [-40, 18, -85 * up] : [10, 10, 12]; gr = side > 0 ? [-40, 18, -85 * up] : [10, 10, 12]; } // alternating fist pumps
        else if (bar === 2) { const w = Math.sin(t * 16); gl = [-20 + 25 * w, 34, -40 - 12 * w]; gr = [-20 - 25 * w, 34, -40 + 12 * w]; } // jazz hands
        else { gl = [-30, 40 * up, -55 * up]; gr = [30 * up, 10, 8]; rot = side * 14 * up; }                                    // the sprinkler
        const kick = up * (bar === 3 ? 1 : 0.9);
        if (side > 0) { br_ = [-38 * kick, 14 * kick, -26 * kick]; bl = [6 * k, 0, 0]; } else { bl = [-38 * kick, 14 * kick, -26 * kick]; br_ = [6 * k, 0, 0]; }
        if (bar === 3) { y = -38 * up; bl = [-20 * up, 6 * up, -14 * up]; br_ = [-20 * up, 6 * up, -14 * up]; }
      } else if (o.mode === 'astrodance') {
        // Moon dance: half-time steps, every step a slow ballistic float (low g), arms sweep overhead, dust arcs on each landing
        const bt = t * o.bpm / 120, b = bt % 1, beat = Math.floor(bt), side = beat % 2 ? 1 : -1, C = 0.16;
        if (b < C) { const u = ease(b / C); sy = 1 - 0.1 * u; sx = 1 + 0.07 * u; }
        else { const u = (b - C) / (1 - C); y = -46 * 4 * u * (1 - u); sy = 1 + 0.04 * Math.sin(u * Math.PI); sx = 1 - 0.03 * Math.sin(u * Math.PI);
          const up = Math.sin(u * Math.PI); if (side > 0) { gr = [-120 * up, 10, -40 * up]; gl = [-30 * up, 0, -10 * up]; } else { gl = [-120 * up, 10, -40 * up]; gr = [-30 * up, 0, -10 * up]; } }
        rot = side * 9 * Math.sin(Math.PI * b); headBob = -side * 5 * Math.sin(Math.PI * b); happy = true;
        const land = (b < C ? b + 1 : b) * (120 / o.bpm) - (120 / o.bpm);
        const lt = b < C ? b * 120 / o.bpm : 9;
        puffs.forEach((c, i) => {
          if (lt > 1.2) { c.setAttribute('r', 0); return; }
          const vx = (i - 4.5) * 8, vz = 16 + (i % 3) * 7, x = vx * lt, z = vz * lt - 0.5 * 16 * lt * lt;
          c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', (-Math.max(0, z)).toFixed(1)); c.setAttribute('r', z > 0 ? (2 + (i % 3)).toString() : 0); c.setAttribute('opacity', (1 - lt / 1.2).toFixed(2));
        });
      } else if (o.mode === 'astro' && o.sign) {
        y = -6 * Math.sin(t * 1.3); rot = 2 * Math.sin(t * 0.9); puffs.forEach(c => c.setAttribute('r', 0));
      } else if (o.mode === 'astro') {
        // Apollo-style "bunny hop": crouch, slow ballistic arc (g = 1.62 m/s^2 feels ~2.5x slower), soft landing, dust that floats in clean arcs (no air)
        const P = 2.8, ph = t % P, C = 0.45, Fl = 1.65;
        if (ph < C) { const u = ease(ph / C); sy = 1 - 0.13 * u; sx = 1 + 0.08 * u; rot = -4 * u; }
        else if (ph < C + Fl) { const u = (ph - C) / Fl; y = -78 * 4 * u * (1 - u); sy = 1 + 0.06 * Math.cos(u * Math.PI); sx = 1 - 0.04 * Math.cos(u * Math.PI); rot = -8 + 10 * u; gl = [-38, -4, -8]; gr = [-38, 4, -8]; }
        else { const tau = ph - C - Fl, d = Math.exp(-4 * tau) * Math.cos(10 * tau); sy = 1 - 0.12 * d; sx = 1 + 0.09 * d; rot = 2 * d; }
        const land = ph - C - Fl;
        puffs.forEach((c, i) => {
          if (land < 0 || land > 1.4) { c.setAttribute('r', 0); return; }
          const vx = (i - 4.5) * 9, vz = 20 + (i % 3) * 9, x = vx * land, z = vz * land - 0.5 * 16 * land * land;
          c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', (-Math.max(0, z)).toFixed(1)); c.setAttribute('r', z > 0 ? (2.2 + (i % 3)).toString() : 0); c.setAttribute('opacity', (1 - land / 1.4).toFixed(2));
        });
      } else {
        const ph = t % o.hopEvery, A = 0.22, F = 0.5;
        if (o.sign) { y = -4 * Math.abs(Math.sin(t * 2)); }
        else if (ph < A) { const u = ease(ph / A); sy = 1 - 0.16 * u; sx = 1 + 0.12 * u; }
        else if (ph < A + F) { const u = (ph - A) / F; y = -70 * 4 * u * (1 - u); const st = 0.14 * Math.cos(u * Math.PI); sy = 1 + st; sx = 1 - st * 0.7; }
        else { const tau = ph - A - F, d = Math.exp(-5.5 * tau) * Math.cos(17 * tau); sy = 1 - 0.2 * d; sx = 1 + 0.16 * d; }
        if (!o.sign) { const wp = t % o.waveEvery; if (wp < 1.4) { const wa = Math.sin(wp / 1.4 * Math.PI) * (-35 + Math.sin(wp * 18) * 14); gr = [wa, 0, -Math.abs(wa) * 0.4]; happy = true; } }
      }
      if (o.sign) { gl = [-90, 40, -8]; gr = [-90, 40, -8]; }
      const br = Math.sin(t * 2.4) * 0.018; sy += br; sx -= br * 0.5;
      R.setAttribute('transform', `translate(0 ${y.toFixed(2)}) rotate(${rot.toFixed(2)} 0 -10) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
      const sc = 1 + y / 160; SH.setAttribute('rx', (58 * Math.max(0.3, sc) * sx).toFixed(1)); SH.setAttribute('opacity', (0.35 * Math.max(0.2, sc)).toFixed(2));
      const vy = (y - lastY) / dt; lastY = y; earV += (-ear * 90 - earV * 9) * dt + vy * 0.012; ear += earV * dt;
      EL.setAttribute('transform', `rotate(${(-ear * 6 + Math.sin(t * 1.7) * 3).toFixed(2)} -30 -120)`); ER.setAttribute('transform', `rotate(${(ear * 6 - Math.sin(t * 1.9) * 3).toFixed(2)} 30 -120)`);
      const lx = o.look ? o.look[0] + Math.sin(t * 0.7) * 0.1 : HAS ? (PX - 0.5) * 2 : Math.sin(t * 0.6) * 0.8, ly = o.look ? o.look[1] : HAS ? (PY - 0.45) * 2 : Math.sin(t * 0.43 + 1) * 0.5;
      const ex = Math.max(-1, Math.min(1, lx)) * 4, ey = Math.max(-1, Math.min(1, ly)) * 3.5;
      PL.setAttribute('transform', `translate(${ex} ${ey})`); PR.setAttribute('transform', `translate(${ex} ${ey})`);
      H.setAttribute('transform', `rotate(${(lx * 6 + headBob + Math.sin(t * 0.9) * 2).toFixed(2)} 0 -70) translate(${(lx * 2).toFixed(2)} ${((sy - 1) * 12).toFixed(2)})`);
      if (t > nextBlink) { blinkT = t; nextBlink = t + 2.4 + (Math.sin(t * 7.3) + 1) * 1.6; }
      const blk = Math.max(0, 1 - Math.abs((t - blinkT) / 0.08 - 1)); LL.setAttribute('height', 26 * blk); LR.setAttribute('height', 26 * blk);
      BL.setAttribute('transform', `translate(${-bl[1]} ${bl[2]}) rotate(${-bl[0]} -24 -24)`); BR.setAttribute('transform', `translate(${br_[1]} ${br_[2]}) rotate(${br_[0]} 24 -24)`);
      GL.setAttribute('transform', `translate(${-gl[1]} ${gl[2]}) rotate(${-gl[0]} -40 -30)`); GR.setAttribute('transform', `translate(${gr[1]} ${gr[2]}) rotate(${gr[0]} 40 -30)`);
      MO.setAttribute('d', happy ? 'M-8 -79 Q0 -70 8 -79' : 'M-7 -78 Q-3.5 -74 0 -78 Q3.5 -74 7 -78');
      if (!window.__manual) requestAnimationFrame(tick);
    };
    svg.__tick = tick; tick(); return svg;
  };
})();
