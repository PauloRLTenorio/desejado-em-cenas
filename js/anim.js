// Desejado em Cenas — utilidades de SVG e da linha do tempo (poses-chave interpoladas). Sem build, sem bibliotecas.
export const NS = 'http://www.w3.org/2000/svg';
export const W = 1600, H = 1000;            // palco 16:10; no celular em pé aparece só x 175–1425 (5:4)

// h('circle', {cx:1, r:2}, filho...) -> elemento SVG
export function h(tag, at = {}, ...filhos) {
  const e = document.createElementNS(NS, tag);
  for (const k in at) if (at[k] != null) e.setAttribute(k, at[k]);
  filhos.flat().forEach((f) => f && e.appendChild(typeof f === 'string' ? document.createTextNode(f) : f));
  return e;
}

// sorteio repetível (as cenas ficam iguais a cada vez, bom para conferir)
export function sorteio(semente = 1) {
  let s = semente >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

// ---------- suavização ----------
export const SUAVE = {
  lin: (u) => u,
  seno: (u) => 0.5 - 0.5 * Math.cos(Math.PI * u),
  sai: (u) => 1 - (1 - u) ** 3,
  entra: (u) => u ** 3,
  mola: (u) => 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2,   // passa um pouquinho e volta
};
const CURVA = (u) => u;
SUAVE.curva = CURVA;           // 'curva': passa pelas poses sem parar (velocidade contínua)

// ---------- interpolação de valores (número, cor #rrggbb, texto com números como o "d" de um caminho) ----------
const hex = (c) => { c = c.replace('#', ''); if (c.length === 3) c = [...c].map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(c.substr(i, 2), 16)); };
const NUM = /-?\d*\.?\d+(?:e-?\d+)?/g;
export function mistura(a, b, u) {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * u;
  if (typeof a === 'string' && a[0] === '#' && typeof b === 'string' && b[0] === '#') {
    const A = hex(a), B = hex(b);
    return '#' + A.map((x, i) => Math.round(x + (B[i] - x) * u).toString(16).padStart(2, '0')).join('');
  }
  if (typeof a === 'string' && typeof b === 'string') {
    const nb = b.match(NUM) || []; let i = 0;
    if ((a.match(NUM) || []).length !== nb.length) return u < 0.5 ? a : b;
    return a.replace(NUM, (x) => { const y = +nb[i++]; return +(+x + (y - x) * u).toFixed(2); });
  }
  return u < 0.5 ? a : b;
}

// ---------- estado das peças: x, y, r (giro), s/sx/sy (escala), o (opacidade); o resto vira atributo ----------
const TF = { x: 1, y: 1, r: 1, s: 1, sx: 1, sy: 1 };
export function peca(el, e = {}) { el._e = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1, ...e }; aplicar(el, { x: el._e.x }); return el; }
export function aplicar(el, props) {
  const e = el._e || (el._e = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1 });
  let tf = false;
  for (const k in props) {
    const v = props[k];
    if (TF[k]) { e[k] = v; tf = true; } else if (k === 'o') el.setAttribute('opacity', +(+v).toFixed(3));
    else if (k === 'texto') el.textContent = v; else el.setAttribute(k, typeof v === 'number' ? +v.toFixed(2) : v);
  }
  if (tf) el.setAttribute('transform', `translate(${+e.x.toFixed(2)} ${+e.y.toFixed(2)}) rotate(${+e.r.toFixed(2)}) scale(${+(e.sx * e.s).toFixed(4)} ${+(e.sy * e.s).toFixed(4)})`);
}

// ---------- linha do tempo ----------
// poses: [[tempo, {alvo: {prop: valor}}, 'suavização opcional (para chegar nesta pose)'], ...]
// Uma prop só "conta" nas poses em que aparece; entre elas o valor é interpolado.
export function linha(poses, suavePadrao = 'seno') {
  const trilhas = new Map();
  let dur = 0;
  poses.forEach(([t, alvos, sv]) => {
    dur = Math.max(dur, t);
    for (const a in alvos) for (const p in alvos[a]) {
      const k = a + '\u0000' + p;
      if (!trilhas.has(k)) trilhas.set(k, { a, p, ch: [] });
      trilhas.get(k).ch.push([t, alvos[a][p], SUAVE[sv || suavePadrao] || SUAVE.seno]);
    }
  });
  trilhas.forEach((tr) => tr.ch.sort((x, y) => x[0] - y[0]));
  return {
    dur, poses: new Set(poses.map((p) => p[0])).size,
    valores(t) {   // {alvo: {prop: valor}} no instante t
      const out = {};
      trilhas.forEach(({ a, p, ch }) => {
        let v;
        if (t <= ch[0][0]) v = ch[0][1];
        else if (t >= ch[ch.length - 1][0]) v = ch[ch.length - 1][1];
        else {
          let i = 1; while (ch[i][0] < t) i++;
          const [t0, v0] = ch[i - 1], [t1, v1, f] = ch[i], u = (t - t0) / (t1 - t0);
          if (f === CURVA && typeof v0 === 'number') {   // curva contínua (Catmull-Rom) pelos vizinhos: sem parar em cada pose
            const p0 = i > 1 ? ch[i - 2][1] : v0, p3 = i < ch.length - 1 ? ch[i + 1][1] : v1;
            v = 0.5 * (2 * v0 + (-p0 + v1) * u + (2 * p0 - 5 * v0 + 4 * v1 - p3) * u * u + (-p0 + 3 * v0 - 3 * v1 + p3) * u * u * u);
          } else v = mistura(v0, v1, (f === CURVA ? SUAVE.lin : f)(u));
        }
        (out[a] || (out[a] = {}))[p] = v;
      });
      return out;
    },
  };
}

// ---------- pedacinhos de desenho reaproveitados ----------
let _id = 0;
export const novoId = (p = 'g') => `${p}${++_id}`;
export function gradLinear(defs, cores, { x1 = 0, y1 = 0, x2 = 0, y2 = 1, id = novoId('gl') } = {}) {
  const g = h('linearGradient', { id, x1, y1, x2, y2 });
  cores.forEach(([o, c, op = 1], k) => g.appendChild(h('stop', { offset: o, 'stop-color': c, 'stop-opacity': op, id: `${id}-${k}` })));
  defs.appendChild(g); return id;
}
export function gradRadial(defs, cores, { cx = 0.5, cy = 0.5, r = 0.5, id = novoId('gr') } = {}) {
  const g = h('radialGradient', { id, cx, cy, r });
  cores.forEach(([o, c, op = 1], k) => g.appendChild(h('stop', { offset: o, 'stop-color': c, 'stop-opacity': op, id: `${id}-${k}` })));
  defs.appendChild(g); return id;
}
// borrão suave (para brilho de luz)
export function desfoque(defs, d = 12, id = novoId('fb')) {
  defs.appendChild(h('filter', { id, x: '-50%', y: '-50%', width: '200%', height: '200%' }, h('feGaussianBlur', { stdDeviation: d })));
  return id;
}
