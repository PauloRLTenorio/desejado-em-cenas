// Cena 5 — A glória de Deus é dar (DTN 10.2). A vida desce do Pai (luz), passa por Jesus, chega à Terra e volta em louvor: um laço de luz.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { pessoa, jesus, vivo, flor, estrelas, COR } from '../figuras.js';

export default {
  id: 'gloria-dar', amb: 'louvor', nota: 784, laco: true,
  texto: 'Olhando para Jesus, vemos que Deus gosta de dar. A vida vem do Pai e volta a Ele em louvor.',
  ref: ['DTN 10.2', 76],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#1c2350'], [0.6, '#4a3f7a'], [1, '#8a6a9a']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 60, y0: 0, y1: 700 });

    // o Pai: só luz (sem figura)
    const pg = gradRadial(defs, [[0, '#ffffff', 1], [0.25, '#fff3c0', 0.9], [0.6, '#ffd66e', 0.3], [1, '#ffd66e', 0]]);
    const pai = c.g('pai', {}, cam, { x: 800, y: 150 });
    const raios = h('g');
    for (let k = 0; k < 12; k++) raios.appendChild(h('path', { d: 'M-16 0 L0 -260 L16 0 Z', fill: '#fff2b8', opacity: 0.3, transform: `rotate(${k * 30})` }));
    pai.append(raios, h('circle', { r: 200, fill: `url(#${pg})` }));
    c.amb((t, k) => raios.setAttribute('transform', `rotate(${(t * 5 * k).toFixed(1)})`));

    // a Terra embaixo
    const tg = gradRadial(defs, [[0, '#ffe6a0', 0.8], [1, '#ffe6a0', 0]]);
    cam.appendChild(h('path', { d: 'M-100 880 Q800 760 1700 880 L1700 1100 L-100 1100 Z', fill: '#5e9c55' }));
    c.add(cam, h('ellipse', { cx: 800, cy: 880, rx: 760, ry: 160, fill: `url(#${tg})` }), 'terraLuz', {});
    const cores = ['#ff8fb1', '#ffd85a', '#ffffff', '#c99bff', '#ff9e5e'];
    const fl = [[260, 905], [420, 880], [560, 900], [1040, 900], [1180, 880], [1340, 905], [690, 960], [910, 960]].map(([x, y], k) => (flor(c, 'f' + k, { x, y, cor: cores[k % 5], s: 1.3, s0: 0.3 }), 'f' + k));
    const gente = [['g1', 330, '#c9a46a', '#6f8fae'], ['g2', 470, '#e07b5f', null], ['g3', 1130, '#8a9a5b', null], ['g4', 1270, '#c58d6b', '#8f6f9e']];
    gente.forEach(([id, x, tun, veu], k) => { pessoa(c, id, { x, y: 900, s: 0.42, tunica: tun, veu, pele: k % 2 ? COR.pele2 : COR.pele, barba: k === 2 }); vivo(c, id, { fase: k }); });

    // Jesus no meio, de bracos abertos, com luz
    const jl = gradRadial(defs, [[0, '#fff6cf', 0.9], [1, '#fff6cf', 0]]);
    c.add(cam, h('circle', { cx: 800, cy: 640, r: 230, fill: `url(#${jl})` }), 'jesusLuz', {});
    jesus(c, 'jesus', { x: 800, y: 860, s: 0.95, bd: -55, be: 55, bd2: -20, be2: 20 });
    vivo(c, 'jesus');

    // o laço de luz: desce pelo meio, chega à Terra e sobe pelos lados (louvor)
    const caminhos = ['M800 220 C800 340 800 450 800 560 C800 720 640 840 430 850 C220 860 150 620 290 450 C410 300 640 230 800 220',
      'M800 220 C800 340 800 450 800 560 C800 720 960 840 1170 850 C1380 860 1450 620 1310 450 C1190 300 960 230 800 220'];
    const trilha = c.g('trilha', {}, cam);
    const pathEls = caminhos.map((d) => trilha.appendChild(h('path', { d, fill: 'none', stroke: '#ffe08a', 'stroke-width': 5, 'stroke-dasharray': '2 14', 'stroke-linecap': 'round' })));
    const lens = [0, 0];   // medido no 1º quadro (o SVG já está na página)
    const N = 16, parts = [];
    pathEls.forEach((p, j) => { for (let i = 0; i < N; i++) { const e = h('circle', { r: 12, fill: '#ffd66e', stroke: '#fff8', 'stroke-width': 4 }); cam.appendChild(e); parts.push([e, j, i / N]); } });
    c.amb((t, k, tl) => parts.forEach(([e, j, f]) => {
      if (!lens[j]) lens[j] = pathEls[j].getTotalLength();
      const u = (t * 0.07 + f) % 1, pt = pathEls[j].getPointAtLength(u * lens[j]);
      e.setAttribute('cx', pt.x.toFixed(1)); e.setAttribute('cy', pt.y.toFixed(1));
      const sobe = u > 0.5;
      e.setAttribute('fill', sobe ? '#ffd0e4' : '#ffe08a');
      e.setAttribute('r', sobe ? 9 : 12);
      e.setAttribute('opacity', tl == null ? 0.35 : 0.95);
    }));

    const bracos = (r) => Object.fromEntries(gente.flatMap(([id]) => [[id + '.bd', { r: -r }], [id + '.be', { r }]]));
    const flores = (s) => Object.fromEntries(fl.map((id) => [id, { s: s * 1.3 }]));
    const P = [
      [0, { pai: { s: 1 }, jesusLuz: { o: 0.25 }, terraLuz: { o: 0 }, trilha: { o: 0.2 }, ...bracos(0), ...flores(0.3) }],
      [2, { pai: { s: 1.15 }, trilha: { o: 0.5 } }],
      [4, { pai: { s: 1 }, jesusLuz: { o: 1 } }],
      [6, { terraLuz: { o: 0.9 }, ...flores(1), ...bracos(0) }],
      [8, { ...bracos(150), jesusLuz: { o: 0.7 } }],
      [9.6, { ...bracos(150), trilha: { o: 0.5 } }],
      [11.2, { ...bracos(0), jesusLuz: { o: 0.25 }, terraLuz: { o: 0 }, trilha: { o: 0.2 }, ...flores(0.3) }],
      [12, {}],
    ];
    return linha(P);
  },
};
