// Jurassic Finds 3: o final. 1) a turma de volta à praia das férias, e uma visita inesperada; 2) depois do museu, o desfile de todos os bichos com os créditos
"use strict";
const CONFETE = ["#ff5734", "#ffce34", "#74ce57", "#74aced", "#ff8ace", "#ffffff"];
const lerpF = (a, b, k) => a + (b - a) * k * k * (3 - 2 * k);
const QUADROS_PORTA = []; // 12 quadros do vórtice, feitos uma vez só
function portinha(k, x, y, r, t) { // a terceira anomalia, agora do tamanho de uma porta
  if (!QUADROS_PORTA.length) { const W = 60, H = 92, COR = ["#1c0a40", "#3a1478", "#5a24b0", "#8040e0", "#a870ff", "#d0a8ff", "#f4e4ff", "#ffffff"].map(h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16))), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let q = 0; q < 12; q++) { const [c, g] = novaTela(W, H), d = g.createImageData(W, H), f = q / 12 * Math.PI * 2; for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const a = (u - W / 2 + .5) / (W / 2), b = (v - H / 2 + .5) / (H / 2), R = Math.hypot(a, b), A = Math.atan2(b, a), lim_ = .9 + .06 * Math.sin(A * 5 + f) + .03 * Math.sin(A * 9 - f * 2); if (R > lim_) continue; const gira = .5 + .5 * Math.sin(A * 3 + R * 11 - f * 3 + .0001), nuc = Math.max(0, 1 - R * 2.1), bor = Math.max(0, 1 - (lim_ - R) * 14), z = (1.1 + gira * 3.4 * (1 - R * .45) + nuc * 5 + bor * 2.6) + (B[(v & 3) * 4 + (u & 3)] / 16 - .5) * .95, m = COR[Math.max(0, Math.min(7, Math.round(z)))], o = (v * W + u) * 4; d.data[o] = m[0]; d.data[o + 1] = m[1]; d.data[o + 2] = m[2]; d.data[o + 3] = 255; } g.putImageData(d, 0, 0); QUADROS_PORTA.push(c); } }
  if (r < 2) return; const im = QUADROS_PORTA[Math.floor(t / 4) % 12], h = Math.round(r * 2.3), w = Math.round(h * 60 / 92 * (1 + Math.sin(t * .07) * .03)); halo(x, y, r * 1.6 + Math.sin(t * .08) * 6, "#c88cff"); const z = k.imageSmoothingEnabled; k.imageSmoothingEnabled = false; k.drawImage(im, Math.round(x - w / 2), Math.round(y - h / 2), w, h); k.imageSmoothingEnabled = z;
  k.fillStyle = `rgba(240,216,255,${(.1 + .1 * Math.sin(t * .13)).toFixed(2)})`; k.beginPath(); k.ellipse(x, y + r + 4, r * 1.5, 6, 0, 0, 7); k.fill(); for (let i = 0; i < 9; i++) { const a = t * .045 + i * .7, u = r * (1.05 + .25 * Math.sin(t * .03 + i * 2)); k.fillStyle = i % 3 ? "#d8b0ff" : "#ffffff"; k.fillRect(Math.round(x + Math.cos(a) * u * .72), Math.round(y + Math.sin(a) * u), i % 3 ? 1 : 2, i % 3 ? 1 : 2); }
}
const Praia = {
  comeca() {
    Object.assign(this, { cena: 0, t: 0, T: 0, pap: [], porta: 0, chin: -1, gen: -1, lag: -1 });
    this.passos = [
      { q: "patrick", s: P("SEIS CADEIRAS, ÁGUA DE COCO E NENHUM DINOSSAURO À VISTA. AGORA VAI!", "SIX CHAIRS, COCONUT WATER AND NOT A DINOSAUR IN SIGHT. THIS IS IT!") },
      { q: "cintia", s: P("ALGUÉM OLHOU DENTRO DA ÁGUA? EU SÓ ENTRO SE NINGUÉM TIVER CINCO OLHOS.", "DID ANYONE CHECK THE WATER? I AM ONLY GOING IN IF NOTHING HAS FIVE EYES.") },
      { q: "henrique", s: P("ANOTEI QUASE CEM BICHOS NOVOS NA CADERNETA. NINGUÉM VAI ACREDITAR EM NENHUM.", "I WROTE DOWN ALMOST A HUNDRED NEW ANIMALS. NOBODY WILL BELIEVE A SINGLE ONE.") },
      { q: "andre", s: P("BAH, EU SÓ QUERIA SABER QUEM CONSTRUIU AQUELE HOTEL.", "BAH, I JUST WANT TO KNOW WHO BUILT THAT HOTEL.") },
      { q: "paulo", s: P("O GUTO BEBEU O MEU COCO.", "GUTO DRANK MY COCONUT.") },
      { q: "renan", chin: 1, s: P("GALERA, FINDEI O MEU CHINELO. ELE ESTÁ INDO EMBORA SOZINHO.", "FOLKS, I FOUND MY FLIP-FLOP. IT IS WALKING AWAY ON ITS OWN.") },
      { q: "general", gen: 1, s: P("DESCANSAR! EU NÃO VIM BRIGAR. O ROBÔ QUEBROU, O DIRIGÍVEL CAIU E A EMPRESA FECHOU.", "AT EASE! I DID NOT COME TO FIGHT. THE ROBOT BROKE, THE AIRSHIP FELL AND THE COMPANY SHUT DOWN.") },
      { q: "general", s: P("SOBROU UM GALPÃO DO TAMANHO DE UM QUARTEIRÃO. E EU FIQUEI COM A CHAVE.", "ALL THAT IS LEFT IS A WAREHOUSE AS BIG AS A CITY BLOCK. AND I KEPT THE KEY.") },
      { q: "henrique", festa: 1, s: P("GALPÃO SEM JAULA, COM VITRINE E PLACA? ISSO TEM NOME. É MUSEU!", "A WAREHOUSE WITH NO CAGES, WITH GLASS CASES AND SIGNS? THERE IS A WORD FOR THAT. A MUSEUM!") },
      { q: "general", s: P("EU CUIDO DA PORTA. SÓ TENHO UMA CONDIÇÃO: NINGUÉM CONVIDA OS HOMENS-LAGARTO.", "I WILL WATCH THE DOOR. ON ONE CONDITION: NOBODY INVITES THE LIZARD MEN.") },
      { q: "patrick", s: P("ENTÃO... EU JÁ MANDEI O CONVITE.", "ABOUT THAT... I ALREADY SENT THE INVITATION.") },
      { q: "", sai: 1, s: P("", "") }
    ];
  },
  passo(a, clique) {
    const f = this.passos[this.cena]; this.t++; this.T++; if (this.T < 60) return; const n = T_(f.s).length;
    if (f.chin && this.chin < 0) { this.chin = 0; Som.fx("compy"); } if (this.chin >= 0 && this.chin < 400) this.chin++;
    if (f.gen && this.gen < 0) { this.gen = 0; Som.fx("alavanca"); } if (this.gen >= 0 && this.gen < 9999) this.gen++; if (this.gen >= 0 && this.porta < 30) this.porta++;
    if (this.t === 2 && GENTE[f.q] && f.q !== "general") Som.fx(`fala_${f.q}_vida`, 1); if (f.festa && this.t === 20) Som.fx("finds"); if (f.festa && this.t % 3 === 0 && this.t < 200) this.pap.push({ x: Math.random() * V.W, y: -4, vx: sorte(-.4, .4), vy: sorte(.9, 1.8), c: escolha(CONFETE) }); this.pap = this.pap.filter(p => { p.x += p.vx + Math.sin((this.T + p.y) * .06) * .3; p.y += p.vy; return p.y < V.H; });
    if (f.sai) { this.lag = this.t; if (this.t === 6 || this.t === 60) Som.fx("lagarto"); if (this.t > 70 && this.t % 9 === 0) Som.fx("passinho", .02); if (this.t > 250 || (this.t > 30 && (a.st || a.c || a.b || a.a || clique))) this.acaba(); return; }
    if (this.t < n * 1.4 && this.t % 6 === 0) Som.fx("menu", .06); if (a.st) return this.acaba(); if ((a.a || a.b || a.c || clique) && this.t > 10) { if (this.t < n * 1.4) this.t = Math.ceil(n * 1.4) + 1; else this.adiante(); } else if (this.t > n * 1.4 + 230) this.adiante();
  },
  adiante() { this.cena++; this.t = 0; Som.fx("ok"); },
  acaba() { Jogo.cena(CENAS.convite, () => Jogo.mapa(), "fimjogo"); },
  desenhar(c) {
    const f = this.passos[this.cena], T0 = this.T, t = this.t, M = Math.round(V.W / 2), ox = Math.round(Math.max(V.W - 768, Math.min(0, M - 320))), im = IM.pano_ferias, chao = 201, foge = f.sai ? Math.max(0, t - 46) : 0; c.fillStyle = "#e8a468"; c.fillRect(0, 0, V.W, V.H); if (im) c.drawImage(im, ox, -32); for (let i = 0; i < 10; i++) { const x = ox + 470 + (i * 53 + T0 * .1) % 260, y = 108 + (i * 7) % 26; if ((T0 + i * 11) % 60 < 30) { c.fillStyle = "#fff0b8"; c.fillRect(Math.round(x), y, 5, 1); } }
    const px = M + 128, py = chao - 34; if (this.porta) portinha(c, px, py, 38 * lerpF(0, 1, this.porta / 30), T0);
    // o compsognato foge com o chinelo na boca, da direita para a esquerda
    if (this.chin >= 0 && this.chin < 330) { const x = V.W + 20 - this.chin * 2, q = Math.floor(this.chin / 4) % 4, y = chao + 12; spr("compyr", q, x, y, true); spr("coisv", 6, x - 17, y - 10 + (q & 1), true, { esc: .5 }); }
    const L = [["patrick", -158, 1], ["cintia", -112, 1], ["andre", -66, 1], ["paulo", -20, -1], ["renan", 28, -1], ["henrique", 72, -1]], fes = f.festa && t > 16 && t < 190; L.forEach(([q, x, dir], i) => { const fala = f.q === q, pulo = fes ? Math.abs(Math.sin((t + i * 9) * .09)) * 10 : 0, olha = this.gen > 10 ? 1 : this.chin >= 0 && this.chin < 330 ? (V.W + 20 - this.chin * 2 > M + x ? 1 : -1) : dir; const ent = lerpF(0, 1, lim((T0 - i * 7) / 50, 0, 1)), X = M + x - (1 - ent) * 260; spr(q, ent < 1 ? Math.floor(T0 / 6) % 8 : fes ? 20 + (t + i * 5 >> 4 & 1) : fala && t < 60 && t & 8 ? 21 : 8, X, chao - pulo + (i & 1 ? 6 : 0), olha < 0); });
    spr("guto", 11, M - 4, chao + 14);
    if (this.gen > 24) { const e = lim((this.gen - 24) / 60, 0, 1), X = px + 26 * (1 - e) - 6 - foge * 2.6, anda = e < 1 || foge > 0; if (X > -30) spr("general", anda ? Math.floor(T0 / (foge ? 3 : 6)) % 8 : 8, X, chao + 9, true); if (foge && t < 80 && X > 0) txt("!", X, chao - 60, t & 4 ? "ouro" : "branco", 1, "c"); }
    if (f.sai) for (let i = 0; i < 3; i++) { const u = t - 14 - i * 16; if (u < 0) continue; const X = px - Math.max(0, u - 34) * 2.5; if (X > -40) spr("lagarto", u < 34 ? 10 + (u >> 3 & 1) : Math.floor(T0 / 4 + i) % 4, X, chao + 9 + i * 3, true); }
    for (const p of this.pap) { c.fillStyle = p.c; c.fillRect(Math.round(p.x), Math.round(p.y), 3, (this.T + Math.round(p.x) >> 3) & 1 ? 3 : 1); }
    const s = T_(f.s); if (T0 < 60 || !s) return; const n = Math.floor(t / 1.4), l = Letra.quebra(s, 52), nome = f.q === "general" ? P("GENERAL", "GENERAL") : GENTE[f.q].nome, B = 16; caixa(M - 166, B, 332, l.length * 11 + 7, "#0c1022"); caixa(M - 160, B - 12, T_(nome).length * 6 + 12, 14, f.q === "general" ? "#1c4a20" : "#5a2014", "#ffce57"); txt(nome, M - 154, B - 9, "ouro"); let k = 0; l.forEach((z, i) => { const m = Math.max(0, n - k); k += z.length; txt(z.slice(0, m), M - 158, B + 4 + i * 11, "branco"); }); if (n > s.length && (this.T >> 4) & 1) txt(">", M + 156, B + l.length * 11 - 6, "ouro", 1);
  }
};
Jogo.t_praia = function (a, c) { const q = this.clique; this.clique = null; Praia.passo(a, q); if (this.tela === "praia") Praia.desenhar(c); };
Jogo.praia = function () { Praia.comeca(); this.ir("praia"); Som.musica("ferias"); };
Jogo.convite = function () { guarda.pôr("fim_humano", 1); guarda.pôr("museu", 1); this.cena(CENAS.fimH, () => this.praia(), "fimjogo"); };

// ------------------------------------------------------------------ o desfile: todo mundo atravessa a tela, cada um no seu lugar, com os créditos subindo
const ANDA = [0, 1, 2, 3, 4, 5, 6, 7], Q4 = [0, 1, 2, 3], DESFILE = [
  ["pano_samam", [["compyr", Q4, "comp3"], ["compyr", [2, 3, 0, 1], ""], ["velo", ANDA, "velo3"], ["psit", Q4, "psit3"], ["inci", Q4, "inci3"], ["epi", Q4, "epi3"], ["chali", Q4, "chali3"], ["estem", ANDA, "estem3"]]],
  ["pano_navios", [["masia", Q4, "masia3"], ["concav", ANDA, "conca3"], ["amarg", ANDA, "amarg3"]]],
  ["pano_recife", [["tulli", Q4, "tulli3", 7], ["stetha", Q4, "steth3", 8], ["atopo", Q4, "atopo3", 10], ["helicop", ANDA, "heli3", 7]]],
  ["pano_pant3", [["diploc", Q4, "diplo3"], ["halsz", Q4, "halsz3"], ["niger", Q4, "niger3"], ["pdaus", [4, 5, 6, 5], "pdaus3", 8]]],
  ["pano_mamu", [["mamfi", Q4, "", 6], ["mamut", Q4, "mamut3"], ["qianz", ANDA, "qianz3"], ["anciao", Q4, "ancia3"]]],
  ["pano_inset", [["formig", Q4, "formi3", 5], ["formig", [2, 3, 0, 1], "", 5], ["besour", Q4, "besou3"], ["escorp", Q4, "escor3"], ["monony", Q4, "monon3"], ["libel", Q4, "libel3", 3], ["gigr", ANDA, "gigar3"]]],
  ["pano_ecos", [["drepa", [6, 7, 8, 9], "drepa3"], ["morceg", Q4, "morce3", 7], ["bigor", ANDA, "bigor3"]]],
  ["pano_brom", [["perer", Q4, "perer3"], ["goiam", Q4, "goiam3"], ["gafan", [0, 1, 0, 5], "gafan3"], ["carac", [0, 1], "carac3", 20], ["beelz", ANDA, "beelz3"]]],
  ["pano_ponte", [["macaq", Q4, "macaq3", 5], ["macaq", [2, 3, 0, 1], "", 5], ["maclag", ANDA, "macl3"]]],
  ["pano_crist", [["louva", [4, 5, 6, 7], "louva3"], ["larva", Q4, "larva3"], ["coahu", ANDA, "coahu3"], ["garra", ANDA, "garra3"]]],
  ["pano_domo", [["veln", ANDA, ""], ["platy", Q4, "platy3"], ["doedi", Q4, "doedi3"], ["smilo", ANDA, "smil3"], ["cryo", ANDA, "cryo3"]]],
  ["pano_fenda", [["odobe", Q4, "odobe3", 8], ["opab", ANDA, "opab3", 7]]],
  ["pano_cabine", [["pegom", Q4, "pegom3"], ["gerrog", Q4, "gerro3"], ["lagarto", Q4, "lagar3", 6], ["lagarto", [2, 3, 0, 1], "", 6], ["einio", ANDA, "einio3"]]],
  ["pano_galpm", [["mechinha", Q4, ""], ["spico", Q4, "spico3"], ["kosmo", ANDA, "kosmo3"], ["bajad", [0, 3], "bajad3", 16], ["mecha", ANDA, "mecha3"]]],
  ["pano_ceu3", [["yiqi", [2, 3, 4, 3], "yiqi3", 7], ["faunac", [4, 5, 6, 5], "quetz3", 10]]],
  ["pano_conves", [["duony", Q4, "duony3"], ["lokic", ANDA, "lokic3"], ["tiranq", ANDA, "tira3"]]],
  ["pano_vulcao", [["foge3", [8, 9, 10, 11], "draco3"], ["foge3", [4, 5, 6, 7], "gigas3"], ["foge3", Q4, "tsin3"], ["teriz", ANDA, "teriz3"]]],
  ["pano_ferias", [["general", ANDA, "gener3", 5], ["paulo", ANDA, "", 0, 1], ["cintia", ANDA, "", 0, 1], ["andre", ANDA, "", 0, 1], ["henrique", ANDA, "", 0, 1], ["renan", ANDA, "", 0, 1], ["patrick", ANDA, "", 0, 1], ["guto", [0, 1], "guto3"]]]
], VOA_D = { tulli: 70, stetha: 64, atopo: 56, helicop: 66, odobe: 60, opab: 62, libel: 62, faunac: 66, pdaus: 40, morceg: 62, yiqi: 54 }; // quem nada ou voa passa acima do chão
Jogo.t_creditos = function (a, c) {
  if (!this.desf || this.t <= 1) { const A = window.ARTE.spr; let d = 60; this.desf = []; DESFILE.forEach(([pano, l], g) => { d += 40; for (const [s, q, f, len, gente] of l) { const F = q.map(i => A[s][i] || A[s][0]), e = Math.max(...F.map(z => z[2] - z[4])), r = Math.max(...F.map(z => z[4])); d += e; this.desf.push({ g, pano, s, q, len: len || (gente ? 5 : Math.max(6, Math.min(13, Math.round((e + r) / 22)))), d, e, r, f, gente }); d += r + (gente ? 14 : 30); } }); this.fimD = d; this.cc = null; Som.musica("ferias"); }
  const v = 1.9, X = o => this.t * v - o.d, chao = 188, primeiro = this.desf.find(o => X(o) + o.e > V.W * .12 && X(o) + o.e < V.W * 1.2) || null; let alvo = this.pan || this.desf[0].pano; for (const o of this.desf) if (X(o) + o.e > V.W * .2) alvo = o.pano; if (alvo !== this.pan) { this.antP = this.pan; this.pan = alvo; this.pT = 0; } this.pT++;
  const fundo = (n, k) => { const i = IM[n]; if (!i) return; c.globalAlpha = k; const x = -Math.round((i.width - V.W) * (.5 + .5 * Math.sin(this.t * .0012))); c.drawImage(i, x, -44); c.globalAlpha = 1; Fenda.luz(n, x, -44, this.t, k); }; c.fillStyle = "#04060c"; c.fillRect(0, 0, V.W, V.H); if (this.antP && this.pT < 40) fundo(this.antP, 1); fundo(this.pan, Math.min(1, this.pT / 40)); for (let i = 0; i < 14; i++) { c.fillStyle = "rgba(4,6,16," + (.5 * (1 - i / 14)).toFixed(3) + ")"; c.fillRect(0, i * 9, V.W, 9); }
  for (const o of this.desf) { const x = X(o); if (x + o.e < -10 || x - o.r > V.W + 10) continue; const q = o.q[Math.floor(this.t / o.len) % o.q.length]; spr(o.s, q, x, chao - (VOA_D[o.s] ? VOA_D[o.s] + Math.round(Math.sin(this.t * .05 + o.d) * 5) : 0)); }
  c.fillStyle = "#04060c"; c.fillRect(0, 200, V.W, 24); for (const [io, o] of this.desf.entries()) { const n = o.gente ? GENTE[o.s].nome : o.f && FICHAS[o.f] ? FICHAS[o.f].n : null, x = X(o) + (o.e - o.r) / 2; if (n && x > -60 && x < V.W + 60) txt(n, x, io & 1 ? 213 : 204, o.gente ? "azul" : "ouro", 0, "c"); }
  c.save(); c.beginPath(); c.rect(0, 0, V.W, 108); c.clip(); const total = this.fimD / v, passoC = (CREDITOS.length * 15 + 108) / (total * .92), y = 108 - this.t * passoC; CREDITOS.forEach((s, i) => { const Y = y + i * 15; if (Y > -14 && Y < 112) txt(s, V.W / 2, Y, i ? "branco" : "ouro", !i, "c"); }); c.restore();
  const fim = this.fimD / v + V.W / v; if (this.t > 60 && this.t < fim && (a.st || a.c || this.clique)) this.t = Math.ceil(fim); this.clique = null; if (this.t >= fim) { const u = this.t - fim; c.fillStyle = `rgba(4,6,12,${Math.min(.72, u / 60)})`; c.fillRect(0, 0, V.W, V.H); txt(TX.fimTudo, V.W / 2, 96, "ouro", 1, "c"); txt(P("E GUARDE BEM O SEU CHINELO.", "AND KEEP AN EYE ON YOUR FLIP-FLOPS."), V.W / 2, 116, "branco", 0, "c"); spr("compyr", Math.floor(this.t / 5) % 4, u * 1.6 - 30, 170), spr("coisv", 6, u * 1.6 - 13, 161, false, { esc: .5 }); if (u > 340 || (u > 50 && (a.st || a.c || a.b))) { this.desf = null; this.pan = null; this.ir("titulo"); } }
};
if (typeof module !== "undefined") module.exports = {};
