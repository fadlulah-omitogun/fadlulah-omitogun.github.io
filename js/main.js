const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const root = document.documentElement;
root.classList.add("js");

/* ---------- Fonts ---------- */
const FONTS = {
  a: { name: "Saira Semi Condensed + Lekton" },
  b: { name: "Saira Semi Condensed, Lekton for all text" },
  c: { name: "Barlow Semi Condensed + IBM Plex Mono", css: "family=Barlow+Semi+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600&family=IBM+Plex+Mono:wght@400;700" },
  d: { name: "Chakra Petch + Space Mono", css: "family=Chakra+Petch:wght@400;500;600;700&family=Space+Mono:wght@400;700" },
};
function setFont(k) {
  if (!FONTS[k]) k = "a";
  root.dataset.font = k;
  if (FONTS[k].css && !document.getElementById("font-" + k)) {
    document.head.insertAdjacentHTML("beforeend", `<link id="font-${k}" rel="stylesheet" href="https://fonts.googleapis.com/css2?${FONTS[k].css}&display=swap">`);
  }
  return k;
}
setFont(SITE.font);
// Open index.html?font=a to get a panel for trying the pairings
const askedFont = new URLSearchParams(location.search).get("font");
if (askedFont !== null) {
  document.body.insertAdjacentHTML("beforeend", `<div class="fontpick" role="group" aria-label="Font preview"><span id="font-name"></span>${Object.keys(FONTS).map(k => `<button data-f="${k}">${k.toUpperCase()}</button>`).join("")}</div>`);
  const show = k => {
    k = setFont(k);
    $("#font-name").textContent = FONTS[k].name;
    $$(".fontpick button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === k));
    history.replaceState(null, "", "?font=" + k + location.hash);
  };
  $$(".fontpick button").forEach(b => { b.onclick = () => show(b.dataset.f); });
  show(askedFont);
}

$$("[data-link]").forEach(a => { a.href = SITE.links[a.dataset.link]; a.target = "_blank"; a.rel = "noopener"; });

/* ---------- The name types itself out ---------- */
{
  const h1 = $(".hero h1"), name = h1.textContent.trim();
  h1.setAttribute("aria-label", name);
  if (!calm) {
    let i = 0;
    const paint = () => {
      h1.innerHTML = `<span aria-hidden="true">${esc(name.slice(0, i))}</span><span class="caret" aria-hidden="true"></span><span class="ghost" aria-hidden="true">${esc(name.slice(i))}</span>`;
    };
    const type = () => {
      paint();
      if (i++ < name.length) setTimeout(type, name[i - 1] === " " ? 280 : 60 + Math.random() * 90);
      else setTimeout(() => h1.classList.add("typed"), 2500);
    };
    paint();
    setTimeout(type, 600);
  }
}

/* ---------- Skylines ---------- */
$("#night").innerHTML = skyline("night");
$("#dawn").innerHTML = skyline("dawn");
// every window is a light switch
$$(".scene").forEach(s => s.addEventListener("click", e => { if (e.target.classList.contains("w")) e.target.classList.toggle("on"); }));

if (!calm) {
  const wins = $$("#night .w");
  setInterval(() => {
    if (!document.hidden && scrollY < innerHeight) wins[Math.random() * wins.length | 0].classList.toggle("on");
  }, 450);
  // layers drift a little with the mouse
  if (matchMedia("(hover:hover)").matches) $$(".hero, .contact").forEach(sec => {
    const layers = $$("g[data-depth]", sec);
    sec.addEventListener("pointermove", e => {
      const x = e.clientX / innerWidth - .5;
      layers.forEach(l => { l.style.transform = `translateX(${(-x * l.dataset.depth).toFixed(1)}px)`; });
    });
  });
}

/* ---------- Projects ---------- */
const DEMOS = { oncall: onCallDemo, asl: aslDemo };   // interactive
const visual = p => DEMOS[p.demo] || (PROJECT_ART[p.demo] && (el => { el.innerHTML = PROJECT_ART[p.demo](); }));

// A video file, or a YouTube link
function film(p) {
  const yt = p.video.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  return yt
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(p.name)} video" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
    : `<video src="${esc(p.video)}"${p.poster ? ` poster="${esc(p.poster)}"` : ""} controls muted loop playsinline preload="metadata" aria-label="${esc(p.name)} video"></video>`;
}
function stage(p) {
  const tabs = p.video && DEMOS[p.demo];
  if (!p.video && !visual(p)) return "";
  return `<div class="stage lift">
    ${tabs ? `<div class="chips" role="group" aria-label="What to show"><button class="chip" data-tab="film" aria-pressed="true">Watch the video</button><button class="chip" data-tab="demo" aria-pressed="false">Try the demo</button></div>` : ""}
    ${p.video ? `<div class="film">${film(p)}</div>` : ""}
    ${!p.video || tabs ? `<div class="demo"${tabs ? " hidden" : ""}></div>` : ""}
  </div>`;
}
$("#project-list").innerHTML = SITE.projects.map(p => `
  <article class="project" id="${esc(p.id)}">
    <div>
      ${p.dates ? `<p class="meta">${esc(p.dates)}</p>` : ""}
      <h3>${esc(p.name)}</h3>
      <p class="what">${esc(p.summary)}</p>
      ${(p.details || []).map(d => `<p class="more">${esc(d)}</p>`).join("")}
      ${p.role ? `<p class="role">${esc(p.role)}</p>` : ""}
      ${p.tags?.length ? `<ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${p.links?.length ? `<p class="actions">${p.links.map(l => `<a class="btn line" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</p>` : ""}
    </div>
    ${stage(p)}
  </article>`).join("");
SITE.projects.forEach(p => {
  const box = document.getElementById(p.id), demo = $(".demo", box);
  if (demo) visual(p)(demo);
  $$("[data-tab]", box).forEach(b => { b.onclick = () => {
    $$("[data-tab]", box).forEach(x => x.setAttribute("aria-pressed", x === b));
    $(".film", box).hidden = b.dataset.tab !== "film";
    demo.hidden = b.dataset.tab !== "demo";
    if (!demo.hidden) $("video", box)?.pause();
  }; });
});
// Videos play silently while on screen, and pause when you scroll away
const films = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !calm && !e.target.closest("[hidden]")) e.target.play().catch(() => {});
  else e.target.pause();
}), { threshold: .5 });
$$(".film video").forEach(v => films.observe(v));

/* OnCall AI: a small simulation using the project's real faults, alarm limits and fixes */
function onCallDemo(el) {
  const FAULTS = {
    bad: { label: "Ship a bad deploy", metric: "Charges failing", unit: "%", ok: .4, peak: 30, limit: 5, alarm: "More than 5% of charges are failing.", cause: "The errors come from the new version, v2.", fix: "Roll payments-api back to v1." },
    slow: { label: "Slow the fraud check", metric: "Checkout time (p95)", unit: " ms", ok: 140, peak: 1650, limit: 500, alarm: "Checkout time is above 500 ms.", cause: "Payments is healthy. It's waiting on fraud-check.", fix: "Skip the fraud check for charges under $200." },
    rush: { label: "Send a rush of shoppers", metric: "Payments CPU", unit: "%", ok: 18, peak: 94, limit: 70, alarm: "Payments CPU is above 70%.", cause: "Traffic jumped from 20 shoppers to 300.", fix: "Scale up payments-api." },
    leak: { label: "Leak connections", metric: "Database connections", unit: "", ok: 22, peak: 92, limit: 70, alarm: "More than 70 database connections are open.", cause: "Payments opens connections and never returns them.", fix: "Restart payments-api." },
  };
  el.innerHTML = `<p class="cap">A simplified simulation with made-up readings. Break something:</p>
    <div class="chips">${Object.entries(FAULTS).map(([k, f]) => `<button class="chip" data-k="${k}" aria-pressed="false">${f.label}</button>`).join("")}</div>
    <div class="vital"><span></span><b></b></div>
    <svg class="chart" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100"/><path/></svg>
    <ol class="log" aria-live="polite"></ol>`;
  const log = $(".log", el), chips = $$(".chip", el);
  let f = FAULTS.slow, val = f.ok, target = f.ok, data = Array(60).fill(val), run = 0, visible = false;

  const draw = () => {
    const y = v => 94 - v / (f.peak * 1.15) * 86, now = data.at(-1);
    $(".vital span", el).textContent = f.metric;
    $(".vital b", el).textContent = (f.ok < 1 ? now.toFixed(1) : Math.round(now)) + f.unit;
    $(".chart path", el).setAttribute("d", "M" + data.map((v, i) => `${(i / 59 * 100).toFixed(1)} ${y(v).toFixed(1)}`).join("L"));
    const line = $(".chart line", el);
    line.setAttribute("y1", y(f.limit)); line.setAttribute("y2", y(f.limit));
    el.classList.toggle("bad", val > f.limit);
  };
  const say = (who, what) => { log.insertAdjacentHTML("beforeend", `<li><b>${who}</b><span>${what}</span></li>`); return log.lastElementChild; };
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const lock = on => chips.forEach(c => { c.disabled = on; });

  async function breakIt(chip) {
    const me = ++run;
    f = FAULTS[chip.dataset.k]; val = f.ok; data.fill(val); target = f.peak; log.innerHTML = "";
    chips.forEach(c => c.setAttribute("aria-pressed", c === chip));
    lock(true); draw();
    await wait(1800); say("Alarm", f.alarm);
    await wait(1400); say("Evidence", "Reading metrics and logs with read-only tools.");
    await wait(1700); say("Diagnosis", f.cause);
    await wait(1300);
    const item = say("Proposal", f.fix), approve = document.createElement("button");
    approve.className = "btn warm"; approve.textContent = "Approve the fix";
    item.lastElementChild.append(approve);
    lock(false);
    approve.onclick = async () => {
      if (me !== run) return;
      approve.remove(); lock(true);
      say("Verifying", "The fix is running. Waiting for the alarm to clear.");
      target = f.ok;
      await wait(3200); say("Resolved", "Back to normal. The postmortem is written.");
      lock(false); chips.forEach(c => c.setAttribute("aria-pressed", false));
    };
  }
  chips.forEach(c => { c.onclick = () => breakIt(c); });
  new IntersectionObserver(e => { visible = e.at(-1).isIntersecting; }).observe(el);
  setInterval(() => {
    if (!visible) return;
    val += (target - val) * .16;
    data.push(Math.max(0, val + (Math.random() - .5) * f.ok * .3)); data.shift(); draw();
  }, 120);
  say("Quiet", "All systems healthy. The agent is waiting for a page.");
  draw();
}

/* ASL: a 21-point hand that redraws at the frame rates measured in the repo */
function aslDemo(el) {
  const RUNS = [
    { label: "Laptop", fps: 28.6, note: "16 ms per frame to find the hand. Smooth." },
    { label: "Raspberry Pi, full model", fps: 7.7, note: "127 ms per frame to find the hand. You can see it stutter." },
    { label: "Raspberry Pi, lite model", fps: 11.2, note: "74 ms per frame to find the hand. Quick enough for fingerspelling." },
  ];
  el.innerHTML = `<p class="cap">The hand updates at the speed I measured on each device.</p>
    <div class="chips">${RUNS.map(r => `<button class="chip">${r.label}</button>`).join("")}</div>
    <div class="handbox"><svg class="hand" viewBox="0 0 300 330" role="img" aria-label="Animated hand made of 21 tracked points"></svg>
    <div class="fps" aria-live="polite"><b></b>frames per second<p></p></div></div>`;
  // each finger: knuckle position, resting angle (degrees from straight up), bone lengths
  const FINGERS = [[[112, 258], -48, [40, 34, 28]], [[112, 178], -14, [44, 30, 22]], [[146, 168], -2, [50, 34, 24]], [[178, 176], 9, [45, 31, 23]], [[206, 194], 22, [35, 24, 19]]];
  const svg = $(".hand", el), chips = $$(".chip", el);
  const draw = t => {
    const pts = [[154, 300]], bones = [];
    FINGERS.forEach(([base, angle, lengths], i) => {
      const curl = Math.max(0, Math.sin(t * 2.2 - i * .75)) * (i ? .62 : .3);
      let at = base, a = angle + Math.sin(t * 1.3) * 4, from = pts.push(base) - 1;
      if (!i) bones.push([0, from]);
      lengths.forEach((len, j) => {
        a += curl * 14 * (j + 1);
        const l = len * (1 - curl * .62), rad = a * Math.PI / 180;
        at = [at[0] + Math.sin(rad) * l, at[1] - Math.cos(rad) * l];
        const to = pts.push(at) - 1;
        bones.push([from, to]); from = to;
      });
    });
    bones.push([0, 5], [5, 9], [9, 13], [13, 17], [0, 17]);
    svg.innerHTML = bones.map(([a, b]) => `<line class="bone" x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}"/>`).join("") + pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7"/>`).join("");
  };
  let cur, last = 0, on = false;
  const pick = i => {
    cur = RUNS[i];
    $(".fps b", el).textContent = cur.fps; $(".fps p", el).textContent = cur.note;
    chips.forEach((c, j) => c.setAttribute("aria-pressed", i === j));
  };
  chips.forEach((c, i) => { c.onclick = () => pick(i); });
  const tick = now => {
    if (!on) return;
    const step = 1000 / cur.fps;
    if (now - last >= step) { last = Math.max(last + step, now - step); draw(now / 1000); }
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(e => {
    const was = on; on = e.at(-1).isIntersecting && !calm;
    if (on && !was) requestAnimationFrame(tick);
  }).observe(el);
  pick(0); draw(0);
}

/* ---------- Skills ---------- */
$("#skill-groups").innerHTML = SITE.skills.map(g => `<div class="floor"><h3>${esc(g.group)}</h3><div class="tools">${g.items.map(s => `
  <button class="tool" aria-pressed="false" data-uses="${esc(s.usedIn.join("|"))}">
    ${s.logo ? `<img src="assets/logos/${esc(s.logo)}.svg" alt="" loading="lazy">` : `<span class="mono" aria-hidden="true">${esc(s.mono || s.name.slice(0, 2))}</span>`}
    <span class="tool-name">${esc(s.name)}</span>
  </button>`).join("")}</div></div>`).join("");
const tools = $$(".tool"), usesOf = b => b.dataset.uses ? b.dataset.uses.split("|") : [];
function light(b) {
  const uses = usesOf(b), name = $(".tool-name", b).textContent;
  tools.forEach(x => {
    x.setAttribute("aria-pressed", x === b);
    x.classList.toggle("kin", x !== b && usesOf(x).some(u => uses.includes(u)));
  });
  const list = uses.length > 1 ? uses.slice(0, -1).join(", ") + " and " + uses.at(-1) : uses[0];
  $("#used").textContent = uses.length ? `I used ${name} in ${list}. The peach tiles are the other tools from that work.` : `${name} is part of my toolkit.`;
}
tools.forEach(b => { b.onclick = () => light(b); });
if (tools[0]) light(tools[0]);

/* ---------- Education and experience ---------- */
$("#edu").innerHTML = SITE.education.map(ed => `<article>
  <p class="meta">${esc(ed.dates)}</p><h3>${esc(ed.degree)}</h3><p class="school">${esc(ed.school)}</p>
  ${ed.gpa ? `<p class="gpa"><b>${esc(ed.gpa)}</b><span>GPA</span></p>` : ""}
  <h4>Coursework</h4><ul class="tags">${ed.coursework.map(c => `<li>${esc(c)}</li>`).join("")}</ul></article>`).join("");
$("#job-list").innerHTML = SITE.experience.map(j => `<li>
  <p class="meta"><span>${esc(j.dates)}</span>${j.kind ? `<span class="kind ${esc(j.kind)}">${esc(j.kind)}</span>` : ""}</p>
  <h3>${esc(j.role)}</h3><p class="place">${esc(j.place)}</p>
  <ul>${j.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("");

/* ---------- Scrolling: the clock, the runner and the sunrise ---------- */
const links = $$(".nav nav a"), sun = $("#sun"), runner = $("#runner"), contact = $("#contact");
let queued = false;
function onScroll() {
  queued = false;
  const n = Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight));
  const mins = 120 + Math.round(n * 290); // 2:00 AM at the top, 6:50 AM at the bottom
  root.style.setProperty("--n", n);
  $("#clock").textContent = `${mins / 60 | 0}:${String(mins % 60).padStart(2, "0")} AM`;
  if (!calm) {
    runner.classList.toggle("alt", (scrollY / 70 | 0) % 2 === 1);
    const up = Math.min(1, Math.max(0, 1 - contact.getBoundingClientRect().top / innerHeight));
    sun.style.transform = `translateY(${((1 - up) * 320).toFixed()}px)`;
  }
  let here = "";
  links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < innerHeight * .4) here = a.hash; });
  links.forEach(a => a.classList.toggle("here", a.hash === here));
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener("resize", () => {
  $$(".scene svg").forEach(s => s.setAttribute("viewBox", sceneView()));
  onScroll();
});
onScroll();

const lift = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); lift.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$(".lift").forEach(e => lift.observe(e));
