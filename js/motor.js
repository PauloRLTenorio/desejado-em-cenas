// Desejado em Cenas — motor: cada cena é um SVG montado por código + uma linha do tempo de poses-chave.
// Antes do toque: pose 1 com movimento ambiente leve. Toque: a linha do tempo toca (8–14 s).
// Cenas com laco:true repetem sem emenda; as outras param na última pose (novo toque repete, com um esmaecer suave).
import { h, W, H, peca, aplicar, sorteio } from './anim.js';
import { ligar, desligar, estaLigado, ambiente, sino, nivel } from './som.js?v=3';
import CENAS from './cenas/index.js?v=3';

const LIVRO = 'https://m.egwwritings.org/pt/book/1813.2#';
const $ = (s) => document.querySelector(s);
const palco = $('#palco'), texto = $('#texto'), ref = $('#ref'), pontos = $('#pontos');
let atual = -1, cenaEl = null, vozOn = false;
const calmoInicial = localStorage.getItem('dec-calmo') ?? (matchMedia('(prefers-reduced-motion: reduce)').matches ? '1' : '0');
document.body.classList.toggle('calmo', calmoInicial === '1');
const calmo = () => document.body.classList.contains('calmo');

function el(tag, cls) { const e = document.createElement(tag); if (cls) e.className = cls; return e; }

// Para conferir: DEC.congelar(tl, t) fixa o instante da linha do tempo (tl) e do ambiente (t); DEC.congelar() solta.
let congelado = null;

function criarCena(i) {
  const d = CENAS[i];
  const cena = el('div', 'cena');
  const svg = h('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid slice', class: 'tela', 'aria-hidden': 'true' });
  const defs = h('defs'); svg.appendChild(defs);
  const cam = h('g'); svg.appendChild(cam); peca(cam);
  const c = {
    svg, defs, cam, el: {}, ambs: [], sorteio: sorteio(i * 97 + 5), W, H,
    // grupo com nome (alvo das poses-chave); estado = {x, y, r, s, sx, sy}
    g(id, at = {}, pai = cam, estado) { const e = h('g', at); pai.appendChild(e); peca(e, estado || {}); if (id) c.el[id] = e; return e; },
    // qualquer elemento: põe no pai e, se tiver nome, registra
    add(pai, e, id, estado) { pai.appendChild(e); if (estado) peca(e, estado); if (id) c.el[id] = e; return e; },
    reg(id, e, estado) { if (estado) peca(e, estado); c.el[id] = e; return e; },
    amb(fn) { c.ambs.push(fn); },
  };
  const linha = d.montar(c);
  cena.appendChild(svg);

  // relógio da cena
  let raf = 0, ult = performance.now(), t = 0, tl = 0, tocando = false, fim = false, vivo = true, primeira = true;
  const aplicarLinha = (tt) => {
    const v = linha.valores(tt);
    for (const a in v) { const e = c.el[a]; if (e) aplicar(e, v[a]); else if (!c['_av' + a]) { c['_av' + a] = 1; console.warn('alvo sem peça:', a); } }
  };
  const quadro = (agora) => {
    if (!vivo) return;
    const dt = Math.min(0.1, (agora - ult) / 1000); ult = agora;
    const k = calmo() ? 0.3 : 1, vel = calmo() ? 0.65 : 1;
    t += dt * (calmo() ? 0.5 : 1);
    if (tocando && !fim) { tl += dt * vel; if (tl >= linha.dur) { if (d.laco) tl %= linha.dur; else { tl = linha.dur; fim = true; } } }
    let T = t, TL = tl, toc = tocando;
    if (congelado) { T = congelado.t ?? congelado.tl ?? 0; TL = congelado.tl; toc = true; }
    if (toc || primeira) { aplicarLinha(TL); primeira = false; }
    c.ambs.forEach((f) => f(T, k, toc ? TL : null));
    raf = requestAnimationFrame(quadro);
  };
  raf = requestAnimationFrame(quadro);

  cena._limpar = () => { vivo = false; cancelAnimationFrame(raf); };
  cena._tocar = () => {
    if (!tocando) {
      tocando = true; tl = 0; dica.remove(); sino(d.nota || 660);
      return;
    }
    if (fim) {        // repetir: esmaece, volta à 1ª pose, reaparece
      cena.classList.add('reinicio');
      setTimeout(() => { tl = 0; fim = false; aplicarLinha(0); cena.classList.remove('reinicio'); sino(d.nota || 660); }, 650);
    }
  };
  cena._info = () => ({ cena: d.id, dur: linha.dur, poses: linha.poses, tl, tocando, fim, laco: !!d.laco, alvos: Object.keys(c.el).length });
  // Dica de toque: mãozinha + "Toque na cena"; some ao tocar.
  const dica = el('div', 'toque');
  dica.innerHTML = '<span class="mao">👆</span><span class="anel"></span><span class="rot">Toque na cena</span>';
  cena.appendChild(dica);
  return cena;
}

function ir(i) {
  if (i < 0 || i >= CENAS.length || i === atual) return;
  const velha = cenaEl;
  atual = i;
  const d = CENAS[i];
  cenaEl = criarCena(i);
  palco.appendChild(cenaEl);
  void cenaEl.offsetWidth; cenaEl.classList.add('ativa');   // força o estilo inicial e já começa o esmaecer
  if (velha) { velha.classList.remove('ativa'); setTimeout(() => { velha._limpar(); velha.remove(); }, 1100); }
  texto.textContent = d.texto;
  ref.hidden = false; ref.textContent = '📖 Ler no livro: ' + d.ref[0]; ref.href = LIVRO + d.ref[1];
  palco.setAttribute('aria-label', d.texto);
  $('#ant').disabled = i === 0; $('#prox').disabled = i === CENAS.length - 1;
  [...pontos.children].forEach((p, k) => { p.classList.toggle('on', k === i); p.setAttribute('aria-selected', k === i); });
  history.replaceState(null, '', '#' + (i + 1));
  if (estaLigado()) ambiente(d.amb);
  falar();
}

// ---------- voz do navegador (mesma escolha do site VJ e do Jesus em Cenas) ----------
function vozDoNavegador() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang));
  return vs.find((v) => /pt[-_]BR/i.test(v.lang) && /google|luciana|felipe|francisca|microsoft/i.test(v.name)) || vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs[0] || null;
}
function falar() {
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  if (!vozOn || !('speechSynthesis' in window)) return;
  const voz = vozDoNavegador(), u = new SpeechSynthesisUtterance(CENAS[atual].texto.replace(/[“”"]/g, ''));
  u.lang = voz ? voz.lang : 'pt-BR'; if (voz) u.voice = voz; u.rate = 0.92;
  try { speechSynthesis.speak(u); } catch (e) {}
}

// ---------- controles ----------
function marcar(btn, on, ic, rot) { btn.setAttribute('aria-pressed', on); btn.querySelector('.ic').textContent = ic; btn.querySelector('.rot').textContent = rot; }
$('#btn-som').addEventListener('click', (e) => {
  const on = !estaLigado();
  if (on) ligar(CENAS[atual].amb); else desligar();
  marcar(e.currentTarget, on, on ? '🔊' : '🔇', on ? 'Som: ligado' : 'Som: desligado');
});
$('#btn-voz').addEventListener('click', (e) => {
  vozOn = !vozOn;
  marcar(e.currentTarget, vozOn, vozOn ? '🗣️' : '🤫', vozOn ? 'Voz: ligada' : 'Voz: desligada');
  falar();
});
$('#btn-calmo').addEventListener('click', (e) => {
  const on = !calmo();
  document.body.classList.toggle('calmo', on); localStorage.setItem('dec-calmo', on ? '1' : '0');
  marcar(e.currentTarget, on, '🐢', 'Movimento calmo: ' + (on ? 'sim' : 'não'));
});
marcar($('#btn-calmo'), calmoInicial === '1', '🐢', 'Movimento calmo: ' + (calmoInicial === '1' ? 'sim' : 'não'));
texto.addEventListener('click', falar);

$('#ant').addEventListener('click', () => ir(atual - 1));
$('#prox').addEventListener('click', () => ir(atual + 1));
CENAS.forEach((c, k) => {
  const b = el('button', 'ponto'); b.setAttribute('role', 'tab'); b.setAttribute('aria-label', `Cena ${k + 1}`); b.addEventListener('click', () => ir(k)); pontos.appendChild(b);
});
palco.addEventListener('click', () => cenaEl && cenaEl._tocar());
palco.tabIndex = 0;
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') ir(atual + 1);
  else if (e.key === 'ArrowLeft') ir(atual - 1);
  else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === palco) { e.preventDefault(); cenaEl._tocar(); }
});

window.DEC = {
  ir: (n) => ir(n - 1), nivel, tocar: () => cenaEl._tocar(), info: () => cenaEl._info(),
  congelar: (tl, t) => { congelado = tl == null ? null : { tl, t: t ?? tl }; },
};
const n0 = parseInt(location.hash.slice(1), 10);
ir(n0 >= 1 && n0 <= CENAS.length ? n0 - 1 : 0);
