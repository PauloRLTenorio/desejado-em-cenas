// Cena 8 — A glória velada (DTN 11.4). Uma luz grande demais para olhar se recolhe numa lamparina pequena, que desce até as pessoas.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { pessoa, vivo, estrelas, chama, COR } from '../figuras.js';

export default {
  id: 'gloria-velada', amb: 'noiteMansa', nota: 523,
  texto: 'A glória de Jesus era forte demais para olharmos. Por isso Ele a cobriu, e veio de um jeito simples.',
  ref: ['DTN 11.4', 84],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#121a36'], [1, '#2d3a6a']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 55, y0: 10, y1: 560 });
    // morros e casinhas, na escuridão
    cam.appendChild(h('path', { d: 'M-100 700 Q250 610 520 660 Q820 600 1100 650 Q1380 600 1700 670 L1700 1100 L-100 1100 Z', fill: '#22305a' }));
    const casas = h('g', { fill: '#1a2446' });
    [[230, 700, 110, 70], [330, 690, 80, 90], [1250, 690, 120, 76], [1370, 700, 80, 60]].forEach(([x, y, w, a]) => {
      casas.appendChild(h('rect', { x, y: y - a, width: w, height: a }));
      casas.appendChild(h('rect', { x: x + w * 0.4, y: y - a * 0.55, width: w * 0.2, height: a * 0.3, fill: '#e9b45a', opacity: 0.55 }));
    });
    cam.appendChild(casas);
    cam.appendChild(h('path', { d: 'M-100 800 Q400 750 800 770 Q1200 750 1700 800 L1700 1100 L-100 1100 Z', fill: '#2c3a62' }));
    const chao = gradRadial(defs, [[0, '#ffcf7a', 0.75], [0.5, '#ffb04a', 0.25], [1, '#ffb04a', 0]]);
    c.add(cam, h('ellipse', { cx: 800, cy: 800, rx: 520, ry: 170, fill: `url(#${chao})`, opacity: 0 }), 'chaoLuz');
    // pedra onde a lamparina pousa
    cam.appendChild(h('path', { d: 'M700 820 Q700 770 760 762 L850 762 Q905 770 900 820 Z', fill: '#4a4f6e' }));

    // a glória: núcleo, brilho e raios que giram devagar
    const gl = gradRadial(defs, [[0, '#ffffff', 1], [0.25, '#fff3c0', 0.9], [0.6, '#ffd66e', 0.35], [1, '#ffd66e', 0]]);
    const gloria = c.g('gloria', {}, cam, { x: 800, y: 330 });
    const raios = c.g('raios', {}, gloria);
    const gira = h('g'); raios.appendChild(gira);
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 360;
      gira.appendChild(h('path', { d: 'M-34 0 L0 -900 L34 0 Z', fill: '#fff2b8', opacity: k % 2 ? 0.22 : 0.36, transform: `rotate(${a})` }));
    }
    c.amb((t, k) => gira.setAttribute('transform', `rotate(${(t * 4 * k).toFixed(2)})`));
    c.add(gloria, h('circle', { r: 420, fill: `url(#${gl})` }), 'gloriaBrilho', { s: 1 });
    c.add(gloria, h('circle', { r: 120, fill: '#fffdf2' }), 'gloriaNucleo', { s: 1 });

    // lamparina de barro (a chama fica na ponta do bico = ponto (0,0) do grupo)
    const lg = gradRadial(defs, [[0, '#fff0b0', 0.9], [0.4, '#ffc45a', 0.35], [1, '#ffc45a', 0]]);
    const lamp = c.g('lamp', {}, cam, { x: 800, y: 330, s: 0.3 });
    lamp.setAttribute('opacity', 0);
    lamp.appendChild(h('circle', { r: 230, fill: `url(#${lg})` }));
    const barro = h('g', { transform: 'translate(-96 52)' });
    barro.append(
      h('path', { d: 'M-70 -8 Q-96 -14 -92 -34 Q-86 -48 -66 -40', fill: 'none', stroke: '#9a5f38', 'stroke-width': 10, 'stroke-linecap': 'round' }),
      h('path', { d: 'M-66 0 Q-74 -34 -30 -42 L40 -42 Q70 -40 92 -54 L102 -48 Q88 -18 60 -4 Q20 10 -40 8 Q-62 6 -66 0 Z', fill: '#b9774a' }),
      h('ellipse', { cx: 0, cy: -42, rx: 30, ry: 7, fill: '#6e4228' }),
      h('path', { d: 'M-60 -10 Q0 4 70 -14', stroke: '#9a5f38', 'stroke-width': 4, fill: 'none' }),
    );
    lamp.appendChild(barro);
    chama(c, 'chamaLamp', { x: 0, y: 0, w: 11, alt: 42 }, lamp);

    // pessoas, de longe
    pessoa(c, 'p1', { x: 480, y: 915, s: 0.8, tunica: '#7f9bb8', manto: '#5c6f8f', barba: true, cabelo: COR.cabelo2, bd: 165, bd2: -90 });
    pessoa(c, 'p2', { x: 1120, y: 920, s: 0.78, tunica: '#c58d6b', veu: '#8f6f9e', pele: COR.pele2, be: -165, be2: 90 });
    pessoa(c, 'p3', { x: 1225, y: 935, s: 0.52, tunica: '#d6b86a', pele: COR.pele2, be: -165, be2: 90 });
    ['p1', 'p2', 'p3'].forEach((id, k) => vivo(c, id, { fase: k }));

    // clarão: no começo a luz é tanta que embranquece tudo
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: '#fff6d8', opacity: 0.4 }), 'clarao');

    const P = [
      [0, {
        gloria: { s: 1 }, raios: { s: 1, o: 1 }, gloriaNucleo: { s: 1 }, gloriaBrilho: { s: 1, o: 1 }, clarao: { o: 0.4 },
        lamp: { x: 800, y: 330, s: 0.3, o: 0 }, chaoLuz: { o: 0 },
        'p1.cab': { r: 14 }, 'p2.cab': { r: -14 }, 'p3.cab': { r: -14 }, 'p1.sup': { r: 6 }, 'p2.sup': { r: -6 },
      }],
      [1.6, { raios: { s: 0.75, o: 0.8 }, gloriaBrilho: { s: 0.8 }, clarao: { o: 0.28 } }],
      [3.6, { raios: { s: 0.25, o: 0.3 }, gloriaBrilho: { s: 0.4 }, gloriaNucleo: { s: 0.45 }, clarao: { o: 0.08 }, lamp: { s: 0.2, o: 0 } }],
      [5, { raios: { s: 0.02, o: 0 }, gloriaBrilho: { s: 0.12, o: 0.6 }, gloriaNucleo: { s: 0.06 }, clarao: { o: 0 }, lamp: { s: 0.62, o: 1 } }],
      [5.6, { gloriaBrilho: { o: 0 }, gloriaNucleo: { s: 0 } }],
      [7.2, { lamp: { x: 860, y: 560, s: 0.66 } }, 'curva'],
      [9, { lamp: { x: 862, y: 726, s: 0.66 }, chaoLuz: { o: 0.2 } }, 'curva'],
      [9.6, {
        chaoLuz: { o: 1 }, 'p1.cab': { r: 0 }, 'p2.cab': { r: 0 }, 'p3.cab': { r: 0 }, 'p1.sup': { r: 0 }, 'p2.sup': { r: 0 },
        'p1.bd': { r: 165 }, 'p1.bd2': { r: -90 }, 'p2.be': { r: -165 }, 'p2.be2': { r: 90 }, 'p3.be': { r: -165 }, 'p3.be2': { r: 90 },
        p1: { x: 480 }, p2: { x: 1120 }, p3: { x: 1225 },
      }],
      [11, { 'p1.bd': { r: -10 }, 'p1.bd2': { r: 0 }, 'p2.be': { r: 10 }, 'p2.be2': { r: 0 }, 'p3.be': { r: 10 }, 'p3.be2': { r: 0 } }],
      [13.5, {
        p1: { x: 610 }, p2: { x: 1010 }, p3: { x: 1095 },
        'p1.bd': { r: -40 }, 'p1.bd2': { r: -20 }, 'p2.be': { r: 36 }, 'p2.be2': { r: 16 }, 'p1.cab': { r: 6 }, 'p2.cab': { r: -6 }, 'p3.cab': { r: -8 },
      }],
    ];
    return linha(P);
  },
};
