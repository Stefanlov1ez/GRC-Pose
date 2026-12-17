// Section reveals and navigation adapted from ZGCA HMI Lab’s 4LC page.
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v; else if (k === "text") n.textContent = v; else n.setAttribute(k, v);
  }
  for (const k of kids) if (k) n.append(k);
  return n;
};
// Motion (crossfades, reveals, auto-advance) is left out when the system asks for less of it.
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!RM) {
  const rise = new IntersectionObserver((es) => {
    // Shown once in view, or once scrolled past (a fast scroll or a jump can skip the moment it enters).
    for (const e of es) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("in"); rise.unobserve(e.target); }
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("main section").forEach((s) => { s.classList.add("rise"); rise.observe(s); });

  const hero = document.querySelector(".hero");
  let queued = false;
  const drift = () => { queued = false; hero.style.setProperty("--p", Math.min(1, Math.max(0, scrollY / (innerHeight * 0.7))).toFixed(3)); };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(drift); } }, { passive: true });
  drift();
}

// Side rail: the parts are the nodes (large titles, grey until reached); their sections are
// listed underneath in small type. The line fills down to the current part.
(() => {
  const rail = document.querySelector(".rail");
  if (!rail) return;
  const fill = el("span", { class: "fill" });
  // Hidden sections (unfinished parts switched off in index.html) are left out of the rail.
  const parts = [...document.querySelectorAll("main > .part, main > section[data-nav]:not([hidden])")].map(node => {
    const secs = node.matches("section") ? [] : [...node.querySelectorAll(":scope > section[data-nav]:not([hidden])")];
    const first = secs[0] || node;
    const head = el("a", { class: "part-name", href: `#${first.id}` }, node.dataset.part || node.dataset.nav);
    const subs = secs.map(sec => ({ sec, a: el("a", { href: `#${sec.id}` }, sec.dataset.nav) }));
    const li = el("li", {}, head, ...(subs.length ? [el("div", { class: "subs" }, el("ul", {}, ...subs.map(x => el("li", {}, x.a))))] : []));
    return { node, head, subs, li };
  });
  const ol = el("ol", {}, fill, ...parts.map(p => p.li));
  // Back to the top of the page, sitting on the line's axis above the first part.
  const up = el("a", { class: "top", href: "#", "aria-label": "Back to top", title: "Back to top" });
  up.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 5h12M12 19V9m-5 5 5-5 5 5"/></svg>';
  up.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0 }); history.replaceState(null, "", location.pathname + location.search); });
  rail.append(up, ol);
  const mid = a => a.getBoundingClientRect().top + a.offsetHeight / 2 - ol.getBoundingClientRect().top;

  let ticking = false;
  const update = () => {
    ticking = false;
    const line = innerHeight * 0.4, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    let cur = -1;
    parts.forEach((p, i) => { if (p.node.getBoundingClientRect().top <= line) cur = i; });
    if (end) cur = parts.length - 1;
    if (cur !== last) { last = cur; follow(); }
    rail.classList.toggle("shown", cur >= 0);
    parts.forEach((p, i) => {
      p.li.classList.toggle("on", i === cur); p.li.classList.toggle("done", i < cur);
      let sub = -1;
      if (i === cur) p.subs.forEach((x, j) => { if (x.sec.getBoundingClientRect().top <= line) sub = j; });
      if (i === cur && end) sub = p.subs.length - 1;
      p.subs.forEach((x, j) => x.a.classList.toggle("on", j === Math.max(sub, 0) && i === cur));
    });
    place();
  };
  // Keep the line on the nodes while a part opens or closes.
  let last = -2, until = 0;
  const place = () => {
    const top = mid(parts[0].head);
    ol.style.setProperty("--top", `${top}px`);
    ol.style.setProperty("--span", `${mid(parts.at(-1).head) - top}px`);
    ol.style.setProperty("--fill", `${last >= 0 ? mid(parts[last].head) - top : 0}px`);
  };
  const follow = () => {
    const run = !until; until = performance.now() + 600;
    if (run) requestAnimationFrame(function step(t) { place(); if (t < until) requestAnimationFrame(step); else until = 0; });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();
})();

const qs = selector => document.querySelector(selector);
const wipe = qs('.wipe');
const source = qs('.wipe video');
const canvas = qs('.wipe canvas');
const ctx = canvas.getContext('2d');
const baseline = qs('#baseline');
const split = qs('#split');
const scrub = qs('#scrub');
const play = qs('#play');
let cols = 4;

// Each method uses a different tile of one encoded frame. Crop out the source captions.
function draw() {
  if (source.readyState < 2) return;
  const hot = source.videoHeight === 1024;
  const w = hot ? 506 : 640, h = hot ? 387 : 381;
  if (canvas.width !== w) {canvas.width = w; canvas.height = h;}
  function tile(index) {
    const x = (index % cols) * 640 + (hot ? 67 : 0);
    const y = Math.floor(index / cols) * source.videoHeight / 2 + (hot ? 86 : 96);
    ctx.drawImage(source, x, y, w, h, 0, 0, w, h);
  }
  tile(1);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, w * split.value / 100, h);
  ctx.clip();
  tile(Number(baseline.value));
  ctx.restore();
  scrub.value = source.currentTime / source.duration * 1000;
}
let frameRequest;
function tick() {
  draw();
  if (!source.paused) {
    frameRequest = source.requestVideoFrameCallback ? source.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
  }
}
function stopDrawing() {
  if (frameRequest === undefined) return;
  if (source.cancelVideoFrameCallback) source.cancelVideoFrameCallback(frameRequest);
  else cancelAnimationFrame(frameRequest);
}
source.onloadeddata = source.onseeked = draw;
source.onplaying = () => { play.textContent = 'Pause'; stopDrawing(); tick(); };
source.onpause = () => { play.textContent = 'Play'; stopDrawing(); };
play.onclick = () => source.paused ? source.play() : source.pause();
baseline.onchange = () => {
  qs('#left-label').textContent = baseline.selectedOptions[0].text;
  draw();
};
split.oninput = () => { wipe.style.setProperty('--split', split.value + '%'); draw(); };
scrub.oninput = () => {
  if (Number.isFinite(source.duration)) source.currentTime = source.duration * scrub.value / 1000;
};
document.querySelectorAll('.picker button').forEach(button => {
  button.onclick = () => {
    const video = button.closest('section').querySelector('video');
    for (const other of button.parentNode.children) other.setAttribute('aria-pressed', String(other === button));
    video.src = 'assets/videos/' + button.dataset.video + '.mp4';
    if (video === source) {
      cols = Number(button.dataset.cols);
      qs('#original').href = source.src;
      for (const item of baseline.options) item.disabled = Number(item.value) >= cols * 2;
      if (baseline.selectedOptions[0].disabled) baseline.value = '2';
      baseline.onchange();
    } else {
      video.poster = 'assets/posters/' + button.dataset.poster + '.webp';
      video.setAttribute('aria-label',button.textContent);
    }
    video.play().catch(() => {});
  };
});
const visible = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const video = entry.target === wipe ? source : entry.target;
    if (entry.intersectionRatio < .2) video.pause();
    else if (!RM && video.muted) video.play().catch(() => {});
    else if (video === source && video.readyState === 0) video.load();
  }
}, {threshold: [.2]});
document.querySelectorAll('section > video, .wipe').forEach(node => visible.observe(node));
qs('#load-inspector').onclick = () => {
  qs('.viewer').replaceChildren(el('iframe', {title:'Interactive GRC-Pose 3D inspector',src:'interactive-3d/web/index.html',allowfullscreen:''}));
};
qs('.copy').onclick = async function () {
  const code = qs('pre code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    this.textContent = 'Copied';
  } catch {
    getSelection().selectAllChildren(code);
    this.textContent = 'Selected';
  }
  setTimeout(() => { this.textContent = 'Copy'; }, 1800);
};
