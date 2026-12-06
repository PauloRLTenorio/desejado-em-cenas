// Cena 1 — Deus conosco (DTN 9.1). Uma luz suave desce sobre a Terra ainda escura; aparece o nome Emanuel.
import { h, linha, gradLinear, gradRadial, desfoque } from '../anim.js';
import { estrelas } from '../figuras.js';

export default {
  id: 'emanuel', amb: 'estrelas', nota: 587,
  texto: 'Jesus tem um nome lindo: Emanuel, que quer dizer “Deus conosco”.',
  ref: ['DTN 9.1', 69],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#0f1530'], [1, '#26305c']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 110, y0: 0, y1: 760 });
    const fb = desfoque(defs, 10);

    // estrela de onde a luz vem
    const eg = gradRadial(defs, [[0, '#ffffff', 1], [0.3, '#fff2bf', 0.8], [1, '#ffd66e', 0]]);
    const estrela = c.g('estrela', {}, cam, { x: 800, y: 90, s: 0.35 });
    estrela.append(h('circle', { r: 110, fill: `url(#${eg})` }), h('path', { d: 'M0 -60 L10 -10 L60 0 L10 10 L0 60 L-10 10 L-60 0 L-10 -10 Z', fill: '#fffbe6' }));
    c.amb((t, k) => estrela.lastChild.setAttribute('transform', `rotate(${(t * 6 * k).toFixed(1)})`));

    // feixe de luz (cresce para baixo a partir da estrela)
    const fx = gradLinear(defs, [[0, '#fff6cf', 0.85], [1, '#ffe08a', 0.15]]);
    const feixe = c.g('feixe', {}, cam, { x: 800, y: 90, sy: 0 });
    feixe.appendChild(h('path', { d: 'M-26 0 L26 0 L210 720 L-210 720 Z', fill: `url(#${fx})`, filter: `url(#${fb})` }));

    // a Terra (só o alto do globo aparece)
    const terra = c.g('terra', {}, cam, { x: 800, y: 1290 });
    terra.appendChild(h('circle', { r: 520, fill: '#2f6fa3' }));
    const cont = h('g', { fill: '#5f9e57' });
    cont.append(
      h('path', { d: 'M-380 -300 Q-300 -420 -160 -400 Q-120 -330 -200 -280 Q-260 -230 -330 -250 Z' }),
      h('path', { d: 'M-60 -470 Q60 -520 160 -470 Q210 -400 120 -360 Q40 -330 -20 -380 Q-80 -420 -60 -470 Z' }),
      h('path', { d: 'M240 -330 Q340 -360 410 -280 Q380 -200 300 -220 Q230 -250 240 -330 Z' }),
    );
    terra.appendChild(cont);
    c.add(terra, h('circle', { r: 520, fill: '#0b1026' }), 'sombraTerra', {}).setAttribute('opacity', 0.72);
    const lt = gradRadial(defs, [[0, '#fff3c0', 0.95], [0.5, '#ffd66e', 0.4], [1, '#ffd66e', 0]]);
    c.add(terra, h('ellipse', { cx: 0, cy: -500, rx: 300, ry: 140, fill: `url(#${lt})` }), 'luzTerra', { s: 0 });
    c.add(cam, h('circle', { cx: 800, cy: 1290, r: 540, fill: 'none', stroke: '#9fd0ff', 'stroke-width': 14, opacity: 0.25 }));

    // pontinhos de luz descendo pelo feixe (só depois do toque)
    const pts = [...Array(14)].map((_, k) => { const p = h('circle', { r: 4 + (k % 3), fill: '#fff6cf', opacity: 0 }); cam.appendChild(p); return [p, k / 14, (k % 5) - 2]; });
    c.amb((t, k, tl) => pts.forEach(([p, f, lado]) => {
      if (tl == null || tl < 3.4) { p.setAttribute('opacity', 0); return; }
      const u = (t * 0.18 + f) % 1, y = 110 + u * 680, x = 800 + lado * 40 * u + Math.sin(t + f * 9) * 10;
      p.setAttribute('cx', x.toFixed(1)); p.setAttribute('cy', y.toFixed(1)); p.setAttribute('opacity', (Math.sin(u * Math.PI) * 0.9).toFixed(2));
    }));

    // o nome, em letras de luz
    const nome = c.g('nome', {}, cam, { x: 800, y: 360, s: 0.9 });
    const txt = (y, tam, cor, extra = {}) => h('text', { x: 0, y, 'text-anchor': 'middle', 'font-family': 'Georgia, "Times New Roman", serif', 'font-size': tam, fill: cor, ...extra });
    nome.append(txt(0, 150, '#ffe08a', { filter: `url(#${fb})`, opacity: 0.8 }, 'Emanuel'), txt(0, 150, '#fffbe8', {}, 'Emanuel'));
    nome.children[0].textContent = 'Emanuel'; nome.children[1].textContent = 'Emanuel';
    const sub = c.g('sub', {}, cam, { x: 800, y: 440 });
    sub.appendChild(txt(0, 58, '#fff3c4', { 'font-style': 'italic' })); sub.firstChild.textContent = 'Deus conosco';

    const P = [
      [0, { estrela: { s: 0.35 }, feixe: { sy: 0, o: 0 }, sombraTerra: { o: 0.72 }, luzTerra: { s: 0 }, nome: { o: 0, s: 0.85 }, sub: { o: 0 } }],
      [1.6, { estrela: { s: 1 }, feixe: { sy: 0, o: 0 } }],
      [2.2, { feixe: { o: 1 } }],
      [4.6, { feixe: { sy: 1 }, sombraTerra: { o: 0.72 }, luzTerra: { s: 0 } }],
      [6.4, { sombraTerra: { o: 0.12 }, luzTerra: { s: 1 }, estrela: { s: 0.8 } }],
      [7, { nome: { o: 0, s: 0.85 } }],
      [8.6, { nome: { o: 1, s: 1 }, sub: { o: 0 } }],
      [10, { sub: { o: 1 }, feixe: { o: 1 } }],
      [12, { feixe: { o: 0.6 }, estrela: { s: 0.7 } }],
    ];
    return linha(P);
  },
};
