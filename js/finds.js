// Jurassic Finds: golpes especiais da turma, achados, caixinha de dinossauro, a dupla de raptores e a fase 1 (São Paulo)
"use strict";
// ------------------------------------------------------------------ golpe especial: a barra enche com achados e bichos dormindo
const Esp = {
  lista: { piano: { nome: P("PIANO", "PIANO"), cria: null } }, // os golpes dos outros entram em turma.js
  botao(nome, n, ler) { // o botão redondo do celular: enche em volta, acende quando o golpe está pronto e some onde não tem golpe
    const b = document.getElementById("bAB"); if (!b) return; if (b.hidden === !!nome) b.hidden = !nome; if (!nome) return; if (J.botaoE !== nome) { J.botaoE = nome; b.textContent = nome; } const v = Math.floor(n * 100), e = v + (ler ? "l" : ""); if (b.estado === e) return; b.estado = e; b.style.setProperty("--n", v); b.classList.toggle("pronto", v >= 100 && !ler); b.classList.toggle("ler", !!ler);
  },
  veiculo(j, m) { return m.sub ? ["SONAR", 1 - lim((j.pingT || 0) / 150, 0, 1)] : m.voo3 ? [T_(P("MÍSSIL", "MISSILE")), 1 - lim((j.redeT || 0) / 190, 0, 1)] : m.voo ? [T_(P("REDE", "NET")), 1 - lim((j.redeT || 0) / 230, 0, 1)] : null; }, // no submarino e no avião o mesmo botão faz outra coisa
  get golpe() { return this.lista[J.jog.p.esp] || this.lista.piano; },
  soma(n) {
    const era = J.espC || 0; J.espC = Math.min(100, era + n); if (era >= 100 || J.espC < 100) return; Som.fx("carga");
    const g = this.golpe.nome; if (!J.avisoT) J.aviso(window.CELULAR ? P(`${g.pt}: PRONTO! TOQUE NO BOTÃO`, `${g.en}: READY! TAP THE BUTTON`) : P(`${g.pt}: PRONTO! APERTE E`, `${g.en}: READY! PRESS E`));
  },
  alvo(j) { // o bicho acordado mais perto na tela; sem nenhum, cai um pouco à frente
    let m = null, md = 1e9; for (const e of J.ents) { if (!e.levar || e.morto || !e.inimigo || e.fora || e.preso || e.est === "espera" || (e.vd != null && e.vd <= 0)) continue; const dx = e.x - j.x, d = Math.abs(dx) + (dx * j.dir < 0 ? 70 : 0) + Math.abs(e.y - j.y) * .6 - (e.chefe ? 60 : 0); if (Math.abs(e.x - J.cam.x - V.W / 2) < V.W / 2 + (e.chefe ? 60 : -10) && Math.abs(e.y - j.y) < 130 && d < md) { md = d; m = e; } } return m;
  },
  usar(j) {
    if ((J.espC || 0) < 100) { Som.fx("nao"); J.aviso(P("A BARRA DO GOLPE AINDA NÃO ENCHEU", "THE SPECIAL BAR IS NOT FULL YET")); return; }
    J.espC = 0; j.espT = 40; j.inv = Math.max(j.inv, 70); j.vx = 0; const a = this.alvo(j), x = a ? a.x + (a.vx || 0) * 12 : j.x + j.dir * 96, y = a ? a.y : j.y; const X = lim(x, 30, J.mapa.w * T - 30), C = this.golpe.cria; J.novo(new C(X, J.mapa.piso(x, y - 40, y + 90, true, true) || y, a, j)); diz(j, "golpe", 60);
  }
};
function fala(j, s, t) { j.falaS = s; j.falaT = t || 80; }
const falaDe = (q, k) => (FALAS[q] || FALAS.renan)[k];
function diz(j, k, t) { const s = falaDe(j.quem, k); if (s) fala(j, s, t); Som.fx(`fala_${j.quem}_${k}`, 1.2); } // balão e voz, para quem já tem voz
const ESPECIAL = /^(piano|tubarao|osso|ambar|guto|caixa)$/;
class Piano { // cai do céu, amassa quem está embaixo e fica quebrado no chão um tempinho
  constructor(x, y, a) { Object.assign(this, { x, y: y, chaoY: y, alvo: a, t: 0, est: "cai", vy: 2, sempre: true, proj: true }); this.alt0 = J.cam.y - 90; this.y = this.alt0; Som.fx("assobio"); }
  passo() {
    this.t++; if (this.est === "cai") {
      let a = this.alvo; if (!a || a.morto || a.fora) a = this.alvo = Esp.alvo(J.jog); if (a) this.x += lim(a.x + (a.dir || 1) * 10 - this.x, this.t < 16 ? -7 : -3.2, this.t < 16 ? 7 : 3.2); if (this.t < 16) { this.y = this.alt0; return; } // um instante de sombra no chão antes de cair, sempre atrás do alvo
      this.vy += .42; this.y += this.vy; if (this.y < this.chaoY) return;
      this.y = this.chaoY; this.est = "quebra"; this.t = 0; J.trem(12); Som.fx("piano"); Som.fx("pedra"); Ctl.vibra(120); J.golpe(this.x, this.y, 46, 74, "piano", 4, 0); jorra(this.x, this.y - 24, 26, 4, ["#ffffff", "#ceceea", "#101018", "#742c0c", "#ce9034"], { tam: 3, vida: 60 }); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) J.fx(14, this.x + d * (18 + i * 14), this.y - 3, { vx: d * (1 + i * .5), vida: 24 }); return;
    } if (this.t > 150) this.morto = true;
  }
  desenhar(c) {
    const x = this.x - c.x, k = V.c; if (this.est === "cai") { const p = lim(this.t / 40, .2, 1), w = Math.round(44 * p); k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.chaoY - c.y) - 3, w * 2, 5); if (this.t >= 16) spr("piano", (this.t >> 2) & 1, x, this.y - c.y, false); return; }
    if (this.t > 120 && this.t & 2) return; spr("piano", this.t < 6 ? 2 : this.t < 60 ? 3 : 4, x, this.y - c.y + 2, false); if (this.t < 34) for (const d of [-1, 1]) spr("piano", 5, x + d * (20 + this.t * 1.6), this.y - c.y - 26 - Math.sin(this.t / 34 * 3.14) * 30, d < 0, { giro: d * this.t * .12, esc: .5 });
  }
}
Esp.lista.piano.cria = Piano;
{ // quem joga: tecla do especial, pose e balão de fala
  const passo = Humano.prototype.passo, des = Humano.prototype.desenhar;
  Humano.prototype.passo = function (k, ap) {
    if (this.falaT > 0) this.falaT--; if (this.espT > 0) this.espT--; if (J.fimT === 30) diz(this, "fim", 130);
    if (ap.e && !J.fimT && !(this.espT > 0) && !/dor|morto|sobe/.test(this.est)) Esp.usar(this);
    if (this.espT > 0 && this.chao) { k = { esq: 0, dir: 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0, e: 0 }; ap = {}; } return passo.call(this, k, ap);
  };
  Humano.prototype.desenhar = function (cam) {
    if (this.espT > 0 && this.est === "livre" && this.chao) spr(this.quem, 22, this.x - cam.x, this.y - cam.y, this.dir < 0); else if (J.fimT > 24 && this.chao && this.est === "livre" && Math.abs(this.vx) < .3) spr(this.quem, 20 + (J.fimT >> 4 & 1), this.x - cam.x, this.y - cam.y, this.dir < 0); else des.call(this, cam);
    if (this.falaT > 0 && !V.tinta && this.est !== "morto") balao(this.x - cam.x, this.y - cam.y - 58, this.falaS);
  };
}
{ // achados: âmbar e medalha enchem a barra; a caixinha de dinossauro de brinquedo dá vida
  const passo = Item.prototype.passo; Item.prototype.passo = function () {
    const q = this.q; if (q === 11 || q === 17) { const e = J.emblemas; this.q = 99; passo.call(this); this.q = q; if (this.morto) { J.emblemas = e + 1; Som.fx("finds"); diz(J.jog, "achado", 60); Esp.soma(q === 17 ? 34 : 20); } return; }
    passo.call(this); if (q === 16 && this.morto) { J.vidas++; Som.fx("vida"); J.aviso(P("DINOSSAURO DE COLEÇÃO: VIDA EXTRA!", "COLLECTIBLE DINOSAUR: EXTRA LIFE!")); diz(J.jog, "vida", 110); }
  };
}
{ // a barra do especial na tela e o que faz ela encher
  const com = J.comecar, passo = J.passo, hud = J.hud;
  J.comecar = function (id, ponto, segue) { if (this.espC == null || (this.fase === 0 && !ponto && !segue)) this.espC = 100; com.call(this, id, ponto, segue); this.conta = this.dormiram; };
  J.passo = function () { passo.call(this); if (this.dormiram > this.conta) Esp.soma(12 * (this.dormiram - this.conta)); this.conta = this.dormiram; if (this.espC < 100 && !this.fimT) Esp.soma(.035); };
  J.hud = function () {
    hud.call(this); const ve = window.CELULAR && Esp.veiculo(this.jog, this.mapa); if (this.camp !== "humano" || this.mapa.fuga || this.mapa.nado || this.mapa.voo) { /* no avião o painel é outro */ if (window.CELULAR) Esp.botao(...(ve || [""])); return; } const c = V.c, x = (window.CELULAR ? 6 : 8) + 31, y = 34, nome = T_(Esp.golpe.nome), L = nome.length * 6 + 2, w = 72 - L, n = lim((this.espC || 0) / 100, 0, 1), ok = n >= 1; txt(nome, x, y, ok && this.t & 16 ? "ouro" : "azul"); c.fillStyle = "#000"; c.fillRect(x + L, y, w + 2, 6); c.fillStyle = ok ? (this.t & 8 ? "#ffffff" : "#ffce34") : "#7a74ce"; c.fillRect(x + L + 1, y + 1, Math.ceil(w * n), 4); if (ok && !window.CELULAR) txt("E", x + 78, y, "ouro"); if (window.CELULAR) Esp.botao(...(ve || [nome, n]));
  };
}
const mansoLevar = Manso.prototype.levar; Manso.prototype.levar = function (t, f, d) { return ESPECIAL.test(t) ? false : mansoLevar.call(this, t, f, d); }; // o golpe especial nunca machuca os mansos
class CompySP extends Compy { constructor(x, y) { super(x, y); this.pele = "compysp"; } }

// ------------------------------------------------------------------ chefe da fase 1: dois raptores marcados pela anomalia, um ataca enquanto o outro cerca
class Dupla {
  constructor(x, y) { Object.assign(this, { x: x - 12 * T, y, chefe: true, est: "espera", t: 0, nome: P("A DUPLA DA AVENIDA", "THE AVENUE DUO"), vez: 0, cruz: 0, caiu: P("OS DOIS DORMIRAM! SIGA EM FRENTE!", "BOTH ARE ASLEEP! KEEP GOING!") }); this.par = [0, 1].map(i => J.novo(new RaptorD(x + 60, y - 6 * T, this, i))); this.vidaMax = this.par[0].vidaMax * 2; }
  get vd() { return this.par.reduce((s, p) => s + Math.max(0, p.vd), 0); }
  acorda() { this.est = "luta"; this.t = 0; this.par[0].entra(); }
  caiuUm() { if (this.vd <= 0) { J.solto = true; J.chefeCaiu(); } else { this.vez = this.par[0].vd > 0 ? 0 : 1; this.cruz = 0; const o = this.par[this.vez]; if (o.est === "espera") o.entra(); J.aviso(P("UM JÁ FOI! FALTA O OUTRO!", "ONE DOWN! ONE TO GO!")); } }
  passo() {
    this.t++; if (this.est !== "luta" || this.vd <= 0) return; const [a, b] = this.par, dois = a.vd > 0 && b.vd > 0 && b.est !== "espera"; if (b.est === "espera" && this.t > 60 && (this.t > 1000 || a.vd < a.vidaMax * .6)) b.entra();
    if (dois && this.t % 170 === 0) this.vez = 1 - this.vez;
    if (dois && this.t % 760 === 700 && [a, b].every(p => p.est === "anda")) { [a, b].sort((p, q) => p.x - q.x).forEach((p, i) => { p.est = "pos"; p.t = 0; p.lado = i; }); J.aviso(P("ELES VÊM DOS DOIS LADOS! PULE OU SUBA!", "THEY COME FROM BOTH SIDES! JUMP OR CLIMB!")); }
  }
  desenhar() {}
}
class RaptorD extends Bicho {
  constructor(x, y, par, i) { super(x, y, 18, 44, 1e9); Object.assign(this, { par, i, chefe: true, grande: true, est: "espera", dir: -1, pele: ["raptorn", "raptorb"][i], golpes: 0 }); this.vidaMax = [10, 15, 21][J.dif]; this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0; }
  entra() { // salta de fora da tela para dentro da avenida
    const [a, b] = J.trava, d = this.i ? (J.jog.x > (a + b) / 2 ? 1 : -1) : -1; this.dir = d; this.x = d > 0 ? a + 24 : b - 24; this.y = this.par.y - 7 * T; this.vx = d * 3.2; this.vy = -2; this.chao = false; this.est = "entra"; this.t = 0; Som.fx("raptor"); J.trem(4);
    if (this.i) J.aviso(P("CHEGOU O OUTRO!", "HERE COMES THE OTHER ONE!"));
  }
  partes() { return [[this.x, this.y, 22, 44], [this.x + this.dir * 34, this.y - 14, 14, 42]]; }
  levar(t, f) {
    if (this.est === "espera" || this.vd <= 0) return false; if (t === "flash" || t === "rede") { this.est = "tonta"; this.t = 0; this.pisca = 8; if (t === "rede") this.redeT = 110; return true; }
    this.vd -= Math.min(f, 4) * (this.est === "tonta" ? 1.5 : 1); this.pisca = 7; if (ESPECIAL.test(t) && f >= 1.5) { this.est = "tonta"; this.t = 0; } if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vd = 0; this.dorme = 1e9; this.est = "dormindo"; this.t = 0; J.dormiram++; Som.fx("raptor"); this.par.caiuUm(); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), e = this.est, v = [.78, 1, 1.15][J.dif], vai = n => { this.est = n; this.t = 0; }, minha = this.par.vez === this.i || this.par.par[1 - this.i].vd <= 0 || this.par.par[1 - this.i].est === "espera", alto = j.y < this.y - 34 && j.chao;
    if (e === "espera") return; if (this.vd <= 0) { this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 30, this.y - 18); return; } if (J.trava && e !== "entra") this.x = lim(this.x, J.trava[0] + 24, J.trava[1] - 24);
    if (e === "entra") { this.grav(); if (this.chao) { this.vx = 0; if (!this.bateu) { this.bateu = this.t; J.trem(5); Som.fx("pouso"); Som.fx("raptor"); } if (this.t > this.bateu + 46) vai("anda"); } return; }
    if (e === "tonta") { this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.t > 105) vai("anda"); return; }
    if (e === "prepara") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 4) Som.fx("raptor2"); if (this.t > 34 / v) { vai("salta"); const n = alto ? 46 : 32; this.vy = alto ? -6.7 : -4.5; this.vx = lim(dx / n, -4.8, 4.8); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; Som.fx("raptor"); } return; }
    if (e === "salta") { this.fino = !(j.y > this.y + 30); this.grav(); if (this.toca(20, 40) && this.t < 70 && j.ferir(13, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 5) { vai("volta"); J.fx(14, this.x, this.y - 3); } return; }
    if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 52 / v) vai("anda"); return; } // hora de acertar
    if (e === "morde") { this.vx = this.t < 12 ? this.dir * 1.4 : 0; this.grav(); if (this.t === 12) { Som.fx("morde"); if (Math.abs(j.x - (this.x + this.dir * 34)) < 28 && j.y > this.y - 40 && j.y - j.alt < this.y) j.ferir(11, this.x); } if (this.t > 32) vai("volta"); return; }
    if (e === "pos") { // cada um vai para um canto e avisa antes de correr
      const alvo = this.lado ? J.trava[1] - 30 : J.trava[0] + 30, d = alvo - this.x; if (Math.abs(d) > 8 && !this.pronto) { this.dir = Math.sign(d); this.vx = this.dir * 3; if (this.parede && this.chao) this.vy = -5; } else { if (!this.pronto) { this.pronto = this.t; Som.fx("raptor2"); } this.vx = 0; this.dir = this.lado ? -1 : 1; if (this.t % 12 === 0) J.fx(14, this.x - this.dir * 14, this.y - 2); }
      this.grav(); this.an += Math.abs(this.vx) * .07; if (this.t > 150) { this.pronto = 0; vai("corre"); Som.fx("raptor"); } return;
    }
    if (e === "corre") { this.vx = this.dir * 3.7 * v; this.grav(); this.an += Math.abs(this.vx) * .07; if (this.t % 9 === 0) J.fx(14, this.x - this.dir * 18, this.y - 2); if (this.toca(20, 26)) j.ferir(12, this.x, true); if (this.t > 20 && (this.x <= J.trava[0] + 28 || this.x >= J.trava[1] - 28 || this.t > 170)) vai("volta"); return; }
    // anda: quem está na vez chega perto; o outro fica rondando de longe
    this.encara(dx); this.fino = !(j.y > this.y + 30); const longe = minha ? 74 : 168; this.vx = a > longe + 14 ? this.dir * 2 * v : a < longe - 40 ? -this.dir * (minha ? .6 : 1.4) : 0; if (this.parede && this.chao) this.vy = -5.4; this.grav(); this.an += Math.abs(this.vx) * .07;
    if (this.rug > 0) this.rug--; if (!minha) { if (this.t % 210 === 120) { Som.fx("raptor2"); this.rug = 30; } return; }
    if (a < 48 && Math.abs(j.y - this.y) < 32 && this.t > 16) vai("morde"); else if (this.t > 58 / v && a < 210) { this.golpes++; if (this.golpes % 4 === 0 && !alto) { vai("corre"); Som.fx("raptor"); } else vai("prepara"); }
  }
  desenhar(c) {
    const e = this.est; if (e === "espera") return; let q; if (this.vd <= 0) q = 17; else if (e === "tonta") q = 16; else if (e === "entra") q = this.chao ? 9 : 13; else if (e === "prepara") q = 10; else if (e === "salta") q = this.vy < 0 ? 13 : 14; else if (e === "volta") q = this.t < 14 ? 15 : 8; else if (e === "morde") q = this.t < 12 ? 11 : 12; else if (this.rug > 0 || (e === "pos" && this.pronto)) q = 9; else if (Math.abs(this.vx) > .25) q = Math.floor(this.an * 1.4) % 8; else q = 8;
    const x = this.x - c.x, y = this.y - c.y; spr(this.pele, q, x, y + 2, this.dir < 0 !== (e === "anda" && this.vx * this.dir < -.2), this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "tonta") spr("fx", 5, x + this.dir * 30, y - 42, (J.t >> 3) & 1, { esc: .7 }); if (this.redeT > 0) spr("fx", 11, x, y + 6, false, { esc: 1.6, alfa: .9 });
  }
}
class Rasgo { // a anomalia: brilha atrás do caminho e solta faíscas azul-esverdeadas
  constructor(x, y) { Object.assign(this, { x, y, t: 0, fundao: true, largo: true }); }
  passo() { this.t++; if (this.t % 5 === 0 && Math.abs(this.x - J.jog.x) < 300) J.fx(0, this.x + sorte(-16, 16), this.y - sorte(10, 110), { cor: escolha(["#74ffe8", "#34ceb4", "#ffffff"]), tam: 1 + (Math.random() * 2 | 0), vx: sorte(-.4, .4), vy: -.5, g: -.01, vida: 40 }); }
  desenhar(c) { const x = this.x - c.x; if (x < -120 || x > V.W + 120) return; const y = this.y - c.y; halo(x, y - 60, 46 + Math.round(Math.sin(this.t * .07) * 2) * 4, "#34ceb4"); spr("obj_rua", 7, x, y + 3 + Math.round(Math.sin(this.t * .05) * 2), false); }
}

{ // parede de azulejo do metrô atrás do caminho, com lâmpadas; e a chuva para no chão, não entra no túnel
  const painel = Cenario.prototype.painel; let az = null;
  Cenario.prototype.painel = function (o, cam) {
    if (!o.metro) return painel.call(this, o, cam); const c = V.c, x0 = o.x0 * T, x1 = (o.x1 + 1) * T, y0 = o.y * T, y1 = (o.y + o.h) * T, X = Math.max(x0, cam.x - 4), X1 = Math.min(x1, cam.x + V.W + 4); if (X1 <= X || y1 < cam.y || y0 > cam.y + V.H) return;
    if (!az) { const [k, g] = novaTela(48, 32); g.fillStyle = "#1c2434"; g.fillRect(0, 0, 48, 32); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) { const r = ruido1(x * 7 + y * 3.3), X = x * 16 + (y & 1 ? 8 : 0); for (const q of [X, X - 48]) { g.fillStyle = r < .25 ? "#263448" : r < .8 ? "#2c3c52" : "#34485c"; g.fillRect(q + 1, y * 8 + 1, 15, 7); g.fillStyle = "#3c5068"; g.fillRect(q + 1, y * 8 + 1, 15, 1); } } az = c.createPattern(k, "repeat"); }
    const cx = Math.round(cam.x), cy = Math.round(cam.y); c.save(); c.translate(-cx, -cy); c.fillStyle = az; c.fillRect(X, y0, X1 - X, y1 - y0); if (!o.poco) { c.fillStyle = "#10182c"; c.fillRect(X, y0 + 29, X1 - X, 10); c.fillStyle = "#1c54ac"; c.fillRect(X, y0 + 30, X1 - X, 8); c.fillStyle = "#74acff"; c.fillRect(X, y0 + 31, X1 - X, 1); } c.fillStyle = "rgba(2,4,14,.4)"; c.fillRect(X, y0, X1 - X, 8);
    if (!o.poco) for (let l = x0 + 56; l < x1; l += 112) { const pisca = l % 3 === 1 && (J.t + l) % 170 < 9; c.fillStyle = "#0c101c"; c.fillRect(l - 13, y0 + 6, 26, 6); c.fillStyle = pisca ? "#57575f" : "#eafff0"; c.fillRect(l - 11, y0 + 8, 22, 3); if (!pisca) { c.fillStyle = "rgba(200,255,230,.10)"; c.beginPath(); c.moveTo(l - 11, y0 + 12); c.lineTo(l + 11, y0 + 12); c.lineTo(l + 40, y1); c.lineTo(l - 40, y1); c.fill(); } } c.restore();
  };
  J.chuva = function (c) {
    const m = this.mapa; if (!m.telha) { m.telha = new Int16Array(m.w); for (let x = 0; x < m.w; x++) { let y = 0; while (y < m.h && m.g[m.i(x, y)] !== CHEIO && m.g[m.i(x, y)] !== RAMPA) y++; m.telha[x] = (m.coberto && m.coberto.some(([a, b]) => x >= a && x <= b) ? m.coberto.find(([a, b]) => x >= a && x <= b)[2] : y) * T; } }
    const cx = Math.round(this.cam.x), cy = Math.round(this.cam.y); c.fillStyle = "#90b4ce"; for (let i = 0; i < 46; i++) { const x = (i * 97 + this.t * -5 + 9999 * V.W) % (V.W + 40) - 20, y = (i * 53 + this.t * 11) % (V.H + 20) - 10, f = m.telha[lim((x + cx) >> 4, 0, m.w - 1)] - cy; if (y > f - 5) continue; c.fillRect(x, y, 1, 5); c.fillRect(x - 1, y + 5, 1, 4); }
  };
}

// ------------------------------------------------------------------ fase 1: São Paulo virando selva
Object.assign(CRIAR, { compy: e => new CompySP(e.X, e.Y), rasgo: e => new Rasgo(e.X, e.Y) });
Object.assign(CONSTRUIR, {
  // avenida parada > calçadão rachado > metrô alagado (ou por cima do prédio caído) > estegossauro no espinheiro > rua alagada e triceratops > a dupla de raptores
  sampa() {
    const W = 262, H = 54, F = 32, m = new Mapa(W, H, "sampa"), A = window.ARTE.spr; m.ini = [4, F]; m.fim = [254, F]; m.tempestade = true; m.cacos = ["#90909c", "#ceceea", "#57575f", "#34905c", "#ffce34"]; m.metas = [[44, F], [76, F], [104, F + 12], [121, F], [149, F], [201, F], [250, F, "arena"]];
    m.terreno([[0, F], [44, F], [50, F - 3], [58, F - 3], [64, F], [156, F], [160, F + 2], [177, F + 2], [181, F], [W, F]]);
    const larg = (f, q) => ((A[f] || [])[q] || [0, 0, 96])[2] / T, enf = (q, x, y, o) => m.obj(q, x, y == null ? F : y, o), rua = (q, x, y, o) => m.obj(q, x, y == null ? F : y, Object.assign({ f: "rua" }, o || {}));
    const sobe = (f, q, x, up, y) => { y = y == null ? F : y; const w = larg(f, q), n = Math.max(2, Math.round(w - 1.2)); (f === "obj_rua" ? rua : enf)(q, x, y); m.plat(Math.round(x - n / 2), y - up, n, "nada"); };
    const onibus = (x, y) => sobe("obj_sampa", 0, x, 5, y), carro = (x, y) => sobe("obj_sampa", 1, x, 3, y), banca = (x, y) => sobe("obj_sampa", 2, x, 4, y), caminhao = (x, y) => sobe("obj_sampa", 6, x, 6, y), tronco = (x, y) => sobe("obj_rua", 4, x, 2, y), jaula = (x, y) => sobe("obj_rua", 6, x, 3, y);
    // 1. avenida parada: carros, ônibus e os primeiros Compys
    enf(7, 1); enf(4, 9); rua(0, 20); carro(15); carro(24.5); onibus(33); enf(7, 40.5); banca(43); rua(2, 28.4);
    // 2. calçadão levantado pelas raízes; marquises levam à caixinha de coleção
    rua(0, 54, F - 3); m.plat(59, F - 6, 5).plat(65, F - 9, 6).plat(73, F - 12, 6); enf(5, 68, F - 9, { topo: true }); rua(5, 62, F - 6, { topo: true });
    m.vazio(68, F, 3, 4).espinho(68, 70, F + 3).fosso(68, 70, F); tronco(74); enf(4, 79);
    // 3. o prédio caiu na rua: por baixo é o metrô, por cima é para quem pula bem
    m.bloco(93, F - 12, 9, 12); m.plat(81, F - 4, 5).plat(87, F - 8, 5); rua(1, 85.5); rua(0, 106);
    m.vazio(88, F, 3, 6).vazio(86, F + 6, 34, 6).vazio(115, F, 3, 6); m.terreno([[86, F + 12], [94, F + 12], [96, F + 13], [108, F + 13], [110, F + 12], [120, F + 12]]); m.vazio(96, F + 12, 12, 1); m.painel(86, F + 6, 34, 7, { metro: 1 }).painel(88, F, 3, 6, { metro: 1, poco: 1 }).painel(115, F, 3, 6, { metro: 1, poco: 1 }); m.coberto = [[88, 90, F + 2], [115, 117, F + 2]]; m.aguas.push({ x0: 95, x1: 108, y: F + 12, raso: 13 });
    m.escada(89, F, F + 11).escada(116, F, F + 11); m.plat(98, F + 8, 4); rua(5, 92, F + 6, { topo: true }); rua(5, 106, F + 6, { topo: true }); jaula(112, F + 12);
    // 4. espinheiro no meio da avenida: o Estegossauro leva nas costas, ou vai pelo cipó
    enf(7, 123); tronco(126.5); m.espinho(133, 143, F - 1); m.objs[m.objs.length - 1].osso = 1; m.plat(129, F - 6, 4); m.cipo(133, 144, F - 10); m.plat(145, F - 6, 4); enf(4, 151); banca(154);
    // 5. rua alagada, com o Triceratops passeando
    m.vazio(160, F + 1, 17, 1); m.aguas.push({ x0: 159, x1: 177, y: F + 1, raso: 13 }); enf(7, 158, F + 1); m.plat(164, F - 3, 5).plat(171, F - 6, 5); carro(184); caminhao(193); rua(2, 200.5); enf(7, 204);
    // 6. a avenida da dupla
    carro(214); onibus(226); carro(238); m.plat(232, F - 9, 5); enf(4, 208); enf(7, 244); jaula(248); enf(7, 260);
    m.ent("compy", 19, F).ent("item", 15, F - 3, { q: 11 }).ent("compy", 28, F).ent("item", 33, F - 5, { q: 17 }).ent("item", 36, F - 5, { q: 0 }).ent("compy", 38, F).ent("item", 43, F - 4, { q: 1 })
      .ent("raptor", 57, F - 3, { fraco: 1, cor: "raptorsp", dir: -1 }).ent("item", 61, F - 6, { q: 0 }).ent("item", 67.5, F - 9, { q: 17 }).ent("item", 76, F - 12, { q: 16 }).ent("compy", 78, F).ent("compy", 80, F)
      .ent("item", 89.5, F - 8, { q: 11 }).ent("item", 96, F - 12, { q: 5 }).ent("item", 98.5, F - 12, { q: 17 }).ent("posto", 92, F + 12).ent("compy", 101, F + 13).ent("item", 100, F + 8, { q: 7 }).ent("compy", 105, F + 13).ent("raptor", 110, F + 12, { fraco: 1, cor: "raptorsp", dir: -1 }).ent("item", 112, F + 9, { q: 0 })
      .ent("posto", 120, F).ent("manso", 129, F, { n: "estegosp", x0: 129, x1: 147, v: 1.1, dir: 1 }).ent("item", 138, F - 7, { q: 17 }).ent("item", 147, F - 6, { q: 4 }).ent("rasgo", 151.5, F).ent("raptor", 153, F, { cor: "raptorsp", dir: -1 })
      .ent("manso", 168, F + 2, { n: "tricesp", x0: 164, x1: 174, v: .8 }).ent("item", 166, F - 3, { q: 3 }).ent("item", 173.5, F - 6, { q: 16 }).ent("compy", 180, F).ent("compy", 182, F).ent("raptor", 188, F, { cor: "raptorsp", dir: -1 }).ent("item", 193, F - 6, { q: 17 }).ent("item", 199, F, { q: 7 }).ent("posto", 204, F)
      .ent("arena", 209, F, { x0: 208, x1: 246, aberta: 1, chefe: (x, y) => new Dupla(x, y) }).ent("item", 226, F - 5, { q: 0 }).ent("item", 234.5, F - 9, { q: 7 }).ent("item", 238, F - 3, { q: 1 }).ent("saida");
    return m;
  }
});
