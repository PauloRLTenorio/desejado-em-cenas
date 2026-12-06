// Sons sintetizados no navegador (Web Audio): nada de arquivos, nada de barulho forte. Tudo baixo e suave.
// Cada cena tem o seu ambiente (AMBIENTES). Nada fica soando igual o tempo todo: ondas e brisa vêm e vão,
// acordes mudam devagar, sininhos, pássaros, grilos e fogueira aparecem em horas sorteadas.
let ctx = null, mestre = null, medidor = null, ligado = false, camada = null, timers = [];

function garantir() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  mestre = ctx.createGain();
  mestre.gain.value = 0;
  mestre.connect(ctx.destination);
  medidor = ctx.createAnalyser(); medidor.fftSize = 2048; mestre.connect(medidor);
  return ctx;
}
const depois = (fn, ms) => timers.push(setTimeout(fn, ms));
const sorte = (a, b) => a + Math.random() * (b - a);

function ruido(seg = 4) {           // ruído "marrom", macio
  const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0);
  let ult = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; ult = (ult + 0.02 * w) / 1.02; d[i] = ult * 3.5; }
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s;
}
function ruidoBranco(seg = 3) {
  const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s;
}

// sopro que cresce e some (base de ondas e brisa), em intervalos sorteados
function sopro(vol, { freq = 400, sobe = 2.5, desce = 3.5, intervalo = [5, 9], base = 0 } = {}) {
  const s = ruido(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = base;
  s.connect(f); f.connect(g); g.connect(camada); s.start();
  let vivo = true;
  const vem = () => {
    if (!vivo) return;
    const t = ctx.currentTime, v = vol * sorte(0.55, 1), sb = sobe * sorte(0.8, 1.2), dc = desce * sorte(0.8, 1.3);
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(base, t);
    g.gain.linearRampToValueAtTime(v, t + sb); g.gain.linearRampToValueAtTime(base, t + sb + dc);
    f.frequency.cancelScheduledValues(t); f.frequency.setValueAtTime(freq * 0.7, t);
    f.frequency.linearRampToValueAtTime(freq * 1.3, t + sb); f.frequency.linearRampToValueAtTime(freq * 0.7, t + sb + dc);
    depois(vem, sorte(...intervalo) * 1000);
  };
  depois(vem, sorte(200, 1500));
  return () => { vivo = false; try { s.stop(); } catch (e) {} };
}
const ondas = (vol = 0.3) => sopro(vol, { freq: 520, sobe: 2.6, desce: 4, intervalo: [6, 9], base: vol * 0.12 });
const brisa = (vol = 0.1) => sopro(vol, { freq: 340, sobe: 3, desce: 5, intervalo: [10, 18], base: 0 });

// riacho baixinho
function riacho(vol = 0.07) {
  const s = ruidoBranco(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.7; g.gain.value = vol;
  lfo.frequency.value = 0.35; lg.gain.value = 250; lfo.connect(lg); lg.connect(f.frequency);
  s.connect(f); f.connect(g); g.connect(camada); s.start(); lfo.start();
  return () => { try { s.stop(); lfo.stop(); } catch (e) {} };
}
// gotinhas de chuva: "plic" curtinhos e espaçados
function gotas(vol = 0.012, ritmo = 450) {
  let vivo = true;
  const pinga = () => {
    if (!vivo) return;
    const t = ctx.currentTime, f0 = sorte(1700, 3000), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 0.6, t + 0.07);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * sorte(0.4, 1), t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g); g.connect(camada); o.start(t); o.stop(t + 0.1);
    depois(pinga, ritmo * sorte(0.3, 1.8));
  };
  depois(pinga, 400);
  return () => { vivo = false; };
}
// grilos: "tric-tric" de ruído filtrado, irregular e baixinho
function grilos(vol = 0.02) {
  const fontes = [], filtros = [4300, 5100].map((f) => {
    const src = ruidoBranco(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 5; g.gain.value = 0;
    src.connect(bp); bp.connect(g); g.connect(camada); src.start(); fontes.push(src);
    return g;
  });
  let vivo = true;
  const trinar = (g) => {
    if (!vivo) return;
    const t = ctx.currentTime, n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const t0 = t + i * 0.09;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012); g.gain.linearRampToValueAtTime(0, t0 + 0.05);
    }
    depois(() => trinar(g), sorte(1200, 3800));
  };
  filtros.forEach((g, k) => depois(() => trinar(g), 300 + k * 900));
  return () => { vivo = false; fontes.forEach((x) => { try { x.stop(); } catch (e) {} }); };
}
// passarinhos: pios curtos em horas sorteadas
function passaros(vol = 0.03, ritmo = 3500) {
  let vivo = true;
  const pio = () => {
    if (!vivo) return;
    const t = ctx.currentTime, n = 1 + Math.floor(Math.random() * 3), base = sorte(2200, 3800);
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = t + i * 0.16;
      o.type = 'sine'; o.frequency.setValueAtTime(base, t0); o.frequency.exponentialRampToValueAtTime(base * sorte(1.2, 1.5), t0 + 0.09);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
      o.connect(g); g.connect(camada); o.start(t0); o.stop(t0 + 0.16);
    }
    depois(pio, ritmo * sorte(0.6, 1.8));
  };
  depois(pio, 900);
  return () => { vivo = false; };
}
// fogueira mansa: estalinhos bem baixos e espaçados + um calor grave que respira
function crepitar(vol = 0.035) {
  const s = ruidoBranco(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = 1.2; g.gain.value = 0;
  s.connect(bp); bp.connect(g); g.connect(camada); s.start();
  const r = ruido(), lp = ctx.createBiquadFilter(), gr = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 220; gr.gain.value = vol * 1.6;
  lfo.frequency.value = 0.23; lg.gain.value = vol * 1.2; lfo.connect(lg); lg.connect(gr.gain);
  r.connect(lp); lp.connect(gr); gr.connect(camada); r.start(); lfo.start();
  let vivo = true;
  const estala = () => {
    if (!vivo) return;
    const t = ctx.currentTime, n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const t0 = t + i * sorte(0.03, 0.09);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol * sorte(0.3, 1), t0 + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.03);
    }
    depois(estala, sorte(150, 900));
  };
  depois(estala, 500);
  return () => { vivo = false; try { s.stop(); r.stop(); lfo.stop(); } catch (e) {} };
}
// acordes longos e macios, que mudam devagar (como um coro bem ao longe)
const C = [261.6, 329.6, 392], F = [174.6, 220, 261.6], G = [196, 246.9, 293.7], Am = [220, 261.6, 329.6], Dm = [146.8, 174.6, 220], Em = [164.8, 196, 246.9];
const ACORDES = { alegre: [C, F, Am, G], calmo: [Am, F, C, G], quente: [F, C, Dm, C], noite: [Am, Em, F, Em] };
function pad(vol = 0.03, acordes = ACORDES.calmo, dur = 9) {
  let vivo = true;
  const toca = (i) => {
    if (!vivo) return;
    const t = ctx.currentTime, ac = acordes[i % acordes.length];
    ac.forEach((f) => [0, 1].forEach((d) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
      o.type = d ? 'triangle' : 'sine'; o.frequency.value = f * (d ? 1.004 : 1);
      lp.type = 'lowpass'; lp.frequency.value = 1100;
      const v = vol / ac.length / (d ? 2.5 : 1);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + dur * 0.45); g.gain.linearRampToValueAtTime(v * 0.8, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur * 1.4);
      o.connect(lp); lp.connect(g); g.connect(camada); o.start(t); o.stop(t + dur * 1.45);
    }));
    depois(() => toca(i + 1), dur * 1000);
  };
  toca(0);
  return () => { vivo = false; };
}
// sininhos: uma nota de cada vez, de uma escala sem choques (pentatônica), bem espaçadas
function sininhos(vol = 0.012, ritmo = 4000, notas = [1046.5, 1174.7, 1318.5, 1568, 1760]) {
  let vivo = true;
  const um = () => {
    if (!vivo) return;
    const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = notas[Math.floor(Math.random() * notas.length)];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    o.connect(g); g.connect(camada); o.start(t); o.stop(t + 2.9);
    depois(um, ritmo * sorte(0.5, 1.5));
  };
  depois(um, 1200);
  return () => { vivo = false; };
}

// um ambiente por cena (o nome fica no campo "amb" de cada js/cenas/NN-*.js)
export const AMBIENTES = {
  nenhum: () => [],
  estrelas: () => [pad(0.03, ACORDES.calmo, 10), sininhos(0.011, 4500)],                 // 1 Emanuel
  mar: () => [ondas(0.3), passaros(0.025, 3800)],                                       // 2 criação
  chuva: () => [riacho(0.06), gotas(0.011, 520), passaros(0.02, 5200)],                 // 3 tudo dá
  anjos: () => [grilos(0.016), pad(0.022, ACORDES.quente, 11), sininhos(0.009, 6500)],  // 4 anjos
  louvor: () => [pad(0.032, ACORDES.alegre, 7), sininhos(0.013, 2800)],                 // 5 glória de dar
  noite: () => [grilos(0.02), pad(0.016, ACORDES.noite, 12), brisa(0.07)],              // 6 escureceu
  ceu: () => [pad(0.03, ACORDES.alegre, 9), sininhos(0.011, 4000)],                     // 7 eis aqui venho
  lamparina: () => [grilos(0.014), pad(0.02, ACORDES.calmo, 11)],                       // 8 glória velada
  deserto: () => [brisa(0.11), crepitar(0.028)],                                        // 9 sarça e nuvem
  acampamento: () => [crepitar(0.034), grilos(0.013), brisa(0.05)],                     // 10 tenda
  amanhecer: () => [passaros(0.032, 2400), pad(0.02, ACORDES.alegre, 10)],              // 11 para sempre
};

let paradores = [];
export function ambiente(nome) {
  if (!ctx) return;
  limpar();
  camada = ctx.createGain(); camada.gain.setValueAtTime(0, ctx.currentTime); camada.gain.linearRampToValueAtTime(1, ctx.currentTime + 2.5);   // entra devagar
  camada.connect(mestre);
  paradores = (AMBIENTES[nome] || AMBIENTES.nenhum)();
}
function limpar() {
  timers.forEach(clearTimeout); timers = [];
  paradores.forEach((p) => p && p());
  paradores = [];
  if (camada) { const c = camada; c.gain.cancelScheduledValues(ctx.currentTime); c.gain.setTargetAtTime(0, ctx.currentTime, 0.5); setTimeout(() => c.disconnect(), 2500); camada = null; }
}
export function ligar(nomeAtual) {
  if (!garantir()) return false;
  ctx.resume();
  ligado = true;
  mestre.gain.setTargetAtTime(0.55, ctx.currentTime, 0.5);
  ambiente(nomeAtual || 'nenhum');
  return true;
}
export function desligar() {
  ligado = false;
  if (!ctx) return;
  mestre.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
  setTimeout(() => { if (!ligado) limpar(); }, 900);
}
export function estaLigado() { return ligado; }
// sininho suave quando a criança toca na cena (só soa se o som estiver ligado)
export function sino(nota = 880) {
  if (!ligado || !ctx) return;
  const t = ctx.currentTime;
  [1, 1.5, 2].forEach((m, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = nota * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05 / (i + 1), t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    o.connect(g); g.connect(mestre); o.start(t); o.stop(t + 2.3);
  });
}
// para conferir: volume médio (RMS) do que está saindo agora
export function nivel() {
  if (!medidor) return 0;
  const d = new Float32Array(medidor.fftSize); medidor.getFloatTimeDomainData(d);
  return Math.sqrt(d.reduce((s, x) => s + x * x, 0) / d.length);
}
