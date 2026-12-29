/* AtomLab — 3D molecular viewer. Pure chemistry data + core first, then renderer. */

/*PURE-START*/
const ELEMENTS = {
 H: { name: "Hydrogen", color: "#f1f5f9", r: 0.31, vdw: 1.10, mass: 1.008 },
 C: { name: "Carbon",   color: "#475569", r: 0.76, vdw: 1.70, mass: 12.011 },
 N: { name: "Nitrogen", color: "#3b82f6", r: 0.71, vdw: 1.55, mass: 14.007 },
 O: { name: "Oxygen",   color: "#ef4444", r: 0.66, vdw: 1.52, mass: 15.999 },
 S: { name: "Sulfur",   color: "#eab308", r: 1.05, vdw: 1.80, mass: 32.06 }
};

/* atoms: [element, x, y, z] in Ångströms. bonds: [i, j, order]. methyls: carbon indices whose 3 H are auto-generated. */
const MOLECULES = [
 {
  id: "water", name: "Water", formula: "H2O", cat: "Biology",
  desc: "The molecule that makes life possible — bent at 104.5° because oxygen's two lone pairs push the hydrogens down.",
  fact: "A single water molecule is ~0.28 nanometres across. A glass holds roughly 10²⁵ of them.",
  atoms: [["O",0,0,0],["H",0.757,0.586,0],["H",-0.757,0.586,0]],
  bonds: [[0,1,1],[0,2,1]]
 },
 {
  id: "co2", name: "Carbon dioxide", formula: "CO2", cat: "Everyday",
  desc: "Linear and symmetrical: one carbon double-bonded to two oxygens on opposite sides. Non-polar, yet it dissolves in water just enough to make rain slightly acidic.",
  fact: "Plants turn it into sugar with sunlight — and it keeps Venus at a cosy 465 °C.",
  atoms: [["O",-1.16,0,0],["C",0,0,0],["O",1.16,0,0]],
  bonds: [[1,0,2],[1,2,2]]
 },
 {
  id: "methane", name: "Methane", formula: "CH4", cat: "Everyday",
  desc: "The simplest hydrocarbon: one carbon with four hydrogens pointing to the corners of a perfect tetrahedron, 109.5° apart.",
  fact: "Natural gas is mostly methane — the same molecule that falls as rain on Saturn's moon Titan.",
  atoms: [["C",0,0,0],["H",0.629,0.629,0.629],["H",0.629,-0.629,-0.629],["H",-0.629,0.629,-0.629],["H",-0.629,-0.629,0.629]],
  bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]]
 },
 {
  id: "ammonia", name: "Ammonia", formula: "NH3", cat: "Industrial",
  desc: "A trigonal pyramid with a lone pair on nitrogen. That lone pair lets it grab protons and makes it one of the most important industrial molecules on Earth.",
  fact: "The Haber–Bosch process makes ~150 million tonnes a year — feeding roughly half the world's population.",
  atoms: [["N",0,0,0.05],["H",0.94,0,-0.32],["H",-0.47,0.814,-0.32],["H",-0.47,-0.814,-0.32]],
  bonds: [[0,1,1],[0,2,1],[0,3,1]]
 },
 {
  id: "h2o2", name: "Hydrogen peroxide", formula: "H2O2", cat: "Everyday",
  desc: "Two oxygens joined by a weak O–O bond, each carrying a hydrogen. That bond is famously eager to break.",
  fact: "Your immune cells make it to kill bacteria — catalase in blood turns it into water and oxygen in seconds.",
  atoms: [["O",-0.73,0,0],["O",0.73,0,0],["H",-1.2,0.85,0.2],["H",1.2,-0.85,0.2]],
  bonds: [[0,1,1],[0,2,1],[1,3,1]]
 },
 {
  id: "ethanol", name: "Ethanol", formula: "C2H6O", cat: "Everyday",
  desc: "Two carbons, six hydrogens and one hydroxyl group. The hydroxyl is what makes it a liquid at room temperature and lets it mix with water in any ratio.",
  fact: "Your liver turns it into acetaldehyde first — the molecule behind the morning after.",
  atoms: [["C",-0.76,0,0],["C",0.76,0,0],["O",1.237,1.348,0],["H",1.95,1.75,0.45],["H",1.124,-0.515,0.889],["H",1.124,-0.515,-0.889]],
  bonds: [[0,1,1],[1,2,1],[2,3,1],[1,4,1],[1,5,1]],
  methyls: [0]
 },
 {
  id: "benzene", name: "Benzene", formula: "C6H6", cat: "Organic",
  desc: "A perfectly flat hexagon of carbons. Its six π electrons are shared around the whole ring instead of sitting in fixed double bonds.",
  fact: "Kekulé claimed he dreamt the ring structure as a snake biting its own tail.",
  atoms: [
   ["C",1.39,0,0],["C",0.695,1.204,0],["C",-0.695,1.204,0],["C",-1.39,0,0],["C",-0.695,-1.204,0],["C",0.695,-1.204,0],
   ["H",2.47,0,0],["H",1.235,2.139,0],["H",-1.235,2.139,0],["H",-2.47,0,0],["H",-1.235,-2.139,0],["H",1.235,-2.139,0]
  ],
  bonds: [[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[1,7,1],[2,8,1],[3,9,1],[4,10,1],[5,11,1]]
 },
 {
  id: "caffeine", name: "Caffeine", formula: "C8H10N4O2", cat: "Everyday",
  desc: "A fused five- and six-membered ring system with three methyl groups. It blocks adenosine — the molecule that tells your brain it's tired.",
  fact: "A cup of coffee holds roughly 3×10²¹ caffeine molecules. Half of them are gone in 4–6 hours.",
  atoms: [
   ["C",0.7,1.212,0],["C",-0.7,1.212,0],["N",-1.4,0,0],["C",-0.7,-1.212,0],["N",0.7,-1.212,0],["C",1.4,0,0],
   ["N",0.95,2.42,0],["C",0,3.4,0],["N",-0.95,2.42,0],["O",2.56,0,0],["O",-1.36,-2.15,0],
   ["C",1.27,-2.19,0],["C",-2.55,0,0],["C",1.58,3.32,0],["H",0,4.48,0]
  ],
  bonds: [[0,1,2],[1,2,1],[2,3,1],[3,4,1],[4,5,1],[5,0,1],[1,8,1],[0,6,1],[6,7,1],[7,8,2],[5,9,2],[3,10,2],[4,11,1],[2,12,1],[6,13,1],[7,14,1]],
  methyls: [11,12,13]
 },
 {
  id: "aspirin", name: "Aspirin", formula: "C9H8O4", cat: "Pharmacy",
  desc: "Acetylsalicylic acid: a benzene ring carrying a carboxylic acid and an ester. It works by blocking COX enzymes that make pain-signalling prostaglandins.",
  fact: "Willow bark was used for pain since ancient Egypt — your body converts its salicin into the same salicylic acid.",
  atoms: [
   ["C",1.39,0,0],["C",0.695,1.204,0],["C",-0.695,1.204,0],["C",-1.39,0,0],["C",-0.695,-1.204,0],["C",0.695,-1.204,0],
   ["C",2.9,0,0],["O",3.05,1.22,0],["O",4.08,-0.62,0],["H",4.92,-0.93,0],
   ["O",1.375,2.382,0],["C",1.98,3.56,0],["O",1.65,4.8,0],["C",3.47,3.72,0],
   ["H",-1.235,2.139,0],["H",-2.47,0,0],["H",-1.235,-2.139,0],["H",1.235,-2.139,0]
  ],
  bonds: [[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[6,7,2],[6,8,1],[8,9,1],[1,10,1],[10,11,1],[11,12,2],[11,13,1],[2,14,1],[3,15,1],[4,16,1],[5,17,1]],
  methyls: [13]
 },
 {
  id: "paracetamol", name: "Paracetamol", formula: "C8H9NO2", cat: "Pharmacy",
  desc: "A benzene ring with a hydroxyl and an amide group. Its exact mechanism is still debated — nearly 150 years after it was first used.",
  fact: "Discovered in 1877, and textbooks still disagree on how it actually works.",
  atoms: [
   ["C",1.39,0,0],["C",0.695,1.204,0],["C",-0.695,1.204,0],["C",-1.39,0,0],["C",-0.695,-1.204,0],["C",0.695,-1.204,0],
   ["O",2.55,0.65,0],["H",3.32,1.13,0],["N",-2.6,0.6,0],["H",-3.32,0,0.35],
   ["C",-3.42,1.75,0],["O",-4.62,1.72,0],["C",-2.72,2.98,0],
   ["H",1.235,2.139,0],["H",-1.235,2.139,0],["H",-1.235,-2.139,0],["H",1.235,-2.139,0]
  ],
  bonds: [[0,1,2],[1,2,1],[2,3,2],[3,4,1],[4,5,2],[5,0,1],[0,6,1],[6,7,1],[3,8,1],[8,9,1],[8,10,1],[10,11,2],[10,12,1],[1,13,1],[2,14,1],[4,15,1],[5,16,1]],
  methyls: [12]
 },
 {
  id: "h2so4", name: "Sulfuric acid", formula: "H2SO4", cat: "Industrial",
  desc: "A tetrahedral sulfur wrapped in four oxygens — two double bonds, two hydroxyls. It is the most-produced industrial chemical in the world.",
  fact: "Most of the ~250 million tonnes made each year goes to fertilisers and batteries.",
  atoms: [
   ["S",0,0,0],["O",0.83,0.83,0.83],["O",-0.83,-0.83,0.83],["O",0.83,-0.83,-0.83],["O",-0.83,0.83,-0.83],
   ["H",1.29,0,-0.64],["H",0,1.29,-0.64]
  ],
  bonds: [[0,1,2],[0,2,2],[0,3,1],[0,4,1],[3,5,1],[4,6,1]]
 }
];

function _vsub(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
function _vnorm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; }
function _vcross(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }

function expandMethyls(def) {
 const atoms = def.atoms.map(a => a.slice());
 const bonds = def.bonds.map(b => b.slice());
 const cosT = 0.3338, sinT = 0.9428, len = 1.09;
 for (const ci of (def.methyls || [])) {
  const c = atoms[ci];
  let parent = -1;
  for (const [i, j] of def.bonds) {
   if (i === ci && atoms[j][0] !== "H") parent = j;
   else if (j === ci && atoms[i][0] !== "H") parent = i;
  }
  if (parent < 0) continue;
  const away = _vnorm(_vsub(c.slice(1), atoms[parent].slice(1)));
  const ref = Math.abs(away[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = _vnorm(_vcross(away, ref));
  const v = _vcross(away, u);
  for (let k = 0; k < 3; k++) {
   const ang = k * 2 * Math.PI / 3;
   const d = [
    cosT*away[0] + sinT*(Math.cos(ang)*u[0] + Math.sin(ang)*v[0]),
    cosT*away[1] + sinT*(Math.cos(ang)*u[1] + Math.sin(ang)*v[1]),
    cosT*away[2] + sinT*(Math.cos(ang)*u[2] + Math.sin(ang)*v[2])
   ];
   atoms.push(["H", c[1]+len*d[0], c[2]+len*d[1], c[3]+len*d[2]]);
   bonds.push([ci, atoms.length - 1, 1]);
  }
 }
 return { atoms, bonds };
}

function buildMolecule(def) {
 const { atoms, bonds } = expandMethyls(def);
 return { atoms, bonds };
}

function elementCounts(atoms) {
 const c = {};
 for (const a of atoms) c[a[0]] = (c[a[0]] || 0) + 1;
 return c;
}

function formulaCounts(str) {
 const c = {}; const re = /([A-Z][a-z]?)(\d*)/g; let m;
 while ((m = re.exec(str))) c[m[1]] = (c[m[1]] || 0) + (m[2] ? parseInt(m[2], 10) : 1);
 return c;
}

function prettyFormula(str) {
 const subs = "₀₁₂₃₄₅₆₇₈₉";
 return str.replace(/\d/g, d => subs[+d]);
}

function molarMass(atoms) {
 let m = 0;
 for (const a of atoms) m += ELEMENTS[a[0]].mass;
 return m;
}

function centroid(atoms) {
 let x = 0, y = 0, z = 0;
 for (const a of atoms) { x += a[1]; y += a[2]; z += a[3]; }
 const n = atoms.length || 1;
 return [x/n, y/n, z/n];
}
/*PURE-END*/

/* ============================== APP / RENDERER ============================== */
(function () {
 const canvas = document.getElementById("molCanvas");
 const stage = document.getElementById("stage");
 const ctx = canvas.getContext("2d");
 let W = 800, H = 480, DPR = 1;

 const view = { rx: -0.3, ry: 0.7, zoom: 1, vx: 0, vy: 0, spin: true, mode: "ball", labels: false };
 let dragging = false, lastX = 0, lastY = 0;
 let active = 0;

 const built = MOLECULES.map(def => {
  const b = buildMolecule(def);
  const c = centroid(b.atoms);
  const counts = elementCounts(b.atoms);
  let extB = 0.5, extS = 0.5;
  for (const a of b.atoms) {
   const d = Math.hypot(a[1]-c[0], a[2]-c[1], a[3]-c[2]);
   extB = Math.max(extB, d + ELEMENTS[a[0]].r * 0.5);
   extS = Math.max(extS, d + ELEMENTS[a[0]].vdw * 0.62);
  }
  return { def, atoms: b.atoms, bonds: b.bonds, counts, mass: molarMass(b.atoms), center: c, extB, extS };
 });
 active = Math.max(0, MOLECULES.findIndex(m => m.id === "caffeine"));

 const $ = id => document.getElementById(id);
 const listEl = $("molList"), legendEl = $("legend");

 function hexRGB(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
 }
 function mix(c1, c2, t) {
  const a = hexRGB(c1), b = hexRGB(c2);
  const r = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return "#" + r.map(v => v.toString(16).padStart(2, "0")).join("");
 }
 const lighten = (c, t) => mix(c, "#ffffff", t);
 const darken = (c, t) => mix(c, "#000000", t);
 function luminance(h) { const [r, g, b] = hexRGB(h); return 0.299*r + 0.587*g + 0.114*b; }

 function buildUI() {
  listEl.innerHTML = "";
  built.forEach((m, i) => {
   const btn = document.createElement("button");
   btn.className = "mol-btn" + (i === active ? " active" : "");
   btn.type = "button";
   const nm = document.createElement("span"); nm.className = "mol-name"; nm.textContent = m.def.name;
   const mt = document.createElement("span"); mt.className = "mol-meta";
   mt.textContent = prettyFormula(m.def.formula) + " · " + m.atoms.length + " atoms";
   btn.append(nm, mt);
   btn.addEventListener("click", () => selectMol(i));
   listEl.appendChild(btn);
  });
  syncInfo();
 }

 function syncInfo() {
  const m = built[active], d = m.def;
  [...listEl.children].forEach((el, i) => el.classList.toggle("active", i === active));
  $("hudFormula").textContent = prettyFormula(d.formula);
  $("hudName").textContent = d.name;
  $("hudMass").textContent = m.mass.toFixed(2) + " g/mol";
  $("infoName").textContent = d.name;
  $("infoCat").textContent = d.cat;
  $("infoDesc").textContent = d.desc;
  $("infoFact").textContent = "💡 " + d.fact;
  const stats = [
   ["atoms", m.atoms.length],
   ["bonds", m.bonds.length],
   ["heavy atoms", m.atoms.length - (m.counts.H || 0)],
   ["molar mass", m.mass.toFixed(2) + " g/mol"]
  ];
  $("infoStats").innerHTML = "";
  for (const [label, val] of stats) {
   const s = document.createElement("span"); s.className = "stat";
   const b = document.createElement("b"); b.textContent = val;
   s.append(b, " " + label);
   $("infoStats").appendChild(s);
  }
  legendEl.innerHTML = "";
  for (const el of ["C", "H", "N", "O", "S"]) {
   if (!m.counts[el]) continue;
   const chip = document.createElement("span"); chip.className = "lg";
   const dot = document.createElement("i"); dot.style.background = ELEMENTS[el].color;
   chip.append(dot, ELEMENTS[el].name + " ×" + m.counts[el]);
   legendEl.appendChild(chip);
  }
 }

 function selectMol(i) {
  active = i;
  view.rx = -0.3; view.ry = 0.7; view.zoom = 1; view.vx = 0; view.vy = 0;
  syncInfo();
 }

 function resize() {
  const r = stage.getBoundingClientRect();
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = Math.max(200, Math.round(r.width));
  H = Math.max(200, Math.round(r.height));
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
 }

 function projectAtoms(m, pxPerA, FOC) {
  const cy = Math.cos(view.ry), sy = Math.sin(view.ry);
  const cx = Math.cos(view.rx), sx = Math.sin(view.rx);
  const c = m.center;
  return m.atoms.map(a => {
   const x = a[1] - c[0], y = a[2] - c[1], z = a[3] - c[2];
   const x1 = x * cy + z * sy;
   const z1 = -x * sy + z * cy;
   const y1 = y * cx - z1 * sx;
   const z2 = y * sx + z1 * cx;
   const f = FOC / (FOC - z2);
   return { X: W/2 + x1 * pxPerA * f, Y: H/2 - y1 * pxPerA * f, z: z2, f, el: a[0] };
  });
 }

 function drawBond(p1, p2, c1, c2, order, width) {
  const dx = p2.X - p1.X, dy = p2.Y - p1.Y;
  const len = Math.hypot(dx, dy) || 1;
  const offs = order === 2 ? [-1, 1] : [0];
  const o = 0.13 * width * 2.2;
  const ox = -dy / len * o, oy = dx / len * o;
  for (const s of offs) {
   const ax = p1.X + ox * s, ay = p1.Y + oy * s;
   const bx = p2.X + ox * s, by = p2.Y + oy * s;
   const mx = (ax + bx) / 2, my = (ay + by) / 2;
   ctx.lineCap = "round";
   ctx.lineWidth = order === 2 ? width * 0.58 : width;
   ctx.strokeStyle = darken(c1, 0.12);
   ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(mx, my); ctx.stroke();
   ctx.strokeStyle = darken(c2, 0.12);
   ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(bx, by); ctx.stroke();
  }
  ctx.lineWidth = 1;
  // soft highlight along single bonds
  if (order === 1) {
   ctx.strokeStyle = "rgba(255,255,255,0.12)";
   ctx.lineWidth = Math.max(1, width * 0.22);
   ctx.beginPath(); ctx.moveTo(p1.X, p1.Y); ctx.lineTo(p2.X, p2.Y); ctx.stroke();
  }
 }

 function drawSphere(X, Y, r, color) {
  const g = ctx.createRadialGradient(X - r*0.38, Y - r*0.4, r*0.08, X, Y, r);
  g.addColorStop(0, lighten(color, 0.62));
  g.addColorStop(0.38, lighten(color, 0.12));
  g.addColorStop(0.78, color);
  g.addColorStop(1, darken(color, 0.58));
  ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = Math.max(1, r * 0.045);
  ctx.strokeStyle = darken(color, 0.62);
  ctx.stroke();
  // specular glint
  ctx.beginPath();
  ctx.arc(X - r*0.36, Y - r*0.4, Math.max(1.2, r*0.14), 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fill();
  ctx.lineWidth = 1;
 }

 function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#081a2c"); bg.addColorStop(0.5, "#0a1e36"); bg.addColorStop(1, "#050f1e");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W/2, H/2, 10, W/2, H/2, Math.max(W, H) * 0.62);
  glow.addColorStop(0, "rgba(45,212,191,0.13)"); glow.addColorStop(0.6, "rgba(56,189,248,0.04)"); glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  // faint orbit ring for depth cue
  const R0 = Math.min(W, H) * 0.45;
  ctx.strokeStyle = "rgba(148,163,184,0.09)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(W/2, H/2, R0, R0 * 0.34, -0.35, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(W/2, H/2, R0 * 0.72, R0 * 0.25, 0.5, 0, Math.PI * 2); ctx.stroke();

  const m = built[active];
  const size = Math.min(W, H);
  const extent = view.mode === "ball" ? m.extB : m.extS;
  const pxPerA = (size * 0.44 / extent) * view.zoom;
  const FOC = extent * 4.5;
  const P = projectAtoms(m, pxPerA, FOC);

  if (view.mode === "ball") {
   const items = [];
   m.bonds.forEach(([i, j, order]) => items.push({ t: "b", i, j, order, z: (P[i].z + P[j].z) / 2 - 0.02 }));
   P.forEach((p, idx) => items.push({ t: "a", idx, z: p.z }));
   items.sort((a, b) => a.z - b.z);
   for (const it of items) {
    if (it.t === "b") {
     const p1 = P[it.i], p2 = P[it.j];
     const w = Math.max(2.2, pxPerA * 0.155 * ((p1.f + p2.f) / 2));
     drawBond(p1, p2, ELEMENTS[p1.el].color, ELEMENTS[p2.el].color, it.order, w);
    } else {
     const p = P[it.idx], el = ELEMENTS[p.el];
     const r = Math.max(4.5, el.r * pxPerA * 0.42 * p.f);
     drawSphere(p.X, p.Y, r, el.color);
     if (view.labels && r >= 8.5) {
      ctx.font = "700 " + Math.max(10, Math.round(r * 0.92)) + "px 'Segoe UI', Arial, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = luminance(el.color) > 150 ? "#0b1220" : "#ffffff";
      ctx.fillText(p.el, p.X, p.Y + 1);
     }
    }
   }
  } else {
   const items = P.map((p, idx) => ({ t: "a", idx, z: p.z })).sort((a, b) => a.z - b.z);
   for (const it of items) {
    const p = P[it.idx], el = ELEMENTS[p.el];
    const r = el.vdw * pxPerA * 0.62 * p.f;
    ctx.globalAlpha = 0.97;
    drawSphere(p.X, p.Y, r, el.color);
    ctx.globalAlpha = 1;
    if (view.labels && r >= 8.5) {
     ctx.font = "700 " + Math.max(11, Math.round(r * 0.55)) + "px 'Segoe UI', Arial, sans-serif";
     ctx.textAlign = "center"; ctx.textBaseline = "middle";
     ctx.fillStyle = luminance(el.color) > 150 ? "#0b1220" : "#ffffff";
     ctx.fillText(p.el, p.X, p.Y + 1);
    }
   }
  }
 }

 let last = performance.now();
 function tick(now) {
  const dt = Math.min(50, now - last); last = now;
  if (!dragging) {
   if (view.spin) view.ry += 0.0048 * (dt / 16.67);
   view.ry += view.vx; view.rx += view.vy;
   view.vx *= 0.94; view.vy *= 0.94;
   if (Math.abs(view.vx) < 0.00002) view.vx = 0;
   if (Math.abs(view.vy) < 0.00002) view.vy = 0;
  }
  view.rx = Math.max(-1.45, Math.min(1.45, view.rx));
  render();
  requestAnimationFrame(tick);
 }

 canvas.addEventListener("pointerdown", e => {
  dragging = true; lastX = e.clientX; lastY = e.clientY;
  view.vx = 0; view.vy = 0;
  try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
 });
 canvas.addEventListener("pointermove", e => {
  if (!dragging) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  lastX = e.clientX; lastY = e.clientY;
  view.ry += dx * 0.0088;
  view.rx += dy * 0.0088;
  view.rx = Math.max(-1.45, Math.min(1.45, view.rx));
  view.vx = dx * 0.0088 * 0.32;
  view.vy = dy * 0.0088 * 0.32;
 });
 const endDrag = () => { dragging = false; };
 canvas.addEventListener("pointerup", endDrag);
 canvas.addEventListener("pointercancel", endDrag);
 canvas.addEventListener("dblclick", resetView);
 canvas.addEventListener("wheel", e => {
  e.preventDefault();
  view.zoom = Math.max(0.5, Math.min(2.8, view.zoom * Math.exp(-e.deltaY * 0.0011)));
 }, { passive: false });

 function resetView() { view.rx = -0.3; view.ry = 0.7; view.zoom = 1; view.vx = 0; view.vy = 0; }

 $("modeSeg").addEventListener("click", e => {
  const b = e.target.closest("button[data-mode]");
  if (!b) return;
  view.mode = b.dataset.mode;
  [...$("modeSeg").children].forEach(x => x.classList.toggle("active", x === b));
 });
 $("spinBtn").addEventListener("click", () => {
  view.spin = !view.spin;
  $("spinBtn").classList.toggle("active", view.spin);
  $("spinBtn").textContent = "⟳ Auto-spin: " + (view.spin ? "on" : "off");
 });
 $("labelBtn").addEventListener("click", () => {
  view.labels = !view.labels;
  $("labelBtn").classList.toggle("active", view.labels);
  $("labelBtn").textContent = "🏷️ Labels: " + (view.labels ? "on" : "off");
 });
 $("resetBtn").addEventListener("click", resetView);
 $("zoomIn").addEventListener("click", () => { view.zoom = Math.min(2.8, view.zoom * 1.18); });
 $("zoomOut").addEventListener("click", () => { view.zoom = Math.max(0.5, view.zoom / 1.18); });
 $("snapBtn").addEventListener("click", () => {
  render();
  canvas.toBlob(blob => {
   if (!blob) return;
   const a = document.createElement("a");
   a.href = URL.createObjectURL(blob);
   a.download = "atomlab-" + built[active].def.id + ".png";
   a.click();
   setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, "image/png");
 });
 window.addEventListener("keydown", e => {
  if (e.key === "r" || e.key === "R") resetView();
  if (e.key === " " && !e.repeat) { e.preventDefault(); $("spinBtn").click(); }
 });

 if (window.ResizeObserver) new ResizeObserver(resize).observe(stage);
 window.addEventListener("resize", resize);
 resize();
 buildUI();
 requestAnimationFrame(tick);
})();
