// Fundo em camadas: céu quase parado, morros devagar, o marco da cidade UMA vez só e as plantas passando mais rápido na frente. Nada espelhado lado a lado
"use strict";
const SEM_USO = new Set(["mapa2", "fundo_sampa", "fundo_praia", "fundo_museu", "fundo_pedra", "fundo_aero", "fundo_tona", "fundo_expo", "meio_museu", "meio_pedra"]); // arte antiga, trocada pelas camadas
// panorama que nunca se repete: anda só o que sobra da imagem, do começo ao fim da fase. k = parte da velocidade; a, b = começo e fim em pixels
function panoX(im, cam, m, k, a, b) { a = a || 0; b = b || m.w * T; const q = lim((cam.x - a) / Math.max(1, b - a - V.W), 0, 1); return -Math.round(Math.max(0, im.width - V.W) * q * (k || 1)); }
// y ou base = altura na tela quando a pessoa está no chão da linha "chao"; vy = quanto a camada desce quando a câmera sobe; v = velocidade de lado
const CENARIOS = {
  sampa: { l: [["pano", "pano_sampa", {}], ["meio"]] },
  praia: { l: [["pano", "pano_praia", {}], ["solta", "praia", { v: .5, vao: [-4, 16] }]] },
  jardim: { l: [["pano", "pano_jardim", {}], ["meio"]] },
  aero: { l: [["pano", "pano_aero", {}], ["solta", "aero", { v: .5, vao: [6, 60] }]] },
  feira: { chao: 40, l: [["pano", "pano_feira", { y: -20, vy: .25, baixo: "#56604c" }], ["nevoa", "rgba(196,226,244,.26)"], ["solta", "feira", { v: .45, base: 152, vy: .55, vao: [50, 150] }], ["nevoa", "rgba(196,226,244,.13)"]] },
  expo: { l: [["pano", "pano_expo", { salao: 1 }], ["solta", "expo", { v: .5, vao: [24, 90] }]] },
  porto: { chao: 44, l: [["pano", "pano_porto", { y: -26, vy: .1 }], ["solta", "porto", { v: .42, base: 158, vy: .5, vao: [30, 120] }]] },
  peixe: { chao: 46, l: [["pano", "pano_peixe", { y: -26, vy: .1 }], ["solta", "peixe", { v: .45, base: 156, vy: .6, vao: [60, 150] }]] },
  clande: { chao: 36, l: [["pano", "pano_clande", { y: -26, vy: .1 }], ["solta", "clande", { v: .45, base: 156, vy: .6, vao: [40, 130] }]] },
  rio: { chao: 40, l: [["pano", "pano_rio", { y: -30, vy: .1 }]] },
  museu: { chao: 52, l: [["pano", "ceu_museu", { y: -30, k: .45, vy: .012 }], ["pano", "morro_museu", { base: 116, vy: .03 }], ["mar", { y: 116, vy: .03, v: .1, cores: ["#74ceff", "#3a94e0", "#1c74ce", "#1058ac", "#0c4490"], brilho: "#ffffff" }], ["um", "marco_museu", { x: 186, v: .085, base: 150, vy: .045 }], ["mata", { y: 143, v: .085, vy: .045 }], ["solta", "museu", { v: .4, base: 156, vy: .09, vao: [6, 64] }]] },
  pedra: { chao: 38, l: [["pano", "ceu_pedra", { y: -96, k: .4, vy: .012, sol: 310 }], ["pano", "morro_pedra", { base: 104, vy: .03 }], ["mar", { y: 104, vy: .03, v: .1, cores: ["#ffb45c", "#ff9434", "#f0743c", "#dc6048", "#c45050"], brilho: "#ffee9c", sol: 1 }], ["um", "marco_pedra", { x: 236, v: .06, base: 140, vy: .05, espuma: "#ffce90" }], ["solta", "pedra", { v: .36, base: 146, vy: .16, vao: [14, 80] }]] }
};
// pedaços da folha de perto. Cada peça = lista de retângulos [x, y, w, h]; saem em ordem e distância irregulares, nunca a mesma duas vezes seguidas
const PECAS = {
  porto: ["meio2_porto", [[2, 30, 109, 73]], [[117, 61, 40, 42]], [[162, 44, 73, 59]], [[242, 51, 63, 52]], [[305, 0, 75, 103]], [[394, 60, 28, 43]], [[421, 51, 81, 52]]],
  peixe: ["meio2_peixe", [[6, 0, 53, 62], [6, 62, 18, 60], [31, 62, 88, 60]], [[123, 45, 82, 77]], [[214, 0, 55, 31], [214, 31, 18, 91], [236, 31, 90, 91]], [[321, 81, 60, 41]], [[365, 18, 31, 63], [382, 81, 14, 41]], [[397, 0, 105, 122]]],
  clande: ["meio2_clande", [[3, 15, 81, 68]], [[89, 43, 46, 40]], [[136, 0, 106, 83]], [[246, 39, 53, 44]], [[304, 48, 44, 35]], [[352, 55, 44, 28]], [[400, 46, 40, 37]], [[441, 18, 59, 65]]],
  praia: ["meio_praia", [[0, 0, 124, 232]], [[124, 0, 224, 232]]],
  aero: ["meio_aero", [[0, 0, 137, 232]], [[137, 0, 211, 232]]],
  feira: ["meio2_feira", [[0, 0, 103, 126]], [[92, 60, 62, 66]], [[156, 60, 60, 66]], [[217, 24, 18, 102]], [[238, 44, 65, 82]], [[303, 60, 56, 66]], [[360, 60, 54, 66]], [[414, 0, 90, 126]]],
  expo: ["meio_expo", [[0, 0, 184, 232], [184, 0, 40, 130]], [[184, 130, 40, 102], [224, 0, 124, 232]]],
  museu: ["meio2_museu", [[6, 0, 83, 126]], [[88, 84, 74, 42]], [[148, 0, 116, 84], [163, 84, 101, 42]], [[264, 0, 20, 126]], [[285, 0, 75, 126]], [[369, 84, 68, 42]], [[418, 0, 84, 84], [438, 84, 64, 42]]],
  pedra: ["meio2_pedra", [[2, 0, 86, 149]], [[99, 0, 161, 149]], [[264, 0, 89, 149]], [[364, 0, 101, 149]]]
};
const FILA_P = {};
function pecas(n) { // recorta uma vez e guarda: cada peça dos dois lados
  if (FILA_P[n]) return FILA_P[n]; if (!PECAS[n]) return null; const [nome, ...L] = PECAS[n], im = IMT(nome); if (!im || !im.width) return null;
  const P = L.map(R => { const x0 = Math.min(...R.map(r => r[0])), w = Math.max(...R.map(r => r[0] + r[2])) - x0, [a, k] = novaTela(w, im.height), [b, q] = novaTela(w, im.height); for (const [x, y, l, h] of R) k.drawImage(im, x, y, l, h, x - x0, y, l, h); q.translate(w, 0); q.scale(-1, 1); q.drawImage(a, 0, 0); return [a, b]; });
  return FILA_P[n] = { P, h: im.height };
}
function filaDe(n, vao, ate) { // a ordem é sempre a mesma na mesma fase
  const F = pecas(n); if (!F) return null; const k = "f" + ate + vao; if (F[k]) return F[k]; const l = []; let x = -40, u = -1, v = -1;
  for (let i = 0; x < ate; i++) { const op = F.P.map((_, j) => j).filter(j => j !== u && (F.P.length < 4 || j !== v)), j = op[Math.floor(ruido1(i * 7.31 + n.length * 3.7) * op.length) % op.length], im = F.P[j][ruido1(i * 11.7 + 2.3) > .5 ? 1 : 0]; l.push([x, im]); x += im.width + Math.round(vao[0] + ruido1(i * 5.77 + 9.1) * (vao[1] - vao[0])); v = u; u = j; }
  return F[k] = l;
}
// contorno de quem joga: escuro nas fases claras; azul discreto nas escuras, para a roupa preta não sumir
const ESCURAS = { sampa: 1, baia: 1, galpao: 1, aero: 1, acervo: 1 };
{ const antes = J.comecar; J.comecar = function (id, ...r) { HALO.cor = ESCURAS[id] ? "#4c6488" : "#0c1020"; return antes.call(this, id, ...r); }; }
let MATA = null;
function matinha() { // copa das árvores do parque, em três tons, emenda dos lados
  if (MATA) return MATA; const L = 288, [c, k] = novaTela(L, 120), tons = ["#0c3420", "#145030", "#28743a", "#57a044"];
  for (let n = 0; n < 4; n++) for (let i = 0; i < 64; i++) { const x = ruido1(i * 3.7 + n * 91) * L, y = 12 + n * -1.5 + ruido1(i * 5.3 + n * 17) * (n === 3 ? 26 : 12) + (n < 3 ? 5 : 4), r = [10, 8, 5, 2][n] + ruido1(i * 9.1 + n) * 3; k.fillStyle = tons[n]; for (const q of [x - L, x, x + L]) for (let yy = -r; yy <= r; yy++) { const w = Math.round(Math.sqrt(r * r - yy * yy)); if (w > 0) k.fillRect(Math.round(q - w), Math.round(y + yy), w * 2, 1); } }
  k.fillStyle = "#0c3420"; k.fillRect(0, 34, L, 86); for (let y = 28; y < 120; y++) for (let x = 0; x < L; x++) { const r = ruido1(x * 1.31 + y * 77.7); if (r > .86) { k.fillStyle = r > .95 ? "#28743a" : "#145030"; k.fillRect(x, y, 2, 1); } } return MATA = c;
}
{ const antes = Cenario.prototype.fundo0; Cenario.prototype.fundo0 = function (cam, t, fora) {
  const K = !fora && !this.f1 && CENARIOS[this.t]; if (!K) return antes.call(this, cam, t, fora);
  const c = V.c, m = this.m, mv = Math.max(1, m.h * T - V.H), p = lim(cam.y / mv, 0, 1), sobe = K.chao ? K.chao * T - V.H * .64 - cam.y : 0, alto = (o, im) => Math.round((o.base != null ? o.base - im.height : o.y == null ? -p * 32 : o.y) + sobe * (o.vy || 0));
  for (const [tipo, a, b] of K.l) {
    if (tipo === "nevoa") { c.fillStyle = a; c.fillRect(0, 0, V.W, V.H); continue; } // clareia o que está longe, para os bichos aparecerem bem
    if (tipo === "faz") { a(this, cam, t, sobe); continue; } // camada desenhada por código (o rio do barco)
    if (tipo === "meio") { const im = IMT("meio_" + this.t); if (!im) continue; const w = im.width; for (let x = -((cam.x * .5) % w); x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(6 - p * 26)); continue; }
    if (tipo === "mar") { this.marLonge(a, cam, Math.round(a.y + sobe * a.vy), t); continue; }
    if (tipo === "mata") { const im = matinha(), w = im.width; let x = -((cam.x * a.v) % w); for (; x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(a.y + sobe * a.vy)); continue; }
    if (tipo === "solta") { const L = filaDe(a, b.vao, Math.ceil((m.w * T * b.v + 1000) / 500) * 500); if (!L) continue; const y = b.base != null ? Math.round(b.base - FILA_P[a].h + sobe * b.vy) : Math.round(6 - p * 26), d = Math.round(cam.x * b.v); for (const [x, im] of L) { if (x - d > V.W) break; if (x - d + im.width > 0) c.drawImage(im, x - d, y); } continue; }
    const im = IMT(a); if (!im) continue; const y = tipo === "pano" && b.y != null ? Math.min(0, alto(b, im)) : alto(b, im);
    if (tipo === "pano") { const s = b.salao && m.salao, x = s ? panoX(im, cam, m, 1, s.x0 * T, s.x1 * T) : panoX(im, cam, m, b.k, this.pa, this.pb); c.drawImage(im, x, y); Fenda.luz(a, x, y, t); if (b.baixo && y + im.height < V.H) { c.fillStyle = b.baixo; c.fillRect(0, y + im.height, V.W, V.H); } if (b.sol) J.solX = x + b.sol; }
    else if (tipo === "um") { if (m.salao && cam.x > m.salao.x1 * T - V.W) continue; const x = Math.round(b.x * (V.W / 400) - cam.x * b.v); if (x > V.W || x + im.width < 0) continue; c.drawImage(im, x, y); if (b.espuma) { c.fillStyle = b.espuma; const yb = y + im.height - 2; for (let i = 6; i < im.width - 8; i += 7) c.fillRect(x + i + ((t >> 4) + i) % 3, yb + (i * 7 + (t >> 5)) % 2, 5, 1); } }
  }
}; }
Cenario.prototype.marLonge = function (o, cam, y0, t) { // mar ao longe: faixas de cor pontilhadas, brilho do sol e ondinhas
  const c = V.c; if (y0 > V.H) return; const C = o.cores, H = 62; c.fillStyle = C[C.length - 1]; c.fillRect(0, y0, V.W, V.H - y0);
  for (let i = 0; i < C.length - 1; i++) { const a = y0 + Math.round(H * (i * i) / 16), b = y0 + Math.round(H * (i + 1) * (i + 1) / 16); c.fillStyle = C[i]; c.fillRect(0, a, V.W, b - a); c.fillStyle = xadrez(8, C[i + 1]); c.fillRect(0, a + Math.round((b - a) * .55), V.W, Math.ceil((b - a) * .45)); }
  c.fillStyle = o.brilho; c.globalAlpha = .75; c.fillRect(0, y0, V.W, 1); c.globalAlpha = 1; const sol = o.sol && J.solX != null ? J.solX : V.W * .62 - cam.x * .02;
  for (let i = 3; i < 60; i += 3) { const f = i / 60; for (let k = 0; k < 26; k++) { const L = V.W + 40, x = ((k * 61 + i * 29 - cam.x * (o.v + f * .1)) % L + L) % L - 20, s = Math.sin(k * 2.1 + i + t * .045); if (s < .25) continue; const perto = Math.abs(x - sol) < 20 + f * 34; if (!perto && s < .8) continue; c.fillStyle = perto ? o.brilho : C[Math.max(0, Math.min(C.length - 2, Math.floor(f * 4) - 1))]; c.fillRect(Math.round(x), y0 + i, Math.round(3 + f * 9 * s), 1); } }
};
