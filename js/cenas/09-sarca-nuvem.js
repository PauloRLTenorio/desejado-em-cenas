// Cena 9 — A sarça e a nuvem (DTN 11.5). Arbusto que arde sem se queimar; Moisés se inclina. Sobre as tendas, coluna de nuvem de dia, de fogo à noite.
import { h, linha, gradLinear, gradRadial, aplicar } from '../anim.js';
import { pessoa, vivo, tenda, chamaD, estrelas, COR } from '../figuras.js';

export default {
  id: 'sarca-nuvem', amb: 'deserto', nota: 494,
  texto: 'Deus já Se mostrava de um jeito humilde: num arbusto que ardia sem queimar, e numa nuvem que guiava o povo.',
  ref: ['DTN 11.5', 85],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#8cc4e4'], [1, '#f3e3c0']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 60, y0: 0, y1: 420 });
    // montanha (Horebe) à esquerda e deserto
    cam.appendChild(h('path', { d: 'M-100 760 L120 380 L230 470 L360 300 L700 760 Z', fill: '#a8826a' }));
    cam.appendChild(h('path', { d: 'M560 700 Q900 640 1200 690 Q1450 650 1700 700 L1700 1100 L560 1100 Z', fill: '#d7b07e' }));
    cam.appendChild(h('path', { d: 'M-100 760 Q400 720 900 780 Q1300 760 1700 800 L1700 1100 L-100 1100 Z', fill: '#e2bd88' }));

    // acampamento com a coluna por cima
    [[1020, 800, 0.62], [1170, 790, 0.56], [1320, 805, 0.64], [1460, 795, 0.55]].forEach(([x, y, s], k) => tenda(c, 'tt' + k, { x, y, s, cor: ['#b88a62', '#c7a173', '#a9764e', '#9c6d4a'][k] }));
    const coluna = c.g('coluna', {}, cam, { x: 1240, y: 0 });
    const ng = gradLinear(defs, [[0, '#ffffff', 0.25], [0.3, '#ffffff', 0.95], [1, '#ffffff', 0.8]]);
    const nuv = c.add(coluna, h('g'), 'colNuvem', {});
    nuv.appendChild(h('path', { d: 'M-70 120 Q-90 400 -60 690 L60 690 Q90 400 70 120 Z', fill: `url(#${ng})` }));
    [[0, 120, 90], [-40, 220, 60], [40, 320, 64], [-30, 440, 58], [30, 560, 62], [0, 660, 70]].forEach(([x, y, r]) => nuv.appendChild(h('circle', { cx: x, cy: y, r, fill: '#ffffff', opacity: 0.85 })));
    const fogoG = gradLinear(defs, [[0, '#ffd27a', 0.2], [0.3, '#ffb84a', 0.95], [1, '#ff8a3a', 0.9]]);
    const fogo = c.add(coluna, h('g'), 'colFogo', {});
    const fc = gradRadial(defs, [[0, '#ffcf6e', 0.7], [1, '#ffcf6e', 0]]);
    fogo.appendChild(h('ellipse', { cx: 0, cy: 640, rx: 380, ry: 160, fill: `url(#${fc})` }));
    const colFogoPath = h('path', { fill: `url(#${fogoG})` }), colMiolo = h('path', { fill: '#fff0a8', opacity: 0.75 });
    fogo.append(colFogoPath, colMiolo);
    // coluna de fogo: bordas que ondulam devagar
    const borda = (w, t, k, f) => {
      const xl = (y) => (-w + Math.sin(y / 60 + t * 2.2 + f) * 12 * k).toFixed(1);
      const xr = (y) => (w + Math.sin(y / 55 + t * 2.6 + f) * 12 * k).toFixed(1);
      let d = `M${xl(690)} 690`;
      for (let y = 633; y >= 120; y -= 57) d += ` L${xl(y)} ${y}`;
      d += ` Q0 ${(40 + Math.sin(t * 3) * 12 * k).toFixed(1)} ${xr(120)} 120`;
      for (let y = 177; y <= 690; y += 57) d += ` L${xr(y)} ${y}`;
      return d + ' Z';
    };
    c.amb((t, k) => {
      colFogoPath.setAttribute('d', borda(66, t, k, 0));
      colMiolo.setAttribute('d', borda(26, t, k, 2));
      aplicar(nuv, { x: Math.sin(t * 0.5) * 6 * k });
    });

    // a sarça: arbusto verde com fogo que não o consome
    const sarca = h('g', { transform: 'translate(560 860)' });
    [[-50, -40, 46], [0, -70, 56], [52, -40, 46], [-20, -20, 40], [26, -18, 40]].forEach(([x, y, r]) => sarca.appendChild(h('circle', { cx: x, cy: y, r, fill: '#4f8a3a' })));
    cam.appendChild(sarca);
    const brasa = gradRadial(defs, [[0, '#ffe08a', 0.8], [1, '#ffe08a', 0]]);
    c.add(cam, h('circle', { cx: 560, cy: 780, r: 230, fill: `url(#${brasa})` }), 'sarcaLuz', {});
    const fogoSarca = c.g('fogoSarca', {}, cam, { x: 560, y: 830, s: 0.3 });
    const chamas = [[-50, 0, 26, 110, 0], [0, -30, 34, 150, 1], [50, 0, 26, 110, 2], [-22, 10, 20, 80, 3], [26, 10, 20, 80, 4]].map(([x, y, w, a, f]) => {
      const g = h('g', { transform: `translate(${x} ${y})` }), p1 = h('path', { fill: '#ff9a3c', opacity: 0.9 }), p2 = h('path', { fill: '#ffd25a' }), p3 = h('path', { fill: '#fff3b8' });
      g.append(p1, p2, p3); fogoSarca.appendChild(g); return [p1, p2, p3, w, a, f];
    });
    c.amb((t, k) => chamas.forEach(([p1, p2, p3, w, a, f]) => {
      const tt = t * (0.5 + 0.5 * k);
      p1.setAttribute('d', chamaD(w, a, tt, f)); p2.setAttribute('d', chamaD(w * 0.65, a * 0.7, tt, f + 1)); p3.setAttribute('d', chamaD(w * 0.3, a * 0.4, tt, f + 2));
    }));
    // folhinhas por cima do fogo (o arbusto continua verde)
    const folhas = h('g', { transform: 'translate(560 860)' });
    [[-40, -60], [10, -100], [44, -64], [-10, -40]].forEach(([x, y]) => folhas.appendChild(h('ellipse', { cx: x, cy: y, rx: 14, ry: 8, fill: '#6aa84f', transform: `rotate(-30 ${x} ${y})` })));
    cam.appendChild(folhas);

    // Moisés, de cajado
    pessoa(c, 'moises', { x: 330, y: 920, s: 0.92, tunica: '#9a8a6a', manto: '#6a5a8a', barba: true, cabelo: COR.grisalho, pele: COR.pele2, bd: -25, bd2: -20 });
    c.el['moises.bd2'].appendChild(h('rect', { x: -5, y: -60, width: 10, height: 230, rx: 5, fill: '#7a5232', transform: 'translate(0 52) rotate(45)' }));
    vivo(c, 'moises');

    // noite por cima (a coluna de fogo e a sarça ficam acima do véu)
    const veu = c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: '#141c3c', style: 'mix-blend-mode:multiply' }), 'noite', {});
    cam.append(c.el.sarcaLuz, c.el.fogoSarca, folhas, coluna, c.el.estrelas);
    void veu;

    const P = [
      [0, { fogoSarca: { s: 0.3 }, sarcaLuz: { o: 0.2 }, 'moises.sup': { r: 0 }, 'moises.cab': { r: 0 }, moises: { x: 330 }, noite: { o: 0 }, estrelas: { o: 0 }, colNuvem: { o: 0 }, colFogo: { o: 0 } }],
      [2, { fogoSarca: { s: 1 }, sarcaLuz: { o: 1 } }, 'mola'],
      [3.4, { moises: { x: 400 }, 'moises.sup': { r: 0 } }],
      [4.8, { 'moises.sup': { r: 22 }, 'moises.cab': { r: 12 } }],
      [6.2, { colNuvem: { o: 1 }, noite: { o: 0 } }],
      [8.4, { noite: { o: 0.55 }, estrelas: { o: 0.3 }, colFogo: { o: 0 }, colNuvem: { o: 1 } }],
      [10.4, { noite: { o: 0.85 }, estrelas: { o: 1 }, colFogo: { o: 1 }, colNuvem: { o: 0 } }],
      [12.4, { 'moises.sup': { r: 22 } }],
      [13.6, { 'moises.sup': { r: 10 }, 'moises.cab': { r: 0 } }],
    ];
    return linha(P);
  },
};
