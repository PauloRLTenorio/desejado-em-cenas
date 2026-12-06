// Personagens e elementos em peças, com ponto de giro nas juntas. Estilo plano, poucas cores.
// Cada peça com nome vira alvo das poses-chave: c.el['jesus'], c.el['jesus.bd'] (braço direito), c.el['jesus.cab'] (cabeça)...
import { h, peca, aplicar } from './anim.js';

export const COR = {
  pele: '#e2b48a', pele2: '#c98f62', pele3: '#a8704a',
  cabelo: '#5a3a24', cabelo2: '#2f2219', grisalho: '#b9b1a6', loiro: '#e8c47a',
  jesus: '#f4efe4', manto: '#b55a3c', olho: '#3a2a20',
  sandalia: '#7a5232',
};

// ---------- pessoa ----------
// o: {x, y, s, flip, pele, tunica, manto, cabelo, barba, cabeloLongo, veu, olhos:'abertos'|'fechados', sentado, asas}
// peças: id (raiz, nos pés), id.corpo (respira/anda), id.sup (tronco, gira no quadril), id.cab (cabeça, gira no pescoço),
//        id.be / id.bd (braços, giram no ombro), id.be2 / id.bd2 (antebraços, giram no cotovelo), id.pe / id.pd (pernas), id.ae / id.ad (asas)
export function pessoa(c, id, o = {}, pai = c.cam) {
  const pele = o.pele || COR.pele, tun = o.tunica || '#8fb3c9', cab = o.cabelo || COR.cabelo, s = o.s || 1;
  const raiz = c.g(id, {}, pai, { x: o.x || 0, y: o.y || 0, s, sx: o.flip ? -1 : 1 });
  const corpo = c.g(id + '.corpo', {}, raiz);
  const reg = (nome, el, est) => c.reg(id + '.' + nome, el, est);
  const yQ = o.sentado ? -112 : -128;              // altura do quadril

  if (o.sentado) {
    // colo e pernas dobradas (virado para a direita)
    corpo.appendChild(h('path', { d: 'M-34 -128 L52 -126 Q70 -124 68 -104 L66 -14 L38 -14 L38 -96 L-34 -94 Z', fill: tun }));
    corpo.appendChild(h('ellipse', { cx: 58, cy: -7, rx: 20, ry: 8, fill: COR.sandalia }));
  } else {
    for (const [nome, x] of [['pe', -13], ['pd', 13]]) {
      const p = reg(nome, h('g'), { x, y: -118 }); corpo.appendChild(p);
      p.appendChild(h('rect', { x: -8, y: 0, width: 16, height: 112, rx: 7, fill: pele }));
      p.appendChild(h('ellipse', { cx: 4, cy: 112, rx: 15, ry: 7, fill: COR.sandalia }));
    }
    corpo.appendChild(h('path', { d: 'M-31 -146 L31 -146 L47 -24 Q0 -15 -47 -24 Z', fill: tun }));
    corpo.appendChild(h('path', { d: 'M-47 -24 Q0 -15 47 -24', stroke: '#0002', 'stroke-width': 4, fill: 'none' }));
  }

  const sup = reg('sup', h('g'), { x: 0, y: yQ }); corpo.appendChild(sup);
  if (o.asas) {
    sup.appendChild(h('ellipse', { cx: 0, cy: -70, rx: 150, ry: 120, fill: '#fff6d0', opacity: 0.35 }));
    for (const [nome, lado] of [['ae', -1], ['ad', 1]]) {
      const a = reg(nome, h('g'), { x: lado * 14, y: -92, sx: lado }); sup.appendChild(a);
      a.appendChild(h('path', { d: 'M0 0 Q60 -80 130 -70 Q150 -60 128 -44 Q148 -30 120 -18 Q134 0 104 6 Q110 22 80 22 Q40 26 0 22 Z', fill: '#ffffff', stroke: '#e6dcc4', 'stroke-width': 3 }));
      a.appendChild(h('path', { d: 'M20 6 Q70 -10 118 -40 M24 14 Q70 6 112 -12', stroke: '#e6dcc4', 'stroke-width': 3, fill: 'none' }));
    }
  }
  if (o.veu) sup.appendChild(h('path', { d: 'M-38 -112 Q-44 -150 0 -178 Q44 -150 38 -112 L40 -70 L-40 -70 Z', fill: o.veu }));
  // tronco
  sup.appendChild(h('path', { d: 'M-33 -100 Q-36 -110 -20 -112 L20 -112 Q36 -110 33 -100 L35 22 L-35 22 Z', fill: tun }));
  if (o.manto) reg('manto', sup.appendChild(h('path', { d: 'M-34 -100 Q-30 -112 -12 -112 L35 -8 L35 22 L16 22 Z', fill: o.manto })));
  if (o.cinto) sup.appendChild(h('rect', { x: -35, y: -6, width: 70, height: 9, fill: o.cinto }));
  sup.appendChild(h('rect', { x: -8, y: -124, width: 16, height: 16, fill: pele }));

  // cabeça (gira no pescoço)
  const cabeca = reg('cab', h('g'), { x: 0, y: -116 }); sup.appendChild(cabeca);
  if (o.veu) cabeca.appendChild(h('path', { d: 'M-36 -26 Q-40 -72 0 -70 Q40 -72 36 -26 L34 4 L-34 4 Z', fill: o.veu }));
  if (o.cabeloLongo) cabeca.appendChild(h('path', { d: 'M-30 -36 Q-38 -4 -30 12 L-16 8 L-14 -20 Z M30 -36 Q38 -4 30 12 L16 8 L14 -20 Z', fill: cab }));
  cabeca.appendChild(h('circle', { cx: 0, cy: -32, r: 27, fill: pele }));
  if (!o.veu) cabeca.appendChild(h('path', { d: 'M-29 -30 Q-32 -64 0 -64 Q32 -64 29 -30 Q24 -48 4 -50 Q-20 -50 -29 -30 Z', fill: cab }));
  else cabeca.appendChild(h('path', { d: 'M-27 -40 Q-22 -62 0 -62 Q22 -62 27 -40 Q14 -54 0 -54 Q-14 -54 -27 -40 Z', fill: o.veu }));
  if (o.barba) cabeca.appendChild(h('path', { d: 'M-24 -30 Q-22 2 0 4 Q22 2 24 -30 Q16 -12 0 -13 Q-16 -12 -24 -30 Z', fill: cab }));
  if (o.olhos === 'fechados') cabeca.appendChild(h('path', { d: 'M-14 -34 Q-9 -30 -4 -34 M4 -34 Q9 -30 14 -34', stroke: COR.olho, 'stroke-width': 2.6, fill: 'none', 'stroke-linecap': 'round' }));
  else { cabeca.appendChild(h('circle', { cx: -9, cy: -34, r: 3.2, fill: COR.olho })); cabeca.appendChild(h('circle', { cx: 9, cy: -34, r: 3.2, fill: COR.olho })); }
  cabeca.appendChild(h('path', { d: o.barba ? 'M-6 -19 Q0 -15 6 -19' : 'M-7 -21 Q0 -15 7 -21', stroke: o.barba ? '#2a1a10' : COR.olho, 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }));
  cabeca.appendChild(h('circle', { cx: -16, cy: -24, r: 4, fill: '#e88a7a', opacity: 0.35 }));
  cabeca.appendChild(h('circle', { cx: 16, cy: -24, r: 4, fill: '#e88a7a', opacity: 0.35 }));

  if (o.antesDosBracos) o.antesDosBracos(sup, cabeca);
  // braços (na frente do tronco)
  const manga = o.manga || tun;
  for (const [nome, x] of [['be', -30], ['bd', 30]]) {
    const b = reg(nome, h('g'), { x, y: -102, r: o[nome] || 0 }); sup.appendChild(b);
    b.appendChild(h('rect', { x: -10, y: -6, width: 20, height: 60, rx: 10, fill: manga }));
    const a = reg(nome + '2', h('g'), { x: 0, y: 48, r: o[nome + '2'] || 0 }); b.appendChild(a);
    a.appendChild(h('rect', { x: -9, y: -4, width: 18, height: 50, rx: 9, fill: manga }));
    a.appendChild(h('circle', { cx: 0, cy: 52, r: 9.5, fill: pele }));
  }
  return raiz;
}

// Jesus: túnica clara, manto terracota, cabelo e barba castanhos; sereno e simples
export const jesus = (c, id, o = {}, pai) => pessoa(c, id, { tunica: COR.jesus, manto: COR.manto, barba: true, cabeloLongo: true, ...o }, pai);

// "vivo": respiração e passos. Os passos aparecem sozinhos quando o x da pessoa muda (poses-chave movem só o x).
export function vivo(c, id, { respira = 1, passo = 1, fase = 0, aceno = 0 } = {}) {
  const raiz = c.el[id], corpo = c.el[id + '.corpo'], pe = c.el[id + '.pe'], pd = c.el[id + '.pd'];
  let xAnt = null, andar = 0, mov = 0;
  c.amb((t, k) => {
    const x = raiz._e.x;
    if (xAnt != null) { const dx = Math.abs(x - xAnt); andar += dx; mov = mov * 0.85 + Math.min(1, dx * 0.6) * 0.15; }
    xAnt = x;
    const ph = andar / (26 * (raiz._e.s || 1));
    const sw = Math.sin(ph) * 20 * mov * passo;
    if (pe) { aplicar(pe, { r: sw }); aplicar(pd, { r: -sw }); }
    const resp = Math.sin(t * 1.4 + fase) * respira * k;
    aplicar(corpo, { y: -Math.abs(Math.sin(ph)) * 6 * mov, sy: 1 + resp * 0.008 });
  });
}

// ---------- ovelha ----------
export function ovelha(c, id, o = {}, pai = c.cam) {
  const g = c.g(id, {}, pai, { x: o.x || 0, y: o.y || 0, s: o.s || 1, sx: o.flip ? -1 : 1 });
  const l = '#3f332b';
  for (const x of [-30, -12, 14, 32]) g.appendChild(h('rect', { x: x - 5, y: -36, width: 10, height: 36, rx: 4, fill: l }));
  const corpo = c.g(id + '.corpo', {}, g);
  [[-30, -58, 24], [-8, -66, 28], [18, -62, 26], [34, -52, 20], [-16, -44, 24], [12, -44, 24]].forEach(([cx, cy, r]) => corpo.appendChild(h('circle', { cx, cy, r, fill: o.la || '#f6f1e6' })));
  const cab = c.g(id + '.cab', {}, corpo, { x: 44, y: -62 });
  cab.appendChild(h('ellipse', { cx: 14, cy: 4, rx: 14, ry: 18, fill: l, transform: 'rotate(-20)' }));
  cab.appendChild(h('ellipse', { cx: 2, cy: -10, rx: 10, ry: 5, fill: l, transform: 'rotate(-30)' }));
  cab.appendChild(h('circle', { cx: 18, cy: 0, r: 2.6, fill: '#fff' }));
  return g;
}

// ---------- tenda ----------
export function tenda(c, id, o = {}, pai = c.cam) {
  const { w = 260, alt = 190, cor = '#c99b6a', cor2 = '#a97a4c' } = o;
  const g = c.g(id, {}, pai, { x: o.x || 0, y: o.y || 0, s: o.s || 1 });
  g.appendChild(h('path', { d: `M${-w / 2} 0 L0 ${-alt} L${w / 2} 0 Z`, fill: cor }));
  g.appendChild(h('path', { d: `M0 ${-alt} L${w / 2} 0 L${w * 0.2} 0 Z`, fill: cor2 }));
  for (const f of [0.35, 0.65]) g.appendChild(h('path', { d: `M${-w / 2 * f} ${-alt * (1 - f)} L${w / 2 * f} ${-alt * (1 - f)}`, stroke: '#0000001a', 'stroke-width': 7 }));
  const porta = h('path', { d: `M${-w * 0.13} 0 L0 ${-alt * 0.58} L${w * 0.13} 0 Z`, fill: o.porta || '#4a3324' });
  g.appendChild(porta);
  g.appendChild(h('line', { x1: 0, y1: -alt, x2: 0, y2: -alt - 22, stroke: '#6b4a2e', 'stroke-width': 7, 'stroke-linecap': 'round' }));
  return g;
}

// ---------- flor (nasce de escala 0 a 1) ----------
export function flor(c, id, { x, y, cor = '#ff8fb1', s = 1, s0 = 0 }, pai = c.cam) {
  const g = c.g(id, {}, pai, { x, y, s: s0 * s });
  g._base = s;
  g.appendChild(h('path', { d: 'M0 0 Q4 -20 0 -40', stroke: '#4f8a3a', 'stroke-width': 5, fill: 'none' }));
  g.appendChild(h('ellipse', { cx: 9, cy: -18, rx: 9, ry: 4, fill: '#5e9c44', transform: 'rotate(-30 9 -18)' }));
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; g.appendChild(h('circle', { cx: Math.sin(a) * 11, cy: -48 - Math.cos(a) * 11, r: 9, fill: cor })); }
  g.appendChild(h('circle', { cx: 0, cy: -48, r: 7, fill: '#ffd85a' }));
  return g;
}

// ---------- ave (asas batem sozinhas) ----------
export function ave(c, id, o = {}, pai = c.cam) {
  const g = c.g(id, {}, pai, { x: o.x || 0, y: o.y || 0, s: o.s || 1, sx: o.flip ? -1 : 1 });
  const cor = o.cor || '#3b4a6b';
  const a1 = h('path', { d: 'M0 0 Q-20 -26 -44 -18 Q-24 -12 -6 4 Z', fill: cor });
  const a2 = h('path', { d: 'M0 0 Q20 -26 44 -18 Q24 -12 6 4 Z', fill: cor });
  peca(a1); peca(a2);
  g.appendChild(a1); g.appendChild(a2);
  g.appendChild(h('ellipse', { cx: 0, cy: 2, rx: 14, ry: 7, fill: cor }));
  g.appendChild(h('circle', { cx: 13, cy: -1, r: 6, fill: cor }));
  g.appendChild(h('path', { d: 'M18 -2 L26 1 L18 3 Z', fill: '#f2b84b' }));
  const f = o.fase || 0;
  c.amb((t, k) => { const r = Math.sin(t * 7 + f) * 30 * (0.4 + 0.6 * k); aplicar(a1, { r: -r, sy: 1 }); aplicar(a2, { r }); });
  return g;
}

// ---------- nuvem ----------
export function nuvem(c, id, o = {}, pai = c.cam) {
  const g = c.g(id, { opacity: o.o ?? 1 }, pai, { x: o.x || 0, y: o.y || 0, s: o.s || 1 });
  const cor = o.cor || '#ffffff';
  const n = h('g', { fill: cor });
  [[-70, 0, 42], [-20, -22, 56], [40, -12, 48], [86, 6, 34], [0, 12, 50], [-56, 18, 34], [56, 20, 36]].forEach(([cx, cy, r]) => n.appendChild(h('circle', { cx, cy, r })));
  g.appendChild(n);
  return g;
}

// ---------- estrelas que piscam ----------
export function estrelas(c, { n = 60, x0 = 0, x1 = 1600, y0 = 0, y1 = 500, id = 'estrelas', cor = '#fff8dc' } = {}, pai = c.cam) {
  const g = c.g(id, {}, pai);
  const rnd = c.sorteio, lista = [];
  for (let k = 0; k < n; k++) {
    const r = 1.4 + rnd() * 2.8;
    const e = h('circle', { cx: (x0 + rnd() * (x1 - x0)).toFixed(1), cy: (y0 + rnd() * (y1 - y0)).toFixed(1), r: r.toFixed(1), fill: cor });
    g.appendChild(e); lista.push([e, rnd() * 6.28, 0.6 + rnd() * 1.2]);
  }
  c.amb((t, k) => lista.forEach(([e, f, v]) => e.setAttribute('opacity', (0.55 + 0.45 * Math.sin(t * v + f) * k).toFixed(2))));
  return g;
}

// ---------- árvore (copa balança) ----------
export function arvore(c, id, o = {}, pai = c.cam) {
  const g = c.g(id, {}, pai, { x: o.x || 0, y: o.y || 0, s: o.s || 1 });
  g.appendChild(h('path', { d: 'M-14 0 L-10 -120 Q0 -130 10 -120 L14 0 Z', fill: o.tronco || '#7a5232' }));
  const copa = c.g(id + '.copa', {}, g, { x: 0, y: -120 });
  const v = o.cor || '#5e9c44', v2 = o.cor2 || '#4f8a3a';
  [[-50, -10, 52, v2], [48, -14, 50, v2], [0, -50, 64, v], [-36, -40, 44, v], [38, -44, 46, v]].forEach(([cx, cy, r, f]) => copa.appendChild(h('circle', { cx, cy, r, fill: f })));
  const fase = o.fase || 0;
  c.amb((t, k) => aplicar(copa, { r: Math.sin(t * 0.8 + fase) * 2.2 * k }));
  return g;
}

// ---------- chama (forma que "respira") ----------
export function chamaD(w, alt, t, f = 0) {
  const tx = Math.sin(t * 3.1 + f) * w * 0.35 + Math.sin(t * 5.3 + f) * w * 0.12;
  const hh = alt * (1 + Math.sin(t * 4.2 + f) * 0.08);
  return `M${-w} 0 Q${-w * 1.05} ${-hh * 0.45} ${tx.toFixed(1)} ${(-hh).toFixed(1)} Q${w * 1.05} ${-hh * 0.45} ${w} 0 Q0 ${w * 0.7} ${-w} 0 Z`;
}
export function chama(c, id, { x = 0, y = 0, w = 20, alt = 60, s = 1, fase = 0 } = {}, pai = c.cam) {
  const g = c.g(id, {}, pai, { x, y, s });
  const fora = h('path', { fill: '#f5913c' }), meio = h('path', { fill: '#ffc24a' }), dentro = h('path', { fill: '#fff2b0' });
  g.append(fora, meio, dentro);
  c.amb((t, k) => {
    const tt = t * (0.5 + 0.5 * k);
    fora.setAttribute('d', chamaD(w, alt, tt, fase)); meio.setAttribute('d', chamaD(w * 0.66, alt * 0.7, tt, fase + 1));
    dentro.setAttribute('d', chamaD(w * 0.34, alt * 0.4, tt, fase + 2));
  });
  return g;
}
