// Cena 10 — A tenda ao lado da nossa (DTN 12.1–12.2). Jesus chega ao acampamento, arma Sua tenda entre as outras; as pessoas se aproximam.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { pessoa, vivo, tenda, chama, estrelas, COR } from '../figuras.js';

export default {
  id: 'tenda', amb: 'acampamento', nota: 587,
  texto: 'Jesus veio morar perto de nós, como quem arma a sua tenda ao lado da nossa.',
  ref: ['DTN 12.1', 88],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#3b3f78'], [0.55, '#b97a8e'], [1, '#f2b27a']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 40, y0: 10, y1: 300 });
    c.add(cam, h('circle', { cx: 1240, cy: 210, r: 44, fill: '#fff4d6', opacity: 0.9 }));
    // dunas em camadas (paralaxe)
    const camada = (amp, fase) => { const g = h('g'); cam.appendChild(g); c.amb((t, k) => g.setAttribute('transform', `translate(${(Math.sin(t * 0.1 + fase) * amp * k).toFixed(2)} 0)`)); return g; };
    camada(5, 0).appendChild(h('path', { d: 'M-100 640 Q200 560 500 610 Q800 540 1100 600 Q1400 550 1700 610 L1700 800 L-100 800 Z', fill: '#c98f6e' }));
    camada(10, 1).appendChild(h('path', { d: 'M-100 700 Q300 640 700 680 Q1100 630 1700 690 L1700 1100 L-100 1100 Z', fill: '#dba878' }));
    cam.appendChild(h('path', { d: 'M-100 780 Q600 750 1700 790 L1700 1100 L-100 1100 Z', fill: '#e6bd8a' }));

    // tendas do acampamento (deixam um espaço no meio)
    tenda(c, 't1', { x: 190, y: 790, w: 330, alt: 250, cor: '#a9764e', cor2: '#8c5f3c' });
    tenda(c, 't2', { x: 460, y: 770, w: 250, alt: 190, cor: '#c7a173', cor2: '#a7845a', s: 0.9 });
    tenda(c, 't3', { x: 1150, y: 775, w: 260, alt: 200, cor: '#b88a62', cor2: '#97704c', s: 0.92 });
    tenda(c, 't4', { x: 1420, y: 795, w: 330, alt: 250, cor: '#9c6d4a', cor2: '#7f5838' });

    // a tenda de Jesus (sobe do chão), com luz quente na porta
    const luzT = gradRadial(defs, [[0, '#ffe6a0', 0.95], [0.5, '#ffc45a', 0.35], [1, '#ffc45a', 0]]);
    c.add(cam, h('ellipse', { cx: 800, cy: 790, rx: 380, ry: 150, fill: `url(#${luzT})`, opacity: 0 }), 'chaoLuz');
    const tj = tenda(c, 'tj', { x: 800, y: 792, w: 340, alt: 270, cor: '#efe3c8', cor2: '#d8c7a2', porta: '#ffcf6e' });
    c.add(tj, h('path', { d: 'M-44 0 L0 -157 L44 0 Z', fill: '#fff3c4' }), 'portaLuz');

    // pessoas do acampamento
    pessoa(c, 'velho', { x: 205, y: 925, s: 0.78, sentado: true, be: -25, bd: -25, be2: -55, bd2: -55, tunica: '#7d8b9c', cabelo: COR.grisalho, barba: true, pele: COR.pele2 });
    cam.insertBefore(h('path', { d: 'M147 930 L153 860 Q157 836 185 834 L235 834 Q255 838 253 860 L257 930 Z', fill: '#9a8468' }), c.el.velho);
    pessoa(c, 'mae', { x: 410, y: 930, s: 0.82, tunica: '#c9a46a', veu: '#6f8fae', pele: COR.pele2 });
    pessoa(c, 'filho', { x: 480, y: 950, s: 0.5, tunica: '#e07b5f', pele: COR.pele2, cabelo: COR.cabelo2 });
    pessoa(c, 'homem', { x: 1290, y: 935, s: 0.84, tunica: '#8a9a5b', manto: '#5f6e3a', barba: true, pele: COR.pele3, cabelo: COR.cabelo2 });
    pessoa(c, 'jesus', { x: 1760, y: 940, s: 0.9, tunica: COR.jesus, manto: COR.manto, barba: true, cabeloLongo: true });
    // fogueira (na frente)
    const fog = h('g', { transform: 'translate(330 990)' });
    fog.append(h('path', { d: 'M-40 6 L40 -6 M-40 -6 L40 6', stroke: '#6b4a2e', 'stroke-width': 12, 'stroke-linecap': 'round' }));
    cam.appendChild(fog);
    chama(c, 'fogo', { x: 0, y: -4, w: 22, alt: 70 }, fog);
    ['mae', 'filho', 'homem', 'jesus', 'velho'].forEach((id, k) => vivo(c, id, { fase: k * 1.3 }));

    const P = [
      [0, {
        jesus: { x: 1760 }, 'jesus.bd': { r: 0 }, 'jesus.be': { r: 0 }, 'jesus.bd2': { r: 0 }, 'jesus.be2': { r: 0 }, 'jesus.cab': { r: 0 },
        tj: { sy: 0.02, o: 0 }, portaLuz: { o: 0 }, chaoLuz: { o: 0 },
        mae: { x: 410 }, filho: { x: 480 }, homem: { x: 1290 }, 'mae.cab': { r: 0 }, 'homem.cab': { r: 0 }, 'velho.cab': { r: 0 }, 'filho.bd': { r: 0 },
      }],
      [4.2, { jesus: { x: 990 }, 'homem.cab': { r: -10 }, 'mae.cab': { r: 8 } }],
      [5.4, { 'jesus.bd': { r: -140 }, 'jesus.be': { r: 140 }, 'jesus.bd2': { r: 20 }, 'jesus.be2': { r: -20 }, 'jesus.cab': { r: -6 }, tj: { sy: 0.02, o: 0 } }],
      [6, { tj: { sy: 0.12, o: 1 } }],
      [7.6, { tj: { sy: 1 } }, 'mola'],
      [8.4, { 'jesus.bd': { r: -8 }, 'jesus.be': { r: 8 }, 'jesus.bd2': { r: 0 }, 'jesus.be2': { r: 0 }, 'jesus.cab': { r: 0 }, portaLuz: { o: 0 }, chaoLuz: { o: 0 } }],
      [9.4, { portaLuz: { o: 1 }, chaoLuz: { o: 1 }, 'jesus.bd': { r: -55 }, 'jesus.be': { r: 55 }, 'jesus.bd2': { r: -25 }, 'jesus.be2': { r: 25 }, 'velho.cab': { r: 10 } }],
      [10, { mae: { x: 410 }, filho: { x: 480 }, homem: { x: 1290 } }],
      [12.8, { mae: { x: 560 }, filho: { x: 690 }, homem: { x: 1160 }, 'mae.cab': { r: 6 }, 'homem.cab': { r: -6 }, 'filho.bd': { r: -150 } }],
      [13.6, { 'filho.bd': { r: -130 } }],
    ];
    return linha(P);
  },
};
