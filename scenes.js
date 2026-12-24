// The covers of the songs on this page, painted as wide as the screen. One canvas a scene, painted
// once and again when the window changes its size.
{
  // the horizon of the first screen lies under its words, whatever their height
  const shore = (H) => { const t = document.querySelector(".say"); return Math.min(H - 104, Math.max(H * 0.64, t.offsetTop + t.offsetHeight + 26)); };
  const SCENES = {
    // a sun going down in the sea
    sea(g, W, H, d) {
      const y0 = shore(H), sx = W > 900 ? W * 0.7 : W * 0.66, R = Math.min(W * 0.17, H * 0.21, 190);
      d.fill(d.lin(0, 0, 0, y0, [0, "#ffd274"], [0.55, "#ff9a56"], [1, "#f4646180"]), "#f0525f");
      d.glow(sx, y0 - R * 0.35, R * 3.2, "255,238,176", 0.85);
      d.disc(sx, y0 - R * 0.35, R, d.lin(0, y0 - R * 1.35, 0, y0 + R * 0.5, [0, "#fff9e2"], [1, "#ffc163"]));
      g.fillStyle = d.lin(0, y0, 0, H, [0, "#a8325f"], [0.45, "#6b1f58"], [1, "#2b0f3f"]); g.fillRect(0, y0, W, H - y0);
      const r = d.rng(5), n = 34, step = (H - y0) / n;
      for (let i = 0; i < n; i++) { const w = R * (1.25 - i * 0.022) * (0.35 + r() * 0.85); g.fillStyle = `rgba(255,${205 - i * 3},132,${0.85 - i * 0.022})`; g.beginPath(); g.roundRect(sx - w + (r() - 0.5) * R * 0.35, y0 + 6 + i * step, w * 2, Math.max(2.5, step * 0.36), 4); g.fill(); }
      g.strokeStyle = "#5a1c4e"; g.lineCap = "round"; const u = Math.min(W, 1400) / 1400;
      if (W > 620) for (const [x, y, s] of [[0.53, 0.2, 21], [0.585, 0.145, 15], [0.87, 0.24, 18]]) { const X = W * x, Y = H * y, S = s * (0.6 + u * 0.7); g.lineWidth = S * 0.24; g.beginPath(); g.moveTo(X - S, Y - S * 0.3); g.quadraticCurveTo(X - S * 0.3, Y - S * 0.8, X, Y); g.quadraticCurveTo(X + S * 0.3, Y - S * 0.8, X + S, Y - S * 0.3); g.stroke(); }
    },
    // the moon over a town, standing where the sun was
    town(g, W, H, d) {
      const y0 = shore(H), sx = W > 900 ? W * 0.7 : W * 0.84, R = Math.min(W * 0.1, H * 0.13, 112), my = W > 900 ? H * 0.3 : y0 - R * 3;
      d.fill(d.lin(0, 0, 0, H, [0, "#071238"], [0.6, "#1d4bb8"], [1, "#4f93ee"]));
      const r = d.rng(9); for (let i = 0; i < 130; i++) d.disc(r() * W, r() * H * 0.55, 0.7 + r() * 1.5, `rgba(255,255,255,${0.25 + r() * 0.7})`);
      d.glow(sx, my, R * 3.6, "150,195,255", 0.6);
      d.disc(sx, my, R, d.rad(sx - R * 0.3, my - R * 0.3, R * 1.5, [0, "#fff"], [1, "#d3e4ff"]));
      for (const [a, b, s, k] of [[0.35, 0.3, 0.17, "#c5d9fb"], [-0.28, 0.36, 0.11, "#cfe0fd"], [0.05, -0.36, 0.13, "#d2e2fd"]]) d.disc(sx + R * a, my + R * b, R * s, k);
      const u = Math.min(W, H) * 0.24; d.town(y0 + u * 0.24, "#17387f", 0.3, 21); d.town(y0 + (H - y0) * 0.5, "#0a1a48", 0.5, 9);
    },
    roofs(g, W, H, d) { const u = Math.min(190, W * 0.2); d.town(H - u * 1.15, "#123383", 0.22, 31, u); d.town(H - u * 0.62, "#091a4d", 0.4, 14, u); },
    waves(g, W, H, d) {
      const h = Math.min(230, W * 0.24), s = Math.max(W, 900);
      d.disc(W * 0.93, W > 620 ? 118 : 44, Math.min(60, W * 0.07), "#ffb45e");
      ["#6adbdc", "#35c0cf", "#159fbd", "#0d79a4", "#0a4f86"].forEach((k, i) => {
        const y = (x) => H - h + i * h * 0.2 + h * 0.09 * (Math.sin((x / s) * (9.5 - i * 0.7) + i * 1.35) + 0.45 * Math.sin((x / s) * (9.5 - i * 0.7) * 2.3 + i * 2.7));
        g.beginPath(); g.moveTo(0, y(0)); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, y(x)); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 4; g.stroke(); g.lineTo(W + 8, H); g.lineTo(0, H); g.fillStyle = k; g.fill();
      });
    },
    clouds(g, W, H, d) {
      const r = d.rng(8), u = Math.min(1, W / 1100) * 0.7 + 0.3;
      for (let k = 0; k < 3; k++) for (let x = -80; x < W + 120; x += (92 + r() * 34) * u) { const s = (78 + r() * 62) * u, y = H - (150 - k * 58) * u + r() * 34; d.disc(x, y, s, d.rad(x - 18, y - s * 0.6, s * 1.7, [0, ["#fff", "#fff3f9", "#fff"][k]], [1, ["#ffd0ea", "#ffc0e0", "#ffeaf5"][k]])); }
    },
    flower(g, W, H, d) {
      const x = W > 900 ? Math.min(W * 0.73, W / 2 + 340) : W / 2, y = W > 900 ? H / 2 : H - Math.min(360, W * 0.39) * 1.5, R = W > 900 ? Math.max(H * 0.72, W * 0.36) : Math.min(W * 0.95, 430);
      d.fill(d.rad(x, y, Math.max(W, H) * 0.8, [0, "#b65cf5"], [0.4, "#6a2fd6"], [1, "#2b1283"]));
      for (let k = 0; k < 3; k++) for (let i = 0; i < 12; i++) d.petal(x, y, R * (1 - k * 0.2), R * (0.23 - k * 0.035), (i / 12) * 6.283 + k * 0.26, [["#c05cf0", "#4a22cc"], ["#d873f5", "#7a38ec"], ["#ffc0e4", "#c86bff"]][k]);
    },
    hills(g, W, H, d) {
      const h = Math.min(430, W * 0.32), s = Math.max(1, W / 1300);
      d.disc(W > 620 ? W * 0.82 : W * 0.88, W > 620 ? H * 0.2 : 46, Math.min(96, W * 0.09), "#fff4e2");
      ["#ee9fa6", "#c77fab", "#8f68a8", "#5a4e96", "#2c2f6b"].forEach((k, i) => { const r = d.rng(20 + i); let x = -40, up = true; g.fillStyle = k; g.beginPath(); g.moveTo(-40, H + 2); g.lineTo(-40, H - h * (1 - i * 0.18)); while (x < W + 60) { x += (110 + r() * 130) * s; g.lineTo(x, H - h * (0.98 - i * 0.2) + h * (up ? -r() * 0.2 : 0.1 + r() * 0.12)); up = !up; } g.lineTo(x, H + 2); g.fill(); });
    },
  };

  const tools = (g, W, H) => {
    const stops = (l, st) => { for (const [o, k] of st) l.addColorStop(o, k); return l; };
    const d = {
      rng: (s) => () => (s = (s * 16807) % 2147483647) / 2147483647,
      lin: (a, b, c, e, ...st) => stops(g.createLinearGradient(a, b, c, e), st),
      rad: (x, y, r, ...st) => stops(g.createRadialGradient(x, y, 0, x, y, r), st),
      fill: (f, under) => { for (const k of under ? [under, f] : [f]) { g.fillStyle = k; g.fillRect(0, 0, W, H); } },
      disc: (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
      glow: (x, y, r, k, a) => d.disc(x, y, r, d.rad(x, y, r, [0, `rgba(${k},${a})`], [0.35, `rgba(${k},${a * 0.5})`], [1, `rgba(${k},0)`])),
      petal: (x, y, r, w, a, [k0, k1]) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = d.lin(0, 0, 0, -r, [0.2, k0], [1, k1]); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-w, -r * 0.35, -w * 0.8, -r * 0.9, 0, -r); g.bezierCurveTo(w * 0.8, -r * 0.9, w, -r * 0.35, 0, 0); g.fill(); g.restore(); },
      town: (y0, k, lit, seed, u = Math.min(W, H) * 0.24) => {
        const r = d.rng(seed), z = Math.max(0.62, Math.min(1, W / 1300)); let x = -20;
        while (x < W) { const w = (72 + r() * 74) * z, y = y0 + (r() - 0.3) * u * 0.7; g.fillStyle = k; g.fillRect(x, y, w, H - y); for (let a = x + 13 * z; a < x + w - 16 * z; a += 25 * z) for (let b = y + 18 * z; b < H; b += 34 * z) if (r() < lit) { g.fillStyle = r() < 0.75 ? "#ffd874" : "#ff9f5b"; g.fillRect(a, b, 11 * z, 16 * z); } x += w + 3; }
      },
    };
    return d;
  };

  const all = [...document.querySelectorAll("canvas[data-scene]")];
  const paint = (c) => {
    const W = c.clientWidth, H = c.clientHeight, q = Math.min(2, devicePixelRatio || 1, 2600 / W, 2600 / H);
    if (!W || (c.w === W && c.h === H)) return;
    [c.w, c.h] = [W, H]; c.width = W * q; c.height = H * q;
    const g = c.getContext("2d"); g.scale(q, q); SCENES[c.dataset.scene](g, W, H, tools(g, W, H));
  };
  const watch = new ResizeObserver((l) => l.forEach((e) => paint(e.target))); all.forEach((c) => watch.observe(c));
}
