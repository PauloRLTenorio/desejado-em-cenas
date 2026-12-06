// Cena 7 — "Eis aqui venho" (DTN 11.1–11.3). Jesus entrega o cetro e a coroa junto ao trono (só luz, sem figura) e desce em luz para a Terra.
import { h, linha, gradLinear, gradRadial, aplicar } from '../anim.js';
import { pessoa, jesus, vivo, nuvem, COR } from '../figuras.js';

export default {
  id: 'eis-aqui-venho', amb: 'ceu', nota: 698,
  texto: 'Jesus podia ficar no trono do Céu. Mas disse: “Eis aqui venho”, e desceu para nos trazer luz e vida.',
  ref: ['DTN 11.3', 83],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#fbe7b8'], [1, '#f3d6a0']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));

    // o trono: degraus e assento de luz, com brilho por cima
    const tb = gradRadial(defs, [[0, '#ffffff', 1], [0.35, '#fff6d0', 0.85], [1, '#fff6d0', 0]]);
    c.add(cam, h('circle', { cx: 1000, cy: 380, r: 380, fill: `url(#${tb})` }), 'tronoBrilho', {});
    const trono = h('g', { transform: 'translate(1000 640)' });
    trono.append(
      h('rect', { x: -170, y: 60, width: 340, height: 40, rx: 8, fill: '#e8c46a' }),
      h('rect', { x: -130, y: 20, width: 260, height: 44, rx: 8, fill: '#f0d07a' }),
      h('path', { d: 'M-90 20 L-90 -150 Q0 -230 90 -150 L90 20 Z', fill: '#fff3c8', stroke: '#e8c46a', 'stroke-width': 10 }),
      h('rect', { x: -100, y: -30, width: 200, height: 50, rx: 10, fill: '#f6dc8a' }),
    );
    cam.appendChild(trono);
    // coroa e cetro que ficam no trono (aparecem quando Jesus os entrega)
    const coroaD = 'M-34 0 L-34 -30 L-18 -14 L0 -36 L18 -14 L34 -30 L34 0 Z';
    c.add(cam, h('path', { d: coroaD, fill: '#f2b53a', stroke: '#c98a1c', 'stroke-width': 3 }), 'coroaTrono', { x: 960, y: 608 });
    const ct = c.g('cetroTrono', {}, cam, { x: 1050, y: 610, r: -20 });
    ct.append(h('rect', { x: -5, y: -120, width: 10, height: 120, rx: 5, fill: '#c98a1c' }), h('circle', { cx: 0, cy: -126, r: 14, fill: '#f2b53a' }));

    // chão de nuvens, com uma abertura onde se vê a Terra lá embaixo
    cam.appendChild(h('ellipse', { cx: 1330, cy: 905, rx: 250, ry: 125, fill: '#1d2a55' }));
    const tl = gradRadial(defs, [[0, '#fff3c0', 0.9], [1, '#fff3c0', 0]]);
    c.add(cam, h('circle', { cx: 1330, cy: 925, r: 150, fill: `url(#${tl})` }), 'terraLuz', {});
    const terra = h('g', { transform: 'translate(1330 925)' });
    terra.append(h('circle', { r: 62, fill: '#2f6fa3' }), h('path', { d: 'M-40 -30 Q-10 -50 10 -30 Q0 -10 -30 -8 Z M10 10 Q40 0 50 20 Q30 40 14 30 Z', fill: '#5f9e57' }));
    cam.appendChild(terra);
    [[-60, 930, 2.2], [260, 900, 2], [600, 940, 2.1], [930, 920, 2.2], [1660, 930, 2]].forEach(([x, y, s], k) => nuvem(c, 'chao' + k, { x, y, s, cor: '#ffffff' }));

    // feixe de luz até a Terra
    const fx = gradLinear(defs, [[0, '#ffffff', 0.9], [1, '#fff3c0', 0.2]]);
    c.add(cam, h('path', { d: 'M1290 520 L1370 520 L1360 930 L1300 930 Z', fill: `url(#${fx})` }), 'feixe', {});

    // anjos que adoram, à esquerda
    [['a1', 190, 0.62], ['a2', 360, 0.58]].forEach(([id, x, s], k) => {
      pessoa(c, id, { x, y: 860, s, asas: true, tunica: '#ffffff', cinto: '#f2c14e', cabelo: COR.loiro, olhos: 'fechados', be: 150, bd: -150, be2: -30, bd2: 30 });
      vivo(c, id, { fase: k * 2 });
      const ae = c.el[id + '.ae'], ad = c.el[id + '.ad'];
      c.amb((t, kk) => { const r = Math.sin(t * 1.8 + k) * 8 * kk; aplicar(ae, { r: -r }); aplicar(ad, { r }); });
    });

    // Jesus com manto real, coroa e cetro
    jesus(c, 'jesus', {
      x: 640, y: 870, s: 1, manto: '#6b4a9a', bd: -20, bd2: -50,
      antesDosBracos: (sup, cab) => c.add(cab, h('path', { d: coroaD, fill: '#f2b53a', stroke: '#c98a1c', 'stroke-width': 3 }), 'coroa', { y: -58, s: 0.95 }),
    });
    const cetro = c.g('cetro', {}, c.el['jesus.bd2'], { x: 0, y: 52, r: 70 });
    cetro.append(h('rect', { x: -5, y: -120, width: 10, height: 150, rx: 5, fill: '#c98a1c' }), h('circle', { cx: 0, cy: -126, r: 14, fill: '#f2b53a' }));
    vivo(c, 'jesus');
    c.add(cam, h('circle', { r: 10, fill: '#ffffff' }), 'luzDesce', { x: 1330, y: 600 });

    const P = [
      [0, {
        jesus: { x: 640, y: 870, s: 1, o: 1 }, 'jesus.bd': { r: -20 }, 'jesus.bd2': { r: -50 }, 'jesus.cab': { r: 0 }, cetro: { o: 1, r: 70 }, coroa: { o: 1 },
        cetroTrono: { o: 0 }, coroaTrono: { o: 0 }, 'jesus.manto': { fill: '#6b4a9a' }, feixe: { o: 0 }, terraLuz: { o: 0 }, luzDesce: { o: 0, y: 600, s: 1 }, tronoBrilho: { s: 1 },
      }],
      [2, { jesus: { x: 760 }, 'jesus.bd': { r: -20 }, 'jesus.bd2': { r: -50 }, cetro: { r: 70 } }],
      [3.2, { 'jesus.bd': { r: -95 }, 'jesus.bd2': { r: -20 }, cetro: { o: 1, r: 115 }, 'jesus.cab': { r: 6 }, cetroTrono: { o: 0 } }],
      [4, { cetro: { o: 0 }, cetroTrono: { o: 1 }, tronoBrilho: { s: 1.15 } }],
      [4.8, { coroa: { o: 1 }, coroaTrono: { o: 0 }, 'jesus.bd': { r: -95 } }],
      [5.6, { coroa: { o: 0 }, coroaTrono: { o: 1 }, 'jesus.bd': { r: 0 }, 'jesus.bd2': { r: 0 }, tronoBrilho: { s: 1 } }],
      [6.6, { 'jesus.manto': { fill: COR.manto }, 'jesus.cab': { r: 0 }, jesus: { x: 760 } }],
      [8.6, { jesus: { x: 1200, y: 870, s: 1, o: 1 }, feixe: { o: 0 } }],
      [9.4, { feixe: { o: 1 }, luzDesce: { o: 0, y: 600 } }],
      [10.6, { jesus: { x: 1330, y: 880, s: 0.35, o: 0 }, luzDesce: { o: 1, y: 640 } }],
      [12, { luzDesce: { y: 925, s: 0.6 }, terraLuz: { o: 0 } }, 'entra'],
      [13, { terraLuz: { o: 1 }, luzDesce: { o: 0.3 }, feixe: { o: 0.6 } }],
    ];
    return linha(P);
  },
};
