/* Illustrations, all drawn in code as SVG. */

// Seeded random numbers, so the city looks the same on every visit.
function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

// Colours for each time of day. Each building layer has a front face (top and base of a gradient),
// a shaded side, an unlit window colour and a rim of light on the edge facing the sky.
const PALETTES = {
  night: {
    hill: "#3f5fd8", hillFar: "#4d6be0",
    far:  { top: "#4a66dc", base: "#3d58cf", side: "#3851c2", win: "#4661d6", rim: "#6580ea" },
    mid:  { top: "#2b45bd", base: "#1d319a", side: "#17277d", win: "#2943b5", rim: "#4d6ae0" },
    near: { top: "#233aa2", base: "#142170", side: "#0e1856", win: "#22389f", rim: "#5672e6" },
    glass: ["#3f66de", "#16257c"],
    lit: ["#ffd9a8", "#ffbf96", "#fff1d8", "#a9dcff"], litP: .26, floorP: .2,
    haze: "#8098ff", hazeA: .38, water: ["#1d2f9a", "#101a62"], ledge: "#0b1247", plant: "#1f7f95", beacon: "#ff5b4a",
  },
  dawn: {
    hill: "#b6c8fb", hillFar: "#c6d4fc",
    far:  { top: "#b3c7f8", base: "#a3baf3", side: "#97afee", win: "#adc2f6", rim: "#ffd3c2" },
    mid:  { top: "#7f9eeb", base: "#6183da", side: "#5070c9", win: "#7a98e7", rim: "#ffbba3" },
    near: { top: "#5878d9", base: "#3858be", side: "#2c47a8", win: "#5374d5", rim: "#ffa98c" },
    glass: ["#a6c7ff", "#4667cf"],
    lit: ["#ffe6c9", "#ffd4bd"], litP: .05, floorP: .03,
    haze: "#ffc9ae", hazeA: .55, water: ["#8ab1f5", "#5b82df"], ledge: "#1c2c80", plant: "#2a8f92", beacon: "#ff6f5b",
  },
};

// How much of the city to show: narrow screens zoom in on the towers.
function sceneView() {
  if (matchMedia("(max-width:760px)").matches) return "775 100 620 800";
  if (matchMedia("(max-width:1100px)").matches) return "500 100 1060 800";
  return "0 0 1600 900";
}

function skyline(mode) {
  const p = PALETTES[mode], r = rng(77), night = mode === "night";
  const f1 = n => n.toFixed(1);
  let s = "";

  // gradients: one per building layer, plus glass, haze and water
  const vgrad = (id, a, b, oa = 1, ob = 1) => `<linearGradient id="${mode}-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></linearGradient>`;
  s += `<defs>${["far", "mid", "near"].map(k => vgrad(k, p[k].top, p[k].base)).join("")}
    <linearGradient id="${mode}-glass" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${p.glass[0]}"/><stop offset="1" stop-color="${p.glass[1]}"/></linearGradient>
    ${vgrad("haze", p.haze, p.haze, 0, p.hazeA)}${vgrad("water", p.water[0], p.water[1])}</defs>`;

  // sky: stars and moon, or sun and clouds
  if (night) {
    for (let i = 0; i < 90; i++) s += `<circle class="${i % 6 ? "" : "tw"}" cx="${(r() * 1600).toFixed()}" cy="${(r() * 430).toFixed()}" r="${(.7 + r() * 1.5).toFixed(1)}" fill="#dbe6ff" opacity="${(.35 + r() * .6).toFixed(2)}"/>`;
    // the moon sits above the name on wide screens, and to the upper right when the city is below the text
    const [mx, my] = sceneView() === "0 0 1600 900" ? [960, 140] : [1340, 240];
    s += `<g data-depth="4" transform="translate(${mx - 960} ${my - 140})"><circle cx="960" cy="140" r="46" fill="#f3f0ff"/><circle cx="945" cy="129" r="8" fill="#d5d6f7"/><circle cx="974" cy="156" r="12" fill="#d5d6f7"/><circle cx="976" cy="120" r="5" fill="#d5d6f7"/></g>`;
  } else {
    s += `<g id="sun"><circle cx="1120" cy="330" r="190" fill="#ffc7a6" opacity=".45"/><circle cx="1120" cy="330" r="125" fill="#ffdcae"/></g>
      <g fill="#fff" opacity=".75" data-depth="5"><path d="M660 250q10-34 48-26 22-40 66-18 40-14 52 22 40 0 40 22z"/><path d="M1370 200q8-26 38-20 20-32 54-14 34-10 42 18 30 0 30 16z"/></g>`;
  }

  // hills
  s += `<g data-depth="6"><path fill="${p.hillFar}" d="M-40 640V520Q120 400 260 470T520 430Q640 330 780 440T1060 430Q1190 340 1320 420T1640 400V640z"/><path fill="${p.hill}" opacity=".7" d="M-40 660V570Q160 480 330 540T700 520T1080 530T1640 500V660z"/></g>`;

  // ---- building parts ----
  // windows: whole floors are sometimes lit together, like real offices
  const windows = (k, x, w, top, base, cw, ch, gx, gy, glass) => {
    const L = p[k];
    let o = "";
    const cols = Math.max(1, Math.floor((w - gx) / (cw + gx))), pad = (w - cols * cw - (cols - 1) * gx) / 2;
    for (let y = top + gy; y + ch <= base - gy; y += ch + gy) {
      const busy = r() < p.floorP;
      for (let c = 0; c < cols; c++) {
        const on = r() < (busy ? .82 : p.litP), lit = p.lit[r() * p.lit.length | 0];
        o += `<rect class="w${on ? " on" : ""}" x="${f1(x + pad + c * (cw + gx))}" y="${y}" width="${cw}" height="${ch}" style="--l:${lit};--u:${glass ? "transparent" : L.win}"/>`;
      }
    }
    return o;
  };
  // one block: gradient front, shaded side receding to the right, a rim of light and a parapet
  const block = (k, x, w, top, base, sw, fill) => {
    const L = p[k];
    return `<path fill="${fill || `url(#${mode}-${k})`}" d="M${f1(x)} ${base}V${top}h${f1(w)}V${base}z"/>` +
      (sw ? `<path fill="${L.side}" d="M${f1(x + w)} ${base}V${top}l${sw} ${f1(sw * .45)}V${base}z"/>` : "") +
      `<path fill="${L.rim}" opacity=".75" d="M${f1(x)} ${base}V${top}h2.5V${base}z"/><path fill="${L.side}" d="M${f1(x - 2)} ${top}h${f1(w + 4)}v4h${f1(-w - 4)}z"/>`;
  };
  // things on roofs: water tanks, air-conditioning units, antennas with aviation lights
  const roof = (k, x, w, top) => {
    const L = p[k], c = r();
    if (c < .28 && w > 50) {
      const tx = x + w * (.2 + r() * .4);
      return `<path stroke="${L.side}" stroke-width="2" fill="none" d="M${f1(tx + 2)} ${top}l3-13M${f1(tx + 16)} ${top}l-3-13"/><rect x="${f1(tx)}" y="${top - 29}" width="18" height="17" rx="2" fill="${L.side}"/><path fill="${L.side}" d="M${f1(tx - 2)} ${top - 28}l11-8 11 8z"/>`;
    }
    if (c < .58) return `<rect x="${f1(x + w * .14)}" y="${top - 8}" width="${f1(w * .3)}" height="8" fill="${L.side}"/><rect x="${f1(x + w * .56)}" y="${top - 13}" width="${f1(w * .2)}" height="13" fill="${L.side}"/>`;
    if (c < .8) {
      const ax = x + w * (.3 + r() * .4), h = 18 + r() * 34 | 0;
      return `<path stroke="${L.side}" stroke-width="2.5" d="M${f1(ax)} ${top}v${-h}"/><circle class="beacon" cx="${f1(ax)}" cy="${top - h}" r="3.2" fill="${p.beacon}"/>`;
    }
    return "";
  };
  // a whole building: plain, set back in tiers, or a glass curtain wall
  const building = (k, x, w, top, base, o) => {
    const h = base - top, sw = o.sw;
    let out = "", tiers;
    if (o.style === "setback" && h > 160) {
      const t1 = top + h * .34 | 0, t2 = top + h * .14 | 0;
      tiers = [[x, w, t1, base], [x + w * .12, w * .76, t2, t1], [x + w * .26, w * .48, top, t2]];
    } else tiers = [[x, w, top, base]];
    tiers.forEach(([tx, tw, tt, tb]) => {
      const glass = o.style === "glass";
      out += block(k, tx, tw, tt, tb, sw, glass ? `url(#${mode}-glass)` : "");
      out += windows(k, tx + 4, tw - 8, tt + 2, tb - (tb === base ? 14 : 0), o.cw, o.ch, glass ? 3 : o.gx, glass ? 4 : o.gy, glass);
    });
    const [rx, rw, rt] = tiers.at(-1);
    return out + roof(k, rx, rw, rt);
  };
  const styles = ["plain", "plain", "setback", "glass"];

  // ---- far layer: pale silhouettes, a few lights ----
  s += `<g data-depth="10">`;
  for (let x = -40; x < 1640;) {
    const w = 40 + r() * 46 | 0, t = 440 + r() * 170 | 0, L = p.far;
    s += `<path fill="url(#${mode}-far)" d="M${x} 720V${t}h${w}V720z"/>`;
    if (r() < .4) s += `<path fill="${L.side}" d="M${x + w * .25 | 0} ${t}v-${12 + r() * 30 | 0}h${w * .5 | 0}V${t}z"/>`;
    for (let i = 0; i < 5; i++) if (r() < (night ? .7 : .15)) s += `<rect x="${x + 4 + r() * (w - 10) | 0}" y="${t + 8 + r() * (700 - t - 16) | 0}" width="3" height="4" fill="${p.lit[r() * p.lit.length | 0]}" opacity=".8"/>`;
    x += w + r() * 10 | 0;
  }
  s += `</g><rect x="-60" y="440" width="1720" height="290" fill="url(#${mode}-haze)"/>`;

  // ---- middle layer ----
  s += `<g data-depth="16">`;
  for (let x = -40; x < 1640;) {
    const w = 62 + r() * 54 | 0, t = (x < 640 ? 560 : 470) + r() * 110 | 0;
    s += building("mid", x, w, t, 785, { style: styles[r() * styles.length | 0], sw: 10, cw: 7, ch: 9, gx: 7, gy: 9 });
    x += w + 14 + r() * 12 | 0;
  }
  s += `</g><rect x="-60" y="640" width="1720" height="150" fill="url(#${mode}-haze)" opacity=".55"/>`;

  // ---- three landmark towers ----
  const big = { cw: 9, ch: 13, gx: 7, gy: 9 };
  s += `<g data-depth="22">`;
  // 1. stepped tower with a spire
  s += building("near", 800, 138, 365, 790, { ...big, style: "setback", sw: 16 });
  s += `<path stroke="${p.near.side}" stroke-width="4" d="M869 365V282"/><circle class="beacon" cx="869" cy="280" r="5" fill="${p.beacon}"/>`;
  // 2. glass tower with a sloped crown
  const gx0 = 1010, gw = 150;
  s += `<path fill="url(#${mode}-glass)" d="M${gx0} 790V336L${gx0 + gw} 298V790z"/><path fill="${p.near.side}" d="M${gx0 + gw} 790V298l18 8V790z"/>`;
  for (let y = 344; y < 776; y += 17) {
    const busy = r() < p.floorP + .08;
    for (let c = 0; c < 10; c++) {
      const xx = gx0 + 6 + c * 14, crown = 336 - (xx - gx0) * 38 / gw + 6;
      if (y < crown) continue;
      const on = r() < (busy ? .85 : p.litP * .8);
      s += `<rect class="w${on ? " on" : ""}" x="${xx}" y="${y}" width="11" height="13" style="--l:${p.lit[r() * p.lit.length | 0]};--u:transparent"/>`;
    }
  }
  s += `<path stroke="${p.near.rim}" stroke-width="3" d="M${gx0} 336L${gx0 + gw} 298"/><path fill="${p.near.rim}" opacity=".75" d="M${gx0} 790V336h2.5V790z"/>`;
  // 3. art deco tower with a stepped crown
  s += block("near", 1232, 138, 470, 790, 16) + windows("near", 1236, 130, 472, 776, 9, 13, 7, 9);
  s += block("near", 1250, 102, 432, 470, 14) + windows("near", 1256, 90, 434, 470, 9, 13, 7, 9);
  s += block("near", 1270, 62, 400, 432, 12) + block("near", 1287, 28, 378, 400, 10);
  s += `<path stroke="${p.near.side}" stroke-width="3" d="M1301 378V330"/><circle class="beacon" cx="1301" cy="328" r="4.5" fill="${p.beacon}"/>`;
  s += `</g>`;

  // ---- waterfront: water, street lamps on the quay, reflections of the lights ----
  s += `<path fill="url(#${mode}-water)" d="M-40 788h1680v130H-40z"/><path fill="${p.near.side}" d="M-40 786h1680v5H-40z"/>`;
  if (night) for (let x = 10; x < 1600; x += 46) s += `<circle cx="${x}" cy="782" r="2.2" fill="#ffd9a8"/>`;
  for (let i = 0; i < 70; i++) {
    const y = 796 + r() * 64, fade = 1 - (y - 796) / 80;
    s += `<rect x="${(r() * 1600).toFixed()}" y="${y.toFixed()}" width="${(8 + r() * 46).toFixed()}" height="2.5" rx="1.2" fill="${p.lit[r() * p.lit.length | 0]}" opacity="${(fade * (night ? .45 : .35)).toFixed(2)}"/>`;
  }

  // the rooftop terrace you're standing on
  s += `<g data-depth="-8"><path fill="${p.ledge}" d="M-60 862h1720v60H-60z"/><path stroke="${p.ledge}" stroke-width="5" d="M-60 806h1720" fill="none"/><path stroke="${p.ledge}" stroke-width="3" fill="none" d="${Array.from({ length: 44 }, (_, i) => `M${-40 + i * 39} 806v60`).join("")}"/>
    <path fill="${p.ledge}" d="M1440 870l8-44h60l8 44z"/><path fill="${p.plant}" d="M1478 830q-54-30-58-84 46 14 58 84M1478 830q-16-64 10-112 26 54-10 112M1478 830q10-58 64-74-8 54-64 74"/></g>`;

  return `<svg viewBox="${sceneView()}" preserveAspectRatio="xMidYMax slice" ${night ? 'role="img" aria-label="City skyline at night"' : 'aria-hidden="true"'}>${s}</svg>`;
}

/* Project illustrations, 500 x 360 each. */
const PROJECT_ART = {
  atlas: () => `<svg class="art" viewBox="0 0 500 360" role="img" aria-label="A globe between two speech bubbles">
    <circle cx="250" cy="180" r="112" fill="#62c7f2"/><path fill="#3f9fd6" d="M290 75a112 112 0 0 1 0 210 130 130 0 0 0 0-210"/>
    <g fill="none" stroke="#1a2c90" stroke-width="4"><path d="M138 180h224M250 68v224M250 68q-104 112 0 224M250 68q104 112 0 224M157 118q93 34 186 0M157 242q93-34 186 0"/></g>
    <g class="spin"><circle cx="250" cy="180" r="160" fill="none" stroke="#4a66e0" stroke-width="3" stroke-dasharray="4 12"/><circle cx="250" cy="20" r="11" fill="#ff8f73"/></g>
    <path fill="#fff" d="M24 40h150q14 0 14 14v56q0 14-14 14H76l-30 28V124H24q-14 0-14-14V54q0-14 14-14z"/><path stroke="#2440c8" stroke-width="8" stroke-linecap="round" d="M36 68h122M36 94h80"/>
    <path fill="#ff8f73" d="M326 222h150q14 0 14 14v56q0 14-14 14h-22v28l-30-28h-98q-14 0-14-14v-56q0-14 14-14z"/><path stroke="#101a5c" stroke-width="8" stroke-linecap="round" d="M338 250h122M338 276h92"/></svg>`,

  // a random forest: three decision trees voting
  forest: () => {
    const tree = (x, votes) => {
      const n = [[x, 70], [x - 50, 140], [x + 50, 140], [x - 75, 210], [x - 25, 210], [x + 25, 210], [x + 75, 210]];
      const e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
      return e.map(([a, b]) => `<path d="M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}" stroke="#4a66e0" stroke-width="5"/>`).join("") +
        n.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i < 3 ? 15 : 12}" fill="${i < 3 ? "#cfe0ff" : votes[i - 3] ? "#ff8f73" : "#62c7f2"}"/>`).join("") +
        `<path d="M${x - 10} 300V232h20v68z" fill="#2c46bd"/>`;
    };
    return `<svg class="art" viewBox="0 0 500 360" role="img" aria-label="Three decision trees, a random forest">
      <path d="M0 300h500v60H0z" fill="#1a2c90"/>${tree(100, [1, 1, 0, 1])}${tree(250, [0, 1, 1, 1])}${tree(400, [1, 0, 1, 1])}
      <rect x="170" y="316" width="160" height="32" rx="16" fill="#ff8f73"/><text x="250" y="338" text-anchor="middle" font-size="17" font-weight="700" fill="#0d1550" style="font-family:var(--mono)">93% accurate</text></svg>`;
  },

  // a CPU chip wired to a 7-segment display and switches
  cpu: () => {
    let pins = "";
    for (let i = 0; i < 6; i++) {
      const o = 106 + i * 26;
      pins += `<rect x="${o}" y="56" width="10" height="22" rx="2"/><rect x="${o}" y="262" width="10" height="22" rx="2"/><rect x="36" y="${o - 10}" width="22" height="10" rx="2"/><rect x="242" y="${o - 10}" width="22" height="10" rx="2"/>`;
    }
    // segments a-g for a digit at (x, y)
    const SEG = { a: [8, 0, 44, 8], b: [52, 8, 8, 46], c: [52, 62, 8, 46], d: [8, 108, 44, 8], e: [0, 62, 8, 46], f: [0, 8, 8, 46], g: [8, 54, 44, 8] };
    const digit = (x, y, on) => Object.entries(SEG).map(([k, [dx, dy, w, h]]) => `<rect x="${x + dx}" y="${y + dy}" width="${w}" height="${h}" rx="3" fill="${on.includes(k) ? "#ff8f73" : "#22348f"}"/>`).join("");
    const sw = [1, 0, 1, 0, 1, 0, 1, 0].map((u, i) => `<rect x="${300 + i * 22}" y="262" width="14" height="40" rx="4" fill="#0d1550"/><rect x="${302 + i * 22}" y="${u ? 266 : 284}" width="10" height="14" rx="3" fill="${u ? "#ff8f73" : "#cfe0ff"}"/>`).join("");
    return `<svg class="art" viewBox="0 0 500 360" role="img" aria-label="A CPU chip wired to a seven-segment display and switches">
      <path d="M264 120h40M264 170h40M264 220h52v40" stroke="#4a66e0" stroke-width="4" fill="none"/>
      <g fill="#cfe0ff">${pins}</g><rect x="58" y="78" width="184" height="184" rx="14" fill="#2440c8"/><rect x="84" y="104" width="132" height="132" rx="8" fill="#0d1550"/>
      <text x="150" y="166" text-anchor="middle" font-size="28" font-weight="700" fill="#fff" style="font-family:var(--display)">8-BIT</text>
      <text x="150" y="194" text-anchor="middle" font-size="16" fill="#62c7f2" style="font-family:var(--mono)">LDI ADD BRK</text>
      <rect x="304" y="70" width="170" height="160" rx="14" fill="#0d1550"/>${digit(326, 92, "bcfg")}${digit(398, 92, "abged")}${sw}
      <circle class="beacon" cx="470" cy="290" r="7" fill="#62c7f2"/></svg>`;
  },
};
