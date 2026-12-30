// Jurassic Finds, fase 2: a galeria dos brinquedos, inspirada na Galeria Itapetininga (centro de São Paulo, 1957): vitrines na parede creme, colunas vermelhas, forro furadinho e piso escuro com linhas cruzadas. Brinquedos que andam sozinhos, o resgate do vendedor e o Alossauro branco de cabeça vermelha
"use strict";
PLAT_Q.galeria = 3; SOBRA.galeria = 2;
const ESTILHACO = ["#ffffff", "#ceceea", "#90b4ce", "#ce1f1f", "#90909c"], TINTA_B = ["#ce1f1f", "#ffce34", "#349034", "#3490ce", "#ffffff"];
FERA.dilofo = { mw: 20, alt: 56, res: 4, v: 1.6, cor: 3.1, dano: 12, cab: [54, 56], salta: 1, vida: [6, 8, 11], couro: 1, voz: "dilofo", nome: P("DILOFOSSAURO", "DILOPHOSAURUS") };
FERA.alo = { mw: 42, alt: 90, res: 1e9, v: 1.3, cor: 3.5, dano: 17, cab: [94, 74], vida: [34, 48, 50], couro: .75, voz: "alo", nome: P("ALOSSAURO DE CABEÇA VERMELHA", "RED-HEADED ALLOSAURUS"), q: { corre: [0, 1, 2, 3, 4, 5, 6, 7], parado: 8, ruge: 9, baixo: 10, bote: 11, tonto: 17, dorme: 19 } };

// ------------------------------------------------------------------ brinquedos
class Robo extends Bicho { // robô de corda: anda devagar, acende os olhos quando vê alguém e dá um choquinho. Um dardo já acaba com a corda dele
  constructor(x, y, o) { super(x, y, 9, 28, 1); this.raioR = (o && o.raio || 4) * T; this.semZ = true; if (o && o.dir) this.dir = o.dir; }
  levar(t, f, d) { if (this.dorme > 0) return false; if (t === "flash" || t === "rede" || t === "gas") t = "dardo"; const ok = super.levar(t, Math.max(1, f), d); if (this.dorme > 0) { this.dorme = 1e9; this.quebrou = t !== "dardo"; Som.fx("corda"); jorra(this.x, this.y - 16, this.quebrou ? 12 : 4, 2, ["#ceceea", "#ce9034", "#ce1f1f"], { tam: 2, vida: 40 }); } return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, viu = this.ve(120, 40); if (this.t % 46 === 0 && Math.abs(dx) < 200) Som.fx("corda", .5);
    if (viu) { this.encara(dx); this.vx = this.beira(this.dir) ? 0 : this.dir * 1.05 * vel_(); this.grav(); this.an += .07; } else this.ronda(.55);
    if (this.toca(8, 30) && !(this.solta > this.t)) { this.solta = this.t + 70; if (j.ferir(8, this.x)) Som.fx("choque"); }
  }
  desenhar(c) { this.ponto("brinq", this.dorme > 0 ? (this.quebrou ? 3 : 2) : Math.floor(this.an * 1.6) & 1, c); if (!(this.dorme > 0) && !V.tinta && this.ve(120, 40)) halo(this.x - c.x + this.dir * 5, this.y - c.y - 23, 6 + (J.t >> 3 & 1) * 2, "#ffee74"); }
}
class CaixaSurpresa { // mola: um salto grande, de uma vez só. Parado nela, fica em cima até pular de novo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 14, pa: tam("brinq", 4)[1] - 3, dx: 0, dy: 0 }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola"); jorra(this.x, this.y - 30, 6, 1.6, TINTA_B, { tam: 2, vida: 30 }); }
  passo() { if (this.t > 0) this.t--; const j = J.jog; if (j.plat === this) { if (j.cogu !== this.x && j.est !== "morto") this.lanca(j); } else if (j.cogu === this.x && (j.chao || /corda|escada|sobe/.test(j.est))) j.cogu = null; }
  desenhar(c) { const sobe = this.t > 6; spr("brinq", sobe ? 5 : 4, this.x - c.x + (sobe ? Math.round(Math.sin(this.t) * 1.2) : 0), this.y - c.y + 3); }
}
class Trenzinho extends Elevador { // vai e volta levando quem subir no vagão
  constructor(x, y, o) { super(x, y, o); this.pw = 24; this.largo = true; }
  passo() { super.passo(); if (Math.abs(this.dx) > .5 && Math.abs(J.jog.x - this.x) < 260) { if (this.t % 16 === 0) Som.fx("trilho", .2); if (this.t % (this.per / 2 | 0) < 1) Som.fx("trenzinho", 2); if (this.t % 12 === 0) J.fx(14, this.x + 34, this.y - 20, { vy: -.6, esc: .5, vida: 16 }); } }
  desenhar(c) {
    // anda pendurado num trilho no alto: embaixo não tem nada que pareça caminho
    const k = V.c, X = Math.round(this.x - c.x), y = Math.round(this.y - c.y), t = y - 84, a = Math.round(Math.min(this.x0, this.x0 + this.ax) - 60 - c.x), b = Math.round(Math.max(this.x0, this.x0 + this.ax) + 100 - c.x), A = Math.max(-4, a), B = Math.min(V.W + 4, b);
    if (B > A) { k.fillStyle = "#100c14"; k.fillRect(A, t - 1, B - A, 7); k.fillStyle = "#ce1f1f"; k.fillRect(A, t, B - A, 3); k.fillStyle = "#ff7474"; k.fillRect(A, t, B - A, 1); k.fillStyle = "#74707c"; k.fillRect(A, t + 4, B - A, 1); for (let x = a + 30; x < b; x += 104) if (x > -4 && x < V.W + 4 && t > 0) { k.fillStyle = "#100c14"; k.fillRect(x - 1, 0, 4, t); k.fillStyle = "#90909c"; k.fillRect(x, 0, 1, t); } }
    for (const [d, h] of [[-20, 0], [20, 0], [50, -18]]) { k.fillStyle = "#100c14"; k.fillRect(X + d - 1, t + 5, 3, y + h - t - 4); k.fillStyle = "#ceceea"; k.fillRect(X + d, t + 5, 1, y + h - t - 5); k.fillStyle = "#57575f"; k.fillRect(X + d - 4, t + 4, 9, 3); }
    const q = Math.abs(this.dx) > .2 ? this.t >> 3 & 1 : 0; spr("brinq", 8 + q, X + (q ? 35 : 32), y + 20);
  }
}
class CaixaMusica extends Alavanca { // toca e assusta o Parassaurolofo, que abre o caminho
  usar() { const ok = super.usar(); if (ok) Som.fx("caixinha"); return ok; }
  desenhar(c) { spr("brinq", this.feito ? 7 : 6, this.x - c.x, this.y - c.y + 2); if (this.feito) { this.k = (this.k || 0) + 1; if (this.k < 150) { if (this.k % 16 === 1) J.fx(0, this.x + sorte(-8, 8), this.y - 40, { cor: escolha(["#ffee74", "#ffffff", "#74ffe8"]), tam: 2, vy: -.7, vx: sorte(-.4, .4), vida: 40 }); halo(this.x - c.x, this.y - c.y - 26, 16, "#ffee90"); } } }
}
class Lustre { // luminária do forro: pisca, avisa e cai. No salão do chefe, desce outra depois de um tempo
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, est: 0, t: 0, vy: 0, volta: o && o.volta, quieto: o && o.quieto, raio: o && o.raio || 34, proj: true }); }
  solta() { if (this.est) return false; this.est = 1; this.t = 0; return true; }
  piso() { return J.mapa.piso(this.x, this.y0, J.mapa.h * T, false, true) || J.mapa.h * T; }
  passo() {
    const j = J.jog; this.t++; if (this.est === 0) { if (!this.quieto && Math.abs(j.x + j.vx * 12 - this.x) < this.raio && j.y > this.y && j.y - this.y < 220) this.solta(); return; }
    if (this.est === 1) { if (this.t % 9 === 1) Som.fx("vidro", .1); if (this.t > 34) { this.est = 2; this.vy = 1; } return; }
    if (this.est === 2) {
      this.vy = Math.min(7, this.vy + .4); this.y += this.vy; const b = this.y + 42; if (Math.abs(j.x - this.x) < 34 + j.mw && b > j.y - j.alt && this.y < j.y) j.ferir(12, this.x, true); for (const e of J.ents) if (e.inimigo && !e.fora && Math.abs(e.x - this.x) < 36 + e.mw && b > e.y - e.alt) { if (e.chefe) { e.levar("lustre", 2.4, 1); this.quebra(); return; } e.levar("choque", 5, 1); }
      if (b > this.piso()) this.quebra(); return;
    }
    if (this.est === 3) { if (this.volta && this.t > this.volta) { this.est = 4; this.y = this.y0 - 150; } else if (!this.volta) this.morto = true; } else if (this.est === 4) { this.y = Math.min(this.y0, this.y + 1.2); if (this.y === this.y0) this.est = 0; }
  }
  quebra() { jorra(this.x, this.y + 32, 26, 3.2, ["#ffffff", "#ceceea", "#74ffe8", "#90b4ce", "#ffffff"], { tam: 2, vida: 50 }); Som.fx("estoura"); J.trem(6); J.fx(15, this.x, this.y + 44); this.est = 3; this.t = 0; }
  desenhar(c) {
    if (this.est === 3) return; const x = Math.round(this.x - c.x + (this.est === 1 ? Math.round(Math.sin(this.t * .9) * 2) : 0)), y = Math.round(this.y - c.y), k = V.c; if (x < -60 || x > V.W + 60) return; if (this.est !== 2 && y > 0) for (const d of [-27, 27]) { k.fillStyle = "#100c14"; k.fillRect(x + d - 1, 0, 3, y + 2); k.fillStyle = "#ceceea"; for (let q = (y % 4) - 4; q < y + 2; q += 4) k.fillRect(x + d, q, 1, 2); }
    if (this.est === 1 || this.est === 2) { const p = this.piso() - c.y, w = this.est === 1 ? 8 + this.t * .7 : 34; k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(p) - 3, Math.round(w * 2), 5); }
    if (!(this.est === 1 && J.t & 4)) for (const d of [-20, 0, 20]) halo(x + d, y + 36, 18, "#dff4ff"); spr("obj_galeria", 5, x, y, false, { topo: true });
  }
}
class Despenca { // brinquedo que cai da prateleira de cima: a sombra no chão avisa antes
  constructor(x, y, o) { Object.assign(this, { x, y: J.cam.y - 30, fim: y, t: 0, vy: 0, q: escolha([10, 4, 2]), premio: o && o.premio, proj: true, sempre: true }); }
  passo() { const j = J.jog; if (++this.t < 46) return; this.vy = Math.min(6, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 11 + j.mw && this.y > j.y - j.alt && this.y - 22 < j.y) { if (j.ferir(8, this.x)) this.y = Math.max(this.y, this.fim); } if (this.y >= this.fim) { this.morto = true; Som.fx("quebra"); jorra(this.x, this.fim - 8, 10, 2.2, TINTA_B, { tam: 2, vida: 34 }); if (this.premio != null) J.novo(new Item(this.x, this.fim, this.premio)); } }
  desenhar(c) { const x = this.x - c.x, w = Math.min(14, 3 + this.t * .24), k = V.c; k.fillStyle = xadrez(8, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); if (this.t >= 46) spr("brinq", this.q, x, this.y - c.y, false, { giro: this.t * .12 }); }
}

// ------------------------------------------------------------------ portas da galeria
// o vão da porta e a parede de cima não são desenhados como terreno: quando a porta abre não pode sobrar um pilar de pedra no lugar
function esconde(p, x0, w) { const m = J.mapa, L = m.oculto = m.oculto || []; for (let y = 0; y < p.y / T; y++) for (let x = x0; x < x0 + w; x++) L.push(m.i(x, y)); }
{ const faz = Cenario.prototype.pedaco; Cenario.prototype.pedaco = function (i) { const m = this.m, L = m.oculto; if (!L || this.ch[i]) return faz.call(this, i); const g = L.map(k => m.g[k]); for (const k of L) m.g[k] = VAZIO; const r = faz.call(this, i); L.forEach((k, n) => { m.g[k] = g[n]; }); return r; }; }
function parede(x, y, w) { // parede creme com a faixa azul e a viga vermelha, do forro até a altura y
  const k = V.c, X = Math.round(x - w / 2), Y = Math.round(y); if (Y < 1 || X > V.W || X + w < 0) return; k.fillStyle = "#100c14"; k.fillRect(X - 1, 0, w + 2, Y + 1); k.fillStyle = "#909074"; k.fillRect(X, 0, w, Y); k.fillStyle = "#b4b490"; k.fillRect(X, 0, 2, Y); k.fillStyle = "#575734"; k.fillRect(X + w - 3, 0, 3, Y);
  k.fillStyle = "#003457"; k.fillRect(X, Y - 34, w, 20); k.fillStyle = "#747457"; k.fillRect(X, Y - 36, w, 2); k.fillRect(X, Y - 14, w, 1); const n = Math.floor(w / 26); for (let i = 0; i < n; i++) { const a = X + Math.round((i + .5) * w / n), b = Y - 24; k.fillStyle = ["#907400", "#900000", "#909090"][i % 3]; if (i % 3 === 0) k.fillRect(a - 5, b - 5, 10, 10); else for (let q = 0; q < 10; q++) { const l = i % 3 === 1 ? q + 1 : 10 - Math.abs(q * 2 - 9); k.fillRect(a - (l >> 1), b - 5 + q, l, 1); } }
  k.fillStyle = "#900000"; k.fillRect(X - 1, Y - 7, w + 2, 7); k.fillStyle = "#ce1f1f"; k.fillRect(X - 1, Y - 7, w + 2, 2); k.fillStyle = "#3a0808"; k.fillRect(X - 1, Y - 1, w + 2, 1);
}
class PortaLoja extends Porta { // porta de aço: só o vendedor tem a chave
  constructor(x, y, o) { super(x, y, o); esconde(this, (x >> 4) - 1, 3); }
  desenhar(c) { parede(this.x - c.x, this.y - c.y - this.h + 4, 108); super.desenhar(c); }
  passo() { if (!this.abre && Math.abs(J.jog.x - this.x) < 34 && Math.abs(J.jog.y - this.y) < 60 && !(J.t < this.disse)) { this.disse = J.t + 200; Som.fx("nao"); J.aviso(P("PORTA TRANCADA. O VENDEDOR TEM A CHAVE: VOLTE E AJUDE ELE!", "LOCKED. THE SELLER HAS THE KEY: GO BACK AND HELP HIM!")); } super.passo(); }
}
class Tapume extends Porta { // estantes caídas fechando o corredor
  constructor(x, y, o) { super(x, y, o); esconde(this, x >> 4, 2); this.largo = true; }
  ligar() { this.quebra(); }
  passo() { if (!this.foi && Math.abs(J.jog.x - this.x) < 44 && Math.abs(J.jog.y - this.y) < 70 && !(J.t < this.disse)) { this.disse = J.t + 260; J.aviso(P("AS ESTANTES FECHARAM O CAMINHO. TOQUE A CAIXINHA DE MÚSICA!", "SHELVES BLOCK THE WAY. PLAY THE MUSIC BOX!")); } }
  quebra() { if (this.foi) return; this.foi = 1; this.pôr(VAZIO); J.trem(10); Som.fx("quebra"); Som.fx("pedra"); for (let i = 0; i < 5; i++) jorra(this.x, this.y - 12 - i * 24, 12, 4, ESTILHACO.concat(TINTA_B), { tam: 3, vida: 60 }); J.novo(new Item(this.x + 60, this.y - 60, 17, { cai: 1 })); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, h = tam("obj_galeria", 2)[1] - 4; parede(x + 8, y - this.h, 60); if (this.foi) return; spr("obj_galeria", 2, x, y - h, true); spr("obj_galeria", 2, x + 1, y + 2); spr("brinq", 11, x, y + 2); }
}

// ------------------------------------------------------------------ Parassaurolofo: manso. Dá carona; com o susto da música, sai correndo e derruba as estantes
class Para extends Montaria {
  constructor(x, y, o) { super(x, y, "para", 38, 58, o); this.L = lomboDe("para"); this.sempre = true; this.id = o.id; this.ate = o.ate * T; this.foge = 0; this.f = 0; }
  ligar() { if (this.foge) return; this.foge = 1; this.f = 0; Som.fx("parassa"); J.aviso(P("ELE SE ASSUSTOU! PEGUE CARONA OU SAIA DA FRENTE!", "HE GOT SCARED! HOP ON OR GET OUT OF THE WAY!")); }
  levar(t) { if (ESPECIAL.test(t)) return false; this.ligar(); return t === "dardo"; }
  passo() {
    this.t++; this.dy = 0; const ox = this.x, j = J.jog;
    if (this.foge === 1) { this.f++; if (this.f === 40) Som.fx("parassa"); if (this.f > 110) { this.dir = 1; this.x += Math.min(3.1, (this.f - 110) * .1); this.an += .16; if (this.f % 9 === 0) { J.fx(14, this.x - 30, this.y - 2); if (Math.abs(j.x - this.x) < 300) Som.fx("passo", .1); } const p = J.ents.find(e => e instanceof Tapume); if (p && this.x > p.x - 66) p.quebra(); if (this.x > this.ate) { this.x = this.ate; this.foge = 2; this.x0 = this.ate - 32; this.x1 = this.ate + 32; this.pausa = 200; } } }
    else if (this.pausa > 0) this.pausa--; else { this.x += this.dir * this.v * .55; this.an += .045; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; this.pausa = 190; } }
    if (this.t % 620 === 300 && !this.foge && Math.abs(j.x - this.x) < 240) Som.fx("parassa", 5); this.dx = this.x - ox; this.pa = perfil(this.L, (j.x - this.x) * this.dir);
  }
  desenhar(c) { let q; if (this.foge === 1) q = this.f < 56 ? 7 : this.f <= 110 ? 6 : 8 + (Math.floor(this.an * 1.7) & 3); else if (this.pausa > 0) q = this.t % 620 > 300 && this.t % 620 < 350 && !this.foge ? 6 : this.pausa % 190 > 50 ? 5 : 4; else q = Math.floor(this.an * 2) & 3; spr("para", q, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}

// ------------------------------------------------------------------ o vendedor da loja: preso até os bichos em volta dormirem; depois dá presentes e abre a porta
class Vendedor extends Corpo {
  constructor(x, y, o) { super(x, y, 9, 44); Object.assign(this, { est: "medo", t: 0, an: 0, dir: o.dir || 1, sempre: true }); }
  bravo() { return J.ents.some(e => e.inimigo && !e.fora && !e.morto && Math.abs(e.x - this.x) < 190 && Math.abs(e.y - this.y) < 80); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), perto = d < 300 && Math.abs(j.y - this.y) < 110; this.vy += .28; this.vx = 0; const vai = e => { this.est = e; this.t = 0; };
    if (this.est === "medo") { this.fala = perto && this.t % 300 < 130 ? P("SOCORRO! TEM BICHO NA MINHA LOJA!", "HELP! THERE IS A BEAST IN MY SHOP!") : null; this.calmo = d < 84 && Math.abs(j.y - this.y) < 50 && !this.bravo() ? (this.calmo || 0) + 1 : 0; if (this.calmo > 24) { vai("ufa"); J.resgates++; Som.fx("vida"); } }
    else if (this.est === "ufa") { this.dir = Math.sign(j.x - this.x) || 1; this.fala = P("UFA! VALEU! EU SOU O BOTINI!", "PHEW! THANKS! I AM BOTINI!"); if (this.t > 110) vai("da"); }
    else if (this.est === "da") { this.fala = P("PEGA ISSO AQUI, VOCÊ VAI PRECISAR!", "TAKE THIS, YOU WILL NEED IT!"); if (this.t === 30) { [0, 1, 7].forEach((q, i) => J.novo(new Item(this.x + this.dir * (22 + i * 22), this.y - 46, q, { cai: 1 }))); Som.fx("ok"); } if (this.t > 120) vai("porta"); }
    else if (this.est === "porta") { this.fala = P("ABRI A PORTA! CUIDADO: TEM UM BRANCO GRANDÃO LÁ NO SALÃO!", "THE DOOR IS OPEN! WATCH OUT: A BIG WHITE ONE IS IN THE HALL!"); if (this.t === 20) J.acionar("loja"); if (this.t > 170) vai("vai"); }
    else { this.fala = null; this.dir = -1; this.vx = -2.3; this.an += .15; if (this.parede && this.chao) this.vy = -5; if (this.x < J.cam.x - 60 || this.x < 122 * T) this.morto = true; }
    if (this.fala && this.est !== "medo" && d < 260) J.avisoT = 0; // o recado da tela não fica por cima da fala dele
    this.mover(J.mapa, null);
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, e = this.est, q = e === "medo" ? 0 : e === "ufa" ? (this.t < 46 ? 1 : 2) : e === "da" ? 3 : e === "porta" ? 2 : 4 + (Math.floor(this.an) & 3); spr("botini", q, x + (e === "medo" && this.t & 4 ? 1 : 0), y + 1, this.dir < 0); if (this.fala && !V.tinta) balao(x, y - (e === "medo" ? 40 : 58), this.fala); if (e === "medo" && this.t >> 5 & 1) txt("!", x, y - 38, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ chefão: Alossauro branco de cabeça vermelha, de verdade grande (250 px)
class Alossauro extends Fera {
  constructor(x, y) { super(x, y, { n: "alo", chefe: 1, dir: -1, caiu: P("O GRANDÃO DORMIU! A SAÍDA É LOGO ALI!", "THE BIG ONE IS ASLEEP! THE EXIT IS RIGHT THERE!") }); this.escondido = true; this.olho = .77; this.seq = 0; this.corridas = 0; }
  get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; }
  acorda() { this.escondido = false; this.x = J.trava[1] + 130; this.dir = -1; espera_(this, "entra"); Som.fx("alo"); Ctl.vibra(160); }
  partes() { const e = this.est, b = /volta|morde|cisca|tonta/.test(e) ? 26 : 0, [cx, cy] = this.f.cab; return [[this.x, this.y, 52, 92], [this.x + this.dir * cx, this.y - cy + 26 + b, 24, 44], [this.x - this.dir * 86, this.y - 50, 34, 30]]; }
  levar(t, f, d) { if (this.est === "entra") return false; const v = this.vd, ok = super.levar(t, f, d); if (ok && this.vd < v) this.dor = 10; if (ok && /flash|rede/.test(t) && this.vd > 0) this.t = 30; return ok; }
  aoRugir() { // a galeria treme: brinquedos caem de cima, e um deles é presente
    const [a, b] = J.trava || [this.x - 200, this.x + 200], j = J.jog, n = 2 + this.furia; for (let i = 0; i < n; i++) J.novo(new Despenca(lim(j.x + (i - (n - 1) / 2) * 74 + sorte(-10, 10), a + 20, b - 20), this.y, { premio: i === 0 ? (j.vida < j.vidaMax * .6 ? 7 : 0) : null })); J.aviso(P("OLHE A SOMBRA NO CHÃO: VAI CAIR BRINQUEDO!", "WATCH THE SHADOWS: TOYS ARE FALLING!"));
  }
  passo() {
    const e = this.est, j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_() * (1 + this.furia * .09); if (this.dor > 0) this.dor--;
    if (this.vd <= 0 || !/entra|anda|corre|cauda|morde|pisa|cisca|tonta/.test(e)) return super.passo();
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; if (e !== "entra" && J.trava) this.x = lim(this.x, J.trava[0] + 30, J.trava[1] - 30);
    if (e === "entra") { // entra andando pela porta do fundo; a câmera vai até ele e volta
      J.cena = true; J.foco = { x: this.x - 50, y: this.y - 60 }; if (this.x > J.trava[1] - 170) { this.x -= 3; this.vx = -3; this.vy = 0; this.an += .18; if (this.t % 13 === 0) { J.trem(5); Som.fx("passo", .1); } return; }
      this.vx = 0; this.grav(); this.urro = (this.urro || 0) + 1; if (this.urro === 12) { Som.fx("alo"); J.trem(10); Ctl.vibra(200); } if (this.urro > 84) { J.cena = false; J.foco = null; espera_(this, "anda"); } return;
    }
    if (e === "tonta") { this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.t > 150) espera_(this, "anda"); return; }
    if (e === "morde") { this.vx = this.t < 24 ? 0 : this.t < 34 ? this.dir * 2 : 0; this.grav(); if (this.t === 4) Som.fx("alo2"); if (this.t === 29) { Som.fx("morde"); if (this.boca(36, 66)) j.ferir(this.f.dano, this.x); } if (this.t > 46) espera_(this, "volta"); return; }
    if (e === "pisa") { this.vx = 0; this.grav(); if (this.t === 38) { J.trem(9); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 30 + d * 26, this.y, d, { dano: 11, v: 2.5 * v })); } if (this.t > 60) espera_(this, "volta"); return; }
    if (e === "cauda") { this.vx = 0; this.grav(); if (this.t === 30) { this.dir *= -1; Som.fx("lanca"); J.fx(14, this.x + this.dir * 90, this.y - 6); } if (this.t > 30 && this.t < 40 && Math.abs(j.x - (this.x + this.dir * 74)) < 62 && j.y > this.y - 44) j.ferir(12, this.x, true); if (this.t > 60) espera_(this, "anda"); return; }
    if (e === "cisca") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 2 && this.corridas < 2) J.aviso(P("ELE VAI CORRER! USE A CAIXA-SURPRESA PARA PULAR ALTO!", "HE IS GOING TO CHARGE! USE THE JACK-IN-THE-BOX TO JUMP HIGH!")); if (this.t % 13 === 0) { J.fx(14, this.x - this.dir * 20, this.y - 2); Som.fx("caixa", .1); J.trem(1.5); } if (this.t > (this.corridas < 2 ? 78 : 60) / v) { this.corridas++; espera_(this, "corre"); Som.fx("alo"); } return; }
    if (e === "corre") {
      this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (this.toca(this.mw + 34, 62) && Math.abs(dx + this.dir * -20) < 86) j.ferir(this.f.dano, this.x, true);
      if (J.trava && (this.dir < 0 ? this.x <= J.trava[0] + 112 : this.x >= J.trava[1] - 112)) { espera_(this, "tonta"); this.vx = -this.dir * 1.5; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * 110, this.y - 60, 20, 3, ESTILHACO, { tam: 3, vida: 50 }); const l = J.ents.filter(q => q instanceof Lustre && q.est === 0 && Math.abs(q.x - this.x) < 150).sort((p, q) => Math.abs(p.x - this.x) - Math.abs(q.x - this.x))[0]; if (l) { l.x = this.x + this.dir * 30; l.solta(); } J.aviso(P("ELE BATEU NA COLUNA! ATIRE AGORA!", "HE HIT THE COLUMN! SHOOT NOW!")); } return;
    }
    // anda: vira devagar, usa a cauda em quem passa para trás e escolhe o próximo golpe
    const atras = Math.sign(dx) !== this.dir && a > 16; if (atras && this.t > 18) { if (a < 156 && a > 40 && j.y > this.y - 60 && (this.seq + this.corridas) % 2 === 0) { this.seq++; espera_(this, "cauda"); Som.fx("alo2"); return; } this.dir = Math.sign(dx) || 1; this.t = 0; }
    const min = this.f.cab[0]; this.vx = !atras && a > min ? this.dir * this.f.v * v : 0; this.grav(); this.an += Math.abs(this.vx) * .055; const p = Math.floor(this.an * 1.5); if (p !== this.pas) { this.pas = p; if (p % 4 === 0) { Som.fx("passo", .2); J.trem(2.5); } } if (atras) return;
    if (a < min + 34 && Math.abs(j.y - this.y) < 66 && this.t > 26) espera_(this, "morde"); else if (this.t > (88 - this.furia * 12) / v) { this.seq++; if (this.seq % 2 && a < 230) { espera_(this, "pisa"); Som.fx("alo2"); } else espera_(this, "cisca"); }
  }
  quadro() { const e = this.est; if (this.vd <= 0) return this.t < 26 ? 18 : 19; if (e === "entra") return this.vx ? Math.floor(this.an * 1.5) % 8 : this.urro > 11 && this.urro < 74 ? 9 : 8; if (e === "tonta") return this.dor > 0 ? 16 : 17; if (e === "morde") return this.t < 24 ? 10 : this.t < 34 ? 11 : 12; if (e === "pisa") return this.t < 38 ? 13 : 14; if (e === "cauda") return this.t < 30 ? 10 : 15; if (e === "volta") return this.t < 12 ? 12 : 8; if (e === "ruge") return 9; return super.quadro(); }
}

// ------------------------------------------------------------------ a fase
Object.assign(CRIAR, {
  robo: e => new Robo(e.X, e.Y, e), surp: e => new CaixaSurpresa(e.X, e.Y), trenzinho: e => new Trenzinho(e.X, e.Y, e), caixamus: e => new CaixaMusica(e.X, e.Y, e), lustre: e => new Lustre(e.X, e.Y, e), portaloja: e => new PortaLoja(e.X, e.Y, e), tapume: e => new Tapume(e.X, e.Y, e), para: e => new Para(e.X, e.Y, e), vendedor: e => new Vendedor(e.X, e.Y, e),
  dimetrog: e => { const d = new Dimetro(e.X, e.Y, e); d.pele = "dimetrog"; return d; }
});
{ const des = Dimetro.prototype.desenhar; Dimetro.prototype.desenhar = function (c) { if (!this.pele) return des.call(this, c); const p = this.ponto; this.ponto = (n, q, k, v, o) => p.call(this, this.pele, q, k, v, o); des.call(this, c); delete this.ponto; }; }
Object.assign(CONSTRUIR, {
  // corredor das vitrines > piso levantado pelas raízes > lojas de cima (com depósito embaixo) > trenzinho > resgate > Parassaurolofo e a caixinha de música > salão do Alossauro
  galeria() {
    const W = 282, H = 52, F = 38, U = F - 6, m = new Mapa(W, H, "galeria"), A = window.ARTE.spr; m.ini = [4, F]; m.fim = [274, F]; m.cacos = ESTILHACO.concat(TINTA_B); m.metas = [[34, F - 7], [62, U], [92, U], [121, U], [144, U, "loja"], [168, U, "tapume"], [206, U], [270, F, "arena"]];
    m.terreno([[0, F], [48, F], [60, U], [208, U], [220, F], [W, F]]);
    const larg = (f, q) => ((A[f] || [])[q] || [0, 0, 96])[2] / T, gal = (q, x, y, o) => m.obj(q, x, y == null ? F : y, o), loja = (q, x, y, o) => m.obj(q, x, y == null ? F : y, Object.assign({ f: "loja" }, o || {}));
    const sobe = (f, q, x, up, y) => { y = y == null ? F : y; const n = Math.max(2, Math.round(larg(f, q) - 1)); (f === "obj_loja" ? loja : gal)(q, x, y); m.plat(Math.round(x - n / 2), y - up, n, "nada"); };
    const vitrine = (x, y) => sobe("obj_galeria", 1, x, 3, y), estante = (x, y) => sobe("obj_galeria", 2, x, 4, y), jogos = (x, y) => sobe("obj_loja", 1, x, 3, y), capsulas = (x, y) => sobe("obj_loja", 7, x, 3, y), balcao = (x, y) => sobe("obj_loja", 2, x, 3, y), coluna = (x, y) => gal(4, x, y), samambaia = (x, y) => gal(7, x, y);
    // 1. entrada: robôs de corda e a primeira caixa-surpresa
    coluna(1.5); samambaia(8); gal(0, 11); vitrine(16); gal(6, 21); loja(0, 24.5); jogos(28); coluna(40); loja(4, 44); m.plat(33, F - 7, 7).plat(42, F - 10, 5); samambaia(47);
    // 2. o piso levantado pelas raízes vira rampa
    // 3. lojas de cima; pelo buraco dá para cair no depósito, que tem prêmio e escada para voltar
    estante(63, U); loja(3, 68.5, U); m.vazio(72, U, 4, 2).vazio(65, U + 2, 26, 5).vazio(87, U, 3, 2); m.painel(65, U + 2, 26, 5).painel(72, U, 4, 2).painel(87, U, 3, 2); m.escada(88, U, U + 6); vitrine(80, U); gal(6, 85, U); loja(1, 67, U + 7); gal(0, 70.5, U + 7); capsulas(82, U + 7); estante(77, U + 7); m.plat(76, U - 7, 6); coluna(94, U);
    // 4. o trenzinho por cima do vão
    m.vazio(97, U, 23, F + 4 - U).espinho(97, 119, F + 3).fosso(97, 119, U);
    // 5. a loja do vendedor
    loja(6, 121.8, U); balcao(127, U); loja(5, 137, U); gal(6, 131.5, U); m.plat(124, U - 7, 6).plat(132, U - 9, 6); coluna(143.5, U); m.bloco(146, 0, 3, U - 6);
    // 6. o Parassaurolofo e as estantes caídas; depois, chão de vidro quebrado
    samambaia(157, U); gal(0, 151.5, U); m.plat(160, U - 7, 5); loja(4, 167.5, U); m.bloco(171, 0, 2, U - 8); m.espinho(176, 193, U - 1); coluna(174, U); coluna(196, U);
    // 7. última loja e a descida para o salão
    estante(200, U); loja(3, 204, U);
    // 8. o salão central
    coluna(223); coluna(264.5); vitrine(231); vitrine(255); gal(0, 243.3); gal(6, 227); loja(0, 260); loja(6, 270); gal(0, 277.5); coluna(280.5);
    m.ent("item", 16, F - 3, { q: 11 }).ent("robo", 20, F).ent("item", 28, F - 3, { q: 0 }).ent("surp", 31, F).ent("aviso", 28, F, { raio: 34, txt: P("CAIXA-SURPRESA: SUBA NELA PARA PULAR BEM ALTO!", "JACK-IN-THE-BOX: STEP ON IT TO JUMP VERY HIGH!") }).ent("item", 36, F - 7, { q: 17 }).ent("item", 44.5, F - 10, { q: 16 }).ent("robo", 38, F).ent("robo", 43, F)
      .ent("item", 63, U - 4, { q: 7 }).ent("robo", 69, U).ent("compy", 73, U + 7).ent("compy", 79, U + 7).ent("item", 67, U + 4, { q: 17 }).ent("item", 70, U + 7, { q: 1 }).ent("item", 84, U + 7, { q: 5 }).ent("item", 79, U - 7, { q: 11 }).ent("fera", 82, U, { n: "dilofo", raio: 3, visao: 8, fraco: 1 }).ent("posto", 92.5, U)
      .ent("trenzinho", 98.6, U, { dx: 16.4, per: 460 }).ent("aviso", 95, U, { raio: 24, txt: P("ESPERE O TRENZINHO E SUBA NO VAGÃO!", "WAIT FOR THE TOY TRAIN AND HOP ON!") }).ent("item", 108, U - 4, { q: 17 }).ent("dimetrog", 126, U, { dir: -1 })
      .ent("item", 127, U - 7, { q: 4 }).ent("item", 135, U - 9, { q: 11 }).ent("surp", 122, U).ent("fera", 134, U, { n: "dilofo", raio: 4, visao: 10 }).ent("vendedor", 138.5, U, { dir: -1 }).ent("portaloja", 147.5, U, { id: "loja", h: 6 })
      .ent("posto", 151, U).ent("caixamus", 154, U, { id: "musica" }).ent("para", 161, U, { x0: 158, x1: 164, v: .8, id: "musica", ate: 198 }).ent("item", 162, U - 7, { q: 16 }).ent("tapume", 171.5, U, { id: "tapume", h: 8 })
      .ent("quebra", 178, U - 3, { w: 3 }).ent("quebra", 183, U - 4, { w: 3 }).ent("quebra", 188, U - 3, { w: 3 }).ent("quebra", 193, U - 4, { w: 3 }).ent("item", 183, U - 6, { q: 17 }).ent("lustre", 203, U - 9).ent("compy", 200, U).ent("dimetrog", 205, U, { dir: -1 }).ent("item", 200, U - 4, { q: 0 }).ent("posto", 207, U)
      .ent("arena", 221, F, { x0: 221, x1: 266, aberta: 1, musica: "chefe2", chefe: (x, y) => new Alossauro(x, y) }).ent("lustre", 227, F - 12, { quieto: 1, volta: 500 }).ent("lustre", 260, F - 12, { quieto: 1, volta: 500 }).ent("surp", 237, F).ent("surp", 249.5, F).ent("quebra", 231, F - 7, { w: 4 }).ent("quebra", 255, F - 7, { w: 4 }).ent("item", 231, F - 3, { q: 0 }).ent("item", 255, F - 3, { q: 1 }).ent("item", 255, F - 7, { q: 7 }).ent("saida");
    return m;
  }
});
{ const cria = CRIAR.fera; CRIAR.fera = e => { const f = cria(e); if (e.fraco) f.res = 3; return f; }; }
if (typeof module !== "undefined") module.exports = {};
