// Cena 6 — A Terra escureceu (DTN 10.3–10.4). Nuvens cobrem as estrelas (só noite e nuvens); no fim, o "Sol da Justiça" começa a nascer.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { nuvem, estrelas } from '../figuras.js';

export default {
  id: 'escureceu', amb: 'noite', nota: 440,
  texto: 'Muitos passaram a pensar errado sobre Deus, e o mundo ficou escuro. Só o amor podia trazer a luz de volta.',
  ref: ['DTN 10.3–10.4', 77],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#1a2350'], [1, '#41548a']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    const aurora = gradLinear(defs, [[0, '#ffb070', 0], [0.6, '#ffb070', 0.55], [1, '#ffe0a0', 0.95]]);
    c.add(cam, h('rect', { x: -100, y: 300, width: 1800, height: 500, fill: `url(#${aurora})` }), 'aurora', {});
    estrelas(c, { n: 90, y0: 0, y1: 560 });
    c.add(cam, h('circle', { cx: 1250, cy: 170, r: 46, fill: '#fff4d6' }), 'lua', {});

    // o Sol da Justiça (nasce atrás dos morros)
    const sg = gradRadial(defs, [[0, '#fff8d8', 1], [0.3, '#ffe08a', 0.85], [1, '#ffb050', 0]]);
    const sol = c.g('sol', {}, cam, { x: 800, y: 1080 });
    const raios = h('g');
    for (let k = 0; k < 18; k++) raios.appendChild(h('path', { d: 'M-14 -110 L0 -420 L14 -110 Z', fill: '#ffe9a8', opacity: 0.45, transform: `rotate(${k * 20})` }));
    sol.append(raios, h('circle', { r: 260, fill: `url(#${sg})` }), h('circle', { r: 96, fill: '#fff1b0' }));
    c.amb((t, k) => raios.setAttribute('transform', `rotate(${(t * 3 * k).toFixed(1)})`));

    // morros e uma aldeia com janelas acesas
    cam.appendChild(h('path', { d: 'M-100 720 Q260 620 560 690 Q800 640 1040 690 Q1340 610 1700 700 L1700 1100 L-100 1100 Z', fill: '#2b3a5e' }));
    const casas = h('g');
    [[300, 800, 120, 80], [430, 790, 90, 100], [1080, 800, 130, 84], [1220, 806, 96, 70]].forEach(([x, y, w, a]) => {
      casas.appendChild(h('rect', { x, y: y - a, width: w, height: a, fill: '#22304f' }));
      casas.appendChild(h('rect', { x: x + w * 0.38, y: y - a * 0.6, width: w * 0.24, height: a * 0.32, fill: '#ffcf6e', class: 'janela' }));
    });
    c.add(cam, casas, 'casas', {});
    const janelas = [...casas.querySelectorAll('.janela')];
    janelas.forEach((j, k) => c.reg('jan' + k, j));
    cam.appendChild(h('path', { d: 'M-100 840 Q500 790 1000 815 Q1400 800 1700 850 L1700 1100 L-100 1100 Z', fill: '#34466c' }));

    // nuvens que chegam dos dois lados
    const nv = [['n1', -260, 200, 1.6], ['n2', -200, 420, 1.3], ['n3', 1860, 260, 1.7], ['n4', 1800, 470, 1.2], ['n5', -300, 560, 1.1]];
    nv.forEach(([id, x, y, s]) => nuvem(c, id, { x, y, s, cor: '#55618a', o: 0.95 }));
    const alvoNuvem = { n1: [420, 180], n2: [600, 380], n3: [1150, 240], n4: [1000, 430], n5: [800, 560] };
    const abre = { n1: [-200, 140], n2: [-120, 360], n3: [1820, 200], n4: [1760, 420], n5: [-340, 640] };
    // véu escuro
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: '#0c1228' }), 'escuro', {});

    const N = (pos, extra = {}) => Object.fromEntries(Object.entries(pos).map(([id, [x, y]]) => [id, { x, y, ...extra }]));
    const J = (o) => Object.fromEntries(janelas.map((_, k) => ['jan' + k, { o }]));
    const P = [
      [0, { ...N(Object.fromEntries(nv.map(([id, x, y]) => [id, [x, y]]))), estrelas: { o: 1 }, lua: { o: 1 }, escuro: { o: 0 }, aurora: { o: 0 }, sol: { y: 1080 }, ...J(1) }],
      [2.6, { estrelas: { o: 0.7 } }],
      [5, { ...N(alvoNuvem), estrelas: { o: 0.1 }, lua: { o: 0.2 }, escuro: { o: 0.45 }, ...J(0.35) }],
      [7, { escuro: { o: 0.5 }, aurora: { o: 0 }, sol: { y: 1080 } }],
      [8.2, { aurora: { o: 0.5 }, ...N(alvoNuvem) }],
      [10.4, { ...N(abre), sol: { y: 690 }, escuro: { o: 0.12 }, aurora: { o: 1 }, ...J(1) }],
      [12.6, { sol: { y: 600 }, escuro: { o: 0 }, lua: { o: 0 }, estrelas: { o: 0.2 } }],
    ];
    return linha(P);
  },
};
