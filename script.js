/* =========================================================
   Shree Radha Engineering — interactions
   ========================================================= */

// ===== EDIT THIS: WhatsApp number with country code, no + or spaces =====
const WHATSAPP_NUMBER = "910000000000";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

$("#yr").textContent = new Date().getFullYear();
gsap.registerPlugin(ScrollTrigger);

/* ---------- Smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
}
const scrollTo = target => lenis ? lenis.scrollTo(target, { duration: 1.6 }) : $(target)?.scrollIntoView({ behavior: "smooth" });

/* ---------- Helpers ---------- */
const imgExists = src => new Promise(res => { const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = src; });

// split heading into masked words, keeping <em> styling
function splitWords(el) {
  const frag = document.createDocumentFragment();
  const wrap = (word, emNode) => {
    const w = document.createElement("span"); w.className = "w";
    const wi = document.createElement("span"); wi.className = "wi";
    if (emNode) { const e = document.createElement("em"); e.textContent = word; wi.appendChild(e); } else wi.textContent = word;
    w.appendChild(wi); frag.appendChild(w); frag.appendChild(document.createTextNode(" "));
  };
  [...el.childNodes].forEach(n => {
    const isEm = n.nodeType === 1 && n.tagName === "EM";
    n.textContent.split(/\s+/).filter(Boolean).forEach(word => wrap(word, isEm));
  });
  el.textContent = ""; el.appendChild(frag);
  return $$(".wi", el);
}

/* ---------- Hero photo (optional) ---------- */
imgExists("images/hero.jpg").then(ok => {
  if (!ok) return;
  const p = $("#heroPhoto");
  p.style.setProperty("--img", "url('images/hero.jpg')");
  p.classList.add("has-img"); $("#hero").classList.add("has-photo");
});

/* =========================================================
   Hero canvas — aluminium standing-seam roof that catches light
   ========================================================= */
const roof = (() => {
  const cv = $("#roof"), ctx = cv.getContext("2d");
  let w, h, dpr, running = true;
  const state = { grow: reduced ? 1 : 0, lightX: 0.62, targetX: 0.62, lightY: 0.4, targetY: 0.4, scroll: 0, t: 0 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    state.t += 0.004;
    if (!finePointer && !reduced) state.targetX = 0.5 + Math.sin(state.t) * 0.3;  // idle sweep on touch
    state.lightX += (state.targetX - state.lightX) * 0.06;
    state.lightY += (state.targetY - state.lightY) * 0.06;

    ctx.clearRect(0, 0, w, h);
    const vx = w * 0.64;                                  // vanishing point x
    const vy = -h * (0.55 - state.scroll * 0.35);          // vanishing point y (moves with scroll)
    const baseY = h * 1.02;
    const spacing = Math.max(w, 900) / 15;                 // seam spacing at bottom
    const n = 26;
    const lx = state.lightX * w;
    const g = state.grow;

    for (let i = -n; i < n; i++) {
      const xb0 = vx + i * spacing, xb1 = vx + (i + 1) * spacing;
      // top of panels (partial while growing)
      const k = 1 - g * 0.82;                              // 1 = nothing, 0.18 = near vanishing point
      const xt0 = vx + (xb0 - vx) * k, xt1 = vx + (xb1 - vx) * k;
      const yt = vy + (baseY - vy) * k;
      if (xb1 < -spacing * 3 || xb0 > w + spacing * 3) continue;

      // panel lighting: distance from light in screen space
      const mid = (xb0 + xb1) / 2;
      const d = (mid - lx) / (w * 0.32);
      const shine = Math.exp(-d * d);
      const base = 22 + shine * 70;
      const grad = ctx.createLinearGradient(0, yt, 0, baseY);
      grad.addColorStop(0, `rgba(${base * .55},${base * .6},${base * .66},0)`);
      grad.addColorStop(Math.max(0.01, state.lightY), `rgba(${base + 18},${base + 22},${base + 28},1)`);
      grad.addColorStop(1, `rgba(${base * .5},${base * .55},${base * .6},1)`);
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(xb0, baseY); ctx.lineTo(xt0, yt); ctx.lineTo(xt1, yt); ctx.lineTo(xb1, baseY); ctx.closePath(); ctx.fill();

      // fine ribs inside the panel
      ctx.strokeStyle = `rgba(255,255,255,${0.025 + shine * 0.05})`; ctx.lineWidth = 1;
      for (const f of [0.33, 0.66]) {
        ctx.beginPath(); ctx.moveTo(xb0 + (xb1 - xb0) * f, baseY); ctx.lineTo(xt0 + (xt1 - xt0) * f, yt); ctx.stroke();
      }
      // standing seam: shadow + highlight edge
      ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xb1 + 2, baseY); ctx.lineTo(xt1 + .5, yt); ctx.stroke();
      const hl = 0.18 + shine * 0.75;
      const cg = ctx.createLinearGradient(0, yt, 0, baseY);
      cg.addColorStop(0, "rgba(240,168,115,0)");
      cg.addColorStop(state.lightY, `rgba(${255},${220 + shine * 35},${200 + shine * 55},${hl})`);
      cg.addColorStop(1, `rgba(200,210,220,${hl * .35})`);
      ctx.strokeStyle = cg; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(xb1, baseY); ctx.lineTo(xt1, yt); ctx.stroke();
    }

    // warm specular bloom following the light
    const by = h * (0.25 + state.lightY * 0.6);
    const rg = ctx.createRadialGradient(lx, by, 0, lx, by, w * 0.45);
    rg.addColorStop(0, "rgba(240,168,115,.16)");
    rg.addColorStop(1, "rgba(240,168,115,0)");
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  }

  function loop() { if (running) draw(); requestAnimationFrame(loop); }
  resize(); addEventListener("resize", resize);
  if (reduced) { draw(); } else { loop(); }
  new IntersectionObserver(([e]) => { running = e.isIntersecting; }).observe(cv);

  if (finePointer) addEventListener("mousemove", e => {
    state.targetX = e.clientX / innerWidth;
    state.targetY = 0.25 + (e.clientY / innerHeight) * 0.5;
  });
  return state;
})();

/* =========================================================
   Loader + intro
   ========================================================= */
function intro() {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.to(roof, { grow: 1, duration: 2.6, ease: "power3.inOut" }, 0)
    .from(".hero-title .li", { yPercent: 115, duration: 1.5, stagger: 0.09 }, 0.35)
    .from("[data-intro]", { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.8)
    .from(".nav > *", { y: -30, opacity: 0, duration: 1.2, stagger: 0.06 }, 0.6);
  return tl;
}

function finishLoading() {
  document.body.classList.remove("is-loading");
  lenis?.start();
  ScrollTrigger.refresh();
}

if (reduced) {
  $("#loader").remove(); finishLoading();
} else {
  const counter = { v: 0 };
  const tl = gsap.timeline();
  tl.to(counter, { v: 100, duration: 1.9, ease: "power2.inOut", onUpdate: () => { $("#loaderNum").textContent = Math.round(counter.v); } })
    .to(".loader-inner", { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" })
    .to(".loader-seams i", { scaleY: 0, duration: 0.9, stagger: { each: 0.04, from: "center" }, ease: "expo.inOut" }, "<0.1")
    .to("#loader", { yPercent: -100, duration: 1.1, ease: "expo.inOut", onComplete: () => { $("#loader").remove(); finishLoading(); } }, "-=0.75")
    .add(intro(), "-=0.85");
}

/* =========================================================
   Scroll animations
   ========================================================= */
if (!reduced) {
  // hero parallax + roof tilt
  gsap.to(".hero-main", { yPercent: -18, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(roof, { scroll: 1, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-photo", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // headings: masked word reveal
  $$(".split").forEach(el => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 115, duration: 1.3, ease: "expo.out", stagger: 0.035, scrollTrigger: { trigger: el, start: "top 85%" } });
  });

  // contact title lines
  gsap.from(".contact-title .li", { yPercent: 115, duration: 1.4, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".contact-title", start: "top 80%" } });

  // statement: words light up while scrolling
  const st = $("#statement");
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="sw">${w}</span>`).join(" ");
  gsap.to($$(".sw", st), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: st, start: "top 78%", end: "bottom 42%", scrub: true } });

  // image reveals (clip + inner scale)
  $$(".reveal-img").forEach(fig => {
    const inner = $(".img-inner", fig);
    gsap.fromTo(inner, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: fig, start: "top 85%" } });
    const media = $("img", inner) || inner;
    gsap.fromTo(media, { scale: 1.35 }, { scale: 1, duration: 2, ease: "expo.out", scrollTrigger: { trigger: fig, start: "top 85%" } });
  });

  // generic fade-ups
  const fadeUp = (sel, trigger, opts = {}) => gsap.from(sel, { y: 50, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger, start: "top 85%" }, ...opts });
  fadeUp(".pillar", ".pillars");
  fadeUp(".svc", ".svc-list");
  fadeUp(".why-list li", ".why-list");
  fadeUp(".contact-links a", ".contact-links");
  fadeUp(".form", ".form");

  // process line + active steps
  gsap.to("#stepsFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#steps", start: "top 65%", end: "bottom 65%", scrub: true } });
  $$(".steps li").forEach(li => {
    ScrollTrigger.create({ trigger: li, start: "top 65%", onEnter: () => li.classList.add("is-active"), onLeaveBack: () => li.classList.remove("is-active") });
    gsap.from(li.children, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: li, start: "top 82%" } });
  });

  // footer wordmark rises
  gsap.from(".footer-word span", { yPercent: 70, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });

  // sectors: horizontal scroll on desktop
  const mm = gsap.matchMedia();
  mm.add("(min-width: 901px)", () => {
    const track = $("#sectorsTrack");
    const dist = () => track.scrollWidth - innerWidth + 2 * parseFloat(getComputedStyle($("#sectorsPin")).paddingLeft);
    const h = gsap.to(track, { x: () => -Math.max(0, dist()), ease: "none",
      scrollTrigger: { trigger: "#sectorsPin", pin: true, scrub: 1, start: "top top", end: () => "+=" + Math.max(innerHeight * 0.6, dist()), invalidateOnRefresh: true } });
    $$(".sector-bg").forEach(bg => gsap.fromTo(bg, { xPercent: 8 }, { xPercent: -8, ease: "none", scrollTrigger: { trigger: bg.parentElement, containerAnimation: h, start: "left right", end: "right left", scrub: true } }));
    gsap.from(".sector, .sectors-intro", { y: 80, opacity: 0, duration: 1.3, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: "#sectorsPin", start: "top 70%" } });
  });

  // project parallax
  $$(".proj img").forEach(img => gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.closest(".proj"), start: "top bottom", end: "bottom top", scrub: true } }));
}

/* ---------- Marquee (speed + direction follow scroll) ---------- */
(() => {
  const track = $("#marquee");
  if (reduced) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
  let dir = 1;
  lenis?.on("scroll", ({ velocity, direction }) => {
    if (direction) dir = direction;
    gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(velocity) * 0.35, 6)), duration: 0.3, overwrite: true });
    gsap.to(track, { skewX: gsap.utils.clamp(-8, 8, -velocity * 0.4), duration: 0.4, overwrite: "auto" });
  });
  setInterval(() => { if (lenis && Math.abs(lenis.velocity) < 0.1) gsap.to(loop, { timeScale: dir, duration: 1.2 }); }, 400);
})();

/* ---------- Services: floating image preview ---------- */
(async () => {
  if (!finePointer || reduced) return;
  const prev = $("#svcPreview"), inner = $("#svcPreviewInner");
  const xTo = gsap.quickTo(prev, "x", { duration: 0.7, ease: "power3" });
  const yTo = gsap.quickTo(prev, "y", { duration: 0.7, ease: "power3" });
  const rTo = gsap.quickTo(prev, "rotation", { duration: 0.9, ease: "power3" });
  let lastX = 0;
  const items = $$(".svc");
  const imgs = await Promise.all(items.map(li => imgExists(li.dataset.img)));
  addEventListener("mousemove", e => { xTo(e.clientX); yTo(e.clientY); rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX; });
  items.forEach((li, i) => li.addEventListener("mouseenter", () => {
    if (imgs[i]) { inner.className = "svc-preview-inner"; inner.style.backgroundImage = `url('${li.dataset.img}')`; inner.innerHTML = ""; }
    else { inner.className = "svc-preview-inner ph"; inner.style.backgroundImage = ""; inner.innerHTML = `<span>${String(i + 1).padStart(2, "0")}</span>`; }
    gsap.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 0.9, ease: "expo.out" });
  }));
  $("#svcList").addEventListener("mouseenter", () => gsap.to(prev, { scale: 1, duration: 0.6, ease: "expo.out" }));
  $("#svcList").addEventListener("mouseleave", () => gsap.to(prev, { scale: 0, duration: 0.5, ease: "expo.out" }));
})();

/* ---------- Work: drop missing photos ---------- */
(() => {
  const grid = $("#workGrid");
  const check = () => { $("#workEmpty").hidden = grid.children.length > 0; ScrollTrigger.refresh(); };
  $$("img", grid).forEach(img => {
    const drop = () => { img.closest(".proj").remove(); check(); };
    if (img.complete && img.naturalWidth === 0) drop(); else img.addEventListener("error", drop);
  });
})();

/* ---------- Nav: hide on scroll down, solid after hero top ---------- */
(() => {
  const nav = $("#nav");
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle("is-solid", y > 60);
    $(".wa").classList.toggle("is-off", y < innerHeight * 0.6);
    nav.classList.toggle("is-hidden", y > innerHeight * 0.8 && y > lastY && !$("#menu").classList.contains("is-open"));
    lastY = y;
  };
  lenis ? lenis.on("scroll", ({ scroll }) => onScroll(scroll)) : addEventListener("scroll", () => onScroll(scrollY), { passive: true });
})();

/* ---------- Menu + anchors ---------- */
(() => {
  const burger = $("#burger"), menu = $("#menu");
  const set = open => {
    menu.classList.toggle("is-open", open); burger.setAttribute("aria-expanded", open); menu.setAttribute("aria-hidden", !open);
    open ? lenis?.stop() : lenis?.start();
  };
  burger.addEventListener("click", () => set(!menu.classList.contains("is-open")));
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href");
    if (id.length < 2 || !$(id)) return;
    e.preventDefault(); set(false); scrollTo(id);
  }));
})();

/* ---------- Custom cursor ---------- */
(() => {
  if (!finePointer) return;
  const c = $("#cursor"), label = $("#cursorLabel");
  const xTo = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3" });
  const yTo = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3" });
  addEventListener("mousemove", e => { xTo(e.clientX); yTo(e.clientY); });
  document.addEventListener("mouseover", e => {
    const t = e.target.closest("[data-hover], a, button, label");
    const text = t?.dataset?.hover;
    c.classList.toggle("is-hover", !!t && !text);
    c.classList.toggle("is-label", !!text);
    label.textContent = text || "";
  });
  document.addEventListener("mouseleave", () => gsap.to(c, { opacity: 0 }));
  document.addEventListener("mouseenter", () => gsap.to(c, { opacity: 1 }));
})();

/* ---------- Magnetic buttons ---------- */
if (finePointer && !reduced) $$(".magnetic").forEach(el => {
  const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.4);
  });
  el.addEventListener("mouseleave", () => { gsap.to(el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, .4)" }); });
});

/* ---------- Enquiry form → WhatsApp ---------- */
$("#enquiry").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const services = f.getAll("service").join(", ");
  const msg = [
    "New enquiry — Shree Radha Engineering website",
    `Name: ${f.get("name")}`,
    `Phone: ${f.get("phone")}`,
    f.get("location") && `Location: ${f.get("location")}`,
    services && `Service: ${services}`,
    f.get("details") && `Details: ${f.get("details")}`,
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});
