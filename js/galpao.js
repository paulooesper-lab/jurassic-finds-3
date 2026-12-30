// Fase 7: galpão de encomendas. Esteiras, carimbo gigante, triturador, raptor que sai da caixa e o carteiro que não quer entregar
// (uniforme, emblema e empresa inventados)
"use strict";
PLAT_Q.galpao = 0; SOBRA.galpao = 5;
FERA.dilofoc = Object.assign({}, FERA.dilofo);
const PAPELAO = ["#c08848", "#8a5a28", "#e0b478", "#5a3814", "#f4f0e0"];

// ------------------------------------------------------------------ máquinas
class Esteira { // empurra quem está em cima. A alavanca inverte o sentido
  constructor(x, y, o) { Object.assign(this, { x, y, pw: o.w * 8, pa: 0, v: o.v, dx: o.v, dy: 0, id: o.id, alto: (o.alto || 4) * T, plataforma: true, largo: true, t: 0, fina: o.fina }); }
  ligar() { this.v = -this.v; this.dx = this.v; Som.fx("alavanca"); }
  passo() { this.t++; if (J.jog && Math.abs(J.jog.x - this.x) < this.pw + 60 && this.t % 34 === 0) Som.fx("esteira", .1); }
  desenhar(c) {
    const X = Math.round(this.x - this.pw - c.x), y = Math.round(this.y - c.y), W = this.pw * 2, k = V.c; if (X > V.W || X + W < 0) return; const A = window.ARTE.spr.obj_galpao; if (!A) return; J.cen.tira(IMT("obj_galpao"), A[0], X, y - 5, W, this.fina ? 34 : Math.min(71, this.alto + 7));
    const s = this.t * this.v; k.fillStyle = "#07080c"; k.fillRect(X + 5, y - 3, W - 10, 5); for (let i = 0; i < W - 16; i += 12) { const q = X + 6 + ((i + s) % (W - 12) + (W - 12)) % (W - 12); k.fillStyle = "#4a5058"; k.fillRect(Math.round(q), y - 3, 5, 1); k.fillStyle = "#2a2e36"; k.fillRect(Math.round(q) + 2, y - 1, 5, 2); }
    const d = Math.sign(this.v), n = Math.max(1, Math.floor(W / 64)); for (let i = 0; i < n; i++) { const q = Math.round(X + (i + .5) * W / n), l = (J.t >> 3) % 3; for (let a = 0; a < 3; a++) { k.fillStyle = a === (d > 0 ? l : 2 - l) ? "#fff08a" : "#a8780c"; for (let r = 0; r < 4; r++) { const o = d > 0 ? r : 3 - r; k.fillRect(q - 9 + a * 7 + o, y + 7 + r, 2, 1); k.fillRect(q - 9 + a * 7 + o, y + 13 - r, 2, 1); } } }
  }
}
class Triturador { // rolos com dentes no fundo do vão
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: (o.x1 + 1) * T, t: 0, largo: true, sempre: true }); for (let a = o.x0; a <= o.x1; a++) J.mapa.per[J.mapa.i(a, (y / T | 0) - 1)] = 1; }
  passo() { this.t++; const j = J.jog; if (j.x > this.x0 - 60 && j.x < this.x1 + 60) { if (this.t % 40 === 0) Som.fx("esteira", .2); if (this.t % 7 === 0) J.fx(0, sorte(Math.max(this.x0, J.cam.x), Math.min(this.x1, J.cam.x + V.W)), this.y - 14, { cor: escolha(PAPELAO), tam: 2, vx: sorte(-1, 1), vy: sorte(-2.6, -1), g: .14, vida: 34 }); } }
  desenhar(c) {
    const k = V.c, y = Math.round(this.y - c.y); if (y - 24 > V.H) return; for (let X = this.x0 + 16; X < this.x1; X += 32) { const x = Math.round(X - c.x); if (x < -24 || x > V.W + 24) continue; const d = (X - this.x0 >> 5) & 1 ? -1 : 1; k.fillStyle = "#07080c"; k.beginPath(); k.arc(x, y - 6, 16, 0, 7); k.fill(); k.fillStyle = "#4a5260"; k.beginPath(); k.arc(x, y - 6, 13, 0, 7); k.fill(); k.fillStyle = "#7a8494"; k.beginPath(); k.arc(x - 2, y - 9, 8, 0, 7); k.fill(); k.fillStyle = "#2a2e38"; k.beginPath(); k.arc(x, y - 6, 4, 0, 7); k.fill(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + this.t * .07 * d, u = x + Math.cos(a) * 15, v = y - 6 + Math.sin(a) * 15; k.fillStyle = "#ce9034"; k.fillRect(Math.round(u - 2), Math.round(v - 2), 5, 5); k.fillStyle = "#ffe08a"; k.fillRect(Math.round(u - 2), Math.round(v - 2), 3, 2); } }
  }
}
class Carimbo { // carimbo gigante: treme, a sombra cresce no chão e ele desce de uma vez. Amassa raptor também
  constructor(x, y, o) { Object.assign(this, { x, y, per: o.per || 200, t: o.fase || 0, h: 0, um: o.um, proj: !!o.um, sempre: !!o.um, largo: true, sobe: 142 }); if (o.um) this.t = 60; }
  passo() {
    const f = ++this.t % this.per, j = J.jog, perto = Math.abs(j.x - this.x) < V.W * .7; if (f < 96) this.h = this.sobe; else if (f < 104) { this.h = this.sobe * (1 - (f - 95) / 9); if (f > 99) this.bate(j); } else if (f === 104) { this.h = 0; this.bate(j); if (perto) { J.trem(8); Som.fx("carimbo"); jorra(this.x, this.y - 4, 12, 2.2, ["#ce1f1f", "#ff7457", "#7a0c14"], { tam: 2, vida: 26 }); } for (const d of [-1, 1]) J.fx(14, this.x + d * 34, this.y - 3, { vx: d * 1.2 }); } else if (f < 132) this.h = 0; else { this.h = Math.min(this.sobe, this.h + 3.2); if (this.um && this.h >= this.sobe) this.morto = true; }
  }
  bate(j) { const b = this.y - this.h; if (Math.abs(j.x - this.x) < 28 + j.mw && b > j.y - j.alt && b - 60 < j.y && j.y > this.y - 90) j.ferir(14, this.x, true); for (const e of J.ents) if (e.inimigo && !e.fora && !e.chefe && Math.abs(e.x - this.x) < 26 + (e.mw || 10) && Math.abs(e.y - this.y) < 30 && this.h < 40) e.levar("choque", 6, 1); }
  desenhar(c) {
    const f = this.t % this.per, x = Math.round(this.x - c.x) + (f > 58 && f < 96 ? (J.t & 2 ? 1 : -1) : 0), y = Math.round(this.y - c.y), k = V.c; if (x < -60 || x > V.W + 60) return; if (f > 50 && f < 104) { const w = lim((f - 50) * .9, 4, 31); k.fillStyle = xadrez(f > 80 ? 11 : 7, "#000008"); k.fillRect(Math.round(x - w), y - 3, Math.round(w * 2), 5); }
    const t = y - this.h - 92; if (t > 0) { k.fillStyle = "#07080c"; k.fillRect(x - 8, 0, 16, t); k.fillStyle = "#6a7484"; k.fillRect(x - 6, 0, 12, t); k.fillStyle = "#c8d0dc"; k.fillRect(x - 4, 0, 3, t); k.fillStyle = "#3a4250"; k.fillRect(x + 3, 0, 3, t); } spr("obj_galpao", 4, x, y - this.h + 3); if (f > 58 && f < 96 && J.t & 8) halo(x, y - this.h - 92, 16, "#ff5734");
  }
}
class CaixaR { // caixa grande que se mexe: tem raptor dentro
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, r: o.raio || 84, forte: o.forte, est: 0, inimigo: false, mw: 20, alt: 50, dir: o.dir || -1 }); }
  levar(t) { if (this.est > 1) return false; if (!this.est) { this.est = 1; this.t = 0; } return true; }
  passo() { const j = J.jog; this.t++; if (this.est === 0) { if (this.t % 150 === 100 && Math.abs(j.x - this.x) < 260) Som.fx("caixa", .2); if (Math.abs(j.x - this.x) < this.r && Math.abs(j.y - this.y) < 80) { this.est = 1; this.t = 0; Som.fx("raptor", .3); } return; } if (this.t % 8 === 0) Som.fx("papel", .2); if (this.t > 40) { this.morto = true; Som.fx("papel"); Som.fx("quebra"); jorra(this.x, this.y - 28, 30, 3.4, PAPELAO, { tam: 4, vida: 56 }); const r = J.novo(new RaptorN(this.x, this.y - 6, { cor: "raptoro", dir: Math.sign(j.x - this.x) || 1, fraco: !this.forte, casa: 14 })); r.vy = -4.2; r.viu = true; r.est = "ronda"; Som.fx("raptor"); } }
  desenhar(c) { const s = this.est ? Math.round(Math.sin(this.t * 1.1) * 2.4) : this.t % 150 > 100 && this.t % 150 < 118 ? (this.t & 2 ? 1 : -1) : 0; spr("obj_galpao", 2, this.x - c.x + s, this.y - c.y + 2 - (this.est && this.t & 4 ? 2 : 0), false, s ? { giro: s * .02 } : null); if (this.est && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 64, "verm", 1, "c"); }
}
class Papelada { // envelopes soltos voando com o vento do teto quebrado
  constructor() { Object.assign(this, { x: 0, y: 0, sempre: true, longe: true, t: 0, l: Array.from({ length: 9 }, () => ({ x: Math.random() * 520, y: Math.random() * 230, f: Math.random() * 6, v: sorte(.3, .9) })) }); }
  passo() { this.t++; for (const p of this.l) { p.x -= p.v; p.y += .32 + Math.sin(this.t * .04 + p.f) * .5; if (p.y > 236) { p.y = -8; p.x = Math.random() * 520; } if (p.x < -10) p.x = 520; } }
  desenhar(c) { const k = V.c; for (const p of this.l) { const x = Math.round(((p.x - c.x * .7) % 520 + 520) % 520 - 20), h = 2 + Math.round(Math.abs(Math.sin(this.t * .05 + p.f)) * 4), y = Math.round(p.y); k.fillStyle = "#6a6454"; k.fillRect(x, y, 9, h + 1); k.fillStyle = "#f0ead0"; k.fillRect(x, y, 9, h); if (h > 3) { k.fillStyle = "#b8b094"; k.fillRect(x + 2, y + 1, 5, 1); k.fillStyle = "#ce1f1f"; k.fillRect(x + 7, y + h - 2, 1, 1); } } }
}
class Passa { // o carteiro passa de empilhadeira ao fundo, com a caixa, e provoca
  constructor(x, y, o) { Object.assign(this, { x: x + (o.dir || 1) * 0, y, ini: x, dir: o.dir || 1, s: o.fala, est: 0, t: 0, an: 0, sempre: true, longe: true, largo: true }); }
  passo() { const j = J.jog; if (!this.est) { if (Math.abs(j.x - this.ini) < 40) { this.est = 1; this.x = J.cam.x + (this.dir > 0 ? -70 : V.W + 70); Som.fx("buzina"); } return; } this.t++; this.an += .16; this.x += this.dir * (this.t > 60 && this.t < 150 ? .9 : 3.4); if (this.t % 26 === 0) Som.fx("esteira", .1); if (this.t === 70) Som.fx("risada"); if (this.t > 340) this.morto = true; }
  desenhar(c) { if (!this.est) return; spr("empilha", Math.floor(this.an) & 1, this.x - c.x, this.y - c.y + 2, this.dir < 0); if (this.t > 54 && this.t < 190) balao(this.x - c.x, this.y - c.y - 104, this.s); }
}

// ------------------------------------------------------------------ o carteiro
class Pacote { // caixa atirada em arco: quica uma vez e abre
  constructor(x, y, vx, vy, o) { Object.assign(this, { x, y, vx, vy, t: 0, q: 0, g: (o && o.g) || .16, d: (o && o.d) || 9, proj: true }); Som.fx("lanca", .3); }
  passo() { this.t++; this.vy += this.g; this.x += this.vx; const j = J.jog, p = this.vy > 0 ? J.mapa.piso(this.x, this.y - 1, this.y + this.vy, true, true) : null; if (Math.abs(j.x - this.x) < 11 + j.mw && this.y > j.y - j.alt && this.y - 16 < j.y && j.ferir(this.d, this.x)) return this.abre(); if (p != null) { this.y = p; if (this.q++) return this.abre(); this.vy *= -.5; this.vx *= .6; Som.fx("caixa"); } else this.y += this.vy; if (this.t > 260) this.morto = true; }
  abre() { this.morto = true; if (J.jog.muni[0] < 10 && J.chefe && !J.ents.some(e => e.item && e.brinde)) { const i = J.novo(new Item(this.x, this.y - 8, 0, { cai: 1 })); i.brinde = 1; } // dentro da encomenda às vezes vêm dardos
     Som.fx("papel"); jorra(this.x, this.y - 8, 9, 2, PAPELAO, { tam: 2, vida: 30 }); }
  desenhar(c) { spr("itens", 12, this.x - c.x, this.y - c.y, false, { giro: this.t * .16 * Math.sign(this.vx || 1), esc: .95 }); }
}
class Carta { // envelope que gira, vai reto e volta
  constructor(x, y, dir) { Object.assign(this, { x, y, dir, t: 0, vx: dir * 4.4, proj: true }); Som.fx("papel", .3); }
  passo() { this.t++; this.vx -= this.dir * .075; this.x += this.vx; const j = J.jog; if (Math.abs(j.x - this.x) < 7 + j.mw && this.y > j.y - j.alt && this.y - 8 < j.y && j.ferir(7, this.x)) this.morto = true; if (this.t > 130) this.morto = true; }
  desenhar(c) { const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 4)); k.rotate(this.t * .3); k.fillStyle = "#3a3424"; k.fillRect(-8, -6, 16, 12); k.fillStyle = "#f8f4e0"; k.fillRect(-7, -5, 14, 10); k.fillStyle = "#b8b094"; k.fillRect(-6, -4, 12, 1); k.fillRect(-4, -2, 8, 1); k.fillStyle = "#ce1f1f"; k.fillRect(3, 1, 3, 3); k.restore(); }
}
const CARTEIRADAS = [P("HOJE NÃO TEM ENTREGA!", "NO DELIVERY TODAY!"), P("FALTOU A CÓPIA DO CPF!", "MISSING A COPY OF YOUR ID!"), P("SÓ COM HORA MARCADA!", "BY APPOINTMENT ONLY!"), P("O SISTEMA CAIU!", "THE SYSTEM IS DOWN!"), P("DESTINATÁRIO AUSENTE!", "RECIPIENT NOT HOME!"), P("VOLTE NA SEGUNDA!", "COME BACK ON MONDAY!"), P("ASSINATURA NÃO CONFERE!", "SIGNATURE DOES NOT MATCH!")];
class Carteiro extends Bicho {
  constructor(x, y) { super(x + 200, y, 10, 46, 1e9); Object.assign(this, { chefe: true, est: "espera", nome: P("O CARTEIRO QUE NÃO ENTREGA", "THE MAILMAN WHO WON'T DELIVER"), caiu: P("ELE CANSOU! VÁ ASSINAR O RECIBO!", "HE GAVE UP! GO SIGN THE RECEIPT!"), vidaMax: [26, 40, 45][J.dif], seq: 0, batidas: 0, carro: false, largo: true, sempre: true, dir: -1, humano: true, vz: 0 }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; }
  acorda() { this.x = J.trava[1] + 40; espera_(this, "entra"); this.dir = -1; }
  partes() { return this.carro ? [[this.x, this.y, 50, 92]] : [[this.x, this.y, 15, 50]]; }
  fala(s, n) { this.dito = s; this.ditoT = n || 90; }
  provoca() { this.fala(CARTEIRADAS[this.vz++ % CARTEIRADAS.length], 100); Som.fx("risada", .5); }
  levar(t, f) {
    if (/espera|entra|fim|entregue|vaicarro/.test(this.est) || this.vd <= 0) return false; const fraco = /tonta|ri|cansa/.test(this.est); if (/flash|rede/.test(t) && !this.carro) { this.pisca = 8; espera_(this, "tonta"); return true; } this.vd -= Math.min(f, 3) * (fraco ? 1.5 : this.carro ? .25 : .6); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); jorra(this.x, this.y - 34, 3, 1.4, ["#f8f4e0", "#c08848"], { tam: 2, vida: 24 });
    if (this.vd <= 0) { this.vd = 0; if (this.carro) this.larga(); espera_(this, "fim"); J.solto = true; J.nocautes++; Som.fx("carimbo"); J.chefeCaiu(); } return true;
  }
  larga() { this.carro = false; if (!this.resto) this.resto = J.novo({ x: this.x, y: this.y, dir: this.dir, longe: true, largo: true, t: 0, passo() { if (++this.t % 26 === 0) J.fx(14, this.x - this.dir * 40, this.y - 60, { vy: -.7, vida: 26 }); }, desenhar(c) { spr("empilha", 4, this.x - c.x, this.y - c.y + 2, this.dir < 0); } }); else { this.resto.x = this.x; this.resto.dir = this.dir; } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.ditoT > 0) this.ditoT--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), e = this.est, t = this.t, v = vel_() * (1 + this.furia * .08), A = J.trava, vai = q => { espera_(this, q); this.vx = 0; };
    if (e === "espera") { this.grav(); return; }
    if (e === "fim") { this.vx = 0; this.grav(); if (t === 50) this.fala(P("TÁ BOM, TÁ BOM... ASSINA AQUI, POR FAVOR.", "FINE, FINE... JUST SIGN HERE, PLEASE."), 1e9); if (t > 60 && a < 30 && Math.abs(j.y - this.y) < 30) { vai("entregue"); this.fala(P("ENTREGUE! QUE ALÍVIO.", "DELIVERED! WHAT A RELIEF."), 260); Som.fx("carimbo"); Som.fx("vida"); J.aviso(P("A ENCOMENDA É NOSSA! POR QUE A CAIXA TEM FURINHOS?", "THE PARCEL IS OURS! WHY DOES THE BOX HAVE AIR HOLES?")); jorra(this.x, this.y - 40, 24, 3, ["#ffee74", "#ffffff", "#ce1f1f", "#74ceff"], { tam: 2, vida: 60 }); [17, 7, 16].forEach((q, i) => J.novo(new Item(this.x + 30 + i * 24, this.y - 50, q, { cai: 1 }))); } return; }
    if (e === "entregue") return; if (!A) return; if (e !== "entra" && !this.carro) this.x = lim(this.x, A[0] + 24, A[1] - 24);
    if (e === "entra") { J.cena = true; J.foco = { x: A[1] - 130 }; if (this.x > A[1] - 110) { this.vx = -2.2; this.an += .13; this.grav(); } else { this.vx = 0; this.grav(); this.urro = (this.urro || 0) + 1; if (this.urro === 8) this.fala(P("ESTA CAIXA NÃO SAI DAQUI!", "THIS BOX IS NOT LEAVING!"), 120); if (this.urro === 70) Som.fx("risada"); if (this.urro > 118) { J.cena = false; J.foco = null; vai("corre"); } } return; }
    // de pé
    if (e === "corre") { // mantém distância; depois escolhe o golpe
      if (this.furia === 1 && this.batidas < 3 && this.chao) { vai("vaicarro"); this.fala(P("AGORA VAI DE EMPILHADEIRA!", "TIME FOR THE FORKLIFT!"), 90); return; }
      const alvo = lim(j.x + (this.x > j.x ? 1 : -1) * 150, A[0] + 50, A[1] - 50), d = alvo - this.x; if (t % 90 === 1 && a < 70) this.foge = Math.sign((A[0] + A[1]) / 2 - this.x) || 1; if (Math.abs(d) > 12) { const s = Math.sign(this.foge && a < 90 ? this.foge : d) || 1; this.encara(s * 99); this.vx = s * 2.3 * v; this.an += .16; } else { this.vx = 0; this.encara(dx); } if (this.chao && a < 54 && t > 20 && Math.sign(dx) === this.dir) this.vy = -5; this.grav();
      if (t > (66 - this.furia * 10) / v && this.chao) { this.foge = 0; this.seq++; const n = this.furia === 2 ? ["atira", "chama", "carta", "salta"] : ["atira", "salta", "carta", "ri"]; vai(n[this.seq % n.length]); this.dir = Math.sign(dx) || 1; this.n = 0; if (Math.random() < .5) this.provoca(); } return;
    }
    if (e === "atira") { this.vx = 0; this.grav(); this.encara(dx); if (t === 18) { const x = this.x + this.dir * 18, y = this.y - 44, n = 52, [vx, vy] = lancar([x, y], [j.x + j.vx * 14, j.y - 10], n, .16); J.novo(new Pacote(x, y, lim(vx, -4.6, 4.6), vy)); if (this.furia > 1) J.novo(new Pacote(x, y, lim(vx, -4.6, 4.6) * .6, vy - .5)); } if (t > 38) { if (++this.n < 3 + this.furia) { this.t = 4; } else vai("ri"); } return; }
    if (e === "carta") { this.vx = 0; this.grav(); this.encara(dx); if (t === 20 || t === 36 || (t === 52 && this.furia)) J.novo(new Carta(this.x + this.dir * 16, this.y - (t === 36 ? 40 : 14), this.dir)); if (t > 66) vai("ri"); return; }
    if (e === "salta") { if (t === 1) { this.vy = -5.8; this.vx = lim(dx / 40, -3.6, 3.6); this.chao = false; this.dir = Math.sign(dx) || 1; Som.fx("pulo"); } const V0 = this.vx; this.grav(); this.vx = V0; if (this.chao && t > 6) { vai("carimba"); } return; }
    if (e === "carimba") { this.vx = 0; this.grav(); if (t === 30) { J.trem(8); Som.fx("carimbo"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 18, this.y, d, { dano: 9, v: 2.5 * v })); jorra(this.x + this.dir * 14, this.y - 4, 12, 2, ["#ce1f1f", "#ff7457"], { tam: 2 }); } if (t > 58) vai(this.furia > 1 && ++this.n < 2 ? "salta" : "ri"); return; }
    if (e === "chama") { this.vx = 0; this.grav(); this.encara(dx); if (t === 10) this.fala(P("URGENTE! URGENTE! URGENTE!", "URGENT! URGENT! URGENT!"), 90); if (t % 38 === 14 && t < 120) J.novo(new Carimbo(j.x + j.vx * 16, this.y, { um: 1, per: 400 })); if (t > 150) vai("cansa"); return; }
    if (e === "ri") { this.vx = 0; this.grav(); this.encara(dx); if (t === 4) Som.fx("risada", .7); if (t > 62 - this.furia * 12) vai("corre"); return; }
    if (e === "cansa") { this.vx = 0; this.grav(); if (t === 6) this.fala(P("UFA... É MUITA CAIXA...", "PHEW... SO MANY BOXES..."), 80); if (t > 130) vai("corre"); return; }
    if (e === "tonta") { this.vx = 0; this.grav(); if (t > 170) vai("corre"); return; }
    // de empilhadeira
    if (e === "vaicarro") { this.dir = 1; this.vx = 3; this.an += .2; if (this.x < A[1] - 30) this.grav(); else if (!this.tv) { this.tv = 1; this.t = 0; this.vx = 0; } else if (t > 40) { this.tv = 0; this.carro = true; this.x = A[1] + 90; if (this.resto) { this.resto.morto = true; this.resto = null; } espera_(this, "buzina"); this.dir = -1; Som.fx("buzina"); if (!this.avisou) { this.avisou = 1; J.aviso(P("SUBA NA PASSARELA E DEIXE ELE BATER NA PAREDE!", "GET ON THE CATWALK AND LET HIM HIT THE WALL!")); } } if (this.tv) this.t++; return; }
    if (e === "buzina") { this.grav(); const fora = this.dir < 0 ? this.x > A[1] - 66 : this.x < A[0] + 66; this.vx = 0; if (fora) this.x += this.dir * 1.2; this.an += .08; if (t === 40) Som.fx("buzina"); if (t > 86 / v) { espera_(this, "dirige"); this.pilha = this.batidas % 2; } return; }
    if (e === "dirige") {
      this.x += this.dir * 4 * v; this.an += .3; this.vy = 0; if (t % 7 === 0) J.fx(14, this.x - this.dir * 50, this.y - 3); if (t % 16 === 0) Som.fx("esteira", .1); if (Math.abs(dx) < 54 && j.y > this.y - 84 && j.y - j.alt < this.y) j.ferir(14, this.x, true); if (this.pilha && t === 30) for (const n of [0, 1, 2]) J.novo(new Pacote(this.x + this.dir * 50, this.y - 100, this.dir * (1.4 + n * 1.2), -3 - n * .4, { d: 8 }));
      if (this.dir < 0 ? this.x < A[0] + 60 : this.x > A[1] - 60) { this.batidas++; J.trem(14); Som.fx("pedra"); Som.fx("quebra"); Ctl.vibra(160); jorra(this.x + this.dir * 50, this.y - 60, 34, 3.6, PAPELAO, { tam: 4, vida: 60 }); this.monte = J.novo({ x: this.x + this.dir * 14, y: this.y - 150, fim: this.y, vy: 0, t: 0, naFrente: true, passo() { this.t++; if (this.y < this.fim) { this.vy += .4; this.y = Math.min(this.fim, this.y + this.vy); if (this.y === this.fim) { J.trem(8); Som.fx("caixa"); Som.fx("papel"); } } if (this.t > 230) { this.morto = true; jorra(this.x, this.y - 20, 16, 2.6, PAPELAO, { tam: 3 }); } }, desenhar(c) { spr("empilha", 5, this.x - c.x, this.y - c.y + 3); } }); this.larga(); this.x -= this.dir * 74; espera_(this, "tonta"); J.aviso(P("AS CAIXAS CAÍRAM NELE! ATIRE AGORA!", "THE BOXES FELL ON HIM! SHOOT NOW!")); this.fala(P("AI... FRÁGIL... FRÁGIL...", "OW... FRAGILE... FRAGILE..."), 120); } return;
    }
  }
  desenhar(c) {
    const e = this.est, t = this.t, o = this.pisca & 1 ? { tinta: "#fff" } : null, x = this.x - c.x, y = this.y - c.y + 2; if (e === "espera") return; if (this.ditoT > 0 && !V.tinta && x > -30 && x < V.W + 30) balao(x, y - (this.carro ? 104 : e === "fim" || e === "tonta" || e === "cansa" ? 54 : 66), this.dito);
    if (this.carro) { spr("empilha", e === "dirige" ? (this.pilha && t < 30 ? 2 : Math.floor(this.an) & 1) : this.batidas % 2 ? 2 : 0, x + (J.t & 2 && e === "buzina" ? 1 : 0), y, this.dir < 0, o); return; }
    let q; if (e === "fim") q = t < 50 ? 9 : 10; else if (e === "entregue") q = 8; else if (e === "tonta" || e === "cansa") q = 9; else if (e === "ri") q = 8; else if (e === "atira" || e === "carta") q = t < 20 ? 4 : 5; else if (e === "salta" || !this.chao) q = 11; else if (e === "carimba") q = t < 29 ? 6 : 7; else if (e === "chama") q = J.t & 16 ? 5 : 4; else if (e === "entra" && this.urro) q = this.urro > 66 ? 8 : 4; else q = Math.abs(this.vx) > .2 ? Math.floor(this.an * 1.6) & 3 : 4; spr("carteiro", q, x, y, this.dir < 0, o);
    if (e === "tonta") for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + Math.cos(J.t * .08 + a) * 18, y - 44 + Math.sin(J.t * .08 + a) * 4, false, { esc: .5 }); if (e === "carimba" && t < 29) { const k = V.c, w = 6 + t * .4; k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x + this.dir * 10 - w), Math.round(y - 4), Math.round(w * 2), 4); }
  }
}

Object.assign(CRIAR, { esteira: e => new Esteira(e.X, e.Y, e), tritura: e => new Triturador(e.X, e.Y, e), carimbo: e => new Carimbo(e.X, e.Y, e), caixar: e => new CaixaR(e.X, e.Y, e), papelada: e => new Papelada(), passa: e => new Passa(e.X, e.Y, e) });

Object.assign(CONSTRUIR, {
  // recebimento > esteiras sobre o triturador > corredor dos carimbos > a esteira ao contrário > despacho > o carteiro
  galpao() {
    const W = 336, H = 52, F = 40, m = new Mapa(W, H, "galpao"); m.ini = [4, F]; m.fim = [326, F]; m.cacos = PAPELAO; m.quebra = "base"; m.metas = [[48, F], [104, F], [140, F], [161, F - 10, "inv"], [204, F], [220, F - 10], [252, F - 13], [288, F - 9], [324, F, "arena"]];
    m.terreno([[0, F], [64, F]]).terreno([[64, F + 7], [100, F + 7]]).terreno([[100, F], [176, F]]).terreno([[176, F + 7], [198, F + 7]]).terreno([[198, F], [W, F]]); m.fosso(64, 99, F).fosso(176, 197, F); m.bloco(176, 0, 22, F - 7);
    const o = (n, x, y, q) => m.obj(n, x, y == null ? F : y, q), so = (n, x, up, w, y) => { y = y == null ? F : y; o(n, x, y); m.plat(Math.round(x - w / 2), y - up, w, "nada"); }, caixa = (x, y) => so(2, x, 3, 3, y), engr = (x, y) => so(7, x, 3, 3, y), palete = (x, y) => so(3, x, 7, 7, y), est = (x, y) => so(1, x, 7, 4, y), pilha = x => { caixa(x); engr(x, F - 3); }, carro = (x, y) => so(5, x, 3, 3, y), ponte = (x, y, w) => m.plat(x, y, w, "base"), e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    e("papelada", 0, 0);
    // 1. recebimento
    est(9); engr(13.4); pilha(16.6); palete(21.8); ponte(27, F - 10, 6); pilha(34.6); est(39); carro(46); o(6, 14, F - 12); o(6, 30, F - 14); engr(54); est(58);
    e("aviso", 12, F, { raio: 30, txt: P("A ENCOMENDA ESTÁ AQUI. CUIDADO COM CAIXA QUE SE MEXE!", "THE PARCEL IS HERE. BEWARE OF BOXES THAT MOVE!") }); e("caixar", 31, F, { raio: 70 }); e("raptor", 43, F, { cor: "raptoro", dir: -1, casa: 10 }); it([[16, F - 3, 0], [22, F - 7, 11], [30, F - 10, 17], [39, F - 7, 9], [50, F, 0]]); e("passa", 50, F, { fala: P("CAIXA? QUE CAIXA?", "BOX? WHAT BOX?") }); e("posto", 61, F);
    // 2. as esteiras em cima do triturador
    e("tritura", 82, F + 7, { x0: 64, x1: 99 }); e("esteira", 69, F, { w: 9, v: 1.1, alto: 7 }); e("esteira", 79.5, F - 3, { w: 8, v: -1.2, alto: 7 }); e("esteira", 90, F - 5, { w: 9, v: 1.3, alto: 7 }); e("carimbo", 80, F - 3, { per: 210, fase: 20 }); e("aviso", 62, F, { raio: 24, txt: P("A SETA DA ESTEIRA MOSTRA PARA ONDE ELA EMPURRA.", "THE ARROWS SHOW WHERE THE BELT PUSHES YOU.") }); it([[74, F - 5, 17], [85, F - 8, 11], [92, F - 5, 1]]);
    // 3. o corredor dos carimbos
    engr(104); e("posto", 107, F); e("carimbo", 114, F, { fase: 0 }); e("carimbo", 122, F, { fase: 66 }); e("carimbo", 130, F, { fase: 132 }); o(6, 118, F - 13); o(6, 126, F - 13); it([[118, F, 11], [126, F, 7]]); e("raptor", 137, F, { cor: "raptoro", dir: -1, forte: 1, casa: 12 }); est(135); palete(143); pilha(148.2); engr(151.4); ponte(135, F - 10, 5); it([[137, F - 10, 16], [143, F - 7, 0]]); e("fera", 156, F, { n: "dilofoc", raio: 1.6, visao: 8, fraco: 1 }); 
    // 4. a esteira ao contrário: a alavanca fica no alto das caixas
    palete(165.5); pilha(170.4); engr(173.6); est(158.6); ponte(159, F - 10, 5); e("alavanca", 161, F - 10, { id: "inv" }); it([[166, F - 7, 0], [159.6, F - 10, 11]]); e("tritura", 187, F + 7, { x0: 176, x1: 197 }); e("esteira", 187, F, { w: 22, v: -3, id: "inv", alto: 7 }); e("aviso", 173, F, { raio: 30, txt: P("A ESTEIRA ANDA AO CONTRÁRIO! ACHE A ALAVANCA NO ALTO DAS CAIXAS.", "THE BELT RUNS BACKWARDS! FIND THE LEVER ON TOP OF THE BOXES.") }); it([[182, F, 17], [190, F, 11]]);
    // 5. despacho
    e("posto", 201, F); carro(203.4); pilha(206.4); e("caixar", 214, F, { raio: 74 }); e("caixar", 219, F, { raio: 60, forte: 1 }); e("passa", 208, F, { dir: 1, fala: P("DESTINATÁRIO NÃO ENCONTRADO!", "RECIPIENT NOT FOUND!") }); est(210); e("esteira", 220, F - 10, { w: 10, v: 1.2, fina: 1 }); e("esteira", 233, F - 8, { w: 9, v: -1.1, fina: 1 }); it([[220, F - 10, 17], [224, F - 10, 0], [233, F - 8, 7], [228, F, 0]]); e("fera", 230, F, { n: "dilofoc", raio: 3, visao: 9 }); palete(239.5); engr(245); e("raptor", 247, F, { cor: "raptoro", dir: -1, forte: 1, casa: 12 }); e("quebra", 247, F - 10, { w: 3 }); ponte(250, F - 13, 5); it([[252, F - 13, 16], [240, F - 7, 11], [251, F, 0], [255, F, 9]]); o(6, 226, F - 15); o(6, 243, F - 15); e("posto", 257, F);
    // 6. a luta
    est(264); est(314); engr(270.5); engr(307.5); ponte(273, F - 6, 8); ponte(284, F - 9, 10); ponte(297, F - 6, 8); o(6, 280, F - 13); o(6, 297, F - 13); e("arena", 263, F, { x0: 262, x1: 316, aberta: 1, musica: "cartas", chefe: (x, y) => new Carteiro(x, y) }); it([[276, F - 6, 0], [302, F - 6, 0], [289, F - 9, 7], [289, F, 1]]); palete(320.4); e("portao", 326, F); e("saida", 326, F, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};