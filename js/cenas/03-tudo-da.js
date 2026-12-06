// Cena 3 — Tudo vive para dar (DTN 9.4). Ciclo da água em laço: o mar dá vapor, a nuvem dá chuva, o rio volta ao mar; a abelha visita a flor.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { arvore, flor, nuvem } from '../figuras.js';

export default {
  id: 'tudo-da', amb: 'chuva', nota: 698, laco: true,
  texto: 'O sol, o mar, a chuva, a árvore e a flor recebem para dar. Tudo vive para ajudar.',
  ref: ['DTN 9.4', 72],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#86c3e6'], [1, '#d8eef7']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));

    // sol com raios que giram
    const sol = h('g', { transform: 'translate(330 170)' });
    const raios = h('g');
    for (let k = 0; k < 12; k++) raios.appendChild(h('path', { d: 'M-10 -80 L0 -125 L10 -80 Z', fill: '#ffd24a', transform: `rotate(${k * 30})` }));
    sol.append(raios, h('circle', { r: 64, fill: '#ffd85a' }), h('circle', { r: 50, fill: '#fff0a8' }));
    cam.appendChild(sol);
    c.amb((t, k) => raios.setAttribute('transform', `rotate(${(t * 8 * k).toFixed(1)}) scale(${(1 + Math.sin(t * 1.3) * 0.04 * k).toFixed(3)})`));

    // montanha à direita, terra no meio, mar à esquerda
    cam.appendChild(h('path', { d: 'M960 760 L1250 330 L1330 390 L1420 300 L1720 760 Z', fill: '#8a9bb0' }));
    cam.appendChild(h('path', { d: 'M1195 412 L1250 330 L1290 362 L1270 390 L1240 372 Z M1385 352 L1420 300 L1470 375 L1440 365 Z', fill: '#ffffff' }));
    cam.appendChild(h('path', { d: 'M520 700 Q800 640 1100 690 Q1400 650 1700 700 L1700 1100 L520 1100 Z', fill: '#8cc56d' }));
    cam.appendChild(h('path', { d: 'M-100 680 L560 680 Q600 780 560 1100 L-100 1100 Z', fill: '#3f86b8' }));
    cam.appendChild(h('path', { d: 'M560 680 Q620 780 580 1100 L640 1100 Q680 790 600 680 Z', fill: '#e8cf98' }));
    const ondas = [0, 1, 2].map(() => { const p = h('path', { fill: 'none', stroke: '#a8d6f0', 'stroke-width': 6, 'stroke-linecap': 'round' }); cam.appendChild(p); return p; });
    c.amb((t, k) => ondas.forEach((p, i) => {
      const y0 = 740 + i * 90; let d = `M-60 ${y0}`;
      for (let x = -60; x <= 520; x += 30) d += ` L${x} ${(y0 + Math.sin(x / 60 + t * 1.2 + i) * 7 * (0.4 + 0.6 * k)).toFixed(1)}`;
      p.setAttribute('d', d);
    }));

    // rio: desce da montanha e volta ao mar (água correndo = tracejado que anda)
    const rioD = 'M1240 700 Q1180 760 1060 770 Q900 780 860 850 Q820 930 640 950 L560 950';
    cam.appendChild(h('path', { d: rioD, fill: 'none', stroke: '#3f86b8', 'stroke-width': 34, 'stroke-linecap': 'round' }));
    const corre = c.add(cam, h('path', { d: rioD, fill: 'none', stroke: '#bfe3f5', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-dasharray': '26 40' }), 'rioBrilho');
    c.amb((t, k) => corre.setAttribute('stroke-dashoffset', (-t * 60 * (0.3 + 0.7 * k)).toFixed(1)));

    arvore(c, 'arvore', { x: 1000, y: 730, s: 1.1 });
    flor(c, 'flor', { x: 760, y: 760, cor: '#ff8fb1', s: 2, s0: 1 });
    flor(c, 'flor2', { x: 700, y: 800, cor: '#ffd85a', s: 1.5, s0: 1 });
    flor(c, 'flor3', { x: 1160, y: 860, cor: '#c99bff', s: 1.6, s0: 1 });

    // abelha que visita a flor
    const abelha = h('g');
    abelha.append(
      h('ellipse', { cx: 0, cy: -12, rx: 9, ry: 12, fill: '#ffffff', opacity: 0.8, class: 'asa' }),
      h('ellipse', { cx: 0, cy: 0, rx: 16, ry: 11, fill: '#ffcf3a' }),
      h('path', { d: 'M-4 -10 L-4 10 M5 -9 L5 9', stroke: '#3a2a20', 'stroke-width': 4 }),
      h('circle', { cx: 15, cy: -2, r: 6, fill: '#3a2a20' }),
    );
    cam.appendChild(abelha);
    const asa = abelha.firstChild;
    c.amb((t, k) => {
      const a = t * 0.9, x = 760 + Math.sin(a) * 120, y = 640 + Math.sin(a * 2) * 40;
      abelha.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${Math.cos(a) >= 0 ? 1.7 : -1.7} 1.7)`);
      asa.setAttribute('ry', (8 + Math.abs(Math.sin(t * 30)) * 6 * k).toFixed(1));
    });

    // vapor sobe do mar
    const vap = gradRadial(defs, [[0, '#ffffff', 0.9], [1, '#ffffff', 0]]);
    const vapores = [0, 1, 2, 3, 4].map((k) => c.add(cam, h('ellipse', { rx: 56, ry: 34, fill: `url(#${vap})` }), 'vapor' + k, { x: 150 + k * 80, y: 690 }));

    // nuvem que se forma, viaja até a montanha e chove
    const chuva = c.g('chuva', {}, cam, { x: 1250, y: 300 });
    for (let k = 0; k < 16; k++) chuva.appendChild(h('line', { x1: -150 + k * 20, y1: 0, x2: -158 + k * 20, y2: 34, stroke: '#4f94c6', 'stroke-width': 6, 'stroke-linecap': 'round' }));
    c.amb((t) => [...chuva.children].forEach((l, i) => l.setAttribute('transform', `translate(0 ${(((t * 260 + i * 53) % 300)).toFixed(1)})`)));
    nuvem(c, 'nuvem', { x: 330, y: 330, s: 0.4, o: 0, cor: '#f4f7fb' });

    const P = [];
    // vapor: cada gotinha sobe e some, em sequência
    vapores.forEach((_, k) => {
      const id = 'vapor' + k, t0 = k * 0.35;
      P.push([0, { [id]: { y: 690, o: 0, s: 0.6 } }]);
      P.push([t0 + 0.2, { [id]: { y: 690, o: 0, s: 0.6 } }]);
      P.push([t0 + 1, { [id]: { o: 0.9 } }]);
      P.push([t0 + 3, { [id]: { y: 360, o: 0, s: 1.4 } }]);
    });
    P.push([0, { nuvem: { x: 330, y: 330, s: 0.4, o: 0 }, chuva: { o: 0 }, rioBrilho: { o: 0.5 }, arvore: { s: 1.1 } }]);
    P.push([2.2, { nuvem: { s: 0.7, o: 0.7 } }]);
    P.push([4, { nuvem: { x: 520, y: 300, s: 1, o: 1 } }]);
    P.push([6.6, { nuvem: { x: 1240, y: 270, s: 1.25 }, chuva: { o: 0 } }]);
    P.push([7.2, { chuva: { o: 1 } }]);
    P.push([9.6, { chuva: { o: 1 }, nuvem: { s: 1.05, o: 1 }, rioBrilho: { o: 1 }, arvore: { s: 1.16 } }]);
    P.push([10.4, { chuva: { o: 0 }, nuvem: { x: 1300, y: 250, s: 0.5, o: 0 } }]);
    P.push([11.8, { nuvem: { x: 330, y: 330, s: 0.4, o: 0 }, rioBrilho: { o: 0.5 }, arvore: { s: 1.1 } }]);
    P.push([12, {}]);
    return linha(P);
  },
};
