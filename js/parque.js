// Jurassic Finds 2, fase 3: o parque clandestino. Trapiche e trilha > cercados pequenos > primeiro curral > pátio, com o dono do parque > Torossauro > segundo curral > beira do lago > Espinossauro
"use strict";
const FOLHAS = ["#2c7434", "#57ac34", "#a8d474", "#1c4a28", "#8a6a34"], AGUA_LAGO = ["#141430", "#2c6c78", "#e0946c"], AGUA_IGARAPE = ["#24301c", "#5c6c3c", "#c8d0a0"];

// ------------------------------------------------------------------ fundos: mata de manhã, pátio à tarde com a chuva chegando, lago ao anoitecer
function raioLago(C, cam, t, sobe) { // o relâmpago aparece só no céu
  const r = J.relamp; if (!(r > 0)) return; const c = V.c, h = Math.round(126 + sobe * .1), x0 = Math.round((.12 + J.raioX * .76) * V.W); c.globalAlpha = r > 17 ? .3 : r > 14 ? .06 : r > 8 ? .22 : r / 60; c.fillStyle = "#b4fff0"; c.fillRect(0, 0, V.W, h); c.globalAlpha = 1; if (r < 8) return; let x = x0; for (let y = 0; y < h - 6; y += 7) { const n = x + Math.round((ruido1(y * 3.7 + J.raioX * 99) - .5) * 17); c.fillStyle = "#74e8d8"; c.fillRect(Math.min(x, n) - 1, y, Math.abs(n - x) + 4, 7); c.fillStyle = "#ffffff"; c.fillRect(Math.round((x + n) / 2), y, 2, 7); x = n; }
}
Object.assign(CENARIOS, {
  parque: { chao: 44, l: [["pano", "pano_mata", { y: -26, vy: .1 }], ["solta", "parquem", { v: .45, base: 157, vy: .6, vao: [50, 150] }]] },
  patio: { chao: 44, l: [["pano", "pano_patio", { y: -26, vy: .1 }], ["solta", "patiom", { v: .45, base: 157, vy: .6, vao: [60, 170] }]] },
  lagop: { chao: 44, l: [["pano", "pano_lago", { y: -28, vy: .1 }], ["faz", raioLago]] }
});
PECAS.parquem = ["meio2_mata", [[2, 0, 79, 143], [81, 104, 12, 39]], [[93, 38, 54, 105], [81, 38, 12, 66]], [[147, 17, 75, 126], [222, 17, 14, 90]], [[236, 89, 60, 54], [222, 109, 14, 34]], [[301, 36, 50, 107], [351, 36, 6, 60]], [[357, 98, 85, 45], [351, 110, 6, 33]], [[442, 10, 59, 133], [430, 10, 12, 80]]];
PECAS.patiom = ["meio2_cercado", [[2, 22, 111, 98]], [[116, 63, 64, 57], [180, 60, 13, 60]], [[193, 0, 42, 120], [180, 0, 13, 40]], [[235, 29, 81, 91]], [[320, 70, 36, 50]], [[365, 11, 57, 109]]];
class Tronco { // sumaúma enorme que esconde a troca de cenário
  constructor(x, y) { Object.assign(this, { x, y, fundao: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) { const im = IMT("meio2_mata"); if (!im || !im.width) return; const x = Math.round(this.x - c.x) - 41, y = Math.round(this.y - c.y) + 5, k = V.c; if (x < -100 || x > V.W + 10) return; k.drawImage(im, 2, 0, 79, 143, x, y - 143, 79, 143); for (let t = y - 143, v = 1; t > 0; t -= 64, v = !v) { k.save(); k.translate(x, t); if (v) k.scale(1, -1); k.drawImage(im, 2, 0, 79, 64, 0, v ? 0 : -64, 79, 64); k.restore(); } }
}
class Clima { // a chuva começa quando a gente chega ao lago
  constructor(x, y) { Object.assign(this, { x, y, sempre: true }); }
  passo() { const d = J.jog.x > this.x; if (d === !!J.mapa.tempestade) return; J.mapa.tempestade = d; HALO.cor = d ? "#4c6488" : "#0c1020"; if (d) Som.fx("trovao"); }
  desenhar() { }
}
class Enf { // cerca, placa, porteira: entra na frente dos bichos do curral
  constructor(x, y, o) { Object.assign(this, { x, y, f: o.f || "cerca", q: o.q || 0, dy: o.dy == null ? 3 : o.dy, vira: !!o.vira, id: o.id, cai: o.cai, sempre: !!o.id, largo: true }); }
  ligar() { if (this.foi) return; this.foi = 1; this.q = this.cai; Som.fx("quebra"); Som.fx("corrente"); J.trem(8); jorra(this.x, this.y - 50, 26, 3.6, MADEIRA, { tam: 3, vida: 54 }); for (let i = -3; i < 4; i++) J.fx(14, this.x + i * 16, this.y - 4); }
  passo() { }
  desenhar(c) { const x = this.x - c.x; if (x < -140 || x > V.W + 140) return; spr("obj_" + this.f, this.q, x, this.y - c.y + this.dy, this.vira); }
}
class LampL { // poste com lâmpada na beira do lago
  constructor(x, y, o) { Object.assign(this, { x, y, v: !!(o && o.vira), t: x % 83, largo: true }); }
  passo() { this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -60 || x > V.W + 60) return; spr("obj_lago", 7, x, y, this.v); if (this.t % 190 > 8 || this.t & 2) halo(x + (this.v ? -19 : 19), y - 103, 24, "#ffd880"); }
}

// ------------------------------------------------------------------ armadilha, vigia da torre e laçador
class Arapuca { // rede escondida nas folhas: dá para ver a corda subindo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, est: 0, largo: true }); }
  passo() { this.t++; const j = J.jog; if (this.est || Math.abs(j.x - this.x) > 11 || !j.chao || Math.abs(j.y - this.y) > 6 || j.inv > 0 || j.est === "morto") return; this.est = 1; this.t = 0; Som.fx("rede"); Som.fx("mola"); jorra(this.x, this.y - 6, 18, 2.8, FOLHAS, { tam: 3, vida: 50 }); j.preso = 150; j.vx = 0; j.est = "livre"; j.drenar(4); J.aviso(P("REDE NAS FOLHAS! APERTE TUDO PARA SE SOLTAR!", "NET UNDER THE LEAVES! MASH BUTTONS TO BREAK FREE!")); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -40 || x > V.W + 40) return; const s = this.est ? Math.round(Math.sin(this.t * .08) * Math.max(0, 6 - this.t * .02)) : 0; k.fillStyle = "#c8a868"; for (let q = y - (this.est ? 74 : 4); q > -4; q -= 3) k.fillRect(x + 13 + Math.round(s * (y - q) / 120), q - 3, 1, 2); if (this.est) { k.fillRect(x + 11 + s, y - 76, 5, 5); return; } for (let i = 0; i < 30; i++) { const a = ruido1(i * 3.3 + this.x), b = ruido1(i * 7.9 + 1), h = 7 * (1 - Math.abs(a - .5) * 1.6); k.fillStyle = i < 10 ? "#1c3418" : FOLHAS[i % 5]; k.fillRect(Math.round(x - 17 + a * 32), Math.round(y - 1 - b * h), 5, 2); } }
}
Object.assign(CAPA, { 7: { arma: 38, fim: 34, espera: 70, ve: 240 }, 8: { arma: 40, fim: 46, espera: 58, ve: 172 } });
class Vigia extends Capan { // varre a trilha com o holofote; se a luz pegar a gente, vem rede
  constructor(x, y, o) { super(x, y, Object.assign({ k: 7, fixo: 1 }, o)); Object.assign(this, { cy: o.chao * T, amp: (o.amp || 7) * T, g: o.fase || 0, lx: x, viuT: 0, largo: true }); }
  passo() {
    if (this.base()) { this.apaga = 1; return; } this.apaga = 0; const j = J.jog, v = DIFI[J.dif].vel, K = this.K, vivo = j.est !== "morto"; this.vx = 0; this.grav();
    if (this.est === "mira") { this.lx += lim(j.x - this.lx, -2.4, 2.4); this.dir = Math.sign(j.x - this.x) || this.dir; const s = Math.round(K.arma / v); if (this.t === s) { Som.fx("rede"); const n = lim(Math.hypot(j.x - this.x, j.y - this.y) / 4, 20, 58); J.novo(new RedeT(this.x + this.dir * 18, this.y - 30, (j.x + j.vx * 8 - this.x - this.dir * 18) / n, (j.y - 18 - this.y + 30 - .03 * n * n) / n, false)); } if (this.t > s + K.fim) { this.est = "ronda"; this.t = 0; this.viuT = -K.espera; } return; }
    this.g += .012 * v; this.lx += lim(this.x + Math.sin(this.g) * this.amp - this.lx, -2, 2); this.dir = this.lx < this.x ? -1 : 1;
    const na = vivo && ((Math.abs(j.x - this.lx) < 27 && j.y > this.cy - 40 && j.y < this.cy + 30) || (Math.abs(j.x - this.x) < 130 && Math.abs(j.y - this.y) < 40)); if (this.viuT < 0) this.viuT++; else if (na) { if (++this.viuT === 2) Som.fx("guarda"); if (this.viuT > 18 / v) { this.est = "mira"; this.t = 0; if (!Vigia.disse) { Vigia.disse = 1; J.aviso(P("O HOLOFOTE PEGOU VOCÊ! LÁ VEM REDE!", "THE SEARCHLIGHT GOT YOU! A NET IS COMING!")); } } } else if (this.viuT > 0) this.viuT--;
  }
  desenhar(c) {
    if (!this.apaga && !V.tinta) { const k = V.c, x = this.x - c.x + this.dir * 14, y = this.y - c.y - 62, X = this.lx - c.x, Y = this.cy - c.y, cor = this.est === "mira" ? "#ff8a4c" : "#fff2a8"; if (X > -140 && X < V.W + 140) { k.fillStyle = xadrez(3, cor); k.beginPath(); k.moveTo(x - 3, y); k.lineTo(x + 3, y); k.lineTo(X + 30, Y); k.lineTo(X - 30, Y); k.fill(); k.fillStyle = xadrez(7, cor); for (let i = -4; i < 4; i++) { const w = Math.round(30 * Math.sqrt(1 - i * i / 17)); k.fillRect(Math.round(X - w), Math.round(Y + i), w * 2, 1); } halo(x, y, 13, cor); } } super.desenhar(c);
  }
}
class Laco { // corda do laçador: pule por cima. Quem pula na hora certa faz ele tropeçar
  constructor(e, d) { Object.assign(this, { e, d, x: e.x + d * 16, y: e.y - 25, t: 0, est: "vai", proj: true, sempre: true }); }
  passo() {
    const j = J.jog, e = this.e; this.t++; if (e.morto || e.fora) { this.morto = true; return; }
    if (this.est === "vai") { this.x += this.d * 4.4; const a = Math.abs(j.x - this.x); if (a < 9 + j.mw && this.y + 7 > j.y - j.alt && this.y - 5 < j.y && j.est !== "morto" && j.inv <= 0 && !J.fimT) { this.est = "puxa"; this.t = 0; Som.fx("rede"); return; } if (a < 14 && j.y <= this.y - 3) this.pulou = 1; if (this.t > 34 || J.mapa.cheio(this.x, this.y)) { this.est = "volta"; this.t = 0; } return; }
    if (this.est === "volta") { this.x += (e.x + this.d * 14 - this.x) * .14; if (this.t === 10 && this.pulou) { e.tonto = 110; e.vy = -2.6; e.vx = -this.d; e.chao = false; e.est = "ronda"; Som.fx("mola"); Som.fx("guarda"); J.aviso(P("ELE TROPEÇOU NA PRÓPRIA CORDA!", "HE TRIPPED ON HIS OWN ROPE!")); this.morto = true; } if (this.t > 24) this.morto = true; return; }
    const al = e.x + this.d * 30, s = Math.sign(al - j.x); this.x = j.x; this.y = j.y - 22; if (Math.abs(al - j.x) > 6 && this.t < 46) { const n = j.x + s * 2.5; if (!J.mapa.cheio(n + s * j.mw, j.y - 10)) j.x = n; if (this.t % 6 === 0) J.fx(14, j.x, j.y - 2); return; } j.ferir(8, e.x, true); this.morto = true;
  }
  desenhar(c) { const k = V.c, x0 = this.e.x + this.d * 16 - c.x, y0 = this.e.y - 32 - c.y, x1 = this.x - c.x, y1 = this.y - c.y, n = Math.max(1, Math.abs(x1 - x0) | 0); for (let i = 0; i <= n; i += 2) { const f = i / n; k.fillStyle = i & 4 ? "#e0b878" : "#a87840"; k.fillRect(Math.round(x0 + (x1 - x0) * f), Math.round(y0 + (y1 - y0) * f + Math.sin(f * Math.PI) * 5), 2, 1); } spr("trecosp", 2, x1 + this.d * 8, y1 + 6, this.d < 0); }
}
{ const antes = Capan.prototype.solta; Capan.prototype.solta = function (dx, a, j) { if (this.k !== 8) return antes.call(this, dx, a, j); Som.fx("lanca"); J.novo(new Laco(this, this.dir)); }; }
class Reforco { // quando a manivela gira, a turma toda corre para cima da gente
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, l: o.l, sempre: true }); }
  ligar() { if (this.foi) return; this.foi = 1; Som.fx("sirenep"); for (const [X, k, d] of this.l) { const e = J.novo(new Capan(X * T, this.y, { k, dir: d })); e.viu = true; e.susto = 20; e.vy = -2; e.chao = false; } }
  passo() { }
  desenhar() { }
}

// ------------------------------------------------------------------ o bando de Parassaurolofos: solte, e eles atropelam quem estiver na frente
CALMO.parav = { anda: [0, 1, 2, 3], parado: 8, come: 10, chama: 9, susto: 11, corre: [4, 5, 6, 7], voz: "parav", nome: P("PARASSAUROLOFO", "PARASAUROLOPHUS") };
function atropela(x, y, d, r) { // devolve 1 se jogou gente longe, 2 se quebrou barreira
  let n = 0; for (const e of J.ents.slice()) { if (e.morto) continue; if (e instanceof Cerca) { if (!e.foi && Math.abs(e.x - x) < r + e.w * 8 && Math.abs(e.y - y) < 40) { e.quebra(d); n = 2; } continue; } if (!e.inimigo || !e.levar || e.fora || e.chefe || Math.abs(e.x - x) > r || Math.abs(e.y - y) > 62) continue; e.levar("chute", 9, d); e.vy = -sorte(4.8, 6.6); e.vx = d * sorte(2.4, 4.6); e.chao = false; if (e.humano) { e.caido = true; J.nocautes++; } Som.fx("acerto"); Som.fx("chute"); J.trem(4); jorra(e.x, e.y - 24, 10, 3, PEDRISCO, { tam: 2, vida: 30 }); n = n || 1; } return n;
}
class Parav extends Calmo {
  constructor(x, y, o) { super(x, y, Object.assign({ n: "parav" }, o)); Object.assign(this, { fase: 0, i: o.i || 0, ate: (o.ate || 0) * T, filho: o.filho ? .64 : 1, longe: true, R: lomboDe("parav_corre"), v0: this.v }); if (o.filho) { this.a *= .64; this.b *= .64; this.pw *= .64; } }
  levar() { return false; } // o dardo passa: ninguém atrapalha a mira
  ligar() { if (this.fase) return; this.fase = 1; this.t = 0; this.v = 0; }
  passo() {
    const f = this.fase, j = J.jog, d = () => (j.x - this.cx) * this.dir / this.filho; if (!f || f === 4) { super.passo(); this.pa = perfil(this.L, d()) * this.filho; return; } this.t++; const ox = this.cx, od = this.dir, perto = Math.abs(j.x - this.cx) < 300;
    if (f === 1) { this.dir = 1; if (this.t === 6 + this.i * 9 && perto) Som.fx("parav", .1); if (this.t > 34 + this.i * 15) { this.fase = 2; this.t = 0; } }
    else if (f === 2) { this.v = aprox(this.v, 3.4 + this.i % 2 * .12, .11); this.cx += this.v; this.an += this.v * .045; if (this.t % 9 === 0) { J.fx(14, this.cx - 40, this.y - 2); if (perto) { Som.fx("passo", .1); J.trem(3); } } if (this.t % 70 === 10 && perto) Som.fx("parav", .8); atropela(this.cx + 66 * this.filho, this.y, 1, 42); if (this.cx >= this.ate - this.i * 62) { this.fase = 3; this.t = 0; } }
    else if (f === 3) { this.v = aprox(this.v, 0, .13); this.cx += this.v; if (this.t % 6 === 0) J.fx(14, this.cx + 50, this.y - 2); if (this.v <= 0) { this.fase = 4; this.v = .45; this.x0 = this.cx - 46; this.x1 = this.cx + 46; this.pausa = 200; this.t = this.i * 90; if (!this.i) J.pontos += 3; } }
    this.pos(); this.dx = this.dir === od ? this.cx - ox : 0; this.pa = perfil(f === 2 ? this.R : this.L, d()) * this.filho;
  }
  desenhar(c) {
    const f = this.fase, K = this.k, t = this.t, x = this.cx - c.x; if (x < -140 || x > V.W + 140) return; let q; if (f === 1) q = 11; else if (f === 2) q = K.corre[Math.floor(this.an * 1.7) % 4]; else if (f === 3) q = 16; else if (this.pausa > 0) q = t % 640 > 300 && t % 640 < 350 ? 9 : f === 4 && t % 520 < 130 ? 19 : (t + this.i * 170) % 700 > 560 ? 12 : this.pausa % 200 > 60 ? 10 : 8; else q = K.anda[Math.floor(this.an * 2) % 4]; spr("parav", q, x, this.y - c.y + 3, this.dir < 0, this.filho < 1 ? { esc: this.filho } : null);
  }
}
class Manivela { // gira a manivela e, depois de um tempinho, a porteira cai
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, gira: o.gira || 40, txt: o.txt, raio: 28, t: 0, on: 0, largo: true, sempre: true }); }
  usar() { if (this.on) return false; this.on = 1; this.t = 0; Som.fx("alavanca"); Som.fx("corrente"); J.acionar(this.id + "r"); if (this.txt) J.aviso(this.txt); return true; }
  passo() { const j = J.jog; if (this.on === 1) { if (++this.t % 14 === 0) { Som.fx("corrente", .1); J.trem(1.6); } if (this.t > this.gira) { this.on = 2; J.acionar(this.id); J.aviso(P("O BANDO ESTÁ SOLTO! DEIXE ELES PASSAREM!", "THE HERD IS LOOSE! LET THEM RUN!")); } return; } if (!this.on && Math.abs(j.x - this.x) < 28 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 40 }; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -80 || x > V.W + 80) return; spr("obj_cerca", 5, x + (this.on === 1 ? (this.t >> 1 & 1) : 0), y + 3); if (this.on === 1) { const k = V.c, w = Math.round(34 * this.t / this.gira); k.fillStyle = "#000"; k.fillRect(Math.round(x - 18), Math.round(y - 94), 36, 5); k.fillStyle = "#ffce34"; k.fillRect(Math.round(x - 17), Math.round(y - 93), w, 3); } else if (!this.on && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 30) txt(P("SOLTE O BANDO!", "FREE THE HERD!"), x, y - 98, "ouro", 1, "c"); }
}

// ------------------------------------------------------------------ jaula que era melhor não abrir
class JaulaN extends JaulaP {
  constructor(x, y, o) { super(x, y, o); this.o.cria = () => { for (const d of [-1, 1]) { const e = J.novo(new Ypu(this.x + d * 20, this.y - 14, { dir: d, casa: 9, fraco: d > 0 })); e.viu = true; e.ruge = 30; e.vy = -3.4; e.vx = d * 1.5; e.chao = false; } Som.fx("ypu"); }; }
  dentro(c) { const x = this.x - c.x, y = this.y - c.y - 18; spr("ypu", this.t % 330 > 96 && this.t % 330 < 150 ? 9 : 8, x, y, this.t % 700 > 350); }
  desenhar(c) { const r = this.raio; this.raio = 1e9; super.desenhar(c); this.raio = r; if (!this.aberta && !V.tinta) { const x = this.x - c.x, y = this.y - c.y - this.h - 14; if ((J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > this.raio) { V.c.fillStyle = "rgba(10,8,14,.7)"; V.c.fillRect(Math.round(x - 40), Math.round(y - 2), 80, 11); txt(P("NÃO SOLTE!", "DO NOT OPEN!"), x, y, "verm", 1, "c"); } } }
}

// ------------------------------------------------------------------ Torossauro: solte as duas correntes, suba nas costas e deixe ele abrir caminho
class PortaoA extends Cerca { // portão de aço do cercado grande
  constructor(x, y, o) { super(x, y, Object.assign({ w: 2, h: 10 }, o)); }
  passo() { }
  quebra(d) { if (this.foi) return; super.quebra(d); Som.fx("lataria"); Som.fx("estrondo"); Ctl.vibra(220); for (let i = 0; i < 5; i++) jorra(this.x, this.y - 20 - i * 24, 9, 4.6, ["#8a5a34", "#5c3c24", "#c88a50", "#e0b478"], { tam: 4, vida: 74 }); }
  desenhar(c) { const x = this.x - c.x; if (x < -120 || x > V.W + 120) return; spr("obj_cerca", this.foi ? 7 : 6, x, this.y - c.y + 3); }
}
class PosteC { // poste com corrente e cadeado
  constructor(x, y, o) { Object.assign(this, { x, y, vira: !!o.vira, raio: 24, largo: true, sempre: true }); }
  usar() {
    if (this.foi) return false; if (!J.mapa.chave) { Som.fx("nao"); J.aviso(P("TRANCADO! O DONO DO PARQUE TEM A CHAVE.", "LOCKED! THE PARK OWNER HAS THE KEY.")); return true; }
    this.foi = 1; Som.fx("corrente"); Som.fx("jaula"); J.trem(4); jorra(this.x, this.y - 40, 16, 3, FAGULHA, { tam: 2, vida: 34 }); const b = J.ents.find(e => e instanceof Toros); if (b && ++b.livre === 2) b.solta(); else J.aviso(P("UMA JÁ FOI! FALTA A OUTRA CORRENTE.", "ONE DOWN! ONE MORE CHAIN TO GO.")); return true;
  }
  passo() { const j = J.jog; if (!this.foi && Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 44 }; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -120 || x > V.W + 120) return; spr("obj_placa", this.foi ? 7 : 6, x, y, this.vira); if (!this.foi && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 26) txt(P("SOLTE!", "FREE!"), x, y - 100, "ouro", 1, "c"); }
}
class Toros {
  constructor(x, y, o) { Object.assign(this, { cx: x, y, A: lomboDe("toros"), D: lomboDe("toros_deita"), k: 1, est: "preso", livre: 0, t: 0, an: 0, v: 0, dir: 1, ate: o.ate * T, para: o.para * T, plataforma: true, largo: true, sempre: true, dx: 0, dy: 0, pa: 100, golpe: 0, nome: P("TOROSSAURO", "TOROSAURUS") }); this.pos(); if (J.jog && J.jog.x > this.ate) { this.cx = this.ate; this.est = "fica"; this.t = 200; this.pos(); } }
  pos() { const L = this.k < .5 ? this.D : this.A; this.a = L[0][0]; this.b = L[L.length - 1][0]; this.pw = (this.b - this.a) / 2; this.x = this.cx + (this.a + this.b) / 2; }
  solta() { espera_(this, "urra"); J.aviso(P("O TOROSSAURO ESTÁ LIVRE! SAIA DA FRENTE DO PORTÃO!", "THE TOROSAURUS IS FREE! STAY AWAY FROM THE GATE!")); }
  passo() {
    this.t++; const j = J.jog, ox = this.cx, e = this.est, em = j.plat === this, perto = Math.abs(j.x - this.cx) < 320; if (this.golpe > 0) this.golpe--;
    const anda = v => { this.v = aprox(this.v, v, .08); this.cx += this.v; this.an += this.v * .042; const p = Math.floor(this.an * 2); if (p !== this.pas) { this.pas = p; if (perto && this.v > .3) { Som.fx("passo", .12); J.trem(this.v > 2 ? 4 : 2); J.fx(14, this.cx + (p & 1 ? 60 : -50), this.y - 2); } } };
    if (e === "preso") { if (this.t % 420 === 200 && perto) Som.fx("toros", 2); }
    else if (e === "urra") { if (this.t === 14) { Som.fx("toros"); J.trem(10); Ctl.vibra(180); } if (this.t > 78) espera_(this, "carga"); }
    else if (e === "carga") { anda(3.5); const n = atropela(this.cx + 128, this.y, 1, 34); if (n) this.golpe = 34; if (n === 2) espera_(this, "bate"); if (this.cx > this.para) espera_(this, "deita"); }
    else if (e === "bate") { anda(this.t < 30 ? .5 : 1.7); if (atropela(this.cx + 140, this.y, 1, 34)) this.golpe = 30; if (this.cx > this.para) espera_(this, "deita"); }
    else if (e === "deita") { this.v = 0; this.k = Math.max(0, this.k - .03); if (this.t === 40) { Som.fx("toros2"); J.aviso(P("ELE DEITOU PARA VOCÊ SUBIR! USE O FENO DE DEGRAU.", "HE LAY DOWN FOR YOU! USE THE HAY AS A STEP.")); } this.em = em && j.x > this.cx - 88 ? (this.em || 0) + 1 : 0; if (this.em > 22 || j.x > this.cx + 330) { espera_(this, "levanta"); Som.fx("toros2"); } }
    else if (e === "levanta") { this.k = Math.min(1, this.k + .028); if (this.k >= 1) { espera_(this, "anda"); J.aviso(P("SEGURE FIRME! ELE ABRE O CAMINHO.", "HOLD ON! HE WILL CLEAR THE WAY.")); } }
    else if (e === "anda") { anda(j.x < this.cx - 330 || J.mortoT ? 0 : this.golpe > 0 ? .6 : 1.65); const n = atropela(this.cx + 142, this.y, 1, 38); if (n) { this.golpe = 32; this.gq = n; if (this.t > (this.falou || 0)) { this.falou = this.t + 120; Som.fx("toros"); } } if (this.cx >= this.ate) { espera_(this, "fica"); Som.fx("toros"); J.pontos += 4; J.resgates++; } }
    else if (e === "fica") { this.v = 0; if (this.t > 150) this.k = Math.max(0, this.k - .03); if (this.t % 600 === 400 && perto) Som.fx("toros2", 4); }
    this.pos(); this.dx = this.cx - ox; if (em && j.x > this.cx - 34) { j.x = this.cx - 34; if (j.vx > 0) j.vx = 0; } const d = j.x - this.cx; this.pa = perfil(this.A, d) * this.k + perfil(this.D, d) * (1 - this.k);
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.cx - c.x; if (x < -190 || x > V.W + 190) return; let q; if (e === "preso") q = t % 420 > 190 && t % 420 < 260 ? 9 : t % 210 > 140 ? 14 : t % 300 > 240 ? 11 : 8; else if (e === "urra") q = t < 12 ? 15 : 9; else if (e === "carga") q = 4 + Math.floor(this.an * 1.6) % 4; else if (e === "bate" && t < 34) q = 12; else if (this.k < .5) q = e === "fica" && t > 700 ? 18 : 17; else if (e === "fica") q = t < 100 ? 19 : 8; else if (e === "levanta" || e === "deita") q = 8; else if (this.golpe > 0) q = this.gq === 2 ? 12 : 13; else q = this.v > .2 ? Math.floor(this.an * 2) % 4 : 16; spr("toros", q, x, this.y - c.y + 4);
    if (e === "deita" && t > 30 && !V.tinta && (J.t >> 4) & 1) { txt(P("SUBA!", "CLIMB!"), x - 86, this.y - c.y - 150, "ouro", 1, "c"); J.seta(x - 86, this.y - c.y - 134, true); }
  }
}
const jaPassou = (e, f) => J.jog && J.jog.x > e.X + 60 ? null : f(); // voltou por um ponto depois daqui: isto já aconteceu
class Nada_ { constructor() { this.morto = true; } passo() { } desenhar() { } }

function muniCai(b) { // ninguém fica sem dardo no meio da luta
  const j = J.jog, L = J.trava; if (!L || J.t % 150 || j.muni[0] > 8 || J.ents.some(e => e instanceof Item && e.q === 0 && !e.morto && e.x > L[0] && e.x < L[1] && Math.abs(e.x - j.x) < 170 && Math.abs(e.y - j.y) < 96)) return; for (const e of J.ents) if (e.sola) e.morto = true; J.novo(Object.assign(new Item(lim(j.x + (j.x < (L[0] + L[1]) / 2 ? 60 : -60), L[0] + 40, L[1] - 40), J.cam.y + 10, 0, { cai: 1 }), { sola: 1 })); // a caixa que ficou para trás, fora da tela, some e cai outra perto
}
// ------------------------------------------------------------------ o dono do parque: metralhadora em cima do caminhão, depois no chão
class BalaD {
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.x += this.vx; if (J.mapa.cheio(this.x, this.y) || this.t > 120) { this.morto = true; J.fx(2, this.x, this.y, { vida: 4, esc: .6 }); return; } if (acertou(this, 4, 3) && J.jog.ferir(7, this.x - this.vx * 3)) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), s = Math.sign(this.vx); k.fillStyle = "#ff8a24"; k.fillRect(x - (s > 0 ? 14 : 0), y - 2, 14, 3); k.fillStyle = "#fff8c0"; k.fillRect(x - (s > 0 ? 8 : 0), y - 2, 8, 2); }
}
class CaixaFg { // caixa de rojão: cai, a pavio corre, e sai foguete para todo lado
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, p: 0, proj: true, sempre: true }); }
  passo() { this.t++; if (!this.p) { this.vy += .17; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null; if (p != null) { this.y = p; this.p = 1; Som.fx("caixa"); } return; } this.p++; if (this.p % 5 === 0) J.fx(2, this.x + 9, this.y - 24, { vida: 5, esc: .6 }); if (this.p < 46) return; this.morto = true; Som.fx("estoura"); J.trem(6); jorra(this.x, this.y - 12, 16, 3.4, MADEIRA, { tam: 3, vida: 40 }); for (const [a, b] of [[-3.2, 0], [3.2, 0], [-2.4, -2], [2.4, -2], [-.8, -3.4], [.8, -3.4]]) J.novo(new Rojao(this.x, this.y - 9, a, b)); if (Math.hypot(J.jog.x - this.x, J.jog.y - 16 - this.y) < 34) J.jog.ferir(9, this.x, true); }
  desenhar(c) { const tr = this.p > 24 && this.p & 2 ? 1 : 0; spr("obj_patio", 7, this.x - c.x + tr, this.y - c.y + 1, false, this.p ? { esc: .8 } : { esc: .8, giro: this.t * .14 * (Math.sign(this.vx) || 1) }); if (this.p && this.p & 8) txt("!", this.x - c.x, this.y - c.y - 42, "verm", 1, "c"); }
}
class Rojao {
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vx += Math.sin(this.t * .5 + this.x) * .05; if (this.vy) this.vy += .02; this.x += this.vx; this.y += this.vy; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: escolha(FAGULHA), tam: 2, vx: -this.vx * .2, vy: sorte(-.3, .3), g: .04, vida: 16 }); if (this.t > 54 || J.mapa.cheio(this.x, this.y)) { this.morto = true; Som.fx("tapa"); jorra(this.x, this.y, 12, 2.6, ["#ff5734", "#ffce34", "#74ffe8", "#ffffff"], { tam: 2, vida: 26, g: .05 }); return; } if (acertou(this, 5, 6) && J.jog.ferir(7, this.x)) this.morto = true; }
  desenhar(c) { spr("trecosp", 0, this.x - c.x, this.y - c.y + 2, false, { giro: Math.atan2(this.vy, this.vx) }); }
}
class CaixaD { // caixa de transporte: esconde a gente das balas até se despedaçar
  constructor(x, y) { Object.assign(this, { x, y, hp: [170, 130, 110][J.dif], b: 0, largo: true, sempre: true }); this.pôr(CHEIO); some(J.mapa, Math.round(x / T) - 2, y / T - 3, 4, 3); }
  pôr(v) { const a = Math.round(this.x / T) - 2, b = this.y / T; for (let i = 0; i < 4; i++) for (let k = 1; k < 4; k++) J.mapa.pôr(a + i, b - k, v); }
  leva() { this.b = 4; if (--this.hp > 0) return; this.foi = 1; this.pôr(VAZIO); Som.fx("quebra"); J.trem(6); for (const d of [-20, 0, 20]) jorra(this.x + d, this.y - 24, 10, 3.6, MADEIRA, { tam: 4, vida: 54 }); if (!CaixaD.deu || J.t - CaixaD.deu > 300) { CaixaD.deu = J.t; J.novo(new Item(this.x, this.y - 30, 17, { cai: 1 })); } }
  passo() { if (this.b > 0) this.b--; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -80 || x > V.W + 80) return; if (this.foi) return spr("obj_patio", 6, x, y + 3); spr("obj_patio", 4, x + (this.b > 0 ? (J.t & 2 ? 1 : -1) : 0), y + 2); }
}
class Caminhao { constructor(x, y) { Object.assign(this, { x, y, longe: true, largo: true }); } passo() { } desenhar(c) { spr("obj_patio", 0, this.x - c.x, this.y - c.y + 4); } }
class RaioD { // a linha das balas, por cima de tudo
  constructor(d) { Object.assign(this, { d, x: d.x, y: d.y, naFrente: true, largo: true, sempre: true }); }
  passo() { if (this.d.vd <= 0) this.morto = true; }
  desenhar(c) {
    const D = this.d, k = V.c; if (V.tinta || !D.alto || !/mira|varre/.test(D.est)) return; const x0 = D.bx - c.x, y0 = D.by - c.y, [X, Y] = D.bate(D.tx), x1 = X - c.x, y1 = Y - c.y, L = Math.hypot(x1 - x0, y1 - y0), u = (x1 - x0) / L, w = (y1 - y0) / L;
    if (D.est === "mira") { k.fillStyle = J.t & 4 ? "#ff5734" : "#ffce34"; for (let i = 8; i < L; i += 9) k.fillRect(Math.round(x0 + u * i), Math.round(y0 + w * i), 2, 2); if (J.t & 8) txt("!", D.tx - c.x, D.y0 - c.y - 30, "verm", 1, "c"); return; }
    for (let i = (J.t * 11) % 46; i < L; i += 46) { k.strokeStyle = "#ff9a34"; k.lineWidth = 3; k.beginPath(); k.moveTo(x0 + u * i, y0 + w * i); k.lineTo(x0 + u * Math.min(L, i + 20), y0 + w * Math.min(L, i + 20)); k.stroke(); k.strokeStyle = "#fffbd0"; k.lineWidth = 1; k.stroke(); } if (J.t & 2) spr("fx", 2, x0, y0 + 6, true, { esc: .8 });
  }
}
class Dono extends Bicho {
  constructor(x, y, o) { super(x, y - 60, 17, 56, 1e9); Object.assign(this, { chefe: true, grande: true, largo: true, sempre: true, est: "espera", dir: -1, y0: y, X0: x, A: [o.x0 * T, o.x1 * T], alto: 1, sd: 1, n: 0, nome: P("O DONO DO PARQUE", "THE PARK OWNER"), vidaMax: [28, 38, 44][J.dif] }); this.vd = this.vidaMax; this.tx = this.A[0] + 40; }
  get longe() { return !!this.alto; } get fora() { return this.vd <= 0; } get bx() { return this.x + this.dir * 26; } get by() { return this.y - 24; }
  partes() { return /espera|fala|gira|fim/.test(this.est) ? [] : [[this.x, this.y, 19, this.est === "baixa" ? 46 : 56]]; }
  levar(t, f) {
    if (/espera|fala|desce|gira|fim/.test(this.est)) return false; this.pisca = 7; if (t === "flash" || t === "rede") { if (this.est !== "quente") { espera_(this, "quente"); this.t = 40; } return true; } this.vd -= Math.min(f, 4) * (this.est === "quente" ? 1.6 : .6); if (t !== "dardo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; if (this.alto) { this.alto = 0; this.y = this.y0; this.x = Math.min(this.x, this.X0 - 40); } espera_(this, "gira"); Som.fx("metra"); J.trem(6); } return true;
  }
  acorda() { espera_(this, "fala"); this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("chefedono"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 700) e.morto = true; J.novo(new RaioD(this)); }
  bate(tx) { // onde a bala para: na caixa ou no chão
    const mx = this.bx, my = this.by, y0 = this.y0, h = x => my + (y0 - my) * (x - mx) / (tx - mx); let r = [tx, y0, null]; for (const e of J.ents) if (e instanceof CaixaD && !e.foi) for (const d of tx < mx ? [32, -32] : [-32, 32]) { const x = e.x + d; if ((x - tx) * (x - mx) < 0 && h(x) > e.y - 47 && Math.abs(x - mx) < Math.abs(r[0] - mx)) { r = [x, h(x), e]; break; } } return r;
  }
  mira_(d) { this.sd = d; this.tx = d > 0 ? this.A[0] + 14 : this.x - 60; espera_(this, "mira"); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = DIFI[J.dif].vel, e = this.est, t = this.t, [A, B] = this.A; muniCai(this);
    if (e === "espera") { if (t % 260 === 120 && a < 420) Som.fx("risada", 1); if (j.x > A + 64 && j.x < B && j.chao && j.est !== "morto") this.acorda(); return; }
    if (e === "fala") { J.cena = true; J.foco = { x: this.X0 - 60, y: this.y0 - 60 }; if (t === 16) { Som.fx("risada"); J.aviso(P("ESSES BICHOS SÃO MEUS! E AGORA VOCÊ TAMBÉM!", "THESE ANIMALS ARE MINE! AND NOW SO ARE YOU!")); } if (t > 70 && t < 104 && t % 5 === 0) { Som.fx("metra", .03); J.trem(3); J.fx(2, this.bx + 10, this.by - 26, { vida: 5 }); } if (t > 128) { J.cena = false; J.foco = null; this.mira_(1); J.aviso(P("ESCONDA-SE ATRÁS DAS CAIXAS! QUANDO A ARMA ESQUENTAR, SUBA NELAS E ATIRE!", "HIDE BEHIND THE CRATES! WHEN THE GUN OVERHEATS, CLIMB UP AND SHOOT!")); } return; }
    if (e !== "fala") J.foco = e === "fim" ? null : { x: lim((j.x + this.x) / 2, j.x - V.W / 2 + 34, j.x + V.W / 2 - 34) }; // a câmera mostra os dois
    if (e === "fim") { if (t % 90 === 20) J.fx(5, this.x + 10, this.y - 46, { vida: 20, esc: .6, vy: -.3 }); if (t === 130 && !J.mapa.chave) this.pega(); return; }
    if (e === "gira") { this.vx = 0; this.grav(); if (t < 92) { if (t % 5 === 0) { Som.fx("metra", .03); J.trem(3); const s = t % 20 < 10 ? 1 : -1; J.fx(2, this.x + s * 30, this.y - 30, { vida: 5 }); J.fx(0, this.x + s * 34, this.y - 30, { cor: "#ffce34", tam: 3, vx: s * 7, vy: sorte(-2.4, .3), vida: 26 }); } if (t === 8) J.aviso(P("A METRALHADORA DISPAROU SOZINHA!", "THE MACHINE GUN WENT OFF ON ITS OWN!")); return; } if (t === 92) { Som.fx("quebra"); Som.fx("caixa"); J.trem(9); jorra(this.x, this.y - 20, 22, 3.6, MADEIRA, { tam: 3, vida: 50 }); } if (t > 124) this.acaba(); return; }
    if (this.alto) {
      this.sob = j.x > this.x - 78 && e !== "desce" ? (this.sob || 0) + 1 : 0; if (this.sob === 64) { this.sob = -90; Som.fx("lanca"); J.novo(new CaixaFg(this.x + (j.x > this.x ? 14 : -14), this.y - 34, lim((j.x - this.x) / 44, -2, 2), -2.4)); if (!this.disse3) { this.disse3 = 1; J.aviso(P("EMBAIXO DELE CHOVE ROJÃO! VOLTE PARA AS CAIXAS.", "HE DROPS FIREWORKS BELOW! GO BACK TO THE CRATES.")); } }
      if (e === "mira") { if (t === 2) Som.fx("alavanca"); if (t > 48 / v) espera_(this, "varre"); return; }
      if (e === "varre") { this.tx += this.sd * 2.35 * v; if (t % 5 === 0) Som.fx("metra", .03); if (t % 4 === 0) J.trem(1.6); const [X, Y, q] = this.bate(this.tx); if (q) q.leva(); if (t % 3 === 0) { if (q) jorra(X, Y, 2, 2, MADEIRA, { tam: 2, vida: 18 }); else J.fx(14, X, Y - 3, { vida: 12 }); } if (j.x > Math.min(X, this.bx) - 6 && j.x < Math.max(X, this.bx)) { const h = this.by + (this.y0 - this.by) * (j.x - this.bx) / (this.tx - this.bx); if (h > j.y - j.alt && h < j.y + 2) j.ferir(7, this.x); } if (this.sd > 0 ? this.tx > this.x - 60 : this.tx < A + 14) { espera_(this, "quente"); Som.fx("nao"); } return; }
      if (e === "quente") { this.fuma(); if (t > 128) { if (this.vd < this.vidaMax * .6) { espera_(this, "desce"); Som.fx("guarda"); } else this.mira_(-this.sd); } return; }
      if (e === "desce") { const f = Math.min(1, t / 34), X = this.X0 - 84; if (t === 1) this.xa = this.x; this.x = this.xa + (X - this.xa) * f; this.y = this.y0 - 60 * (1 - f) - Math.sin(f * Math.PI) * 34; if (f < 1) return; this.y = this.y0; this.alto = 0; J.trem(8); Som.fx("passo"); for (const d of [-14, 14]) J.fx(14, this.x + d, this.y - 3); for (const q of J.ents) if (q instanceof CaixaD && !q.foi) { q.hp = 1; q.leva(); } espera_(this, "anda"); J.novo(new Item((A + B) / 2 - 80, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item((A + B) / 2 - 40, J.cam.y + 10, 0, { cai: 1 })); J.aviso(P("AGORA NO CHÃO: ABAIXE DAS RAJADAS ALTAS E PULE AS BAIXAS!", "NOW ON FOOT: DUCK THE HIGH BURSTS, JUMP THE LOW ONES!")); } return;
    }
    this.x = lim(this.x, A + 30, B - 30); const E = Math.round(40 / v);
    if (e === "anda") { this.encara(dx); const q = a > 200 ? 1 : a < 108 ? -1 : 0; this.vx = q * this.dir * 1.15; if (q < 0 && (this.x < A + 40 || this.x > B - 40)) this.vx = 0; this.grav(); this.an += Math.abs(this.vx) * .06; if (t > 34 / v) { this.n++; const l = this.vd < this.vidaMax * .3 ? ["mista", "joga", "mista", "quente"] : ["alta", "baixa", "joga", "quente", "baixa", "alta", "quente"]; espera_(this, l[(this.n - 1) % l.length]); if (this.est === "quente") Som.fx("nao"); } return; }
    if (e === "quente") { this.vx = 0; this.grav(); this.fuma(); if (t > 118) espera_(this, "anda"); return; }
    if (e === "joga") { this.vx = 0; if (t < 20) this.encara(dx, 0); this.grav(); if (t === 24) { Som.fx("lanca"); J.novo(new CaixaFg(this.x + this.dir * 22, this.y - 40, this.dir * lim(a / 52, 1, 4), -3.8)); } if (t > 54 / v) espera_(this, "anda"); return; }
    // rajadas: alta passa por cima de quem abaixa; baixa passa por baixo de quem pula
    this.vx = 0; this.grav(); if (t < E * .7) this.encara(dx, 0); if (t === 2) Som.fx("alavanca"); const G = 6, n = e === "mista" ? 4 : 5, tiro = (t0, y) => { const k = t - t0; if (k < 0 || k % G || k / G >= n) return; Som.fx("metra", .03); J.trem(2); J.novo(new BalaD(this.x + this.dir * 28, this.y0 - y, this.dir * 5 * v)); };
    if (e === "alta") { tiro(E, 35); if (t > E + G * n + 20) espera_(this, "anda"); } else if (e === "baixa") { tiro(E, 11); if (t > E + G * 4 + 26) espera_(this, "anda"); if (t - E === G * 4) this.t++; } else { tiro(E, 35); tiro(E + 62, 11); if (t > E + 62 + G * n + 24) espera_(this, "anda"); }
  }
  fuma() { const t = this.t; if (t % 9 === 0) J.fx(14, this.x + this.dir * 24, this.y - 34, { vy: -.8, vida: 22, esc: .6 }); if (t === 52 || t === 66 || t === 80) Som.fx("lataria", .05); if (t === 96) Som.fx("cospe"); if (t === 6 && !this.disse) { this.disse = 1; J.aviso(P("A ARMA TRAVOU! ATIRE AGORA!", "THE GUN JAMMED! SHOOT NOW!")); } }
  acaba() { espera_(this, "fim"); J.dormiram++; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.trava = null; J.chefe = this.antes || null; const k = J.novo(new Chave(this.x - 20, this.y - 30)); k.vx = (J.jog.x < this.x ? -1 : 1) * 1.6; J.aviso(P("ELE CAIU DENTRO DA PRÓPRIA CAIXA! PEGUE A CHAVE!", "HE FELL INTO HIS OWN CRATE! GRAB THE KEY!")); this.inimigo = false; }
  pega() { J.mapa.chave = 1; }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x; if (x < -80 || x > V.W + 80) return; const v = DIFI[J.dif].vel, E = Math.round(40 / v), o = { x: c.x, y: c.y - 3 }; let q, vira;
    if (e === "espera" || e === "fala") q = e === "fala" && t > 66 && t < 106 ? 9 + (t >> 2 & 1) : 8; else if (e === "mira") q = t < 16 ? 8 : 12; else if (e === "varre") { q = 12; o.x += t & 2 ? 1 : 0; } else if (e === "quente") q = t < 48 ? 13 : t < 92 ? (t % 14 < 8 ? 15 : 13) : 14; else if (e === "desce") q = 17; else if (e === "gira") { q = t < 92 ? 20 + (t / 5 & 1) : 22; vira = t < 92 ? t / 10 & 1 : false; } else if (e === "fim") q = 23; else if (e === "joga") q = 16; else if (e === "alta") q = t < E ? 9 : 9 + (t >> 2 & 1); else if (e === "baixa") q = 11; else if (e === "mista") q = t < E + 36 ? (t < E ? 9 : 9 + (t >> 2 & 1)) : 11; else if (this.pisca > 3) q = 18; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 7 : 8;
    this.ponto("dono", q, o, vira == null ? undefined : !!vira); if (V.tinta) return; const al = e === "alta" || (e === "mista" && t < E + 36), ba = e === "baixa" || (e === "mista" && t > E + 36); if ((al && t < E) || (ba && (e === "mista" ? t < E + 62 : t < E))) { if (J.t & 4) txt(al ? P("ABAIXE!", "DUCK!") : P("PULE!", "JUMP!"), x, this.y - c.y - 76, al ? "ouro" : "verm", 1, "c"); } if (e === "quente" && t & 8) halo(x + this.dir * 24, this.y - c.y - 30, 12, "#ff5734");
  }
}
class Chave { // a chave das correntes
  constructor(x, y) { Object.assign(this, { x, y, vx: 0, vy: -3.4, t: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { this.t++; const j = J.jog; if (!this.no) { this.vy += .2; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, true, true) : null; if (p != null) { this.y = p; if (this.vy > 1.4) { this.vy *= -.5; Som.fx("corrente", .2); } else this.no = 1; } } if ((Math.abs(j.x - this.x) < 16 && Math.abs(j.y - 14 - this.y) < 34 && this.t > 20) || j.x > this.x + 90) { this.morto = true; J.mapa.chave = 1; Som.fx("item"); J.aviso(P("A CHAVE DAS CORRENTES! TEM ALGUÉM ENORME PRESO ALI NA FRENTE.", "THE KEY TO THE CHAINS! SOMEONE HUGE IS LOCKED UP AHEAD.")); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y - 6 + (this.no ? Math.round(Math.sin(this.t * .1) * 2) - 3 : 0); halo(x, y - 3, 16, "#ffe070"); spr("trecosp", 3, x, y); if (this.t & 16) txt(P("CHAVE", "KEY"), x, y - 26, "ouro", 1, "c"); }
}

// ------------------------------------------------------------------ Espinossauro: no lago, em cima do píer e na tempestade
FERA.espino = { mw: 50, alt: 104, res: 1e9, v: 1.3, cor: 3.8, dano: 13, cab: [126, 84], corpo: 156, vida: [76, 90, 92], couro: .8, voz: "espinog", voz2: "espinog2", nome: P("ESPINOSSAURO", "SPINOSAURUS"), q: CHQ };
const ondaL = (x, y, d, v, f) => { J.novo(new OndaS(x, y, d, v, f)).cores = ["#143c50", "#2c9c94", "#e8fff4"]; }; // a onda na cor do lago
class GeradorL { // quem bate nele leva choque; depois ele demora a carregar de novo
  constructor(x, y) { Object.assign(this, { x, y, carga: 1, t: 0, largo: true, sempre: true }); }
  choca() { if (this.carga < 1) return false; this.carga = 0; this.t = 0; Som.fx("choque"); Som.fx("estoura"); J.trem(14); Ctl.vibra(240); jorra(this.x - 30, this.y - 44, 30, 4.4, FAISCA, { tam: 2, vida: 44 }); return true; }
  passo() { this.t++; const n = Math.abs(J.jog.x - this.x) < 420; if (this.carga < 1) { this.carga = Math.min(1, this.carga + 1 / [420, 520, 600][J.dif]); if (this.t % 26 === 0 && this.t < 150) J.fx(2, this.x + sorte(-30, 30), this.y - sorte(20, 70), { vida: 6 }); if (this.carga === 1 && n) { Som.fx("carga"); if (J.trava) J.aviso(P("O GERADOR LIGOU DE NOVO!", "THE GENERATOR IS RUNNING AGAIN!")); } } else if (this.t % 16 === 0 && n) { Som.fx("motor", .2); if (this.t % 48 === 0) J.fx(3, this.x - 38, this.y - 20 - (this.t % 5) * 6, { vida: 6, esc: .5 }); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -80 || x > V.W + 80) return; const on = this.carga === 1; spr("obj_lago", !on && this.t < 170 ? 1 : 0, x + (on && J.t & 4 ? 1 : 0), y); if (V.tinta) return; const k = V.c; k.fillStyle = "#101018"; k.fillRect(Math.round(x - 18), Math.round(y - 92), 36, 6); k.fillStyle = on ? "#74ff8a" : "#ff8a34"; k.fillRect(Math.round(x - 17), Math.round(y - 91), Math.round(34 * this.carga), 4); if (on) halo(x - 34, y - 34, 20 + (J.t >> 3 & 1) * 3, "#74ffe8"); }
  get chama() { const b = J.chefe; return this.carga === 1 && !!J.trava && b instanceof Espino && b.vd > 0 && (/cisca|corre/.test(b.est) || (b.est === "entra" && b.t > 312)); } // hora de usar
}
class SombraE { // onde ele vai aparecer
  constructor(b) { Object.assign(this, { b, x: b.x, y: b.y, naFrente: true, largo: true, sempre: true }); }
  passo() { }
  dica(c) { const g = this.b.ger; if (V.tinta || !g || !g.chama) return; const x = g.x - c.x, y = g.y - c.y; if (x > V.W + 16) { if ((J.t >> 3) & 1) txt(P("GERADOR >", "GENERATOR >"), V.W - 8, 34, "ouro", 1, "d"); return; } J.seta(Math.round(x), Math.round(y - 112), true); if ((J.t >> 4) & 1) txt(P("ATRAIA ELE PARA CÁ!", "LURE HIM HERE!"), Math.min(x, V.W - 82), y - 132, "ouro", 1, "c"); }
  desenhar(c) { this.dica(c); const b = this.b; if (V.tinta || b.mira == null || !/nada|salta/.test(b.est)) return; const k = V.c, x = b.mira - c.x, y = b.y0 - c.y, w = 26 + Math.min(34, b.t * 1.1); k.fillStyle = xadrez(11, "#000010"); k.fillRect(Math.round(x - w), Math.round(y - 3), Math.round(w * 2), 6); if (J.t & 8) txt("!", x, y - 30, "verm", 2, "c"); }
}
class Espino extends Chefao {
  constructor(x, y) { super(x, y, "espino", { caiu: P("O ESPINOSSAURO DORMIU! O JIPE DOS CONTRABANDISTAS FICOU COM A CHAVE NO CONTATO.", "SPINOSAURUS IS ASLEEP! THE SMUGGLERS LEFT THE KEY IN THEIR JEEP.") }); Object.assign(this, { largo: true, sobraD: 98, y0: y, fu: 1, so: 0, pula: 0, mira: null, vez: 0, canto: 0, calma: 70, lascas: MADEIRA, avisoCorre: P("A VELA ACENDEU! SUBA NA PLATAFORMA DO LADO DO GERADOR E DEIXE ELE BATER!", "HIS SAIL IS GLOWING! CLIMB THE PLATFORM BY THE GENERATOR AND LET HIM CRASH!") }); }
  get noMar() { return this.fu > .3; } get fundao() { return this.fu >= 1; }
  acorda() { this.escondido = false; this.x = J.trava[1] + 60; this.dir = -1; this.fu = 1; this.so = 0; espera_(this, "entra"); J.novo(new SombraE(this)); this.ger = J.ents.find(e => e instanceof GeradorL); Som.fx("bolha"); }
  partes() { if (this.noMar) return this.so > .6 ? [[this.x + this.dir * 10, this.y0, 52, 160]] : []; return super.partes(); }
  levar(t, f, d) { if (this.noMar) { if (this.est !== "agarra" || this.so < .6) return false; if (/flash|rede/.test(t)) { t = "choque"; f = 2; } f *= 1.25; this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "agarra"; return ok; } return super.levar(t, f, d); }
  agua(n, x) { for (let i = 0; i < n; i++) J.fx(13, (x == null ? this.x : x) + sorte(-60, 60), this.y0 - 6); jorra(x == null ? this.x : x, this.y0 - 10, n * 6, 4.2, RESPINGO, { tam: 2, vida: 46 }); Som.fx("splash"); }
  passo() {
    const j = J.jog; if (this.vd <= 0) { if (this.fu > 0 || this.pula) { this.fu = this.so = this.pula = 0; this.mira = null; this.x = lim(this.x, J.trava ? J.trava[0] + 150 : this.x, J.trava ? J.trava[1] - 170 : this.x); this.y = this.y0; this.agua(4); J.trem(10); } return super.passo(); }
    muniCai(this); if (this.fu > 0) { this.y = this.y0; this.vy = 0; this.chao = true; } else if (J.trava && this.est === "anda" && this.t <= 1) { const p = Math.abs(j.x - this.x) < 160 && (j.x > J.trava[1] - 70 || j.x < J.trava[0] + 70); this.canto = p ? this.canto + 1 : 0; if (this.canto > 2) { this.canto = 0; espera_(this, "mergulha"); } } super.passo();
  }
  aoRugir() { const [a, b] = J.trava || [this.x - 200, this.x + 200], m = (a + b) / 2, x = J.jog.x < m ? m + 70 : m - 70; J.novo(new Item(x, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 8, this.furia > 1 ? 1 : 0, { cai: 1 })); if (this.furia === 2 && !this.rachou) { this.rachou = 1; this.vaiRachar = 60; J.aviso(P("O PÍER VAI QUEBRAR! CUIDADO COM OS BURACOS!", "THE PIER IS BREAKING! WATCH THE GAPS!")); } }
  escolhe() { return this.furia < 2 ? ["cisca", "garra", "onda", "cisca", "garra", "mergulha"][this.seq % 6] : ["mergulha", "cisca", "garra", "onda", "cisca"][this.seq % 5]; }
  racha() {
    const m = J.mapa, D = this.y0 / T | 0; for (const x of m.fendas) { for (let k = x; k < x + 3; k++) for (let y = D; y < m.h; y++) { m.pôr(k, y, VAZIO); if (y > D) m.per[m.i(k, y)] = 2; } m.aguas.push({ x0: x, x1: x + 2, y: D + 1, cor: AGUA_LAGO }); for (const i of [x, x + 2]) J.cen.ch[Math.floor(i * T / J.cen.L)] = null; const X = (x + 1.5) * T, j = J.jog; jorra(X, D * T - 6, 30, 4.4, MADEIRA, { tam: 4, vida: 70 }); this.agua(3, X); if (Math.abs(j.x - X) < 34) { j.x = X + (j.x < X ? -36 : 36); j.vy = -3; j.chao = false; } if (j.seguro && Math.abs(j.seguro[0] - X) < 40) j.seguro = [X + (j.seguro[0] < X ? -44 : 44), D * T]; } J.trem(14); Som.fx("quebra"); Som.fx("estrondo"); Ctl.vibra(200);
  }
  e_entra() { // a vela atravessa o lago, some, e ele explode para fora da água
    const t = this.t, X = J.trava[1] - 200; J.cena = true; this.vx = 0; if (t < 150) { this.x = Math.max(X, this.x - 2.1); J.foco = { x: this.x - 10, y: this.y0 - 66 }; if (t % 12 === 0) J.fx(12, this.x + 60, this.y0 - 12, { esc: .7 }); if (t === 36) J.aviso(P("TEM UMA VELA VERMELHA NO LAGO...", "THERE IS A RED SAIL OUT IN THE LAKE...")); return; }
    if (t < 196) { this.afunda = lim((t - 150) / 24, 0, 1); if (t > 168 && t % 4 === 0) J.fx(12, X + sorte(-40, 40), this.y0 - 8, { esc: .8 }); if (t % 9 === 0) J.trem(2.4); return; } if (t === 196) { this.afunda = 0; this.agua(8); Som.fx("estrondo"); J.trem(13); } this.so = t < 290 ? lim((t - 195) / 10, 0, 1) : lim(1 - (t - 290) / 18, 0, 1); if (t === 212) { Som.fx("espinog"); J.trem(12); Ctl.vibra(240); } if (t === 292) this.agua(6); if (t > 312 && t < 424 && this.ger) { this.so = 0; J.foco = { x: this.ger.x, y: this.y0 - 66 }; if (t === 330) { Som.fx("carga"); J.aviso(P("O GERADOR DÁ CHOQUE! ATRAIA ELE PARA CÁ!", "THE GENERATOR SHOCKS! LURE HIM OVER HERE!")); } if (t > 330 && t % 14 === 0) J.fx(3, this.ger.x - 38, this.y0 - 20 - t % 5 * 6, { vida: 7, esc: .6 }); return; } if (t > 312) { J.cena = false; J.foco = null; this.so = 0; espera_(this, "nada"); J.aviso(P("SIGA A VELA E SAIA DE CIMA DA SOMBRA!", "FOLLOW THE SAIL AND STAY OFF THE SHADOW!")); }
  }
  e_nada(dx, a, v, j) {
    const t = this.t, [A, B] = J.trava || [this.x - 300, this.x + 300]; this.vx = 0; if (this.mira == null) { this.dir = Math.sign(dx) || this.dir; this.x += Math.sign(dx) * Math.min(a, (2.4 + this.furia * .4) * v); if (t % 10 === 0) J.fx(12, this.x + this.dir * 70, this.y0 - 12, { esc: .6 }); if ((a < 12 && t > 62) || t > 170) { this.mira = lim(j.x + j.vx * 5, A + 74, B - 90); this.t = 0; Som.fx("espinog2"); } return; }
    const E = Math.round(60 / v); this.x += lim(this.mira - this.x, -6, 6); if (t < E) { this.afunda = lim(t / 14, 0, 1); if (t % 4 === 0) J.fx(12, this.mira + sorte(-34, 34), this.y0 - 6, { esc: .8 }); if (t % 9 === 0) J.trem(2); return; } this.afunda = 0; this.x = this.mira; this.dir = Math.sign(j.x - this.x) || this.dir; this.furou = 0; this.agua(7); Som.fx("espinog"); J.trem(12); Ctl.vibra(160); espera_(this, "agarra");
  }
  e_agarra(dx, a, v, j) { // segura na beirada: é a hora de atirar
    const t = this.t, F = [112, 96, 84][this.furia]; this.vx = 0; if (t < F) { this.so = lim(t / 9, 0, 1); if (t < 15 && !this.furou && Math.abs(j.x - this.x - this.dir * 10) < 46) this.furou = j.ferir(12, this.x, true); if (t % 24 === 20) { Som.fx("caixa"); J.fx(14, this.x + this.dir * 44, this.y0 - 4); } if (t === 18 && !this.disse) { this.disse = 1; J.aviso(P("ELE SE SEGUROU NA BEIRADA! ATIRE AGORA!", "HE IS HOLDING ON TO THE EDGE! SHOOT NOW!")); } return; }
    this.so = lim(1 - (t - F) / 16, 0, 1); if (t === F + 3) { this.agua(5); Som.fx("onda"); for (const d of [-1, 1]) ondaL(this.x + d * 44, this.y0, d, 2.7 * v, 8); } if (t > F + 18) { this.so = 0; this.mira = null; this.vez++; espera_(this, this.furia > 0 ? "salta" : this.vez % 3 === 2 ? "rabo" : "nada"); }
  }
  e_rabo(dx, a, v, j) { // vai para a ponta e bate a cauda: as ondas atravessam o píer
    const t = this.t, [A, B] = J.trava; if (t === 1) { this.lado = j.x < (A + B) / 2 ? 1 : -1; this.dir = this.lado; } const X = this.lado > 0 ? B - 60 : A + 60; if (Math.abs(this.x - X) > 6 && t < 150) { this.x += Math.sign(X - this.x) * 3.6 * v; this.dir = Math.sign(X - this.x) || this.dir; this.tr = t; return; } const k = t - this.tr; this.dir = this.lado; if (k === 10 && !this.disse2) { this.disse2 = 1; J.aviso(P("A CAUDA FAZ ONDA! PULE!", "HIS TAIL MAKES WAVES! JUMP!")); } if (k >= 34 && (k - 34) % 46 === 0 && (k - 34) / 46 < 2 + (J.dif > 1)) { this.agua(6); Som.fx("onda"); J.trem(6); ondaL(X, this.y0, -this.lado, 3 * v, 9); } if (k > 34 + 46 * (2 + (J.dif > 1))) espera_(this, "nada");
  }
  e_salta(dx, a, v, j) { // sobe no píer
    const t = this.t, [A, B] = J.trava, m = (A + B) / 2, E = Math.round(46 / v); this.vx = 0; if (this.mira == null) { this.mira = lim(j.x < m ? j.x + 210 : j.x - 210, A + 150, B - 170); this.xm = this.x; Som.fx("espinog2"); } if (t < E) { this.x += lim(this.mira - 60 - this.x, -4, 4); if (t % 4 === 0) J.fx(12, this.x + sorte(-40, 40), this.y0 - 6, { esc: .8 }); this.xm = this.x; return; } if (t === E) { this.agua(6); this.dir = Math.sign(this.mira - this.x) || 1; } const f = Math.min(1, (t - E) / 32); this.fu = Math.min(.99, 1 - f); this.pula = Math.sin(f * Math.PI) * 34; this.x = this.xm + (this.mira - this.xm) * f; if (f < 1) return;
    this.fu = 0; this.pula = 0; this.mira = null; J.trem(14); Ctl.vibra(200); Som.fx("estrondo"); this.agua(3); if (Math.abs(j.x - this.x) < 80 && j.y > this.y0 - 60) j.ferir(12, this.x, true); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 70, this.y0, d, { dano: 8, v: 2.5 * v })); this.dir = Math.sign(j.x - this.x) || this.dir; espera_(this, "volta"); if (this.vaiRachar) { this.vaiRachar = 0; this.racha(); }
  }
  e_mergulha() { const t = this.t; this.vx = 0; if (t < 24) { this.grav(); if (t === 2) Som.fx("espinog2"); return; } if (t < 56) { this.fu = Math.min(.99, (t - 24) / 32); this.pula = Math.sin(this.fu * Math.PI) * 26; return; } this.fu = 1; this.pula = 0; this.mira = null; this.agua(6); espera_(this, "nada"); if (this.vaiRachar) { this.vaiRachar = 0; this.racha(); } }
  e_ruge(dx, a, v, j) { const t = this.t; if (this.fu > 0) { this.so = lim(1 - (t - 44) / 16, 0, 1); if (t % 7 === 0 && t < 40) J.trem(4); if (t === 46) this.agua(5); if (t > 64) { this.so = 0; this.mira = null; espera_(this, "salta"); } return; } this.vx = 0; this.grav(); if (t < 36 && t % 7 === 0) J.trem(3); if (this.vaiRachar > 0 && --this.vaiRachar < 20) { this.vaiRachar = 0; this.racha(); } if (t > 58) espera_(this, "anda"); }
  e_garra(dx, a, v, j) { const k = Math.round(36 / v), n = Math.floor(this.t / k), f = this.t % k; if (f === 1) { if (n === 0 || Math.sign(dx) === this.dir) this.dir = Math.sign(dx) || this.dir; Som.fx(n ? "lanca" : "espinog2", .4); } this.vx = f > k * .55 && f < k * .8 ? this.dir * 3.4 : 0; this.grav(); if (f === Math.round(k * .66)) { Som.fx("lanca"); if ((j.x - this.x) * this.dir > 0 && a < 128 && j.y > this.y - 78) j.ferir(11, this.x, true); } if (n >= 2 + (this.furia > 1)) espera_(this, "volta"); }
  q_garra() { const k = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t % k < k * .6 ? 13 : 14; }
  e_onda(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t === 1) { this.dir = -(Math.sign(dx) || 1); Som.fx("espinog2"); } if (this.t === 40) { this.agua(5); Som.fx("onda"); J.trem(6); } const n = this.furia; if (this.t >= 40 && (this.t - 40) % 40 === 0 && (this.t - 40) / 40 < n) ondaL(this.x - this.dir * 90, this.y0, -this.dir, 2.9 * v, 9); if (this.t > 40 && this.t < 50 && Math.abs(dx + this.dir * 90) < 76 && j.y > this.y - 44) j.ferir(11, this.x, true); if (this.t > 66 + n * 30) espera_(this, "volta"); }
  q_onda() { return this.t < 40 ? 10 : 15; }
  e_cisca(dx, a, v, j) { super.e_cisca(dx, a, v, j); this.brasa = Math.min(1, (this.brasa || 0) + .03); }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 40, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 44) < 72 && j.y > this.y - 36) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo;
    if (this.dir > 0 && this.x >= J.trava[1] - L) { const G = this.ger && this.ger.choca(); espera_(this, "tonta"); this.vx = -1.6; J.trem(12); Som.fx("lataria"); if (G) { this.raio = 74; this.t = -56; J.aviso(P("ELE LEVOU UM CHOQUE! ATIRE AGORA!", "HE GOT ZAPPED! SHOOT NOW!")); } else { this.t = 70; Som.fx("quebra"); } } else if (this.dir < 0 && this.x <= J.trava[0] + L - 40) { espera_(this, "tonta"); this.t = 84; this.vx = 1.2; J.trem(9); Som.fx("quebra"); jorra(this.x - L + 16, this.y - 50, 18, 3, MADEIRA, { tam: 3, vida: 50 }); }
  }
  e_tonta(dx, a, v, j) { if (this.raio > 0) { this.raio--; if (this.raio % 6 === 0) { Som.fx("choque", .08); J.fx(3, this.x + sorte(-70, 90), this.y - sorte(20, 130), { vida: 7 }); } } super.e_tonta(dx, a, v, j); }
  q_tonta() { return this.raio > 0 ? 23 : this.dor > 0 ? 16 : 17; }
  q_nada() { return 20 + (this.t >> 4 & 1); } q_rabo() { return 20 + (this.t >> 3 & 1); } q_agarra() { return 22; } q_salta() { return this.fu >= 1 ? 20 : 22; } q_mergulha() { return this.t < 24 ? 10 : 22; } q_entra() { return this.so > 0 ? 22 : 20 + (this.t >> 4 & 1); } q_ruge() { return this.fu > 0 ? 22 : 9; }
  desenhar(c) {
    if (this.escondido) return; if (!/cisca|corre/.test(this.est)) this.brasa = Math.max(0, (this.brasa || 0) - .04); const k = V.c, x = this.x - c.x, D = this.y0 - c.y, f = this.fu;
    if (f <= 0) { if (this.brasa > .1 && !V.tinta && (J.t >> 2 & 1 || this.brasa >= 1)) for (const [a, b, r] of [[-18, 128, 44], [14, 112, 30], [-50, 106, 30]]) halo(x + this.dir * a, this.y - c.y - b, Math.round(r * (.7 + this.brasa * .4)), "#ff5c1c"); return super.desenhar(c); }
    const q = this.quadro(), o = this.pisca & 1 ? { tinta: "#fff" } : {}; if (f < 1) { o.esc = 1 - .3 * f; return spr("espino", q, x, D - this.pula - f * 12 + 4, this.dir < 0, o); }
    k.save(); k.beginPath(); if (this.so > 0) { k.rect(0, 0, V.W, Math.max(0, Math.round(D + 3))); k.clip(); spr("espino", 22, x - this.dir * 26, Math.round(D + 74 + (1 - this.so) * 170 + Math.sin(this.t * .12) * 1.5), this.dir < 0, o); k.restore(); return; }
    const linha = Math.round(D - 13), af = this.afunda || 0; k.rect(0, 0, V.W, Math.max(0, linha)); k.clip(); o.esc = .84; spr("espino", q, x, linha + 46 + af * 66 + Math.sin(this.t * .07) * 2, this.dir < 0, o); k.restore(); if (V.tinta || af > .7) return; k.fillStyle = "#c8f4e8"; for (let i = -96; i < 96; i += 8) if ((i + (J.t >> 3) * 8) % 24) k.fillRect(Math.round(x + i), linha - 1, 6, 1);
  }
}

Object.assign(CRIAR, {
  tronco: e => new Tronco(e.X, e.Y), clima: e => new Clima(e.X, e.Y), enf: e => new Enf(e.X, e.Y, e), lampl: e => new LampL(e.X, e.Y, e), arapuca: e => new Arapuca(e.X, e.Y), vigia: e => new Vigia(e.X, e.Y, e), reforco: e => new Reforco(e.X, e.Y, e), parav: e => new Parav(e.X, e.Y, e), manivela: e => new Manivela(e.X, e.Y, e), jaulan: e => new JaulaN(e.X, e.Y, e), portaoa: e => new PortaoA(e.X, e.Y, e), postec: e => new PosteC(e.X, e.Y, e), toros: e => new Toros(e.X, e.Y, e),
  dono: e => jaPassou(e, () => new Dono(e.X, e.Y, e)) || (J.mapa.chave = 1, new Nada_()), caixad: e => jaPassou(e, () => new CaixaD(e.X, e.Y)) || new Nada_(), caminhao: e => new Caminhao(e.X, e.Y), geradorl: e => new GeradorL(e.X, e.Y)
});

Object.assign(CONSTRUIR, {
  parque() {
    if (typeof IM !== "undefined" && IM.enguiat) IM.enguia = IM.enguiat; Vigia.disse = 0; CaixaD.deu = 0;
    const W = 520, H = 60, Q = 44, F = 49, M = 42, LUTA = [456, 498], m = new Mapa(W, H, "parque"); m.ini = [4, Q]; m.fim = [513, Q]; m.cor = AGUA_IGARAPE; m.cacos = MADEIRA; m.quebra = "cerca"; m.fendas = [468, 482];
    m.trechos = [{ x0: 0, x1: 27, terra: "trapiche", cen: "parque", p0: 0, p1: 136, dy: Q * T }, { x0: 27, x1: 136, terra: "parque", cen: "parque", p0: 0, p1: 136 }, { x0: 136, x1: 434, terra: "parque", cen: "patio" }, { x0: 434, x1: 448, terra: "parque", cen: "lagop", p0: 434, p1: W }, { x0: 448, x1: 504, terra: "trapiche", cen: "lagop", p0: 434, p1: W, dy: Q * T }, { x0: 504, x1: W, terra: "parque", cen: "lagop", p0: 434, p1: W }];
    m.metas = [[24, Q], [40, Q], [56, M], [68, Q], [80, Q - 6], [94, Q], [104, F], [114, Q], [126, Q, "b0"], [172, Q], [178, Q, "b1"], [212, Q], [234, Q], [262, Q], [282, Q], [289, Q, "aco"], [309, Q, "b2"], [325, Q, "b3"], [342, Q, "b4"], [358, Q], [395, Q], [402, Q, "b5"], [430, Q], [446, Q], [512, Q, "arena"]];
    m.terreno([[0, Q], [27, Q]]).terreno([[35, Q], [44, Q], [48, M], [60, M], [64, Q], [96, Q]]).terreno([[96, F], [112, F]]).terreno([[112, Q], [W, Q]]).agua(27, 34, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), ce = de("cerca"), pl = de("placa"), pa = de("patio"), la = de("lago"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, pont = (x, y, w) => m.plat(x, y, w, "cerca"), lona = (x, y, w) => m.plat(x, y, w, "placa"), rampa = (x, y, w) => m.plat(x, y, w, "patio");
    const feno = (x, y) => { pl(4, x, y); nada(x, y - 3, 4); }, tambor = (x, y) => { pa(5, x, y); nada(x, y - 2, 3); }, engrad = (x, y) => { pa(2, x, y); nada(x, y - 4, 6); }, grade = (...l) => { for (const x of l) e("enf", x, Q, { q: 0 }); }, solta = (y, ...l) => { for (const [x, k, d] of l) e("capan", x, y, { k, dir: d || -1 }); };
    const torre = (x, y, o) => { ce(4, x, y - .2); m.plat(Math.round(x) - 3, y - 7, 7, "nada"); for (const k of [2, 3]) for (let q = y - 7; q < y; q++) m.esc[m.i(Math.round(x) + k, q)] = 1; if (o) e("vigia", x - .6, y - 7, Object.assign({ chao: y }, o)); };
    e("tronco", 136, Q); e("tronco", 434, Q); e("clima", 436, Q);

    // 1. o trapiche escondido e a trilha com o vigia
    de("porto")(1, 31, Q + 2.25); nada(31, Q, 6); la(2, 3, Q); tambor(12, Q); la(2, 17.6, Q); la(2, 26, Q); pa(5, 21, Q); nada(21, Q - 2, 3);
    e("aviso", 6, Q, { raio: 40, txt: P("UM TRAPICHE ESCONDIDO NO MATO... É PARA CÁ QUE ELES TRAZEM OS BICHOS.", "A LANDING HIDDEN IN THE BUSH... THIS IS WHERE THEY BRING THE ANIMALS.") }); for (const [x, y, c] of [[12, Q - 2, 1], [20.6, Q - 2, 1], [23.4, Q, 0]]) e("compye", x, y, { come: c }); e("garcap", 9, Q); e("capan", 16, Q, { k: 1, dir: -1 }); it([[12.6, Q - 2, 11], [21.4, Q - 2, 0], [31, Q - 1, 17]]); e("espreita", 31, Q + 1, { n: "enguia", x0: 27, x1: 34, fundo: 40, per: .8 });
    e("natur", 40, Q - 5, { n: "borboleta" }); e("natur", 72, Q - 5, { n: "borboleta" }); e("perereca", 37, Q); e("arapuca", 41.4, Q); torre(55, M, { fase: 1, amp: 7 }); e("capan", 50, M, { k: 4, dir: -1 }); it([[45.4, Q - 2.6, 17], [53.4, M - 7, 11], [55.6, M - 7, 1]]); e("arapuca", 65.6, Q); e("posto", 67.6, Q);

    // 2. os cercados pequenos: passarelas, a jaula que era melhor não abrir, o fosso
    pl(0, 69.4, Q); feno(73, Q); pont(76, Q - 6, 8); pont(85, Q - 3, 6); e("vesp", 80, Q, { dir: -1, fraco: 1 }); e("capan", 80, Q - 6, { k: 2, dir: -1 }); it([[73, Q - 3, 9], [79, Q - 6, 16], [82, Q - 6, 11], [87, Q - 3, 0]]); e("tapej", 84, Q - 9, { cor: "tapeja" });
    pl(1, 86.4, Q); e("jaulan", 91, Q, { premio: [1, 11, 7] }); e("pasto", 122, Q, { n: "corito", anda: .3, vai: 9 });
    m.objs.push({ t: "painel", x0: 96, x1: 111, y: Q, h: 5, reto: 1 }); for (const x of [98.5, 102.5, 106.5]) e("quebra", x, Q, { w: 3 }); m.plat(109, Q, 3, "cerca"); for (let q = Q; q < F; q++) m.esc[m.i(110, q)] = 1; m.objs.push({ t: "escada", x: 110, y0: Q, y1: F - 1 }); e("arizo", 105, F, { dir: -1 }); it([[98, F, 7], [101, F, 11], [102.5, Q - 2, 17]]); e("lagartixa", 104, Q + 2.6);
    e("posto", 114, Q); e("viveiro", 117.6, Q, { n: 6 }); e("jaulap", 122.6, Q, { n: "stegou", ate: 133, txt: P("O STEGOUROS SAIU! ELE EMPURRA O QUE ESTIVER NA FRENTE.", "STEGOUROS IS OUT! HE PUSHES WHATEVER IS IN THE WAY.") }); e("cerca", 129, Q, { id: "b0", w: 3, h: 9, premio: [0, 17] }); e("capan", 132.6, Q, { k: 3, dir: -1 });

    // 3. o primeiro curral: gire a manivela
    e("posto", 139.6, Q); pl(0, 141.6, Q); for (let i = 0; i < 4; i++) e("parav", 161 - i * 4.6, Q, { i, id: "g1", x0: 145, x1: 164, ate: 213, dir: i & 1 ? -1 : 1 }); grade(146, 152.9, 159.8); e("enf", 166.8, Q, { q: 1, cai: 2, id: "g1" });
    e("aviso", 144, Q, { raio: 40, txt: P("OLHA SÓ... UM BANDO INTEIRO DE PARASSAUROLOFOS PRESO!", "LOOK AT THAT... A WHOLE HERD OF PARASAUROLOPHUS LOCKED UP!") }); solta(Q, [150, 2], [158, 8]); e("manivela", 172, Q, { id: "g1", gira: 40 }); feno(176, Q); e("cerca", 181, Q, { id: "b1", w: 3, h: 9 }); it([[153, Q, 0], [176, Q - 3, 11], [169.4, Q, 9]]);
    solta(Q, [186, 1], [189, 4], [192.4, 3], [195.6, 8], [199, 5]); lona(187, Q - 6, 7); pont(194, Q - 3, 6); it([[189, Q - 6, 16], [191.6, Q - 6, 17], [196.6, Q - 3, 0]]); tambor(203, Q); pl(2, 207, Q); e("garcap", 205, Q); e("soco", 194.6, Q - 3);

    // 4. o pátio, com o dono do parque
    e("posto", 216.6, Q); pa(1, 220.6, Q, { vira: 1 }); it([[213.4, Q, 7], [214.8, Q, 0], [218.6, Q, 1]]); e("dono", 250, Q, { x0: 223, x1: 262 }); e("caminhao", 254.4, Q); for (const x of [231, 237, 243]) e("caixad", x, Q); rampa(245, Q - 3, 3); la(7, 225, Q);
    // 5. o Torossauro
    e("posto", 268.6, Q); it([[267, Q, 7], [270, Q, 0]]); pl(0, 271, Q, { vira: 1 }); e("toros", 279.4, Q, { ate: 351, para: 303.4 }); e("postec", 274, Q, {}); e("postec", 286.6, Q, { vira: 1 }); e("portaoa", 292, Q, { id: "aco" }); e("aviso", 273, Q, { raio: 50, txt: P("DUAS CORRENTES PARA SEGURAR UM TOROSSAURO. SOLTE AS DUAS!", "TWO CHAINS TO HOLD ONE TOROSAURUS. OPEN THEM BOTH!") });
    feno(297.6, Q); solta(Q, [296, 1], [298, 5]); e("cerca", 312, Q, { id: "b2", w: 3, h: 7 }); solta(Q, [315, 2], [317.6, 4]); torre(321, Q, { fase: 2, amp: 6 }); e("cerca", 328, Q, { id: "b3", w: 3, h: 9 }); solta(Q, [331, 8], [333.6, 3], [336, 1]); torre(340, Q, { fase: 4, amp: 6 }); e("cerca", 345, Q, { id: "b4", w: 3, h: 7 }); solta(Q, [349, 5], [352, 2]); it([[308, Q - 8, 11], [316, Q - 8.4, 17], [324.6, Q - 8.4, 11], [334, Q - 8.4, 17], [321, Q - 7, 16], [340, Q - 7, 1]]); e("vesp", 356, Q, { dir: -1 });

    // 6. o segundo curral: a turma toda vem para cima, aguente até a porteira cair
    e("posto", 361, Q); it([[363, Q, 7], [364.4, Q, 0]]); for (let i = 0; i < 6; i++) e("parav", 386 - i * 3.6, Q, { i, id: "g2", x0: 368, x1: 389, ate: 430, dir: i & 1 ? -1 : 1, filho: i === 3 }); grade(370, 376.9, 383.8); e("enf", 390.8, Q, { q: 1, cai: 2, id: "g2" }); solta(Q, [374, 6], [381, 1]); pont(371, Q - 3, 5); pont(377, Q - 6, 6); it([[373, Q - 3, 17], [380, Q - 6, 11]]); e("tapej", 384, Q - 9, { cor: "tapeja" });
    e("manivela", 396, Q, { id: "g2", gira: 230, txt: P("DEU ALARME! AGUENTE ATÉ A PORTEIRA CAIR!", "THE ALARM! HOLD ON UNTIL THE GATE FALLS!") }); e("reforco", 396, Q, { id: "g2r", l: [[383, 3, 1], [378, 1, 1], [386, 8, 1]] }); feno(400, Q); e("cerca", 405, Q, { id: "b5", w: 3, h: 9 }); solta(Q, [410, 4], [412.6, 3], [415.6, 5], [418, 8], [421, 2], [424.6, 1]); lona(411, Q - 6, 7); it([[400, Q - 3, 1], [413, Q - 6, 16], [416, Q - 6, 17]]);

    // 7. a beira do lago
    e("posto", 438.4, Q); pl(1, 441, Q); la(5, 445, Q); la(6, 447.6, Q); it([[440, Q, 7], [442.6, Q, 0], [443.8, Q, 1], [446.4, Q, 2]]); e("lampl", 451, Q); e("aviso", 440, Q, { raio: 40, txt: P("A CERCA ESTÁ ARREBENTADA. O QUE MORAVA AQUI JÁ SAIU...", "THE FENCE IS TORN OPEN. WHATEVER LIVED HERE IS ALREADY OUT...") });
    // 8. o Espinossauro
    la(2, 457, Q); m.plat(462, Q - 3, 6, "lago"); m.plat(474, Q - 3, 6, "lago"); m.plat(486, Q - 3, 6, "lago"); it([[465, Q - 3, 0], [477, Q - 3, 17], [489, Q - 3, 1]]); la(2, 495, Q); e("geradorl", 500.6, Q); e("lampl", 505.6, Q, { vira: 1 }); pa(1, 511, Q);
    e("arena", LUTA[0], Q, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefeespino", chefe: (x, y) => new Espino(x, y) }); e("saida", 0, 0, { trava: 1, invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
