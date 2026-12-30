// A luz da fenda: o raio pintado no céu pulsa como um coração, com o reflexo na água junto. As imagens saem de ferramentas/fendas.py
const Fenda = {
  forca(t) { const u = t % 144 / 144, g = (m, l) => Math.exp(-((u - m) / l) * ((u - m) / l)); return Math.round(Math.min(1, g(.24, .11) + .55 * g(.52, .13)) * 14) / 14; }, // uma batida forte e uma fraca a cada 2,4 segundos, em degraus, sem piscar
  luz(n, x, y, t, k_) {
    const d = LUZES[n], im = d && IM["luz_" + n.replace("pano_", "")]; if (!im || !im.width) return; const X = x + d.x, Y = y + d.y; if (X > V.W || X + d.w < 0 || Y > V.H || Y + d.h < 0) return;
    const c = V.c, K = k_ == null ? 1 : k_, p = this.forca(t); c.save(); c.globalCompositeOperation = "lighter"; c.globalAlpha = K * (.14 + .66 * p); c.drawImage(im, 0, 0, d.w, d.h, X, Y, d.w, d.h); if (p > 0) { c.globalAlpha = K * .9 * p; c.drawImage(im, 0, d.h, d.w, d.h, X, Y, d.w, d.h); }
    const u = (t % 288 - 10) / 62; if (u > 0 && u < 1) { const [a, b] = this.ponto(d.t, u), k = Math.round(x + a), l = Math.round(y + b), f = Math.sin(u * Math.PI); c.globalAlpha = K * .9 * f; c.fillStyle = "#e8fff8"; c.fillRect(k - 1, l - 1, 3, 3); c.globalAlpha = K * .55 * f; c.fillStyle = "#6affdc"; c.fillRect(k - 5, l, 11, 1); c.fillRect(k, l - 5, 1, 11); c.fillRect(k - 2, l - 2, 5, 5); } // faísca que corre pelo raio, uma batida sim, outra não
    c.restore();
  },
  ponto(L, u) { let s = 0; const D = L.slice(1).map((p, i) => Math.hypot(p[0] - L[i][0], p[1] - L[i][1])); let r = u * D.reduce((a, b) => a + b, 0); while (s < D.length - 1 && r > D[s]) r -= D[s++]; const f = r / D[s], A = L[s], B = L[s + 1]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; }
};
{ const antes = carregarTudo; carregarTudo = async function (prog) { await Promise.all(Object.keys(LUZES).map(n => { const a = "luz_" + n.replace("pano_", ""); return carregar(a, `img/cen/${a}.png?v=${window.VERSAO || 1}`); })); return antes(prog); }; }
