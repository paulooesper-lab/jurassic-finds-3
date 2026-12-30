// Peças das fases 8 a 14: a volta do mutante, a perseguição de bote, o ovo, o Elasmossauro, o helicóptero e o final
"use strict";
// ------------------------------------------------------------------ garagem: vultos no teto e o mutante arrombando a parede
class Vulto { // um raptor alado parado na viga, só a silhueta e os olhos. Foge para o escuro quando alguém chega perto
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || -1, t: Math.random() * 200 | 0, foge: 0, sempre: false }); }
  passo() { this.t++; const j = J.jog; if (!this.foge) { this.dir = Math.sign(j.x - this.x) || 1; if (Math.abs(j.x - this.x) < 62) { this.foge = 1; Som.fx("alado", .7); for (let i = 0; i < 4; i++) J.fx(14, this.x + sorte(-16, 16), this.y - sorte(0, 20), { vy: .6 }); } } else { this.foge++; this.x -= this.dir * 2.6; this.y -= 1.9; if (this.foge > 90) this.morto = true; } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, q = this.foge ? 4 + ((this.foge >> 3) & 1) : 7; spr("alado", q, x, y, this.dir < 0, { tinta: "#0a0c10" }); if (!this.foge && this.t % 150 > 10) { V.c.fillStyle = "#ffce34"; V.c.fillRect(Math.round(x + this.dir * 33), Math.round(y - 36), 2, 2); V.c.fillRect(Math.round(x + this.dir * 38), Math.round(y - 35), 1, 2); } }
}
class Volta { // o mutante arromba a parede atrás de quem joga e a fuga recomeça
  constructor(x, y, o) { Object.assign(this, { x, y, atras: ((o && o.atras) || 15) * T, sempre: true, est: 0, t: 0 }); }
  passo() {
    const j = J.jog; if (!this.est) { if (j.x > this.x && Math.abs(j.y - this.y) < 100 && j.est !== "morto") { this.est = 1; this.t = 0; J.cena = true; Som.musica("suspense"); J.foco = { x: this.x - this.atras + 90 }; } return; }
    this.t++; if (this.t > 16) j.dir = -1; if (this.t === 30 || this.t === 62) { J.trem(8); Som.fx("pedra"); for (let i = 0; i < 6; i++) J.fx(14, this.x - this.atras + sorte(-30, 40), this.y - sorte(20, 130), { vy: 1 }); }
    if (this.t === 96) { const X = this.x - this.atras; J.trem(14); Som.fx("estoura"); Som.fx("pedra"); Som.fx("mutante"); Ctl.vibra(300); jorra(X, this.y - 70, 60, 5, ["#70707c", "#a4a4ac", "#3c3c44", "#c8b890"], { tam: 3 }); for (let i = 0; i < 8; i++) J.fx(16, X + sorte(-20, 30), this.y - sorte(20, 130), { vx: sorte(1, 4), vy: sorte(-4, -1), g: .2, vida: 50, giro: i }); const m = this.mut = J.novo(new Mutante(X, this.y)); m.est = "grita"; m.t = -40; m.corre = true; J.perseg = m; }
    if (this.t === 150) { J.cena = false; J.foco = null; j.dir = 1; Som.musica("fuga"); J.musicaV = null; J.aviso(P("ELE ACHOU A GENTE! CORRA!", "IT FOUND US! RUN!")); this.morto = true; }
  }
  desenhar() {}
}

// ------------------------------------------------------------------ rio: o bicho que corre atrás do bote, meio corpo fora d'água
const CACA = {
  espinop: { anda: [8, 9], ruge: 7, bote: 5, nada: [0, 1, 2, 3], sobe: 4, fecha: 5, fundo: 34, boca: 84, voz: "espino", viu: P("ESPINOSSAURO ATRÁS! SEGURE PARA A DIREITA!", "SPINOSAUR BEHIND! HOLD RIGHT!"), fim: P("ELE NÃO DESCE A CACHOEIRA! O PÍER É LOGO ALI!", "IT WON'T TAKE THE WATERFALL! THE PIER IS JUST AHEAD!"), planos: ["avisa", "some", "avisa", "some"] },
  mutante: { anda: [0, 1, 2, 3, 4, 5], ruge: 7, bote: 10, ergue: 8, bate: 9, fundo: 44, boca: 108, voz: "mutante", viu: P("ELE PULOU NA ÁGUA! ACELERE!", "IT JUMPED IN THE WATER! SPEED UP!"), fim: P("ELE ATOLOU NO RASO!", "IT IS STUCK IN THE SHALLOWS!"), planos: ["avisa", "ergue", "ergue", "avisa", "ergue"] }
};
class CacaBote {
  constructor(n, x) { const f = CACA[n]; Object.assign(this, { n, f, x, y: supAgua(x), t: 0, est: "vem", an: 0, k: 0, ac: 0, pisca: 0, fu: 110, sempre: true, largo: true, grande: true, hx: 0, alt: 90, mw: 70, dir: 1 }); J.caca = this; }
  perigo() { return this.x + this.f.boca; }
  partes() { return /some|sobe|vem/.test(this.est) ? [] : [[this.x + 20, supAgua(this.x) + 4, 74, 92], [this.x + this.f.boca, supAgua(this.x), 34, 80]]; }
  vai(e) { this.est = e; this.t = 0; }
  levar(t, f) { if (/some|sobe|vem|fica|recua/.test(this.est)) return false; this.pisca = 8; Som.fx("acerto"); this.ac += t === "flash" ? 9 : f; if (this.ac >= [4, 6, 8][J.dif]) { this.ac = 0; this.vai("recua"); Som.fx(this.f.voz); J.aviso(P("BOA! ELE RECUOU!", "NICE! IT BACKED OFF!")); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, e = this.est, v = [.85, 1, 1.12][J.dif], fim = J.mapa.fim[0] * T, f = this.f; this.an += .1;
    const passada = n => { if (this.t % n === 0) { J.fx(13, this.x + sorte(-30, 60), supAgua(this.x), { esc: 1.1 }); Som.fx("splash", .35); J.trem(1.6); } };
    if (e === "fica") { if (this.t === 30) { Som.fx(f.voz); J.trem(8); J.aviso(f.fim); } if (this.t % 130 === 0) Som.fx(f.voz, .6); return; }
    if (j.est === "morto" || J.fimT) { this.x += j.vel * .3; return; } if (j.x > fim - (J.mapa.solta || 560) && !/some|sobe/.test(e)) return this.vai("fica");
    if (e === "vem") { this.x = j.x - 330 + Math.min(1, this.t / 70) * (216 - f.boca); this.fu = aprox(this.fu, f.fundo, 1.5); if (this.t === 6) { Som.fx(f.voz); J.trem(7); J.aviso(f.viu); } passada(12); if (this.t > 96) this.vai("segue"); return; }
    if (e === "segue") { this.x += j.vel + lim((j.x - f.boca - 114 - this.x) * .02, -2, 2.4); this.fu = aprox(this.fu, f.fundo, 1.2); passada(16); if (this.t > 108 / v) { const p = f.planos[this.k++ % f.planos.length]; this.vai(p); if (p === "avisa") { Som.fx(f.voz, .6); J.aviso(P("ACELERE! SEGURE PARA A DIREITA!", "SPEED UP! HOLD RIGHT!")); } else if (p === "some") Som.fx("splash"); else { Som.fx(f.voz === "mutante" ? "mutante2" : f.voz, .5); J.aviso(P("PULE A ONDA!", "JUMP THE WAVE!")); } } return; }
    if (e === "avisa") { this.x += Math.min(2.2, j.vel + .2); passada(9); if (this.t > 40) this.vai("morde"); return; }
    if (e === "morde") { if (this.t < 36) this.x += Math.min(4.6 * v, j.vel + 2.9 * v); passada(7); if (!this.pegou && this.t > 8 && this.t < 38 && j.x - (this.x + f.boca) < 40) { this.pegou = true; Som.fx("morde"); j.ferir(20, this.x, true); } if (this.t === 36 && !this.pegou) Som.fx("morde"); if (this.t > 54) { this.pegou = false; this.vai("segue"); } return; }
    if (e === "ergue") { this.x += j.vel; if (this.t === 26) { J.trem(9); Som.fx("pedra"); Som.fx("splash"); J.novo(new OndaR(this.x + 96)); } if (this.t > 52) this.vai("segue"); return; }
    if (e === "some") { this.x += j.vel * .6; this.fu = aprox(this.fu, 130, 3.4); if (this.t > 46) { this.hx = j.x + j.vel * 52 + 96; this.vai("sobe"); J.aviso(P("FREIE! SEGURE PARA A ESQUERDA!", "BRAKE! HOLD LEFT!")); } return; }
    if (e === "sobe") { const s = supAgua(this.hx); if (this.t < 46) { if (this.t % 4 === 0) { J.fx(12, this.hx + sorte(-26, 26), s - 1, { esc: sorte(.6, 1) }); Fauna.bolha(this.hx + sorte(-22, 22), s + sorte(20, 50)); } if (this.t % 12 === 6) J.trem(2); return; } if (this.t === 46) { Som.fx(f.voz); Som.fx("splash"); J.trem(9); for (const d of [-46, -16, 16, 50]) J.fx(13, this.hx + d, s); } if (this.t === 68) Som.fx("morde"); if (this.t > 48 && this.t < 82 && Math.abs(j.x - this.hx) < 58 && !this.pegou) { this.pegou = j.ferir(22, this.hx + 40, true); if (this.pegou) j.vel = .6; } if (this.t === 92) { Som.fx("splash"); J.fx(13, this.hx, s); } if (this.t > 108) { this.pegou = false; this.x = j.x - 340; this.fu = 110; this.vai("segue"); } return; }
    if (e === "recua") { this.x += Math.max(.6, j.vel - 1.1); passada(16); if (this.t > 300) { this.x = Math.max(this.x, j.x - 380); this.vai("segue"); } }
  }
  arte(c) {
    const e = this.est, f = this.f; if (e === "sobe") { const a = this.t < 46 ? 0 : this.t < 56 ? (this.t - 46) / 10 : this.t < 82 ? 1 : Math.max(0, 1 - (this.t - 82) / 24); return [this.t < 68 ? f.sobe : f.fecha, this.hx - c.x, supAgua(this.hx) - c.y + 150 - 116 * a]; }
    const x = this.x - c.x, y = supAgua(this.x + 20) - c.y + this.fu; if (this.n === "espinop" && (e === "some" || (e === "vem" && this.t < 40))) return [f.nada[Math.floor(this.an * 1.4) & 3], x, y];
    const q = e === "avisa" || (e === "fica" && this.t % 130 < 60) || (e === "vem" && this.t < 90) ? f.ruge : e === "morde" ? (this.t > 24 ? f.bote : f.ruge) : e === "ergue" ? (this.t < 26 ? f.ergue : this.t < 36 ? f.bate : f.anda[Math.floor(this.an * 1.5) % f.anda.length]) : e === "fica" ? f.anda[0] : f.anda[Math.floor(this.an * (f.anda.length > 2 ? 1.5 : .8)) % f.anda.length]; return [q, x + (q === f.ruge && this.t & 2 ? 1 : 0), y + (this.n === "espinop" && q < 6 ? -10 : 0)];
  }
  desenhar(c) { spr(this.n, ...this.arte(c), false, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.est === "sobe" && this.t < 46 && this.t & 4) txt("!", this.hx - c.x, supAgua(this.hx) - c.y - 40, "verm", 1, "c"); }
  nadar(c) { sprAgua(this.n, ...this.arte(c), false, 1, this.pisca & 1); }
}
class OndaR { // onda que o mutante levanta: passa por baixo de quem pular
  constructor(x) { Object.assign(this, { x, y: 0, t: 0, v: 5.3, sempre: true, naFrente: true, largo: true }); }
  passo() { this.t++; this.x += this.v; this.y = supAgua(this.x); const j = J.jog; if (this.t % 3 === 0) J.fx(12, this.x + sorte(-8, 8), this.y - 14, { esc: .8 }); if (!this.feito && Math.abs(j.x - this.x) < 34 && j.y > this.y - 14) { this.feito = true; j.ferir(14, this.x, true); } if (this.x > J.cam.x + V.W + 60) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = -26; i <= 20; i += 2) { const h = Math.round(26 * Math.exp(-(((i - 4) / 14) ** 2)) * (i > 4 ? .8 : 1)); k.fillStyle = "#246b78"; k.fillRect(x + i, y - h + 4, 2, h); k.fillStyle = "#57aaac"; k.fillRect(x + i, y - h + 4, 2, Math.min(h, 7)); k.fillStyle = "#e8ffff"; k.fillRect(x + i, y - h + 3, 2, h > 16 ? 4 : 1); } }
}
// o bote novo não tem ninguém desenhado: quem joga entra por trás da borda
{
  const antes = Piloto.prototype.desenhar; Piloto.prototype.desenhar = function (c) {
    if (this.tipo !== "bote") return antes.call(this, c); if (this.inv > 0 && this.est !== "morto" && (this.inv >> 1) & 1) return; const A = window.ARTE.spr.bote, morto = this.est === "morto", x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 3 + Math.sin(this.t * .13) * 1.2), k = V.c, h = A ? A[0][3] : 34;
    if (this.sai) { const s = this.sai, a = Math.min(1, s / 22), an = Math.min(92, Math.max(0, s - 30) * 1.25); spr(this.quem, s < 22 ? 9 : an > 0 && an < 92 ? Math.floor(s * .145) % 8 : 8, x - 6 + 40 * a + an, this.y - c.y - 10 - 13 * a - Math.sin(a * Math.PI) * 16); }
    k.save(); k.translate(x, y); k.rotate(this.giro + (morto ? .5 : 0)); if (!morto) { if (J.fase > 1) spr("suzy", 5, 24, -h * .42 + (this.agachado ? 5 : 0), false); if (!this.sai) spr(this.quem, this.agachado ? 11 : this.miraT > 0 ? 13 : 13, -8, -h * .3 + (this.agachado ? 7 : 0), this.dir < 0); }
    const q = morto ? 3 : this.vy < -.6 || this.vel > 2.5 ? 1 : this.vel < 1.1 ? 2 : 0; if (A && IM.bote) { const f = A[q]; k.drawImage(IM.bote, f[0], f[1], f[2], f[3], -Math.round(f[2] / 2), -f[3], f[2], f[3]); } else { k.fillStyle = "#ffce34"; k.fillRect(-48, -20, 96, 18); } k.restore();
  };
}

// ------------------------------------------------------------------ templo: o ovo do Quetzalcoatlus vai para a chocadeira
class Ninho {
  constructor(x, y) { Object.assign(this, { x, y, t: 0, raio: 26, sempre: true }); }
  passo() { this.t++; const j = J.jog; if (J.ovo || j.est === "morto") return; if (Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 40) { J.ovo = 1; Som.fx("item"); if (J.camp === "raptor") J.aviso(P("SÓ UMA CHEIRADA... A MÃE VIU!", "JUST A SNIFF... MOM SAW IT!")); else { J.novo(new OvoCarga()); J.aviso(P("VOCÊ PEGOU O OVO! A MÃE ESTÁ VINDO!", "YOU GOT THE EGG! MOM IS COMING!")); } } }
  desenhar(c) { spr("obj_templo", 6, this.x - c.x, this.y - c.y + 3); if (!J.ovo && J.t & 16) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 52), true); }
}
class OvoCarga { // nas costas de quem joga, até a chocadeira
  constructor() { Object.assign(this, { x: J.jog.x, y: J.jog.y, sempre: true, naFrente: true, largo: true }); }
  passo() { this.x = J.jog.x; this.y = J.jog.y; if (J.ovo !== 1) this.morto = true; }
  desenhar(c) { const j = J.jog; if (j.est === "morto" || J.fimT > 40) return; spr("itens", 17, j.x - j.dir * 9 - c.x, j.y - c.y - (j.agachado ? 10 : 21), false, { esc: .8 }); }
}
class Chocadeira {
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, t: 0, sempre: true }); }
  passo() { this.t++; const j = J.jog; if (J.ovo === 2 || Math.abs(j.x - this.x) > 26 || Math.abs(j.y - this.y) > 40) return; if (J.ovo === 1) { J.ovo = 2; J.brilho = { x: this.x, y: this.y - 20, t: 46 }; Som.fx("vida"); J.acionar(this.id); J.aviso(P("O OVO ESTÁ SEGURO E QUENTINHO! O PORTÃO ABRIU.", "THE EGG IS SAFE AND WARM! THE GATE IS OPEN.")); } else if (this.t % 90 === 0) { J.aviso(P("A CHOCADEIRA ESTÁ VAZIA. O NINHO FICA NO ALTO DO TEMPLO.", "THE INCUBATOR IS EMPTY. THE NEST IS AT THE TOP OF THE TEMPLE.")); Som.fx("nao"); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_templo", 7, x, y + 3); if (J.ovo === 2) { spr("itens", 17, x, y - 12, false, { esc: .8 }); halo(x, y - 18, 30, "#ffce74"); } else if (J.ovo === 1 && J.t & 16) J.seta(Math.round(x), Math.round(y - 56), true); }
}

// ------------------------------------------------------------------ mar: Elasmossauro. Manso de longe; de perto, o pescoço estica como uma mola
class Elasmo extends Bicho {
  constructor(x, y, o) { super(x, y, 40, 26, 5); this.x0 = o.x0 * T; this.x1 = o.x1 * T; this.y0 = y; this.semZ = false; this.dir = o.dir || -1; }
  partes() { return [[this.x, this.y, 44, 34], [this.x + this.dir * 66, this.y - 14, 26, 40]]; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 8 - (this.y - 22), a = Math.abs(dx), v = DIFI[J.dif].vel; if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; nadarPara(this, 0, .3); if (this.dorme % 50 === 25) J.zzz(this.x, this.y - 34); this.est = "ronda"; return; }
    if (this.est === "arma") { if (this.t % 6 === 0) Mar.bolha(this.x + this.dir * 30, this.y - 40); if (this.t > 36 / v) { this.est = "bote"; this.t = 0; Som.fx("enguia", .6); } return; }
    if (this.est === "bote") { if (this.t < 9) nadarPara(this, this.dir * 2.2, 0); if (this.t > 3 && this.t < 16 && Math.abs(j.x - (this.x + this.dir * 86)) < 34 && Math.abs(j.y - 10 - (this.y - 26)) < 34) j.ferir(15, this.x, true); if (this.t === 5) Som.fx("morde"); if (this.t > 26) { this.est = "volta"; this.t = 0; } return; }
    if (this.x < this.x0 ? this.dir < 0 : this.x > this.x1 && this.dir > 0) this.meiaVolta(); const b = nadarPara(this, this.dir * (this.est === "volta" ? 1.1 : .7), lim((this.y0 + Math.sin(this.t * .02) * 14 - this.y) * .03, -.7, .7)); if (b) this.meiaVolta(); this.an += .055; if (this.est === "volta") { if (this.t > 120 / v) { this.est = "ronda"; this.t = 0; } return; }
    if (this.t > 40 && a < 132 && Math.abs(dy) < 54 && j.est !== "morto" && !(j.carona && !j.carona.livre) && !J.mapa.cheio((j.x + this.x) / 2, this.y - 20)) { this.dir = Math.sign(dx) || 1; this.est = "arma"; this.t = 0; }
  }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.est === "arma") q = 4; else if (this.est === "bote") q = this.t < 16 ? 5 : 4; else q = Math.floor(this.an * 2) & 3; this.ponto("elasmo", q, { x: c.x, y: c.y - 6 }); }
}

// ------------------------------------------------------------------ cemitério: o mutante chega e acaba com o lagarto
class Acaba {
  constructor(b) { Object.assign(this, { b, x: b.x, y: b.y, t: 0, sempre: true, largo: true, mx: Math.max(b.x + 420, J.cam.x + V.W + 160), an: 0, q: 0, dir: -1 }); J.cena = true; J.foco = { x: b.x + 50 }; Som.musica("suspense"); }
  passo() {
    this.t++; const t = this.t, b = this.b, j = J.jog; if (t > 30 && t < 500) j.dir = Math.sign(b.x - j.x) || 1; if (t === 40 || t === 64 || t === 88 || t === 110) { J.trem(6); Som.fx("passo"); } if (t === 70) { Som.fx("mutante2"); J.aviso(P("TEM ALGUÉM MAIOR CHEGANDO...", "SOMEONE BIGGER IS COMING...")); }
    const alvo = b.x + 118; if (t > 100 && t < 260) { if (this.mx > alvo) { this.mx = Math.max(alvo, this.mx - 3.1); this.an += .085; this.q = Math.floor(this.an * 1.5) % 6; if (t % 14 === 0) { J.trem(4); Som.fx("passo", .1); } } else this.q = 6; }
    if (t === 262) { this.q = 8; Som.fx("mutante"); } if (t === 292) { this.q = 9; J.trem(14); Som.fx("pedra"); Som.fx("estoura"); Som.fx("lagarto"); b.morto = true; this.voo = { x: b.x, y: b.y, vx: -5.4, vy: -5.6, g: 0 }; jorra(b.x, b.y - 10, 30, 4, ["#6a5a3a", "#a89878", "#e0d4b0"], { tam: 3 }); for (const d of [-30, 0, 34]) J.fx(15, b.x + d, b.y - 4); }
    if (this.voo) { const v = this.voo; v.x += v.vx; v.y += v.vy; v.vy += .13; v.g -= .16; if (v.y > b.y + 160 || v.x < J.cam.x - 200) this.voo = null; }
    if (t === 340) { this.q = 7; Som.fx("mutante"); Ctl.vibra(300); } if (t > 340 && t < 410 && t % 6 === 0) J.trem(7); if (t === 424) { this.q = 6; J.aviso(P("ELE NEM LIGOU PRA GENTE. ESTÁ INDO PARA A BASE!", "IT DOESN'T EVEN CARE ABOUT US. IT IS HEADING TO THE BASE!")); }
    if (t > 450) { this.dir = 1; this.mx += 2.7; this.an += .08; this.q = Math.floor(this.an * 1.5) % 6; if (t % 16 === 0) { J.trem(3); Som.fx("passo", .1); } } if (t === 500) { J.cena = false; J.foco = null; J.solto = true; J.chefe.caiu = P("O CAMINHO ESTÁ LIVRE. VÁ PARA A BASE!", "THE WAY IS CLEAR. GO TO THE BASE!"); J.chefeCaiu(); } if (t > 620) this.morto = true;
  }
  desenhar(c) { const v = this.voo; if (v) spr("lagarto", 10, v.x - c.x, v.y - c.y, false, { giro: v.g }); if (this.t > 90) spr("mutante", this.q, this.mx - c.x + (this.q === 7 && J.t & 2 ? 1 : 0), this.y - c.y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ base: três chaves, o sinalizador, o helicóptero e a luta final
class Farol {
  constructor(x, y, o) { Object.assign(this, { x, y, id: "farol", n: 0, tot: (o && o.n) || 3, raio: 24, sempre: true, on: J.heliVisto === J.fase, t: 0 }); }
  ligar() { this.n++; const f = this.tot - this.n; J.aviso(f > 0 ? P(`FALTA${f > 1 ? "M" : ""} ${f} CHAVE${f > 1 ? "S" : ""} PARA O SINALIZADOR`, `${f} SWITCH${f > 1 ? "ES" : ""} LEFT FOR THE BEACON`) : P("O SINALIZADOR TEM ENERGIA! VÁ ATÉ ELE.", "THE BEACON HAS POWER! GO TO IT.")); }
  usar() { if (this.on) return false; if (this.n < this.tot) { if (this.t > 80) { this.t = 0; Som.fx("nao"); J.aviso(P(`SEM ENERGIA. FALTAM ${this.tot - this.n} CHAVES.`, `NO POWER. ${this.tot - this.n} SWITCHES LEFT.`)); } return false; } this.on = true; Som.fx("alavanca"); J.brilho = { x: this.x, y: this.y - 130, t: 60 }; J.novo(new CenaHeli(this.x, this.y)); return true; }
  passo() { this.t++; if (!this.on && Math.abs(J.jog.x - this.x) < 26 && Math.abs(J.jog.y - this.y) < 34) J.dicaUsar = this; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_base", this.on ? 7 : 6, x, y + 3); if (this.on) { halo(x, y - 136, 46, "#ffb040"); const k = V.c, a = Math.sin(J.t * .03); k.fillStyle = "rgba(255,206,116,.16)"; k.beginPath(); k.moveTo(x, y - 138); k.lineTo(x + a * 420, y - 330); k.lineTo(x + a * 420 + 70, y - 300); k.fill(); } }
}
class CenaHeli { // o resgate chega, o mutante chega junto
  constructor(x, y) { const viu = J.heliVisto === J.fase; Object.assign(this, { x, y, t: viu ? 400 : 0, sempre: true, largo: true, hx: x + 560, hy: y - 250, hq: 0, hg: 0, vy: 0, mx: x + 720, an: 0, mq: 0 }); if (viu) { this.queda = true; this.hx = x + 330; this.hy = y + 2; this.hq = 3; this.mx = x + 250; } J.cena = true; J.foco = { x: x + 120, y: y - 96 }; Som.musica("suspense"); this.larg = Math.min(V.W * .5, 200); }
  passo() {
    const t = ++this.t, x = this.x, y = this.y, hx1 = x + 150; if (t < 400 && t % 7 === 0 && this.hq < 2) Som.fx("motor", .08); J.jog.dir = 1;
    if (t < 230) { this.hx = aprox(this.hx, hx1, 2.6); this.hy = aprox(this.hy, y - 128, .7) + Math.sin(t * .1) * .3; this.hq = (t >> 1) & 1; } if (t === 60) J.aviso(P("O RESGATE VIU O SINAL!", "THE RESCUE TEAM SAW THE SIGNAL!"));
    if (t > 230 && t < 330) { this.hy += Math.sin(t * .1) * .3; this.hq = (t >> 1) & 1; } if (t === 236) { Som.fx("mutante2"); J.trem(6); } if (t > 200 && t < 330) { this.mx = Math.max(hx1 + 104, this.mx - 4); this.an += .1; this.mq = this.mx > hx1 + 105 ? Math.floor(this.an * 1.5) % 6 : 6; if (t % 13 === 0) { J.trem(4); Som.fx("passo", .1); } }
    if (t === 318) { this.mq = 8; Som.fx("mutante"); } if (t === 336) { this.mq = 9; this.hq = 2; this.vy = -1.4; this.queda = true; J.trem(12); Som.fx("quebra"); Som.fx("estoura"); jorra(this.hx + 40, this.hy - 30, 40, 4.6, ["#ff8a24", "#ffce34", "#3c3c44", "#ffffff"], { tam: 3 }); J.aviso(P("O HELICÓPTERO CAIU!", "THE HELICOPTER IS DOWN!")); }
    if (this.queda && this.hq === 2) { this.vy += .09; this.hy += this.vy; this.hx += 2.2; this.hg += .012; if (t % 3 === 0) J.fx(14, this.hx - 60, this.hy - 40, { vy: -1, vida: 40, esc: 1.3 }); if (this.hy >= y + 2) { this.hy = y + 2; this.hq = 3; this.hg = 0; J.trem(16); Som.fx("estoura"); Som.fx("pedra"); jorra(this.hx, y - 20, 80, 6, ["#ff5734", "#ff8a24", "#ffce34", "#ffffff"], { tam: 3 }); for (let i = 0; i < 6; i++) J.fx(14, this.hx + sorte(-70, 70), y - sorte(4, 40), { vy: -1.4, vida: 50, esc: 1.5 }); } }
    if (t === 372) this.mq = 6; if (t === 420) { this.mq = 7; Som.fx("mutante"); } if (t > 420 && t < 470 && t % 6 === 0) J.trem(7);
    if (t === 480) { J.heliVisto = J.fase; J.cena = false; J.foco = null; const o = J.mapa.luta; J.trava = [o[0] * T, o[1] * T]; J.chefe = J.novo(new MutanteF(this.mx, y, { caiu: P("ELE CAIU! DESÇA PELO ALÇAPÃO, RÁPIDO!", "IT IS DOWN! TAKE THE HATCH, QUICK!") })); J.chefe.acorda(); Som.musica("final"); J.musicaV = null; this.mq = -1; this.largo = true; J.aviso(P("PUXE A ALAVANCA DOS GERADORES QUANDO ELE CHEGAR PERTO!", "PULL THE GENERATOR LEVERS WHEN IT GETS CLOSE!")); }
    if (this.hq === 3 && t % 9 === 0) J.fx(14, this.hx + sorte(-50, 40), this.hy - 30, { vy: -1.1, vida: 46, esc: 1.2 }); if (this.hq === 3 && t % 5 === 0) jorra(this.hx + sorte(-40, 30), this.hy - 16, 1, 1.2, ["#ff8a24", "#ffce34"]);
  }
  desenhar(c) { spr("heli", this.hq, this.hx - c.x, this.hy - c.y + (this.hq === 3 ? 3 : 0), true, this.hg ? { giro: -this.hg } : null); if (this.hq === 3) halo(this.hx - c.x, this.hy - c.y - 20, 44 + (J.t >> 3 & 1) * 4, "#ff7a24"); if (this.mq >= 0 && this.t > 190) spr("mutante", this.mq, this.mx - c.x + (this.mq === 7 && J.t & 2 ? 1 : 0), this.y - c.y + 3, true); }
}
class Pancada { // debaixo da base: ele pisa lá em cima e o teto solta pedaços
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, teto: o.teto * T, t: 0, sempre: true }); }
  passo() { const j = J.jog; if (j.x < this.x0 || j.x > this.x1 || j.est === "morto" || J.fimT) return; this.t++; const p = [210, 170, 140][J.dif]; if (this.t % p === p - 40) { J.trem(8); Som.fx("passo"); Som.fx("pedra", .3); if (Math.random() < .5) Som.fx("mutante2", 1); for (let i = 0; i < 3; i++) { const r = J.novo(new Pedra(j.x + (i - 1) * sorte(60, 100) + j.vx * 14, this.teto + 6, { raio: 9999 })); r.y = r.y0 = this.teto + 6; } } }
  desenhar() {}
}
