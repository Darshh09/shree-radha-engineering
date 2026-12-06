"use client";
import { useEffect, useRef } from "react";
import { animate, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE } from "./data";
import { Arrow, Magnetic, isFinePointer, useImageExists, useReady } from "./ui";

/* Canvas: an aluminium standing-seam roof receding to a vanishing point.
   The light follows the cursor (or sweeps on touch); seams "grow" in on intro. */
function useRoofCanvas(ref: React.RefObject<HTMLCanvasElement | null>, ready: boolean, scroll: number) {
  const st = useRef({ grow: 0, lightX: 0.62, targetX: 0.62, lightY: 0.4, targetY: 0.4, scroll: 0, t: 0 });
  const reduce = useReducedMotion();
  st.current.scroll = scroll;

  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const s = st.current;
    const fine = isFinePointer();
    let w = 0, h = 0, raf = 0, visible = true;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      s.t += 0.004;
      if (!fine && !reduce) s.targetX = 0.5 + Math.sin(s.t) * 0.3;
      s.lightX += (s.targetX - s.lightX) * 0.06;
      s.lightY += (s.targetY - s.lightY) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const vx = w * 0.64, vy = -h * (0.55 - s.scroll * 0.35), baseY = h * 1.02;
      const spacing = Math.max(w, 900) / 15, lx = s.lightX * w, k = 1 - s.grow * 0.82;
      const yt = vy + (baseY - vy) * k;

      for (let i = -26; i < 26; i++) {
        const xb0 = vx + i * spacing, xb1 = xb0 + spacing;
        if (xb1 < -spacing * 3 || xb0 > w + spacing * 3) continue;
        const xt0 = vx + (xb0 - vx) * k, xt1 = vx + (xb1 - vx) * k;
        const d = ((xb0 + xb1) / 2 - lx) / (w * 0.32), shine = Math.exp(-d * d), b = 22 + shine * 70;
        const g = ctx.createLinearGradient(0, yt, 0, baseY);
        g.addColorStop(0, `rgba(${b * .55},${b * .6},${b * .66},0)`);
        g.addColorStop(Math.max(0.01, s.lightY), `rgba(${b + 18},${b + 22},${b + 28},1)`);
        g.addColorStop(1, `rgba(${b * .5},${b * .55},${b * .6},1)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(xb0, baseY); ctx.lineTo(xt0, yt); ctx.lineTo(xt1, yt); ctx.lineTo(xb1, baseY); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = `rgba(255,255,255,${0.025 + shine * 0.05})`; ctx.lineWidth = 1;
        for (const f of [0.33, 0.66]) { ctx.beginPath(); ctx.moveTo(xb0 + spacing * f, baseY); ctx.lineTo(xt0 + (xt1 - xt0) * f, yt); ctx.stroke(); }
        ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(xb1 + 2, baseY); ctx.lineTo(xt1 + .5, yt); ctx.stroke();
        const hl = 0.18 + shine * 0.75;
        const cg = ctx.createLinearGradient(0, yt, 0, baseY);
        cg.addColorStop(0, "rgba(240,168,115,0)");
        cg.addColorStop(s.lightY, `rgba(255,${220 + shine * 35},${200 + shine * 55},${hl})`);
        cg.addColorStop(1, `rgba(200,210,220,${hl * .35})`);
        ctx.strokeStyle = cg; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(xb1, baseY); ctx.lineTo(xt1, yt); ctx.stroke();
      }
      const by = h * (0.25 + s.lightY * 0.6);
      const rg = ctx.createRadialGradient(lx, by, 0, lx, by, w * 0.45);
      rg.addColorStop(0, "rgba(240,168,115,.16)"); rg.addColorStop(1, "rgba(240,168,115,0)");
      ctx.globalCompositeOperation = "screen"; ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = () => { if (visible) draw(); raf = requestAnimationFrame(loop); };
    const move = (e: MouseEvent) => { s.targetX = e.clientX / innerWidth; s.targetY = 0.25 + (e.clientY / innerHeight) * 0.5; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });

    resize(); addEventListener("resize", resize); io.observe(cv);
    if (fine) addEventListener("mousemove", move);
    if (reduce) { s.grow = 1; draw(); } else loop();
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); removeEventListener("mousemove", move); };
  }, [ref, reduce]);

  useEffect(() => {
    if (!ready || reduce) return;
    const c = animate(0, 1, { duration: 2.6, ease: [0.65, 0, 0.35, 1], onUpdate: v => { st.current.grow = v; } });
    return () => c.stop();
  }, [ready, reduce]);

  return st;
}

export default function Hero() {
  const ready = useReady();
  const lenis = useLenis();
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const st = useRoofCanvas(canvas, ready, 0);
  useMotionValueEvent(scrollYProgress, "change", v => { st.current.scroll = v; });
  const mainY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const mainO = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const hasPhoto = useImageExists("images/hero.jpg");

  const line = (d: number) => ({ initial: { y: "115%" }, animate: ready ? { y: "0%" } : {}, transition: { duration: 1.5, ease: EASE, delay: 0.35 + d } });
  const fade = (d: number) => ({ initial: { opacity: 0, y: 24 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.2, ease: EASE, delay: 0.8 + d } });

  return (
    <section className={`hero ${hasPhoto ? "has-photo" : ""}`} id="hero" ref={section}>
      {hasPhoto && <motion.div className="hero-photo has-img" aria-hidden="true" style={{ y: photoY, ["--img" as string]: "url('images/hero.jpg')" }} />}
      <canvas className="hero-canvas" ref={canvas} aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-top mono">
        <motion.span {...fade(0)}>Aluminium · Standing Seam · Industrial</motion.span>
        <motion.span {...fade(0.08)} className="hide-sm">Pan-India Roofing Contractor</motion.span>
      </div>

      <motion.div className="hero-main" style={{ y: mainY, opacity: mainO }}>
        <h1 className="hero-title" aria-label="Roofs engineered for India's landmark infrastructure">
          <span className="line"><motion.span className="li" {...line(0)}>Roofs engineered</motion.span></span>
          <span className="line"><motion.span className="li" {...line(0.09)}>for <em>India’s landmark</em></motion.span></span>
          <span className="line"><motion.span className="li" {...line(0.18)}>infrastructure.</motion.span></span>
        </h1>
        <div className="hero-foot">
          <motion.p {...fade(0.16)}>Shree Radha Engineering — Industrial &amp; Aluminium Roofing Solutions for airports, industrial buildings and large-scale projects across India.</motion.p>
          <motion.div {...fade(0.24)}>
            <Magnetic>
              <a href="#contact" className="btn-round" onClick={e => { e.preventDefault(); const el = document.getElementById("contact"); if (el) lenis ? lenis.scrollTo(el, { duration: 1.8 }) : el.scrollIntoView({ behavior: "smooth" }); }}>
                <span>Discuss your project</span><Arrow />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <motion.div className="hero-scroll mono" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ duration: 1.2, delay: 1.1 }}><span className="scroll-line" />Scroll</motion.div>
    </section>
  );
}
