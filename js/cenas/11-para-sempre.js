// Cena 11 — Deus conosco, para sempre (DTN 13.1, 13.4, 14.3). Eu Sou: Pastor, Pão, Caminho. Uma ponte de luz liga o Céu à Terra; a Terra floresce. Emanuel.
import { h, linha, gradLinear, gradRadial, desfoque } from '../anim.js';
import { jesus, vivo, ovelha, flor, ave } from '../figuras.js';

export default {
  id: 'para-sempre', amb: 'amanhecer', nota: 784,
  texto: 'Jesus é o Bom Pastor, o Pão da vida e o Caminho. Ele ligou o Céu à Terra, para sempre: Emanuel!',
  ref: ['DTN 13.1', 94],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#9fd0ee'], [0.7, '#ffe6c0'], [1, '#ffd2a0']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    const fb = desfoque(defs, 9);

    // a cidade de luz, lá em cima, sobre nuvens
    const cid = c.g('cidade', {}, cam, { x: 1260, y: 230 });
    const cg = gradRadial(defs, [[0, '#ffffff', 1], [0.5, '#fff3c8', 0.7], [1, '#fff3c8', 0]]);
    cid.appendChild(h('circle', { r: 260, fill: `url(#${cg})` }));
    cid.appendChild(h('path', { d: 'M-170 40 L-170 -40 L-140 -70 L-110 -40 L-110 -10 L-60 -10 L-60 -90 L-30 -120 L0 -90 L30 -120 L60 -90 L60 -10 L110 -10 L110 -40 L140 -70 L170 -40 L170 40 Z', fill: '#fff6dc', stroke: '#f2c96a', 'stroke-width': 5 }));
    cid.appendChild(h('path', { d: 'M-24 40 L-24 -40 Q0 -70 24 -40 L24 40 Z', fill: '#ffd76a' }));
    [[-150, 50, 60], [-60, 60, 70], [40, 58, 72], [140, 52, 60]].forEach(([x, y, r]) => cid.appendChild(h('circle', { cx: x, cy: y, r, fill: '#ffffff' })));

    // morros e campo
    cam.appendChild(h('path', { d: 'M-100 660 Q300 560 700 620 Q1100 570 1700 640 L1700 1100 L-100 1100 Z', fill: '#9cc98a' }));
    cam.appendChild(h('path', { d: 'M-100 760 Q500 700 1000 730 Q1400 720 1700 760 L1700 1100 L-100 1100 Z', fill: '#86c06a' }));
    // o caminho até o horizonte, que se acende
    const camD = 'M900 1100 Q760 960 900 880 Q1060 800 960 730 Q900 680 1040 630';
    cam.appendChild(h('path', { d: camD, fill: 'none', stroke: '#e8d2a2', 'stroke-width': 70, 'stroke-linecap': 'round' }));
    c.add(cam, h('path', { d: camD, fill: 'none', stroke: '#ffe27a', 'stroke-width': 26, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '100 100' }), 'caminhoLuz', {});
    // ponte de luz entre a cidade e a Terra
    const ponteD = 'M1260 280 Q1240 470 1040 630';
    c.add(cam, h('path', { d: ponteD, fill: 'none', stroke: '#fff0b0', 'stroke-width': 46, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '100 100', filter: `url(#${fb})` }), 'ponteBrilho', {});
    c.add(cam, h('path', { d: ponteD, fill: 'none', stroke: '#ffffff', 'stroke-width': 14, 'stroke-linecap': 'round', pathLength: 100, 'stroke-dasharray': '100 100' }), 'ponte', {});

    // "Eu Sou": cajado (Pastor), pão, caminho
    const icone = (id, x, desenho) => { const g = c.g(id, {}, cam, { x, y: 170, s: 0 }); g.append(h('circle', { r: 70, fill: '#fffaf0', stroke: '#f2c14e', 'stroke-width': 6 }), ...desenho); return g; };
    icone('eu1', 330, [h('path', { d: 'M8 46 L8 -20 Q8 -46 -14 -46 Q-34 -46 -34 -26', fill: 'none', stroke: '#8a5a32', 'stroke-width': 10, 'stroke-linecap': 'round' })]);
    icone('eu2', 520, [h('ellipse', { cx: 0, cy: 8, rx: 44, ry: 28, fill: '#d99a4e' }), h('path', { d: 'M-24 -4 L-16 8 M-4 -8 L4 6 M16 -4 L24 8', stroke: '#a8682c', 'stroke-width': 5, 'stroke-linecap': 'round' })]);
    icone('eu3', 710, [h('path', { d: 'M-10 50 Q-40 20 0 0 Q36 -18 6 -46', fill: 'none', stroke: '#e0b060', 'stroke-width': 16, 'stroke-linecap': 'round' })]);

    // flores que nascem
    const cores = ['#ff8fb1', '#ffd85a', '#ffffff', '#c99bff', '#ff9e5e', '#7ab8ff'];
    const fl = [[200, 880], [320, 960], [440, 850], [700, 990], [760, 820], [1120, 900], [1240, 980], [1330, 860], [1440, 940], [1060, 1010], [240, 1010], [600, 800]];
    fl.forEach(([x, y], k) => flor(c, 'f' + k, { x, y, cor: cores[k % 6], s: 1.1 + (y - 800) / 300, s0: 0.15 }));

    // Jesus, o Bom Pastor, com a ovelhinha no colo
    jesus(c, 'jesus', {
      x: 560, y: 930, s: 1.05, bd: 18, bd2: 100, be: -18, be2: -100,
      antesDosBracos: (sup) => ovelha(c, 'cordeiro', { x: -38, y: -14, s: 0.74 }, sup),
    });
    vivo(c, 'jesus');
    [[0, 260, 1], [1, 320, 0.8]].forEach(([k, y, s]) => ave(c, 'ave' + k, { x: -120, y, s, fase: k * 2, cor: '#4a5a7a' }));

    // o nome
    const nome = c.g('nome', {}, cam, { x: 520, y: 400, s: 0.9 });
    const t1 = h('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Georgia, "Times New Roman", serif', 'font-size': 120, fill: '#ffd76a', filter: `url(#${fb})` });
    const t2 = h('text', { x: 0, y: 0, 'text-anchor': 'middle', 'font-family': 'Georgia, "Times New Roman", serif', 'font-size': 120, fill: '#fffaf0', stroke: '#e0a840', 'stroke-width': 2 });
    t1.textContent = t2.textContent = 'Emanuel';
    nome.append(t1, t2);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: '#3a3a6a', style: 'mix-blend-mode:multiply' }), 'veu', {});
    cam.append(c.el.cidade);

    const F = (s) => Object.fromEntries(fl.map((_, k) => ['f' + k, { s: s * (1.1 + (fl[k][1] - 800) / 300) }]));
    const P = [
      [0, { veu: { o: 0.4 }, eu1: { s: 0 }, eu2: { s: 0 }, eu3: { s: 0 }, caminhoLuz: { 'stroke-dashoffset': 100 }, ponte: { 'stroke-dashoffset': 100, o: 0 }, ponteBrilho: { 'stroke-dashoffset': 100, o: 0 }, cidade: { o: 0.5 }, nome: { o: 0, s: 0.9 }, ...F(0.15), ave0: { x: -120 }, ave1: { x: -120 } }],
      [1.2, { eu1: { s: 0 } }],
      [2, { veu: { o: 0.15 }, eu1: { s: 1 }, eu2: { s: 0 } }, 'mola'],
      [3.4, { eu2: { s: 1 }, eu3: { s: 0 } }, 'mola'],
      [4.8, { eu3: { s: 1 } }, 'mola'],
      [5.2, { caminhoLuz: { 'stroke-dashoffset': 100 } }],
      [7, { caminhoLuz: { 'stroke-dashoffset': 0 }, ponte: { o: 0, 'stroke-dashoffset': 100 }, ponteBrilho: { o: 0, 'stroke-dashoffset': 100 } }],
      [7.3, { ponte: { o: 1 }, ponteBrilho: { o: 1 } }],
      [9, { ponte: { 'stroke-dashoffset': 0 }, ponteBrilho: { 'stroke-dashoffset': 0 }, cidade: { o: 1 }, veu: { o: 0 }, ...F(0.15), ave0: { x: -120, y: 260 }, ave1: { x: -120, y: 320 } }],
      [11, { ...F(1) }, 'mola'],
      [11.4, { nome: { o: 0, s: 0.9 } }],
      [13, { nome: { o: 1, s: 1 }, eu1: { s: 0.85 }, eu2: { s: 0.85 }, eu3: { s: 0.85 } }],
      [14, { ave0: { x: 1750, y: 200 }, ave1: { x: 1750, y: 250 } }, 'lin'],
    ];
    return linha(P);
  },
};
