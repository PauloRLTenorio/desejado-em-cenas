// Cena 2 — Tudo foi feito por Ele (DTN 9.3). Um dia inteiro em laço: noite, amanhecer, dia, pôr do sol, noite.
import { h, linha, gradLinear, gradRadial } from '../anim.js';
import { flor, ave, arvore, estrelas } from '../figuras.js';

export default {
  id: 'criacao', amb: 'mar', nota: 660, laco: true,
  texto: 'Foi Jesus quem fez o céu, o mar e as flores. Em tudo Ele escreveu o amor do Pai.',
  ref: ['DTN 9.3', 71],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#7fbde4'], [0.7, '#cfe9f5']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    const hz = gradLinear(defs, [[0, '#ffb27a', 0], [1, '#ffb27a', 0.9]]);
    c.add(cam, h('rect', { x: -100, y: 260, width: 1800, height: 360, fill: `url(#${hz})`, opacity: 0 }), 'horizonte');

    // sol (atrás dos morros; o "véu" da noite o tinge de laranja ao nascer e ao se pôr)
    const brilho = gradRadial(defs, [[0, '#fff6c8', 0.9], [0.4, '#ffe08a', 0.45], [1, '#ffe08a', 0]]);
    const sol = c.g('sol', {}, cam, { x: 430, y: 900 });
    sol.append(h('circle', { r: 190, fill: `url(#${brilho})` }), h('circle', { r: 62, fill: '#ffe27a' }), h('circle', { r: 50, fill: '#fff1b0' }));

    // camadas com paralaxe suave
    const camada = (id, amp, fase) => { const g = c.g(id, {}, cam); c.amb((t, k) => g.setAttribute('transform', `translate(${(Math.sin(t * 0.12 + fase) * amp * k).toFixed(2)} 0)`)); return g; };
    const longe = camada('cam-longe', 6, 0), meio = camada('cam-meio', 12, 1), perto = camada('cam-perto', 20, 2);
    longe.appendChild(h('path', { d: 'M-100 600 Q120 470 330 540 Q520 470 720 560 Q930 450 1150 530 Q1380 470 1700 560 L1700 760 L-100 760 Z', fill: '#9cc4b0' }));
    meio.appendChild(h('path', { d: 'M-100 680 Q200 560 480 640 Q760 590 980 690 L980 900 L-100 900 Z', fill: '#79b268' }));

    // mar à direita, com ondas que ondulam
    meio.appendChild(h('path', { d: 'M900 700 Q1100 640 1700 652 L1700 1100 L900 1100 Z', fill: '#3f86b8' }));
    const ondas = [0, 1, 2, 3].map((k) => { const p = h('path', { fill: 'none', stroke: k % 2 ? '#bfe3f5' : '#7fc0e3', 'stroke-width': 7, 'stroke-linecap': 'round', opacity: 0.85 }); meio.appendChild(p); return p; });
    c.amb((t, k) => ondas.forEach((p, i) => {
      const y0 = 700 + i * 55, x0 = 1010 - i * 40;
      let d = `M${x0} ${y0}`;
      for (let x = x0; x <= 1660; x += 40) d += ` L${x} ${(y0 + Math.sin(x / 70 + t * (1.1 + i * 0.2) + i) * (6 + i * 2) * (0.4 + 0.6 * k)).toFixed(1)}`;
      p.setAttribute('d', d);
    }));
    perto.appendChild(h('path', { d: 'M-100 800 Q300 720 640 770 Q900 800 1080 900 Q1180 960 1300 1100 L-100 1100 Z', fill: '#e8cf98' }));
    perto.appendChild(h('path', { d: 'M-100 815 Q300 740 620 790 Q860 820 1020 920 Q1100 980 1180 1100 L-100 1100 Z', fill: '#8cc56d' }));
    arvore(c, 'arvore', { x: 300, y: 800, s: 1.15 }, perto);

    // flores (botão à noite, abertas de dia)
    const cores = ['#ff8fb1', '#ffd85a', '#ffffff', '#c99bff', '#ff9e5e', '#7ab8ff'];
    const pos = [[200, 900], [430, 860], [520, 940], [610, 875], [700, 960], [790, 905], [880, 985], [355, 965], [260, 990], [960, 1000], [470, 1000]];
    const flores = pos.map(([x, y], k) => flor(c, 'f' + k, { x, y, cor: cores[k % cores.length], s: 1.75 - (1000 - y) / 400, s0: 0.25 }, perto));

    // aves cruzam de dia
    const aves = [[0, 330, 1], [1, 380, 0.8], [2, 300, 0.7]].map(([k, y, s]) => ave(c, 'ave' + k, { x: -150, y, s, cor: '#34405e', fase: k * 1.7 }, cam));

    // estrelas e véu da noite por cima de tudo (as estrelas ficam só no céu)
    const veu = c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: '#1b2550', style: 'mix-blend-mode:multiply', opacity: 0.85 }), 'veu');
    estrelas(c, { n: 70, y0: 10, y1: 440 });

    const P = [];
    // 1 noite · 2 amanhecer · 3 manhã · 4 meio-dia · 5 tarde · 6 pôr do sol · 7 noite (= 1)
    [[0, 430, 900], [2, 500, 570], [4, 630, 330], [6.5, 800, 190], [9, 980, 330], [11, 1110, 540], [12.6, 1190, 820], [14, 430, 900]]
      .forEach(([t, x, y]) => P.push([t, { sol: { x, y } }, 'curva']));
    P.push([0, { veu: { fill: '#1b2550', o: 0.85 }, estrelas: { o: 1 }, horizonte: { o: 0 } }]);
    P.push([2, { veu: { fill: '#e2805e', o: 0.5 }, estrelas: { o: 0.25 }, horizonte: { o: 1 } }]);
    P.push([4, { veu: { fill: '#ffd8a8', o: 0.12 }, estrelas: { o: 0 }, horizonte: { o: 0.2 } }]);
    P.push([6.5, { veu: { fill: '#ffffff', o: 0 }, horizonte: { o: 0 } }]);
    P.push([9, { veu: { fill: '#ffd8a8', o: 0.1 } }]);
    P.push([11, { veu: { fill: '#e2805e', o: 0.5 }, estrelas: { o: 0.2 }, horizonte: { o: 1 } }]);
    P.push([12.6, { veu: { fill: '#1b2550', o: 0.85 }, estrelas: { o: 1 }, horizonte: { o: 0 } }]);
    // flores abrem uma a uma de manhã e fecham à noitinha
    flores.forEach((f, k) => {
      const b = f._base;
      P.push([2.2 + k * 0.18, { ['f' + k]: { s: 0.25 * b } }]);
      P.push([3.3 + k * 0.18, { ['f' + k]: { s: b } }, 'mola']);
      P.push([10.8, { ['f' + k]: { s: b } }]);
      P.push([12.4, { ['f' + k]: { s: 0.25 * b } }]);
    });
    // aves: entram de manhã pela esquerda e saem pela direita
    aves.forEach((a, k) => {
      const id = 'ave' + k, y = a._e.y;
      P.push([0, { [id]: { x: -150, o: 0 } }]);
      P.push([4.2 + k * 0.4, { [id]: { x: -150, y, o: 0 } }]);
      P.push([4.3 + k * 0.4, { [id]: { o: 1 } }]);
      P.push([7.5 + k * 0.4, { [id]: { x: 800 - k * 60, y: y - 50 } }, 'lin']);
      P.push([10.8 + k * 0.4, { [id]: { x: 1760, y: y + 10, o: 1 } }, 'lin']);
      P.push([10.9 + k * 0.4, { [id]: { o: 0 } }]);
      P.push([13.9, { [id]: { x: 1760 } }]);
      P.push([14, { [id]: { x: -150 } }]);
    });
    return linha(P);
  },
};
