// Cena 4 — Os anjos se alegram em dar (DTN 10.1). Um anjo desce em curva suave até alguém cansado; a luz aquece a cena.
import { h, linha, gradLinear, gradRadial, aplicar } from '../anim.js';
import { pessoa, vivo, arvore, estrelas, COR } from '../figuras.js';

export default {
  id: 'anjos', amb: 'noite', nota: 659,
  texto: 'Os anjos gostam de dar: com paciência, trazem luz e cuidado a quem está cansado.',
  ref: ['DTN 10.1', 75],
  montar(c) {
    const { defs, cam } = c;
    const ceu = gradLinear(defs, [[0, '#1f2a52'], [1, '#5b6a9a']]);
    c.add(cam, h('rect', { x: -100, y: -100, width: 1800, height: 1200, fill: `url(#${ceu})` }));
    estrelas(c, { n: 50, y0: 10, y1: 520 });
    cam.appendChild(h('path', { d: 'M-100 720 Q300 640 700 700 Q1100 650 1700 720 L1700 1100 L-100 1100 Z', fill: '#3d5470' }));
    cam.appendChild(h('path', { d: 'M-100 820 Q500 780 1000 800 Q1400 790 1700 830 L1700 1100 L-100 1100 Z', fill: '#4d6a62' }));
    arvore(c, 'arvore', { x: 420, y: 830, s: 1.5, cor: '#3f6a58', cor2: '#34584a' });

    // luz quente (aparece com o anjo)
    const lq = gradRadial(defs, [[0, '#ffe3a0', 0.85], [0.5, '#ffc070', 0.3], [1, '#ffc070', 0]]);
    c.add(cam, h('ellipse', { cx: 820, cy: 760, rx: 640, ry: 420, fill: `url(#${lq})` }), 'calor', {});

    // pessoa cansada, sentada numa pedra
    const pedra = cam.appendChild(h('path', { d: 'M570 945 L576 870 Q580 846 610 844 L670 844 Q694 848 692 870 L698 945 Z', fill: '#6c7384' }));
    pessoa(c, 'cansado', { x: 635, y: 940, s: 0.95, sentado: true, tunica: '#8c7a99', cabelo: COR.cabelo2, pele: COR.pele2, be: -20, bd: -20, be2: -70, bd2: -70 });
    vivo(c, 'cansado', { respira: 1.4 });

    // anjo (asas batem devagar)
    pessoa(c, 'anjo', { x: 1420, y: -220, s: 0.95, asas: true, tunica: '#ffffff', cinto: '#f2c14e', cabelo: COR.loiro, cabeloLongo: true });
    const ae = c.el['anjo.ae'], ad = c.el['anjo.ad'];
    c.amb((t, k) => { const r = Math.sin(t * 2.2) * 10 * (0.3 + 0.7 * k); aplicar(ae, { r: -r }); aplicar(ad, { r }); });
    vivo(c, 'anjo', { passo: 0 });
    cam.insertBefore(c.el.anjo, pedra);   // o anjo fica atrás da pessoa (as asas não cobrem o rosto dela)
    // brilhinhos ao redor do anjo
    const bri = [...Array(10)].map((_, k) => { const b = h('circle', { r: 4, fill: '#fff6cf', opacity: 0 }); cam.appendChild(b); return [b, k]; });
    c.amb((t, k, tl) => {
      const a = c.el.anjo._e;
      bri.forEach(([b, i]) => {
        const u = (t * 0.25 + i / 10) % 1, ang = i * 2.4 + t * 0.4;
        b.setAttribute('cx', (a.x + Math.cos(ang) * (90 + i * 6)).toFixed(1));
        b.setAttribute('cy', (a.y - 150 - u * 160).toFixed(1));
        b.setAttribute('opacity', tl == null ? 0 : (Math.sin(u * Math.PI) * 0.8 * k).toFixed(2));
      });
    });

    const P = [
      [0, { anjo: { x: 1420, y: -220 }, calor: { o: 0 }, 'cansado.sup': { r: 14 }, 'cansado.cab': { r: 24 }, 'anjo.be': { r: 0 }, 'anjo.be2': { r: 0 }, 'anjo.cab': { r: 0 }, 'anjo.sup': { r: 0 } }],
      [2.6, { anjo: { x: 1300, y: 260 } }, 'curva'],
      [4.8, { anjo: { x: 1010, y: 560 }, calor: { o: 0.3 } }, 'curva'],
      [6.6, { anjo: { x: 835, y: 940 }, 'anjo.sup': { r: 0 }, 'anjo.be': { r: 0 }, 'anjo.be2': { r: 0 } }, 'curva'],
      [7.6, { 'anjo.be': { r: 74 }, 'anjo.be2': { r: -4 }, 'anjo.cab': { r: -8 }, 'anjo.sup': { r: -6 } }],
      [8.8, { calor: { o: 1 }, 'cansado.sup': { r: 14 }, 'cansado.cab': { r: 24 } }],
      [10.6, { 'cansado.sup': { r: 0 }, 'cansado.cab': { r: -6 }, 'cansado.bd': { r: -20 }, 'cansado.bd2': { r: -70 } }],
      [12.4, { 'cansado.bd': { r: -70 }, 'cansado.bd2': { r: -40 }, 'cansado.cab': { r: -10 } }],
    ];
    return linha(P);
  },
};
