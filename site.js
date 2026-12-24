// The taskbar at the foot of the page plays a song for each part of it; the card on the first screen,
// the clips of the app, the island to try, and the film.
{
  const $ = (id) => document.getElementById(id), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (x) => Math.max(0, Math.min(1, x)), soft = (x) => ((x = clamp(x)), x * x * (3 - 2 * x));

  // ------------------------------------------------------------------ the strip on the taskbar
  const SONGS = [
    { c: "bien", n: "Hoàng hôn trên biển", by: "Mây Chiều", k: ["#e0683f", "#5e2350"], l: ["Biển hát câu cuối cùng", "Hoàng hôn rơi xuống vai ta"] },
    { c: "thanhpho", n: "Thành phố ngủ muộn", by: "Trạm Đêm", k: ["#1c49ab", "#0a1b50"], l: ["Thành phố còn thức cùng ta", "Đèn vàng rơi trên mái nhà", "Nghe tim mình hát khẽ thôi"] },
    { c: "song", n: "Sóng gọi tên mình", by: "Khơi Xa", k: ["#1597ae", "#0a4a7d"], l: ["Sóng gọi tên mình xa khơi", "Chân trần đi qua bờ cát"] },
    { c: "may", n: "Chân mây", by: "Bông Gòn", k: ["#d767a8", "#7a4bb0"], l: ["Mây hồng trôi qua ô cửa", "Mình nằm nghe gió kể chuyện"] },
    { c: "vuondem", n: "Vườn đêm", by: "Tím Tím", k: ["#8a3ae0", "#37168f"], l: ["Vườn đêm vừa nở một lời ca", "Gió mang theo mùi hương lạ", "Mình ngồi nghe lá thì thầm"] },
    { c: "nui", n: "Năm ngọn núi", by: "Đỉnh Gió", k: ["#c2708f", "#474087"], l: ["Năm ngọn núi chờ mặt trời", "Đường còn dài, hát thêm đi"] },
  ];
  const ground = (s) => { const g = document.createElement("span"); g.className = "g"; g.style.cssText = `--c:url(${new URL(`img/${s.c}.webp`, location.href)});--a:${s.k[0]};--b:${s.k[1]}`; return g; };
  const say = (html, sung) => {
    const w = $("words"), old = w.querySelector("span:not(.out)"), n = document.createElement("span");
    n.className = "in"; n.append(...html); if (sung) { n.classList.add("sung"); n.style.setProperty("--t", sung + "s"); }
    w.append(n); n.offsetWidth; n.classList.remove("in"); if (old) { old.classList.add("out"); setTimeout(() => old.remove(), 500); }
  };
  const em = (t) => Object.assign(document.createElement("em"), { textContent: t });
  let now = -1, line = 0, left = 0, at = 0, held = false;
  const step = () => { // what the strip says next, and for how long
    const s = SONGS[now];
    if (line === 0) { say([s.n, em(s.by)]); left = 2.4; } else { const w = s.l[(line - 1) % s.l.length]; left = 1.4 + w.length * 0.085; say([w], left - 0.5); }
    line++;
  };
  const sing = (i) => {
    if (i === now) return;
    const first = now < 0, s = SONGS[(now = i)], g = ground(s);
    if (!first) g.classList.add("come"); $("grounds").append(g); setTimeout(() => { while ($("grounds").children.length > 1 && $("grounds").firstChild !== g) $("grounds").firstChild.remove(); }, 1750);
    $("miniG").replaceChildren(ground(s)); $("mName").textContent = s.n; $("mBy").textContent = s.by;
    at = 0.06; line = 0; if (first) step(); else { say(["Mixing", em(s.n)]); left = 1.9; }
  };

  // which part of the page is being read
  const parts = [...document.querySelectorAll("[data-song]")]; let part = parts[0];
  const hero = () => part === parts[0];
  new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { part = e.target; opened(false); if (!hero()) sing(+part.dataset.song); else sing(k > 0.5 ? 1 : 0); } }), { rootMargin: "-55% 0px -45% 0px" }).observe(parts[0]);
  const spy = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { part = e.target; opened(false); $("hint").classList.add("off"); sing(+part.dataset.song); } }), { rootMargin: "-55% 0px -45% 0px" }); parts.slice(1).forEach((p) => spy.observe(p));

  // a press on the strip: the card comes out of it, or goes back in
  const card = $("card"), live = $("live"); let k = 0, open = false;
  function opened(on) { open = on; $("mini").classList.toggle("on", on); $("mini").inert = !on; $("pill").setAttribute("aria-expanded", hero() ? !live.classList.contains("shut") : on); }
  $("pill").onclick = () => { if (hero()) { live.classList.toggle("shut"); opened(false); } else opened(!open); };
  document.addEventListener("pointerdown", (e) => { if (open && !e.target.closest(".spot")) opened(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) { opened(false); $("pill").focus(); } });
  const jump = (n) => { const i = parts.indexOf(part) + n; parts[Math.max(0, Math.min(parts.length - 1, i))].scrollIntoView(); };
  $("prev").onclick = () => jump(-1); $("next").onclick = () => jump(1);
  $("hold").onclick = () => { held = !held; document.body.classList.toggle("still", held); $("hold").setAttribute("aria-label", held ? "Phát" : "Dừng"); $("holdP").setAttribute("d", held ? "M7.500 5v14l11.500-7z" : "M7 5h3.600v14H7zM13.400 5H17v14h-3.600z"); };

  // ------------------------------------------------------------------ the first screen follows its card
  // (in the clip the second song comes in from 3 s and has the lead at 5.2 s; from 7.7 s it fades to the start)
  let rest = 0, seen = 0;
  const follow = (dt) => {
    const t = card.currentTime;
    if (rest > 0) { if ((rest -= dt) <= 0 && hero()) card.play().catch(() => {}); }
    else if (t >= 7.6 && seen < 7.6) { card.pause(); rest = 6; } else if (t < seen - 3) { card.pause(); rest = 4; }
    seen = t;
    const n = soft((t - 3.7) / 2.2) * (1 - soft((t - 7.73) / 0.6));
    if (Math.abs(n - k) > 0.002 || (n === 0 && k) || (n === 1 && k !== 1)) { k = n; document.documentElement.style.setProperty("--k", k.toFixed(3)); }
    if (t > 3.05 && t < 7.7) sing(1); else if (t > 7.75 || t < 3) sing(0);
  };
  card.playbackRate = 0.85;
  if (!calm) new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (rest <= 0) card.play().catch(() => {}); } else card.pause(); }, { threshold: 0.2 }).observe(card);

  // ------------------------------------------------------------------ the app's clips
  const picks = [...$("picks").children], clips = [...$("window").children]; let shown = 0, inView = false;
  const show = (i) => {
    shown = i; picks.forEach((b, j) => { b.setAttribute("aria-pressed", j === i); b.style.setProperty("--p", 0); });
    clips.forEach((v, j) => { v.classList.toggle("on", j === i); if (j !== i) v.pause(); });
    const v = clips[i]; v.currentTime = 0; v.playbackRate = [0.75, 0.5, 0.7][i]; if (inView && !calm) v.play().catch(() => {});
  };
  picks.forEach((b, i) => (b.onclick = () => show(i)));
  clips.forEach((v, i) => (v.onended = () => setTimeout(() => shown === i && show((i + 1) % 3), 900)));
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; const v = clips[shown]; if (inView && !calm) { v.playbackRate = [0.75, 0.5, 0.7][shown]; v.play().catch(() => {}); } else v.pause(); }, { threshold: 0.3 }).observe($("window"));

  // ------------------------------------------------------------------ the island, to be tried
  const PLANE = '<path d="M2.600 11.200 20.300 3.300c.8-.4 1.600.4 1.300 1.200l-6.300 16.700c-.3.9-1.600.9-2 .1l-3.200-6.700-7.400-1.900c-.9-.2-1-1.200-.1-1.500z"/>';
  const ISLES = [
    { n: "Tin nhắn", html: `<span class="face"></span><input id="reply" aria-label="Trả lời Minh Anh" maxlength="60" placeholder="Minh Anh: Cà phê không?"><button class="send" aria-label="Gửi"><svg viewBox="0 0 24 24">${PLANE}</svg></button>` },
    { n: "Tập trung", icon: "focus", t: "Tập trung, phiên 1", focus: 1 },
    { n: "Báo thức", icon: "alarm", t: "Báo thức 06:30", s: "Bấm để tắt" },
    { n: "Pin yếu", icon: "battery_low", t: "Pin còn 15%", s: "Cắm sạc đi nha" },
    { n: "Trời mưa", icon: "weather", t: "Sắp mưa", s: "Nhớ mang áo mưa" },
  ];
  const isle = $("isle"); let which = 0, secs = 1500, busy = 0;
  const put = (html) => { isle.innerHTML = html; isle.classList.remove("in-now"); isle.offsetWidth; isle.classList.add("in-now"); };
  const mmss = () => `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;
  const island = (i) => {
    which = i; clearTimeout(busy); const x = ISLES[i]; [...$("chips").children].forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    if (x.focus) secs = 1500;
    put(x.html || `<img src="img/sys/${x.icon}.png" alt=""><p><b>${x.t}${x.focus ? `<span id="left">${mmss()}</span>` : ""}</b>${x.focus ? '<span class="meter"><i id="meter"></i></span>' : x.s}</p>`);
  };
  ISLES.forEach((x, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = x.n; b.onclick = () => island(i); $("chips").append(b); });
  island(0);
  isle.onsubmit = (e) => {
    e.preventDefault(); const r = $("reply"); if (!r) return;
    if (!r.value.trim()) { r.focus(); return; }
    const W = isle.clientWidth; isle.innerHTML = `<svg class="plane" viewBox="0 0 24 24">${PLANE}</svg>`;
    isle.firstChild.animate([{ transform: `translate(${W - 60}px, 0) rotate(-200deg) scale(.8)` }, { transform: `translate(${W * 0.45}px, 6px) rotate(-172deg) scale(1.1)`, offset: 0.45 }, { transform: `translate(-50px, -14px) rotate(-190deg)` }], { duration: calm ? 1 : 950, easing: "cubic-bezier(.5,0,.6,1)", fill: "both" });
    busy = setTimeout(() => { put('<span class="face"></span><p><b>Đã gửi cho Minh Anh</b>Tin bay đi rồi, bạn làm việc tiếp đi.</p>'); busy = setTimeout(() => island(0), 3200); }, 960);
  };

  // ------------------------------------------------------------------ the film
  const film = $("film"), phone = film.parentElement;
  $("play").onclick = () => { film.controls = true; film.play(); };
  film.onplay = () => { phone.classList.add("playing"); card.pause(); };
  film.onended = () => { film.controls = false; phone.classList.remove("playing"); film.load(); };

  // ------------------------------------------------------------------ the clock, and what moves with time
  const tell = () => { const d = new Date(), p = (n) => String(n).padStart(2, "0"); $("clock").innerHTML = `${p(d.getHours())}:${p(d.getMinutes())}<br>${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`; };
  tell(); setInterval(() => { tell(); if (ISLES[which].focus && $("left")) { secs = Math.max(0, secs - 1); $("left").textContent = mmss(); $("meter").style.setProperty("--w", (secs / 15).toFixed(2) + "%"); } }, 1000);
  sing(0); let last = performance.now();
  const frame = (t) => {
    const dt = Math.min(0.1, (t - last) / 1000); last = t;
    if (hero()) follow(dt);
    if (!held) { at = Math.min(1, at + dt / 90); if ((left -= dt) <= 0) step(); }
    $("run").style.transform = $("mRun").style.transform = `scaleX(${at.toFixed(4)})`;
    const v = clips[shown]; if (inView && v.duration) picks[shown].style.setProperty("--p", clamp(v.currentTime / v.duration).toFixed(3));
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
