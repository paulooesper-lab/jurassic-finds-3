// Fases mais longas: abre espaço no meio do mapa pronto, empurra o resto para a direita e põe uma cena nova no lugar.
// Para esticar mais uma fase, acrescente [coluna, largura, cena] em LONGAS (a coluna tem que ser de chão reto). Sempre da direita para a esquerda, assim os números são os do mapa original
"use strict";
function esticar(m, x0, K) {
  const W0 = m.w, W = W0 + K, H = m.h, q = x => x >= x0 ? x + K : x;
  for (const k of ["g", "hl", "hr", "per", "esc", "cip"]) { const A = m[k], B = new Uint8Array(W * H), so = k === "esc" || k === "cip"; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const novo = x >= x0 && x < x0 + K; B[y * W + x] = novo ? (so ? 0 : A[y * W0 + x0]) : A[y * W0 + (x < x0 ? x : x - K)]; } m[k] = B; }
  if (m.oculto) m.oculto = m.oculto.map(i => { const x = i % W0; return (i - x) / W0 * W + q(x); });
  m.w = W; for (const l of [m.plats, m.objs, m.ents, m.aguas, m.correntes || []]) for (const e of l) { for (const k of ["x", "x0", "x1", "ate", "gat", "fim", "portal"]) if (typeof e[k] === "number") e[k] = q(e[k]); if (e.para) e.para = [q(e.para[0]), e.para[1]]; if (e.rota) e.rota = e.rota.map(([x, y]) => [q(x), y]); if (e.zonas) e.zonas = e.zonas.map(([a, b, ...r]) => [q(a), q(b), ...r]); }
  if (m.salao) m.salao = Object.assign({}, m.salao, { x0: q(m.salao.x0), x1: q(m.salao.x1) }); if (m.coberto) m.coberto = m.coberto.map(([a, b, y]) => [q(a), q(b), y]);
  m.metas = (m.metas || []).map(([x, ...r]) => [q(x), ...r]); m.ini = [q(m.ini[0]), m.ini[1]]; m.fim = [q(m.fim[0]), m.fim[1]]; return m;
}
// ajudantes das cenas: tudo contado a partir da coluna aberta. F = linha do chão ali
function cena(m, a, F) {
  const c = {
    o: (f, n, x, y, q) => (m.obj(n, a + x, y == null ? F : y, Object.assign(f && f !== m.tema ? { f } : {}, q)), c), nada: (x, y, w) => (m.plat(Math.round(a + x - w / 2), y, w, "nada"), c),
    sobe: (f, n, x, up, w, y) => { y = y == null ? F : y; const s = (window.ARTE.spr["obj_" + (f || m.tema)] || [])[n]; c.o(f, n, x, y); return c.nada(x, y - up, w || Math.max(2, Math.round((s ? s[2] : 64) / T - 1.1))); },
    p: (x, y, w, arte) => (m.plat(a + x, y, w, arte), c), e: (t, x, y, q) => (m.ent(t, a + x, y == null ? F : y, q), c), it: l => { for (const [x, y, q] of l) c.e("item", x, y, { q }); return c; },
    meta: (x, y, t) => { const n = [a + x, y == null ? F : y]; if (t) n.push(t); let i = m.metas.findIndex(k => k[0] > n[0]); if (i < 0) i = m.metas.length; m.metas.splice(i, 0, n); return c; },
    chao: l => (m.terreno(l.map(([x, y]) => [a + x, y])), c), buraco: (x, y, w, h, fura) => { m.vazio(a + x, y, w, h); if (fura) m.espinho(a + x, a + x + w - 1, y + h - 1); m.fosso(a + x, a + x + w - 1, y); return c; },
    poca: (x, w, y) => { y = y == null ? F : y; m.vazio(a + x, y, w, 1); c.chao([[x, y], [x + 2, y + 1], [x + w - 2, y + 1], [x + w, y]]); m.vau(a + x, a + x + w - 1, y, 1); return c; } // poça rasa com rampa dos dois lados
  }; return c;
}
const LONGAS = {
  sampa: [
    [206, 30, 32, (m, a, F) => { // a feira parada debaixo da chuva
      cena(m, a, F).sobe("", 2, 4, 4).o("rua", 2, 7.6).sobe("", 6, 13, 6).sobe("", 1, 21.5, 3).o("", 4, 26).p(17, F - 9, 5).o("rua", 5, 19, F - 9, { topo: true })
        .e("compy", 8).e("raptor", 17, F, { cor: "raptorsp", dir: -1, fraco: 1 }).e("compy", 23).e("compy", 25).e("posto", 28).it([[4, F - 4, 9], [13, F - 6, 17], [19.5, F - 9, 11], [21.5, F - 3, 0]]).meta(28);
    }],
    [122, 36, 32, (m, a, F) => { // o elevado que a raiz levantou, com um buraco no meio
      cena(m, a, F).chao([[3, F], [9, F - 3], [27, F - 3], [33, F]]).buraco(16, F - 3, 4, 4, 1).o("", 4, 2.4).sobe("", 1, 11.6, 3, 0, F - 3).o("rua", 0, 24.4, F - 3).o("", 5, 19.5, F - 11, { topo: true }).o("rua", 3, 31)
        .p(10, F - 8, 4).p(16, F - 11, 6).p(23, F - 8, 5).e("compy", 13.6, F - 3).e("raptor", 25, F - 3, { cor: "raptorsp", dir: -1, casa: 5 }).e("compy", 22, F - 3).it([[11.6, F - 6, 0], [19, F - 11, 17], [25.5, F - 8, 11], [34, F, 9]]).meta(13, F - 3).meta(34.4);
    }]
  ],
  galeria: [
    [199, 30, 32, (m, a, U) => { // o segundo trenzinho, com os lustres soltos em cima
      cena(m, a, U).e("posto", 2.4).buraco(6, U, 17, 10, 1).e("trenzinho", 7.6, U, { dx: 10.4, per: 400 }).e("lustre", 4.6, U - 9, {}).sobe("loja", 1, 27, 3).o("", 7, 24.6).o("loja", 4, 29).p(12, U - 7, 5).e("robo", 26).it([[14.5, U - 7, 17], [11, U - 4, 11], [18, U - 4, 0], [27, U - 3, 9]]).meta(25);
    }],
    [95, 30, 32, (m, a, U) => { // a praça das cápsulas: pule na caixa-surpresa e ande por cima
      cena(m, a, U).e("surp", 3.4).sobe("loja", 7, 8.6, 3).sobe("", 2, 14.6, 4).o("loja", 6, 11.6).o("", 0, 19.4).o("loja", 0, 22.4).sobe("loja", 1, 26, 3).p(5, U - 7, 6).p(13, U - 10, 6).p(22, U - 7, 5).e("lustre", 20.4, U - 9, {})
        .e("robo", 10).e("robo", 17).e("fera", 21, U, { n: "dilofo", raio: 4, visao: 9, fraco: 1 }).it([[8, U - 7, 11], [14.6, U - 4, 0], [16, U - 10, 17], [24.5, U - 7, 11], [26, U - 3, 9]]).meta(28);
    }]
  ],
  praia: [
    [233, 32, 38, (m, a, F) => { // as dunas altas: sobe devagar, desce correndo
      cena(m, a, F).chao([[2, F], [8, F - 3], [13, F - 3], [19, F - 6], [24, F - 6], [30, F]]).o("", 7, 10.6, F - 3).o("jardim", 6, 14, F - 3.4).o("", 4, 22.6, F - 6).p(9, F - 7, 4, "pedra").p(14, F - 10, 4, "pedra")
        .e("coco", 10.6, F - 3, { premio: 9 }).e("raptor", 12, F - 3, { cor: "raptorp", fraco: 1, dir: -1, casa: 5 }).e("pterinhov", 17, F - 14).e("pterinhov", 25, F - 13).e("compyx", 21, F - 6, { cor: "compyg" }).e("compyx", 23, F - 6, { cor: "compyg" }).it([[11, F - 7, 0], [16, F - 10, 17], [21.6, F - 6, 11]]).meta(21, F - 6);
    }],
    [161, 30, 38, (m, a, F) => { // a vila dos pescadores e a poça da maré
      cena(m, a, F).sobe("", 5, 4.4, 3, 6).poca(8, 14).sobe("", 6, 14.6, 3, 5, F + 1).o("", 7, 22.4).sobe("", 1, 26, 6, 6).e("gsol", 21.4).o("jardim", 6, 7)
        .e("siri", 7).e("siri", 11, F + 1).e("siri", 18, F + 1).e("garcas", 17.6, F + 1, { raio: 5 }).e("coco", 22.4, F, { premio: 11 }).e("raptor", 24, F, { cor: "raptorp", dir: -1, casa: 9 }).e("pterab", 14, F - 9, { sobe: 26 }).it([[4.4, F - 3, 17], [14.6, F - 2, 0], [26, F - 6, 11], [28.6, F, 9]]).meta(28.6);
    }]
  ],
  jardim: [
    [186, 36, 42, (m, a, F) => { // o bosque dos bichinhos: por baixo é mata, por cima é de tronco em tronco
      const c = cena(m, a, F), tronco = (x, y, w) => c.p(x, y, w).e("pende", x + w / 2, y, { w }), flor = (x, q) => c.o("", 6, x, F, q).e("insetos", x, F - 1.4, { b: 3, a: 1 });
      tronco(4, F - 4, 4); tronco(10, F - 7, 5); m.cipo(a + 16, a + 24, F - 10); tronco(26, F - 7, 5); for (const x of [2.4, 9, 17.6, 25, 33]) c.o("", 4, x); c.o("", 7, 5.6).o("", 7, 29.6).o("", 3, 14, F + .3).nada(14, F - 2, 6); flor(3.6); flor(11.4); flor(20, { frente: 1 }); flor(27.6); flor(34.4);
      c.e("natur", 12, F - 7, { n: "macaco", fruta: 9, para: [a + 13.6, F - 2] }).e("natur", 28.6, F - 7, { n: "macaco", fruta: 9 }).e("natur", 6, F - 10, { n: "tucano" }).e("natur", 22, F - 4, { n: "borboleta" }).e("natur", 31, F - 10, { n: "periquito", q: 6 }).e("natur", 20, F - 8, { n: "pendura" })
        .e("tapej", 20, F - 13).e("compyx", 9, F, { cor: "compyv" }).e("compyx", 11, F, { cor: "compyv" }).e("raptor", 19, F, { cor: "raptory", fraco: 1, dir: -1, casa: 8 }).e("dimetroj", 29, F, { dir: -1 }).it([[6, F - 4, 0], [12.6, F - 7, 17], [20, F - 8.6, 11], [28.4, F - 7, 7], [16, F, 9]]).meta(33);
    }]
  ],
  baia: [
    [256, 40, 46, (m, a, F) => { // o cemitério de navios, com a sombra atrás
      m.bloco(a + 6, 31, 4, 15).bloco(a + 17, 11, 4, 18).bloco(a + 29, 32, 4, 14); const c = cena(m, a, F);
      c.o("", 0, 20, F, { vira: 1 }).o("", 5, 13).o("", 7, 27.4).o("", 7, 35).o("", 1, 34).o("", 4, 3).o("", 4, 12).o("", 4, 25).o("", 4, 37); for (const x of [4, 15, 24, 36]) c.o("", 4, x, F + 1.2, { frente: true });
      c.e("medusa", 5, 25, { raio: 3 }).e("medusa", 14, 22, { raio: 4 }).e("medusa", 24, 26, { raio: 4 }).e("medusa", 36, 25, { raio: 3 }).e("ar", 13, F, { h: 12 }).e("ar", 35, F, { h: 12 }).e("boia", 14, 11).it([[8, 28, 11], [12.6, 40, 0], [19, 33, 17], [24, 40, 7], [31, 29, 11], [36, 36, 0]]).meta(8, 25).meta(19, 34).meta(31, 26);
    }]
  ],
  galpao: [
    [259, 30, 40, (m, a, F) => { // a doca: dois carimbos e as esteiras de sair caminhão
      cena(m, a, F).e("carimbo", 5, F, { fase: 0, per: 200 }).e("carimbo", 11, F, { fase: 100, per: 200 }).sobe("", 5, 15.4, 3, 3).e("esteira", 20.6, F - 5, { w: 8, v: 1.2, fina: 1 }).sobe("", 3, 26, 7, 7).o("", 6, 8, F - 13).o("", 6, 20, F - 14)
        .e("raptor", 21, F, { cor: "raptoro", dir: -1, forte: 1, casa: 7 }).e("caixar", 18, F, { raio: 60 }).it([[8, F, 9], [15.4, F - 3, 0], [20.6, F - 6, 17], [26, F - 7, 11]]).e("posto", 29).meta(29);
    }],
    [102, 28, 40, (m, a, F) => { // o estoque alto
      cena(m, a, F).sobe("", 7, 3, 3, 3).sobe("", 2, 6.4, 3, 3).o("", 7, 6.4, F - 3).nada(6.4, F - 6, 3).sobe("", 1, 10.6, 7, 4).p(13, F - 10, 6, "base").sobe("", 3, 22.4, 7, 7).sobe("", 2, 26.6, 3, 3).o("", 6, 8, F - 14).o("", 6, 18, F - 13)
        .e("fera", 16, F, { n: "dilofoc", raio: 2, visao: 8, fraco: 1 }).e("caixar", 13.6, F, { raio: 66 }).e("passa", 18.6, F, { dir: -1, fala: P("ASSINA AQUI, POR FAVOR!", "SIGN HERE, PLEASE!") }).it([[3, F - 3, 0], [10.6, F - 7, 11], [16, F - 10, 17], [22.4, F - 7, 11], [18, F, 9]]).meta(25);
    }]
  ],
  museu: [
    [206, 34, 28, (m, a, F) => { // a sala do outro gigante: dá para passar por baixo ou pelo pescoço
      cena(m, a, F).sobe("expo", 2, 4.4, 3, 7).e("ossada", 17, F, { n: "sauro", fixo: 1 }).p(27, F - 11, 5, "expo").o("expo", 6, 30.6).o("expo", 5, 33).e("raptor", 14, F, { cor: "raptorl", dir: -1, fraco: 1, casa: 7 }).e("raptor", 24, F, { cor: "raptorl", dir: -1, casa: 7 })
        .it([[4.4, F - 3, 11], [17, F - 9, 0], [22, F - 11, 11], [29.6, F - 11, 17], [27, F, 7]]).meta(31);
    }],
    [44, 28, 52, (m, a, F) => { // mais um espelho d'água no jardim
      m.vazio(a + 6, F, 12, 2); m.vau(a + 6, a + 17, F, 2); cena(m, a, F).o("", 2, 3).o("", 6, 12, F + 2).nada(12, F - 1, 4).o("", 5, 4.8).o("", 5, 19.6).o("", 2, 22).o("expo", 6, 25).o("", 7, 18.8)
        .e("garcas", 8.6, F + 2, { raio: 5 }).e("garcas", 16, F + 2, { raio: 6, dir: 1 }).e("raptor", 23, F, { cor: "raptorl", dir: -1, fraco: 1, casa: 8 }).e("compyx", 20, F, { cor: "compyg" }).e("compyx", 26, F, { cor: "compyg" }).it([[12, F - 1, 17], [15.6, F + 1, 11], [26.4, F, 9]]).meta(24);
    }]
  ],
  pedra: [
    [257, 30, 38, (m, a, F) => { // as poças da maré, com tábuas soltas em cima
      cena(m, a, F).poca(4, 15).p(7, F - 3, 4, "pedra").p(13, F - 5, 4, "pedra").e("quebra", 20.4, F - 6, { w: 3 }).sobe("", 3, 26, 3, 6).o("", 7, 11, F + 1).o("jardim", 6, 2.4).o("praia", 7, 21)
        .e("siri", 8, F + 1).e("siri", 16, F + 1).e("garcas", 6, F + 1, { raio: 5 }).e("fera", 13, F + 1, { n: "irrit", raio: 3, visao: 8, fraco: 1 }).e("pterinhov", 17, F - 11).it([[9, F - 3, 0], [15, F - 5, 11], [20.4, F - 7, 17], [26, F - 3, 11], [22.6, F, 9]]).meta(22.6);
    }],
    [155, 28, 38, (m, a, F) => { // os arcos do fim da tarde
      cena(m, a, F).sobe("", 0, 4, 3, 4).p(6, F - 6, 3, "jardim").o("", 4, 11).nada(11, F - 7, 5).o("", 1, 20).nada(20, F - 8, 9).o("jardim", 6, 7).o("jardim", 6, 25).o("", 6, 16)
        .e("siri", 8).e("fera", 15, F, { n: "bauru", raio: 2.4, visao: 8 }).e("raptor", 23, F, { cor: "raptorp", fraco: 1, dir: -1, casa: 7 }).e("pterab", 20, F - 8, { sobe: 30 }).it([[4, F - 3, 9], [11, F - 7, 11], [20, F - 8, 17], [20, F, 0]]).meta(26);
    }]
  ],
  aero: [
    [123, 46, 42, (m, a, F) => { // o hangar: contêiner em cima de contêiner e mais uma jaula para abrir
      const c = cena(m, a, F); c.o("", 6, 2).sobe("jaula", 6, 5.4, 3, 4).sobe("", 4, 10, 4, 5).p(13, F - 7, 6, "base").e("jaula", 17.4, F, { n: "lambeo", premio: [0, 9] }).sobe("", 4, 24.6, 4, 5).o("", 4, 24.6, F - 3.9).nada(24.6, F - 8, 5).sobe("jaula", 6, 21, 3, 4).p(28, F - 9, 6, "base").sobe("", 1, 35, 2, 5).o("", 0, 40).nada(39, F - 2, 3).o("", 7, 44).o("", 6, 31)
        .e("guarda", 13, F, { dir: -1 }).e("guarda", 30, F, { dir: -1, gas: 1 }).e("raptor", 37, F, { cor: "raptora", dir: -1, fraco: 1, casa: 8 }).e("compyx", 28, F, { cor: "compyg" }).e("compyx", 33, F, { cor: "compyg" }).it([[5.4, F - 3, 0], [10, F - 4, 11], [16, F - 7, 17], [24.6, F - 8, 11], [31, F - 9, 17], [35, F - 2, 7]]).meta(20).meta(42);
    }]
  ]
};
for (const id in LONGAS) { const antes = CONSTRUIR[id]; CONSTRUIR[id] = function () { const m = antes.call(this); for (const [x0, K, F, faz] of LONGAS[id]) { esticar(m, x0, K); faz(m, x0, F); } return m; }; }
