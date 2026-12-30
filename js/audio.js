// Som: trilha tribal (instrumentos.js + musicas.js), efeitos sintetizados e vozes dos bichos gravadas (sons_dados.js).
"use strict";
const Som = (() => {
  let ctx = null, gM, gS, ruido, atual = null, timer = 0, passo = 0, prox = 0, silencio = false;
  function chiado(quando, dur, vol, tipo, f0, f1, q, dest) {
    const s = ctx.createBufferSource(); s.buffer = ruido; s.loop = true; const fi = ctx.createBiquadFilter(), g = ctx.createGain();
    fi.type = tipo; fi.Q.value = q || 1; fi.frequency.setValueAtTime(f0, quando); fi.frequency.exponentialRampToValueAtTime(Math.max(30, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); s.connect(fi); fi.connect(g); g.connect(dest || gS); s.start(quando, Math.random()); s.stop(quando + dur + .02);
  }
  function tom(quando, dur, vol, f0, f1, tipo, dest) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = tipo || "sine"; o.frequency.setValueAtTime(f0, quando); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), quando + dur);
    g.gain.setValueAtTime(vol, quando); g.gain.exponentialRampToValueAtTime(.0005, quando + dur); o.connect(g); g.connect(dest || gS); o.start(quando); o.stop(quando + dur + .02);
  }
  // ---------------------------------------------------------------- música: amostras de instrumentos.js tocadas pela partitura de musicas.js
  const bufs = {}; let mu = null, mesa = null, fila = [], previsto = [], abre = [], oper = null, ocupado = "", desde = 0;
  const guarda1 = (id, b, l) => { const a = ctx.createBuffer(1, b.length, Instr.SR); a.getChannelData(0).set(b); bufs[id] = { a, l }; };
  const chaves = m => m.usa.map(([i, k]) => [Instr.chave(i, k), i, k]);
  function operario() { // quem calcula as amostras: uma linha separada, para o jogo não engasgar no celular. Onde o navegador não deixa, volta para cá
    if (oper !== null) return oper; try { const u = URL.createObjectURL(new Blob(["const I=(" + fazInstr + ")();onmessage=e=>{const a=I.pega(e.data[0],e.data[1]);I.larga(a.id);postMessage([a.id,a.b,a.laco],[a.b.buffer])}"], { type: "text/javascript" })); oper = new Worker(u); oper.onmessage = e => { guarda1(...e.data); ocupado = ""; pede(); }; oper.onerror = () => { oper = false; ocupado = ""; }; } catch (e) { oper = false; } return oper;
  }
  function pede() { // primeiro o que a música de agora precisa, na ordem em que vai tocar; depois o que vem a seguir
    if (!ctx) return; if (ocupado) { if (Date.now() - desde < 6000) return; if (oper) oper.terminate(); oper = false; ocupado = ""; }
    const t = Date.now(); for (;;) { while (fila.length && bufs[fila[0][0]]) fila.shift(); while (previsto.length && bufs[previsto[0][0]]) previsto.shift(); const q = fila[0] || previsto[0]; if (!q) return; if (operario()) { ocupado = q[0]; desde = t; oper.postMessage([q[1], q[2]]); return; } const a = Instr.pega(q[1], q[2]); guarda1(q[0], a.b, a.laco); Instr.larga(q[0]); if (Date.now() - t > 12) return; }
  }
  function novaMesa(m) { // volume da música, lados e eco: cada música tem a sua, e a anterior some aos poucos
    const g = ctx.createGain(), d = ctx.createDelay(2), f = ctx.createGain(), w = ctx.createGain(), so = ctx.createBiquadFilter(); g.gain.value = m.ganho; d.delayTime.value = Math.min(1.9, m.eco[0] * m.dt); f.gain.value = m.eco[1]; w.gain.value = m.eco[2]; so.type = "lowpass"; so.frequency.value = 3200; const eg = ctx.createBiquadFilter(), ea = ctx.createBiquadFilter(); eg.type = "lowshelf"; eg.frequency.value = 150; eg.gain.value = -4; ea.type = "highshelf"; ea.frequency.value = 1500; ea.gain.value = 6; g.connect(eg); eg.connect(ea); ea.connect(gM); g.connect(so); // menos grave e mais brilho: aparece também no alto-falante do celular
     so.connect(d); d.connect(f); f.connect(d); d.connect(w); w.connect(gM); return { g, w, lados: {} };
  }
  function calar(m) { if (!m) return; const t = ctx.currentTime; for (const n of [m.g, m.w]) { n.gain.cancelScheduledValues(t); n.gain.setTargetAtTime(0, t, .07); } setTimeout(() => { m.g.disconnect(); m.w.disconnect(); }, 900); }
  function comecar(n) { // troca a música: começa assim que os dois primeiros compassos estão prontos, e o resto vai chegando enquanto toca
    mu = Trilha.monta(n); if (!ctx) return; calar(mesa); mesa = null; if (!mu) return; fila = chaves(mu); const usa = new Set([...fila, ...previsto].map(q => q[0])); if (Object.keys(bufs).length > 220) for (const id in bufs) if (!usa.has(id)) delete bufs[id];
    abre = []; for (let p = 0; p < 32 && p < mu.tam; p++) for (const [i, m] of mu.passos[p] || []) abre.push(Instr.chave(i, m)); passo = 0; prox = 0; mesa = novaMesa(mu); pede();
  }
  function bater([i, m, d, v, pan], q) {
    const am = bufs[Instr.chave(i, m)]; if (!am) return; const s = ctx.createBufferSource(), g = ctx.createGain(), a = Instr.info(i, m); s.buffer = am.a; s.playbackRate.value = a.vel; g.gain.value = v * a.v; let l = mesa.lados[pan]; if (!l) { if (ctx.createStereoPanner) { l = ctx.createStereoPanner(); l.pan.value = pan; l.connect(mesa.g); } else l = mesa.g; mesa.lados[pan] = l; } s.connect(g); g.connect(l); s.start(q);
    if (a.segura) { const f = q + d * mu.dt * .96; if (am.l) { s.loop = true; s.loopStart = am.l[0] / Instr.SR; s.loopEnd = am.l[1] / Instr.SR; } g.gain.setValueAtTime(v * a.v, f); g.gain.setTargetAtTime(0, f, .035); s.stop(f + .25); }
  }
  function agenda() {
    if (!ctx) return; pede(); if (!mu || !mesa) return; if (abre.length) { if (abre.some(id => !bufs[id])) return; abre = []; }
    if (prox < ctx.currentTime - .5) prox = ctx.currentTime + .06;
    while (prox < ctx.currentTime + .18) { if (passo >= mu.tam) { if (mu.uma) { mu = null; return; } passo = mu.volta; } const l = mu.passos[passo]; if (l) for (const e of l) bater(e, prox); prox += mu.dt; passo++; }
  }
  const urro = (q, v, f0, f1, dur) => { // rugido: ruído grave + serra modulada
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), g = ctx.createGain(), f = ctx.createBiquadFilter(); o.type = "sawtooth"; o2.type = "square"; o2.frequency.value = 27; g2.gain.value = f0 * .35; o2.connect(g2); g2.connect(o.frequency);
    o.frequency.setValueAtTime(f0 * .8, q); o.frequency.linearRampToValueAtTime(f0, q + dur * .25); o.frequency.exponentialRampToValueAtTime(f1, q + dur); f.type = "lowpass"; f.frequency.setValueAtTime(f0 * 9, q); f.frequency.exponentialRampToValueAtTime(f1 * 5, q + dur); f.Q.value = 5;
    g.gain.setValueAtTime(.0001, q); g.gain.linearRampToValueAtTime(v, q + dur * .15); g.gain.exponentialRampToValueAtTime(.001, q + dur); o.connect(f); f.connect(g); g.connect(gS); o.start(q); o2.start(q); o.stop(q + dur + .05); o2.stop(q + dur + .05);
    chiado(q, dur, v * .8, "bandpass", f0 * 6, f1 * 5, 1.2);
  };
  const FX = {
    menu: q => tom(q, .06, .25, 660, 660, "square"), ok: q => { tom(q, .07, .25, 660, 660, "square"); tom(q + .07, .14, .25, 990, 990, "square"); }, nao: q => tom(q, .18, .28, 180, 120, "square"),
    pulo: q => tom(q, .13, .2, 210, 420, "triangle"), pouso: q => chiado(q, .07, .25, "lowpass", 700, 200, 1), dardo: q => { chiado(q, .09, .4, "highpass", 2500, 900, 1); tom(q, .06, .2, 1300, 500, "square"); },
    acerto: q => { tom(q, .09, .3, 520, 180, "square"); chiado(q, .06, .3, "bandpass", 1800, 700, 1); }, choque: q => { for (let i = 0; i < 6; i++) tom(q + i * .025, .022, .22, 1600 + Math.random() * 1400, 300, "sawtooth"); chiado(q, .16, .25, "highpass", 5000, 3000, 1); }, carga: q => tom(q, .09, .1, 300, 1200, "sawtooth"),
    missil3: q => { chiado(q, .5, .4, "bandpass", 500, 2600, 1.2); tom(q, .3, .18, 160, 420, "sawtooth"); }, chama3: q => { chiado(q, .34, .34, "lowpass", 900, 260, 1); chiado(q, .3, .14, "bandpass", 1800, 700, 1.2); }, bomba3: q => { tom(q, .5, .7, 150, 30, "sine"); chiado(q, .55, .6, "lowpass", 2200, 90, 1); chiado(q, .1, .4, "highpass", 2400, 900, 1); }, raio3: q => { for (let i = 0; i < 12; i++) tom(q + i * .022, .03, .2, 900 + Math.random() * 2600, 260, "sawtooth"); chiado(q, .3, .32, "highpass", 6000, 2200, 1); tom(q, .28, .3, 110, 70, "square"); },
    lanca: q => chiado(q, .14, .25, "bandpass", 500, 1500, 2), gas: q => chiado(q, .8, .3, "bandpass", 2600, 900, .8), luz: q => { chiado(q, .5, .55, "highpass", 1200, 6000, .7); tom(q, .4, .3, 2400, 300, "square"); }, rede: q => { chiado(q, .16, .35, "bandpass", 900, 2600, 1.4); tom(q, .1, .25, 180, 420, "triangle"); },
    item: q => { tom(q, .06, .22, 880, 880, "square"); tom(q + .06, .12, .22, 1320, 1320, "square"); }, vida: q => { [523, 659, 784, 1047].forEach((f, i) => tom(q + i * .08, .12, .25, f, f, "square")); }, kit: q => { [440, 554, 659].forEach((f, i) => tom(q + i * .07, .12, .22, f, f, "triangle")); },
    dor: q => { tom(q, .2, .4, 320, 120, "sawtooth"); chiado(q, .1, .3, "bandpass", 900, 400, 1); }, morre: q => { tom(q, .8, .35, 420, 50, "sawtooth"); }, alavanca: q => { tom(q, .05, .4, 160, 90, "square"); tom(q + .09, .05, .4, 240, 200, "square"); }, porta: q => { chiado(q, .7, .35, "lowpass", 500, 160, 3); tom(q + .65, .15, .5, 90, 45, "sine"); },
    splash: q => { chiado(q, .5, .45, "bandpass", 1400, 400, .7); }, pedra: q => { chiado(q, .35, .5, "lowpass", 600, 90, 2); tom(q, .25, .5, 90, 40, "sine"); }, passo: q => { tom(q, .25, .75, 70, 30, "sine"); chiado(q, .15, .3, "lowpass", 260, 80, 1); }, trovao: q => { chiado(q, 1.6, .55, "lowpass", 420, 60, 1); },
    compy: q => { tom(q, .05, .16, 1900, 2700, "square"); tom(q + .07, .06, .16, 2300, 1700, "square"); }, raptor: q => { urro(q, .3, 520, 210, .45); }, raptor2: q => { tom(q, .3, .16, 900, 1500, "sawtooth"); chiado(q, .3, .2, "bandpass", 2600, 3600, 2); }, trex: q => { urro(q, .62, 185, 62, 1.5); }, hibrido: q => { urro(q, .5, 330, 80, 1.2); tom(q, .8, .12, 1100, 420, "sawtooth"); },
    ptera: q => tom(q, .35, .2, 1500, 800, "sawtooth"), paqui: q => urro(q, .25, 260, 140, .35), trike: q => urro(q, .35, 150, 80, .7), glow: q => { tom(q, .9, .22, 240, 330, "triangle"); tom(q + .1, .9, .12, 480, 660, "sine"); }, inseto: q => { for (let i = 0; i < 5; i++) tom(q + i * .03, .025, .08, 210, 190, "sawtooth"); }, terizino: q => urro(q, .35, 420, 130, .7),
    mamute: q => { tom(q, .5, .35, 300, 520, "sawtooth"); tom(q + .45, .6, .3, 520, 260, "sawtooth"); }, mamute2: q => urro(q, .5, 90, 60, .6),
    guarda: q => { tom(q, .12, .25, 240, 330, "square"); }, morde: q => { chiado(q, .06, .5, "bandpass", 1200, 400, 1); tom(q + .05, .05, .35, 200, 90, "square"); }, chute: q => { tom(q, .12, .5, 170, 60, "sine"); chiado(q, .08, .35, "bandpass", 800, 300, 1); }, comer: q => { chiado(q, .07, .4, "bandpass", 900, 500, 2); chiado(q + .1, .07, .4, "bandpass", 700, 400, 2); }, motor: q => { tom(q, .18, .1, 85, 95, "sawtooth"); }, posto: q => { tom(q, .09, .2, 1000, 1000, "square"); tom(q + .12, .09, .2, 1000, 1000, "square"); tom(q + .24, .2, .2, 1500, 1500, "square"); }, dorme: q => { tom(q, .5, .16, 400, 160, "sine"); }, caixa: q => chiado(q, .1, .22, "lowpass", 500, 300, 2), quebra: q => { chiado(q, .3, .5, "bandpass", 1600, 300, .8); }
  };
  // vozes gravadas: [volume, variação de tom, abaixa a música]. Se a gravação não carregar, toca a versão sintetizada
  const VOZ = { trex: [1, .05, 1], deino: [1, .05, 1], hibrido: [.95, .05, 1], raptor: [.75, .07], raptor2: [.6, .08], compy: [.4, .12], ptera: [.55, .08], paqui: [.8, .08], trike: [.9, .05], glow: [.65, .06], terizino: [.8, .06], dunkle: [.95, .06], dorme: [.55, .1], mamute: [1, .04, 1], mamute2: [.85, .06, 0], // trombeta do mamute: ganso bem lento com o alce por baixo
    // bichos das fases novas: as mesmas gravações, mais graves ou mais agudas conforme o tamanho [.., de quem é a gravação, velocidade]
    troodon: [.6, .08, 0, "raptor", 1.38], troodon2: [.5, .08, 0, "raptor2", 1.32], cerato: [1, .05, 1, "trike", .7], amarga: [.75, .05, 0, "glow", .68], nodo: [.75, .06, 0, "paqui", .78], braq: [.9, .05, 0, "glow", .42], mosa: [1, .05, 1, "deino", .62], archelon: [.6, .05, 0, "glow", .55], dodo: [.55, .1, 0, "compy", .6], micro: [.4, .12, 0, "compy", .78], estego: [.8, .06, 0, "trike", .82], estiraco: [.95, .06, 1, "trike", 1.06], para: [.4, .1, 0, "glow", 1.05],
    // Island Breakout: o mutante é o alce e o jacaré bem lentos; os raptores mutantes são mais graves que o Velociraptor
    mutante: [1, .03, 1, "hibrido", .56], mutante2: [.9, .05, 0, "deino", .52], duas: [.85, .08, 0, "raptor", .8], carno: [.95, .06, 0, "raptor", .66], suzy: [.5, .1, 0, "compy", .7],
    trice: [.95, .06, 1, "trike", .92], diablo: [.9, .06, 0, "trike", 1.1], carnot: [.95, .06, 1, "trex", 1.3], trexv: [1, .04, 1, "trex", .9], trexa: [.95, .05, 1, "trex", 1.12], lagarto: [.95, .09, 1, "raptor2", .52], espino: [1, .05, 1, "deino", .74], sucho: [1, .05, 1, "deino", .88], titano: [.8, .05, 0, "glow", .36], bajada: [.7, .05, 0, "glow", .5], braqui: [.85, .05, 0, "glow", .42], corito: [.75, .06, 0, "glow", .82], coriton: [.7, .06, 0, "glow", .88], anquilo: [.85, .06, 0, "paqui", .66], alado: [.9, .07, 0, "ptera", .62], quetz: [1, .05, 1, "ptera", .48], pterinho: [.4, .1, 0, "ptera", 1.25], enguia: [.5, .1, 0, "raptor2", .6], dimetro: [.6, .08, 0, "raptor2", .72],
    // Jurassic Finds, fase 2: Dilofossauro é o gavião lento, o Alossauro é o jacaré um pouco mais agudo, o Parassaurolofo é a mobelha grave
    dilofo: [.85, .07, 0, "raptor", .7], alo: [1, .04, 1, "trex", 1.12], alo2: [.8, .06, 0, "deino", 1.1], parassa: [.9, .05, 0, "glow", .62] };
  FX.trice = FX.diablo = FX.trike; FX.carnot = FX.trexv = FX.trexa = FX.espino = FX.sucho = FX.trex; FX.lagarto = FX.alado = FX.raptor2; FX.titano = FX.bajada = FX.braqui = FX.corito = FX.coriton = FX.glow; FX.anquilo = FX.paqui; FX.quetz = FX.pterinho = FX.ptera; FX.enguia = FX.dimetro = FX.raptor2;
  FX.maquina = q => { tom(q, 1.1, .3, 46, 40, "sawtooth"); chiado(q, 1.1, .3, "lowpass", 240, 120, 2); for (let i = 0; i < 4; i++) { tom(q + i * .24, .1, .2, 130, 60, "square"); chiado(q + i * .24, .12, .2, "bandpass", 900, 400, 2); } }
  FX.finds = q => { [784, 988, 1175, 1568].forEach((f, i) => tom(q + i * .06, .1, .2, f, f, "square")); }; FX.assobio = q => { tom(q, .75, .2, 2200, 320, "sine"); };
  FX.piano = q => { chiado(q, .5, .6, "lowpass", 900, 90, 1); [55, 58, 82, 87, 110, 117, 165, 175, 233, 311, 370].forEach((f, i) => { tom(q + i * .006, 1.5, .13, f, f, "triangle"); tom(q + i * .006, .5, .05, f * 2.01, f * 2, "sawtooth"); }); for (let i = 0; i < 9; i++) tom(q + .12 + i * .05 + Math.random() * .03, .3, .1, 500 + Math.random() * 1600, 480 + Math.random() * 900, "triangle"); };
  FX.tubarao = q => { urro(q, .5, 120, 44, .9); chiado(q, .7, .5, "bandpass", 900, 260, .8); }; FX.tubarao2 = q => { chiado(q, .5, .4, "bandpass", 500, 2200, .9); };
  FX.rangeg = q => { tom(q, 1.1, .07, 112, 78, "sawtooth"); tom(q + .14, .9, .04, 236, 148, "sawtooth"); chiado(q, 1.2, .06, "bandpass", 760, 300, 6); }; /* guindaste rangendo longe */ FX.arvorecr = q => { for (const [d, v] of [[0, .16], [.22, .12], [.5, .2], [.66, .14], [.8, .22]]) { chiado(q + d, .07, v, "bandpass", 1500, 500, 2); tom(q + d, .06, v * .6, 260, 90, "square"); } chiado(q + .7, .6, .16, "bandpass", 500, 1400, .8); chiado(q + 1.24, .9, .5, "lowpass", 320, 50, 1); tom(q + 1.24, .5, .34, 70, 30); }; /* árvore gigante estala e tomba longe */ FX.osso = q => { [310, 470, 620].forEach((f, i) => tom(q + i * .012, .12, .3, f, f * .86, "triangle")); chiado(q, .1, .5, "bandpass", 1100, 420, 2); };
  FX.ambar = q => { [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tom(q + i * .035, .5, .14, f, f, "sine")); chiado(q, .2, .4, "highpass", 3000, 6000, .8); tom(q, .25, .4, 140, 60, "sine"); };
  const mia = (q, v, f0, f1, f2, dur) => { // miado: serra passando por um filtro de boca que abre e fecha
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(f0, q); o.frequency.linearRampToValueAtTime(f1, q + dur * .35); o.frequency.exponentialRampToValueAtTime(f2, q + dur); f.type = "bandpass"; f.Q.value = 3.2; f.frequency.setValueAtTime(700, q); f.frequency.linearRampToValueAtTime(2100, q + dur * .4); f.frequency.linearRampToValueAtTime(800, q + dur); g.gain.setValueAtTime(.0001, q); g.gain.linearRampToValueAtTime(v, q + dur * .18); g.gain.setValueAtTime(v, q + dur * .6); g.gain.exponentialRampToValueAtTime(.001, q + dur); o.connect(f); f.connect(g); g.connect(gS); o.start(q); o.stop(q + dur + .03);
  };
  FX.gato = q => mia(q, .9, 620, 980, 540, .42); FX.gato2 = q => mia(q, .6, 430, 560, 330, .6); FX.tapa = q => { chiado(q, .06, .5, "bandpass", 2400, 900, 1); tom(q, .05, .25, 420, 200, "square"); };
  FX.entrega = q => { chiado(q, .28, .6, "highpass", 1400, 4200, .8); [659, 784, 988, 1319].forEach((f, i) => tom(q + .1 + i * .05, .09, .2, f, f, "square")); }; FX.mini = q => { tom(q, .05, .16, 1500, 2300, "square"); };
  FX.mutante = FX.hibrido; FX.mutante2 = FX.trex; FX.duas = FX.carno = FX.raptor; FX.suzy = FX.compy;
  FX.vidro = q => { for (let i = 0; i < 5; i++) { const t = q + i * .018 + Math.random() * .02; tom(t, .09, .16, 2600 + Math.random() * 2600, 1900, "sine"); } chiado(q, .09, .3, "highpass", 4200, 7000, .8); }; FX.estoura = q => { chiado(q, .22, .7, "highpass", 2400, 6000, .7); for (let i = 0; i < 9; i++) tom(q + .03 + i * .035 + Math.random() * .03, .12, .1, 2200 + Math.random() * 3200, 1500, "sine"); chiado(q + .05, 1.1, .55, "lowpass", 1500, 260, .8); tom(q, .3, .55, 110, 38, "sine"); };
  FX.dilofo = FX.raptor; FX.alo = FX.alo2 = FX.trex; FX.parassa = FX.glow;
  // Jurassic Finds, fases 3 a 10: gravações reais em outra velocidade, sempre misturando de quem é a voz
  Object.assign(VOZ, { espirap: [.85, .07, 0, "raptor", .84], carnoc: [.9, .06, 0, "raptor", .62], paquir: [.95, .06, 1, "trike", .96], mira: [.85, .05, 0, "glow", .56], galim: [.6, .1, 0, "paqui", 1.3], tapej: [.45, .1, 0, "ptera", 1.12], tupan: [1, .05, 1, "ptera", .58], trexc: [1, .04, 1, "trex", .96], trexc2: [.8, .06, 0, "deino", .98],
    lambeo: [.85, .05, 0, "glow", .7], deinoq: [.9, .05, 1, "terizino", .74], elasma: [.75, .05, 0, "glow", .46], irrit: [.95, .06, 1, "deino", 1.2], muta: [1, .06, 1, "hibrido", .72], muta2: [.9, .08, 0, "raptor2", .46], pterab: [.6, .08, 0, "ptera", .84], bauru: [.9, .06, 0, "deino", 1.45], dimetroj: [.7, .08, 0, "raptor2", .62], posto: [1, .05, 1, "deino", .82], posto2: [.8, .06, 0, "raptor2", .4],
    penta: [.95, .05, 1, "trike", .84], kentro: [.8, .07, 0, "paqui", .84], camara: [.8, .05, 0, "glow", .48], ovir: [.6, .12, 0, "paqui", 1.62],
    krono: [1, .05, 1, "deino", .56], krono2: [.9, .05, 0, "dunkle", .7], mawso: [.5, .06, 0, "glow", .38], carnotr: [.95, .06, 1, "trex", 1.42], paquib: [.8, .08, 0, "paqui", 1.08], oxa: [1, .05, 1, "deino", .7], oxa2: [.85, .06, 0, "trex", .84], trexf: [1, .04, 1, "trex", .86], trexf2: [.9, .05, 0, "hibrido", .9], ceratn: [1, .05, 1, "deino", 1.06], ceratn2: [.9, .06, 0, "raptor", .52] });
  // Jurassic Finds 2, fase 1: o Vespersaurus é o gavião mais fino, o Ypupiara é o gavião e o ganso graves, o Angaturama é o jacaré lento com o tiranossauro por baixo
  Object.assign(VOZ, { vesp: [.75, .07, 0, "raptor", 1.16], vesp2: [.55, .08, 0, "raptor2", 1.12], ypu: [.9, .06, 0, "raptor", .76], ypu2: [.65, .08, 0, "raptor2", .74], stegou: [.65, .08, 0, "trike", 1.24], zuni: [.85, .06, 0, "trike", 1.14], bashan: [.75, .07, 0, "paqui", .92], europa: [.75, .05, 0, "glow", .6], mawsop: [.95, .05, 1, "dunkle", .62], angat: [1, .04, 1, "deino", .78], angat2: [.85, .06, 0, "trex", 1.02] });
  // fase 2: o Arizonassauro é o Therizinossauro mais agudo com o raptor grave; a Megalania é o híbrido bem lento e o Dunkleosteus
  Object.assign(VOZ, { arizo: [.85, .06, 0, "terizino", 1.22], arizo2: [.55, .08, 0, "raptor2", .62], mega: [1, .04, 1, "hibrido", .66], mega2: [.85, .06, 0, "dunkle", .84] });
  // fase 3: o Parassaurolofo é a mobelha grave, o Torossauro é o alce lento, o Espinossauro é o jacaré bem lento com o Dunkleosteus por baixo
  Object.assign(VOZ, { parav: [.9, .07, 0, "glow", .74], toros: [1, .04, 1, "trike", .7], toros2: [.8, .06, 0, "trike", .56], espinog: [1, .04, 1, "deino", .6], espinog2: [.85, .06, 0, "dunkle", .74] });
  // fase 4: o filhote de Alossauro é o tiranossauro bem agudo e chama a mãe com o ganso; o boto gigante é o Dunkleosteus com a mobelha lenta, que parece baleia
  Object.assign(VOZ, { alof: [.75, .08, 0, "trex", 1.8], alofc: [.8, .06, 0, "terizino", 1.42], peban: [1, .05, 1, "dunkle", .8], peban2: [.9, .07, 0, "glow", .8] });
  // fase 5: o Purussauro é o jacaré de verdade, bem mais lento, com o Dunkleosteus de ronco; o Amazonsauro é a mobelha quase parando
  Object.assign(VOZ, { purus: [1, .04, 1, "deino", .66], purus2: [.85, .06, 0, "dunkle", .68], amazo: [.85, .05, 1, "glow", .5], ubira: [.6, .1, 0, "raptor2", 1.5] });
  // fase 6: a mata-matá é o Dunkleosteus quase parando com o ronco da mobelha; os pterossauros são o mesmo grito em tamanhos diferentes
  Object.assign(VOZ, { matam: [1, .04, 1, "dunkle", .56], matam2: [.9, .05, 0, "glow", .42], ptera2: [.5, .1, 0, "ptera", 1.3], trop: [.85, .06, 0, "ptera", .62] });
  // fase 7: a pantera é o tiranossauro no meio do tom; a anaconda é o jacaré arrastado; a preguiça é o alce quase dormindo
  Object.assign(VOZ, { panter: [.95, .05, 1, "raptor2", .52], panter2: [.75, .06, 0, "deino", .95], anacon: [1, .05, 1, "deino", .5], anacon2: [.7, .06, 0, "dunkle", .95], preg: [1, .04, 1, "trike", .5], preg2: [.8, .06, 0, "trike", .42] });
  // fase 8: o abelissauro é o tiranossauro um pouco mais agudo com o jacaré por baixo; o canto do coritossauro é a mobelha subindo até quebrar vidro
  Object.assign(VOZ, { abelb: [1, .05, 1, "trex", 1.08], abelb2: [.85, .06, 0, "deino", 1.18] });
  // fase 9: o picnonemossauro é o tiranossauro bem grave com o jacaré rachado por baixo
  Object.assign(VOZ, { picno: [1, .05, 1, "trex", .7], picno2: [.9, .06, 0, "deino", .84] });
  // fase 10: o Tupandátilo gigante é o pterossauro bem mais grave
  Object.assign(VOZ, { tupg: [1, .05, 1, "ptera", .44], tupg2: [.9, .06, 0, "ptera", .6] });
  // fase 11: o Tapejara gigante é o pequeno, só que enorme
  Object.assign(VOZ, { tapeg: [1, .05, 1, "ptera", .5], tapeg2: [.85, .06, 0, "ptera", .78] });
  // fase 12: a ave do terror grita como ave grande; o megaraptor é grave e rouco
  Object.assign(VOZ, { avet: [1, .06, 1, "terizino", 1.24], avet2: [.7, .1, 0, "raptor2", 1.16], megar: [1, .05, 1, "hibrido", .84], megar2: [.85, .07, 0, "terizino", .62] });
  // o galpão: o raptor que brilha é fino e rápido; o de papo coaxa; o de placas é o raptor bem grave; as duas cabeças têm uma voz cada
  Object.assign(VOZ, { brilhor: [.8, .07, 0, "raptor", 1.34], brilhor2: [.7, .08, 0, "raptor2", 1.3], papor: [.8, .08, 0, "paqui", 1.5], papor2: [.7, .06, 0, "glow", 1.5], estegor: [1, .05, 1, "raptor", .58], estegor2: [.85, .06, 0, "trike", 1.4], bicef: [1, .05, 1, "trex", .88], bicef2: [.95, .05, 0, "deino", 1.06], filhob: [.65, .08, 0, "glow", 1.4], velas: [.8, .06, 0, "glow", .64], tubog: [.4, .1, 0, "raptor", .52], pretor: [.95, .06, 0, "raptor", 1.08], pretor2: [.8, .08, 0, "raptor2", .84] });
  // o hidroavião: o pescador amarelo é grave e comprido, com um chiado de garça por cima
  Object.assign(VOZ, { suchoa: [1, .05, 1, "deino", .8], suchoa2: [.85, .06, 0, "raptor2", .6] });
  // o macaco gigante: urro rouco e comprido, com um resmungo grave antes dos golpes
  Object.assign(VOZ, { giga: [1, .05, 1, "terizino", .56], giga2: [.9, .07, 0, "paqui", .62], ludo: [.7, .08, 0, "ptera", .9], moura: [.7, .08, 0, "dunkle", .56], sarco: [.95, .05, 1, "deino", .54], sarco2: [1, .05, 1, "dunkle", .44] });
  // o laboratório: a arara gigante grita rouco e resmunga; o tamanduá assopra; o tucano estala; o sapinho apita
  Object.assign(VOZ, { trigo: [1, .05, 1, "trike", .82], trigo2: [.75, .08, 0, "paqui", .6], glipto: [.6, .08, 0, "trike", .42], masto: [1, .04, 1, "mamute", .92], masto2: [.85, .06, 0, "mamute2", .94], mastof: [.6, .1, 0, "mamute", 1.75] }); // a ala dos mamíferos
  Object.assign(VOZ, { arassa: [1, .05, 1, "hibrido", .7], arassa2: [.9, .07, 0, "raptor", .5], taman: [1, .05, 1, "terizino", .74], taman2: [.7, .1, 0, "paqui", .62], tucar: [.85, .08, 0, "raptor2", 1.22], tucar2: [.7, .1, 0, "raptor", 1.38], sapog: [.6, .12, 0, "compy", 1.5], berta: [.6, .1, 0, "compy", .84] });
  // a cratera: o que cava tem urro fundo e rouco, e um resmungo que sobe pelo chão; os lagartos chiam
  Object.assign(VOZ, { talpa: [1, .05, 1, "hibrido", .62], talpa2: [.9, .07, 0, "raptor2", .46], teiu: [.75, .08, 0, "raptor2", 1.5], calango: [.55, .1, 0, "raptor2", 2], iguana: [.7, .06, 0, "paqui", .86] });
  // Jurassic Finds 3, fase 1: o Estemmenossuco é o híbrido grave com o alce rouco por baixo; o ladrão ri fininho; o mamenquissauro é a mobelha quase parando
  Object.assign(VOZ, { velo: [.9, .07, 0, "raptor", 1.06], velo2: [.65, .08, 0, "raptor2", 1.04], epi: [.6, .1, 0, "compy", 1.24], inci: [.6, .1, 0, "raptor2", 1.6], psit: [.6, .08, 0, "paqui", 1.3], chali: [.85, .06, 0, "trike", .72], caih: [.5, .1, 0, "compy", 1.7], estem: [1, .04, 1, "hibrido", .76], estem2: [.9, .06, 0, "trike", .58], mamen: [.9, .05, 1, "glow", .46] });
  // fase 2: o Masiakasaurus chia fino; o Concavenator tem rugido rouco de meio-porte; o Amargospino soma o crocodilo grave com um resmungo de fundo de rio
  Object.assign(VOZ, { masia: [.75, .1, 0, "raptor2", 1.34], concav: [1, .05, 1, "trex", .92], concav2: [.8, .08, 0, "raptor", .56], amarg: [1, .04, 1, "deino", .6], amarg2: [.95, .06, 0, "dunkle", .62] });
  // fase 6: inseto não tem voz: são estalos, chiados e zumbidos tirados dos bichos menores
Object.assign(VOZ, { formig: [.35, .12, 0, "compy", 1.9], escorp: [.6, .08, 0, "raptor2", .55], yiqi: [.5, .1, 0, "ptera", 1.6], libel: [.3, .1, 0, "ptera", 2.3], monony: [.55, .1, 0, "compy", 1.25], gigr: [1, .05, 1, "terizino", 1.3], gigr2: [.75, .08, 0, "raptor", .7], arthro: [1, .04, 1, "dunkle", .7], arthro2: [.8, .06, 0, "raptor2", .42] });
// fase 7: na caverna tudo é agudo ou grave demais: o que mora no escuro fala com o eco
Object.assign(VOZ, { drepa: [.6, .08, 0, "terizino", 1.9], drepon: [.55, .1, 0, "compy", 1.45], diplor: [.75, .08, 0, "raptor", 1.25], morceg: [.6, .08, 0, "ptera", 1.15], morceg2: [1, .05, 1, "ptera", .62], bigor: [1, .04, 1, "trex", .72], bigor2: [.75, .06, 0, "terizino", .62] });
// fase 8: o Pererraptor é o raptor agudo com estalo de sapo; o Beelzebufo é o Dunkleosteus grave
Object.assign(VOZ, { perer: [.6, .1, 0, "raptor", 1.7], beelz: [1, .04, 1, "dunkle", .88], beelz2: [.8, .06, 0, "dunkle", 1.35] });
// fase 9: o macaquinho é o raptor bem agudo; o Macaco-Lagarto mistura o híbrido com o terizino; o escorpião-do-mar range igual ao glow grave
Object.assign(VOZ, { spico: [.85, .06, 1, "trike", .66], kosmo: [.95, .05, 1, "trike", 1.04], kosmo2: [.6, .08, 0, "paqui", .7], bajad: [.8, .05, 1, "glow", .42] });
Object.assign(VOZ, { duony: [.6, .08, 0, "terizino", 1.5], loki: [1, .05, 1, "trike", .86], loki2: [.6, .08, 0, "paqui", .62], tirq: [1, .04, 2, "trex", .82], tirq2: [.8, .06, 1, "hibrido", .86] });
Object.assign(VOZ, { teriz: [1, .04, 2, "terizino", .74], teriz2: [.8, .06, 1, "terizino", .92], tsin: [.9, .06, 1, "paqui", .72], gigs: [.8, .06, 0, "trike", .8], draco: [.6, .08, 0, "paqui", 1.5] });
Object.assign(VOZ, { einio: [1, .05, 1, "trike", .82], einio2: [.7, .08, 0, "trike", 1.15], gerro: [.8, .06, 1, "terizino", .6], gerro2: [.7, .08, 0, "raptor2", .55], pegom: [.55, .1, 0, "compy", .8], lagarto: [.7, .1, 0, "raptor", .72] });
Object.assign(VOZ, { ictio: [.85, .04, 1, "glow", .3], opab: [1, .04, 1, "dunkle", .6], opab2: [.75, .08, 0, "raptor2", .48] });
Object.assign(VOZ, { smilo: [.95, .05, 1, "hibrido", 1.5], smilo2: [.65, .08, 0, "raptor", .55], cryo: [1, .03, 1, "deino", 1.2], cryo2: [.65, .08, 0, "raptor2", .62], platy: [.7, .06, 0, "mamute", 1.35] });
Object.assign(VOZ, { louva: [.6, .1, 0, "ptera", 1.7], larva: [.6, .1, 0, "dunkle", 2.2], coahu: [1, .04, 1, "trike", .84], coahu2: [.7, .08, 0, "paqui", .86], garra: [1, .04, 1, "hibrido", .82], garra2: [.75, .08, 0, "trike", 1.12] });
Object.assign(VOZ, { macaq: [.4, .14, 0, "raptor2", 2.3], macl: [1, .04, 1, "hibrido", 1.18], macl2: [.7, .08, 0, "terizino", 1.3], jaek: [.95, .05, 1, "dunkle", 1.75], jaek2: [.6, .08, 0, "glow", 1.2] });
// fase 5: o Ancião é o mamute tocado bem devagar; o filhote é o mesmo mamute, agudo
Object.assign(VOZ, { anciao: [1, .03, 1, "mamute", .62], anciaog: [.7, .05, 0, "mamute2", .6], manada: [.8, .06, 0, "mamute", .95], mamfi: [.5, .1, 0, "mamute", 1.75], qianz: [1, .05, 1, "trex", 1.28], qianz2: [.75, .07, 0, "deino", 1.2], abutre: [.5, .12, 0, "ptera", .8] });
// fase 4: o Tanystropheus chia grosso; o raptor-pato é o ganso acelerado; o Nigersaurus resmunga
Object.assign(VOZ, { tanyv: [1, .05, 1, "dunkle", 1.08], tanys: [.75, .08, 0, "raptor2", .6], diploc: [.6, .1, 0, "compy", .5], halsz: [.5, .12, 0, "mamute", 2.1], niger: [.8, .05, 0, "glow", .6] });
// fase 3: o Helicoprion é o jacaré quase parando com o Dunkleosteus por baixo; o Atopodentatus resmunga feito boi manso
  Object.assign(VOZ, { helic: [1, .04, 1, "deino", .5], helic2: [.9, .05, 0, "dunkle", .8], stetha: [.6, .1, 0, "dunkle", 1.34], atopo: [.6, .06, 0, "glow", .74], leeds: [.8, .05, 0, "glow", .36] });
  FX.serra = q => { for (let i = 0; i < 7; i++) { chiado(q + i * .045, .05, .26, "bandpass", 1900 + (i % 2) * 900, 1300, 3); tom(q + i * .045, .05, .09, 210 + (i % 2) * 60, 170, "sawtooth"); } };
  for (const n in VOZ) if (!FX[n]) FX[n] = FX[VOZ[n][3]] || FX.trex;
  FX.chacoalha = q => { for (let i = 0; i < 15; i++) { const d = i * .034 + (i % 3) * .006, v = .12 + .2 * Math.sin(i / 14 * Math.PI); chiado(q + d, .022, v * 1.7, "bandpass", 2500 + (i % 4) * 520, 1700, 5); tom(q + d, .03, v, 690 + (i % 5) * 120, 420, "triangle"); } }; // os espinhos da vela batendo uns nos outros
  FX.sino = q => { for (const [f, v] of [[2090, .34], [4180, .14], [6270, .06]]) tom(q, 1.1, v, f, f * .998, "sine"); };
  FX.japiim = q => { for (let i = 0; i < 5; i++) tom(q + i * .08, .06, .09, 1700 + (i % 2) * 700, 2500 - (i % 2) * 500, "sine"); }; FX.mico = q => { for (let i = 0; i < 4; i++) tom(q + i * .07, .05, .1, 2300 + i * 180, 3100, "sine"); };
  FX.clique = q => { chiado(q, .03, .4, "highpass", 5200, 3000, 1); chiado(q + .06, .04, .3, "highpass", 3600, 2200, 1); tom(q + .1, .5, .05, 900, 5200, "sine"); }; FX.ventor = q => { chiado(q, .7, .5, "bandpass", 500, 2600, 1.2); tom(q, .6, .12, 90, 180, "sawtooth"); };
  FX.cantor = q => { for (const [f, v] of [[392, .34], [587, .22], [784, .16]]) { tom(q, .45, v, f * .8, f, "triangle"); tom(q + .4, .8, v, f, f * 1.5, "triangle"); } tom(q + .3, 1, .1, 1500, 3400, "sine"); };
  FX.motoral = q => { for (let i = 0; i < 6; i++) tom(q + i * .055, .06, .16, 74 + (i & 1) * 16, 62, "sawtooth"); chiado(q, .34, .12, "lowpass", 500, 300, 1); };
  FX.ventania = q => { chiado(q, 1.1, .5, "bandpass", 300, 1300, .7); chiado(q + .3, .9, .3, "lowpass", 900, 200, .8); }; FX.asa = q => { chiado(q, .26, .32, "lowpass", 520, 160, .8); tom(q, .2, .22, 88, 46, "sine"); }; FX.palha = q => { for (let i = 0; i < 5; i++) chiado(q + i * .05, .06, .24, "highpass", 2400, 1500, .8); };
  FX.galinha = q => { for (let i = 0; i < 4; i++) { const f = i === 3 ? 980 : 620 + Math.random() * 90; tom(q + i * .09, i === 3 ? .16 : .05, .14, f, f * (i === 3 ? 1.3 : .7), "square"); } };
  FX.cao = q => { for (let i = 0; i < 2; i++) { tom(q + i * .19, .1, .34, 420, 190, "sawtooth"); chiado(q + i * .19, .08, .25, "bandpass", 1100, 500, 1.5); } };
  FX.panela = q => { for (const [f, v] of [[610, .4], [1480, .26], [2290, .16], [3370, .1]]) tom(q, .7, v, f, f * .985, "triangle"); chiado(q, .05, .6, "bandpass", 2600, 900, 1); };
  FX.vovo = q => { tom(q, .16, .2, 520, 760, "triangle"); tom(q + .15, .2, .2, 760, 480, "triangle"); }; FX.bola = q => { tom(q, .13, .6, 260, 70, "sine"); chiado(q, .04, .4, "bandpass", 1500, 700, 1); };
  FX.arara = q => { for (let i = 0; i < 3; i++) { tom(q + i * .22, .16, .1, 1250, 820, "sawtooth"); chiado(q + i * .22, .15, .12, "bandpass", 2400, 1600, 3); } };
  FX.metra = q => { tom(q, .05, .5, 230, 60, "square"); chiado(q, .07, .6, "bandpass", 1900, 500, .8); tom(q + .01, .09, .3, 110, 44, "sine"); };
  FX.inflavel = q => { tom(q, .3, .3, 700, 240, "triangle"); tom(q + .06, .26, .16, 1100, 420, "square"); }; FX.trote = q => { tom(q, .07, .4, 130, 60, "sine"); chiado(q, .06, .2, "lowpass", 700, 260, 1); };
  FX.estrondo = q => { tom(q, .9, .9, 120, 28, "sine"); tom(q, .5, .3, 240, 50, "sawtooth"); chiado(q, .5, .4, "lowpass", 1200, 90, 1); };
  FX.areia = q => { chiado(q, .55, .5, "bandpass", 900, 260, .7); chiado(q + .08, .4, .3, "highpass", 2600, 1500, .7); }; FX.cospe = q => { chiado(q, .16, .5, "bandpass", 700, 1900, 1.4); tom(q, .14, .3, 260, 90, "sawtooth"); }; FX.gosma = q => { tom(q, .14, .4, 180, 70, "sine"); chiado(q, .2, .4, "lowpass", 900, 220, 2); };
  FX.onda = q => { chiado(q, 1.8, .5, "lowpass", 260, 1300, .7); chiado(q + .9, 1.3, .4, "bandpass", 1500, 500, .6); }; FX.sirenep = q => { for (let i = 0; i < 2; i++) { tom(q + i * .32, .16, .13, 720, 960, "square"); tom(q + i * .32 + .16, .16, .13, 960, 720, "square"); } };
  FX.garcab = q => { for (let i = 0; i < 2; i++) { tom(q + i * .16, .12, .16, 520, 340, "sawtooth"); chiado(q + i * .16, .12, .16, "bandpass", 1500, 900, 2); } }; FX.macaco = q => { for (let i = 0; i < 5; i++) tom(q + i * .09, .06, .12, 900 + i * 60, 1300 + i * 80, "triangle"); }; FX.tucano = q => { for (let i = 0; i < 3; i++) tom(q + i * .16, .1, .14, 760, 520, "square"); }; FX.periquito = q => { for (let i = 0; i < 6; i++) tom(q + i * .05, .035, .09, 2300 + (i % 2) * 500, 2900, "triangle"); }; FX.capivara = q => { tom(q, .16, .12, 1500, 2300, "sine"); tom(q + .18, .2, .1, 1700, 2500, "sine"); };
  FX.carimbo = q => { tom(q, .22, .9, 110, 38, "sine"); chiado(q, .12, .5, "lowpass", 1500, 260, 1); tom(q + .01, .05, .3, 420, 160, "square"); }; FX.campainha = q => { [1318, 1046].forEach((f, i) => { tom(q + i * .3, .5, .24, f, f, "sine"); tom(q + i * .3, .3, .08, f * 2.76, f * 2.76, "sine"); }); }; FX.buzina = q => { for (const d of [0, .2]) { tom(q + d, .14, .22, 440, 440, "square"); tom(q + d, .14, .18, 554, 554, "square"); } }; FX.papel = q => chiado(q, .16, .3, "highpass", 3000, 5200, .8); FX.esteira = q => { tom(q, .12, .07, 70, 64, "sawtooth"); chiado(q, .1, .06, "bandpass", 1100, 900, 3); };
  FX.risada = q => { for (let i = 0; i < 4; i++) tom(q + i * .13, .09, .2, 300 - i * 14, 220 - i * 12, "sawtooth"); }; FX.corrente = q => { for (let i = 0; i < 6; i++) { tom(q + i * .035, .05, .16, 1900 - i * 120 + Math.random() * 300, 1200, "square"); chiado(q + i * .035, .04, .16, "bandpass", 4200, 3000, 3); } }; FX.jaula = q => { tom(q, .5, .4, 210, 160, "square"); chiado(q, .4, .4, "bandpass", 2400, 900, 2); for (let i = 0; i < 3; i++) tom(q + .1 + i * .08, .16, .14, 820 - i * 90, 700, "triangle"); }; FX.turbina = q => { chiado(q, 2.2, .4, "bandpass", 500, 2600, .7); tom(q, 2.2, .14, 140, 420, "sawtooth"); }; FX.gelo = q => { for (let i = 0; i < 7; i++) tom(q + i * .02, .1, .13, 2600 + Math.random() * 1800, 1600, "triangle"); chiado(q, .25, .5, "highpass", 3200, 2200, .8); };
  FX.ping = q => { tom(q, 1.1, .3, 1180, 1160, "sine"); tom(q, .3, .12, 2360, 2320, "sine"); tom(q + .42, .8, .11, 1180, 1160, "sine"); tom(q + .84, .6, .05, 1180, 1160, "sine"); };
  FX.estalo = q => { for (let i = 0; i < 3; i++) { chiado(q + i * .035, .012, .35, "bandpass", 3600, 2600, 4); tom(q + i * .035, .012, .12, 2400, 1500, "square"); } };
  FX.golfinho = q => { for (let i = 0; i < 4; i++) tom(q + i * .1, .09, .13, 1700 + i * 260, 3000 + i * 180, "sine"); tom(q + .46, .22, .1, 3400, 1900, "sine"); };
  FX.alerta = q => { for (const d of [0, .12]) { tom(q + d, .07, .2, 988, 988, "square"); tom(q + d + .06, .05, .14, 1319, 1319, "square"); } };
  FX.corda = q => { for (let i = 0; i < 5; i++) { tom(q + i * .045, .02, .16, 1500 - i * 90, 900, "square"); chiado(q + i * .045, .02, .14, "bandpass", 3200, 2600, 3); } }; // catraca de brinquedo de corda
  FX.mola = q => { for (let i = 0; i < 4; i++) tom(q + i * .05, .07, .26 - i * .05, 260 + i * 150, 620 + i * 190, "triangle"); tom(q, .22, .2, 180, 760, "square"); };
  FX.caixinha = q => { [880, 1047, 1319, 1175, 1047, 988, 880, 659].forEach((f, i) => { tom(q + i * .24, .7, .22, f, f, "sine"); tom(q + i * .24, .3, .07, f * 3.01, f * 3, "sine"); }); }; // a frase do jogo na caixinha: lá dó mi ré
  FX.trenzinho = q => { for (const [t, d] of [[0, .16], [.22, .34]]) for (const f of [740, 932]) tom(q + t, d, .09, f, f * .985, "square"); };
  FX.estilingue = q => { tom(q, .06, .3, 900, 300, "triangle"); chiado(q + .03, .08, .22, "highpass", 3000, 1500, 1); }; FX.ronco = q => { tom(q, .5, .13, 92, 70, "sawtooth"); tom(q + .62, .4, .06, 300, 430, "sine"); }; FX.apitob = q => { for (const f of [147, 185, 220]) tom(q, 1, .13, f, f * .985, "sawtooth"); chiado(q, .9, .07, "bandpass", 700, 640, 2); };
  FX.lataria = q => { tom(q, .5, .7, 120, 46, "sine"); tom(q, .34, .2, 310, 180, "square"); chiado(q, .3, .34, "bandpass", 1800, 700, 2); tom(q + .02, .6, .08, 640, 604, "triangle"); }; FX.grave = q => { for (let i = 0; i < 3; i++) tom(q + i * .17, .15, .85, 92, 38, "sine"); }; FX.popopo = q => { tom(q, .05, .15, 96, 60, "square"); chiado(q, .04, .07, "lowpass", 500, 200, 1); }; FX.gritom = q => { for (let i = 0; i < 2; i++) { tom(q + i * .15, .14, .13, 900 - i * 130, 640 - i * 90, "sawtooth"); tom(q + i * .15, .14, .08, 1800 - i * 260, 1290, "triangle"); } };
  FX.trovao = FX.trovao || (q => { chiado(q, 1.6, .7, "lowpass", 900, 60, 1); tom(q, 1.1, .5, 70, 30, "sine"); });
  FX.passinho = q => { chiado(q, .05, .12, "lowpass", 900, 300, 1); };
  FX.deino = FX.mosa = FX.trex; FX.dunkle = FX.splash; FX.troodon = FX.raptor; FX.troodon2 = FX.raptor2; FX.cerato = FX.trike; FX.amarga = FX.braq = FX.archelon = FX.glow; FX.nodo = FX.paqui; FX.dodo = FX.micro = FX.compy; FX.estego = FX.estiraco = FX.trike; FX.para = FX.glow;
  FX.rola = q => { chiado(q, .16, .16, "lowpass", 320, 220, 2); tom(q, .14, .07, 130, 150, "triangle"); }; FX.trilho = q => { chiado(q, .22, .1, "bandpass", 1400, 1200, 3); tom(q, .2, .05, 220, 224, "triangle"); }; FX.batevidro = q => { tom(q, .2, .42, 118, 46, "sine"); chiado(q, .07, .26, "lowpass", 1000, 260, 1); tom(q + .01, .3, .05, 1840, 1815, "sine"); tom(q + .015, .22, .03, 2760, 2730, "sine"); }; FX.bolha = q => { for (let i = 0; i < 4; i++) tom(q + i * .045, .05, .12, 380 + Math.random() * 300, 900, "sine"); }; FX.nada = q => { chiado(q, .28, .28, "lowpass", 900, 260, 1.4); };
   const vozes = {}, tocam = {}, volM = () => silencio ? 0 : OPC.musica / 10 * .5;
  function prepara() { const S = window.SONS || {}; for (const n in S) S[n].forEach(b => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); ctx.decodeAudioData(u.buffer, a => { (vozes[n] = vozes[n] || []).push(a); }, () => {}); }); }
  function voz(n, t) {
    const v = VOZ[n], l = v && vozes[v[3] || n]; if (!l || !v) return false; const canal = n.startsWith("fala_") ? "fala" : n, a = tocam[canal]; let i = Math.floor(Math.random() * l.length); if (a) { if (l.length > 1 && i === a.i) i = (i + 1) % l.length; a.g.gain.setTargetAtTime(0, t, .03); a.s.stop(t + .2); } // o mesmo bicho não fala por cima de si
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = l[i]; s.playbackRate.value = (v[4] || 1) * (1 + (Math.random() * 2 - 1) * v[1]); g.gain.value = v[0]; s.connect(g); g.connect(gS); s.start(t); const eu = tocam[canal] = { s, g, i }; s.onended = () => { if (tocam[canal] === eu) tocam[canal] = null; };
    if (v[2]) { gM.gain.cancelScheduledValues(t); gM.gain.setTargetAtTime(volM() * .4, t, .05); gM.gain.setTargetAtTime(volM(), t + 1, .45); } return true;
  }
  for (const n in window.SONS || {}) if (n.startsWith("fala_")) { VOZ[n] = [1.15, 0, 1]; FX[n] = () => {}; } // falas da turma (falas_dados.js)
  const ultimo = {};
  return {
    iniciar() {
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); const comp = ctx.createDynamicsCompressor(); comp.connect(ctx.destination); gM = ctx.createGain(); gS = ctx.createGain(); gM.connect(comp); gS.connect(comp);
      ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      this.volume(); prepara(); timer = setInterval(agenda, 40); if (atual) comecar(atual);
    },
    volume() { if (!ctx) return; gM.gain.cancelScheduledValues(ctx.currentTime); gM.gain.value = volM(); gS.gain.value = OPC.som / 10 * .75; },
    musica(n) { if (atual === n) return; if (!Trilha.dados[n]) { console.warn("sem música:", n); return; } atual = n; comecar(n); },
    prever(l) { previsto = l.flatMap(n => Trilha.dados[n] ? chaves(Trilha.monta(n)) : []); }, // já deixa pronto o que a próxima fase vai tocar
    jingle(n) { atual = null; comecar("v_" + n); },
    fx(n, espera) { if (!ctx || !FX[n] || OPC.som === 0) return; const t = ctx.currentTime; if (ultimo[n] && t - ultimo[n] < (espera || .05)) return; ultimo[n] = t; try { if (!voz(n, t)) FX[n](t); } catch (e) {} },
    pausar(v) { silencio = v; this.volume(); if (ctx) (v && document.hidden) ? ctx.suspend() : ctx.resume(); },
    tocando: () => atual, estado: () => ({ musica: mu && mu.nome, passo, prontas: Object.keys(bufs).length, fila: fila.length, previsto: previsto.length, separado: !!oper, audio: ctx && ctx.state }), lista: () => ({ musicas: Trilha.lista, fx: Object.keys(FX), vozes: Object.keys(vozes).map(n => n + vozes[n].length) })
  };
})();
