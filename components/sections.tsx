"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useMotionValueEvent, useScroll, useSpring,
  useTransform, useVelocity, type MotionValue,
} from "motion/react";
import { CONTACT, EASE, PROJECTS, SECTORS, SERVICES, STEPS, WHY } from "./data";
import { Arrow, FadeUp, Magnetic, RevealImage, SplitHeading, isFinePointer } from "./ui";

const useIsoLayout = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const wrap = (min: number, max: number, v: number) => { const r = max - min; return ((((v - min) % r) + r) % r) + min; };

/* =========================================================
   Marquee — speed & direction follow scroll velocity
   ========================================================= */
export function Marquee() {
  const items = ["Aluminium Roofing", "Standing Seam Systems", "Airport Roofing", "Industrial & Metal Roofing", "Rectification & Maintenance"];
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(vel, [-2500, 2500], [8, -8], { clamp: true });
  const x = useTransform(baseX, v => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);
  useAnimationFrame((_, delta) => {
    let m = dir.current * -1.3 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    m += m * Math.min(Math.abs(f), 6);
    baseX.set(baseX.get() + m);
  });
  const row = (g: number) => items.flatMap((t, i) => [<span key={`t${g}${i}`}>{t}</span>, <b key={`b${g}${i}`}>✦</b>]);
  return (
    <div className="marquee" aria-hidden="true">
      <motion.div className="marquee-track" style={{ x, skewX: skew }}>{row(0)}{row(1)}</motion.div>
    </div>
  );
}

/* =========================================================
   About — statement lights up word by word
   ========================================================= */
const STATEMENT = "Shree Radha Engineering specializes in aluminium roofing sheet installation and industrial roofing works. We undertake roofing projects for airports, industrial buildings, and large-scale infrastructure projects across India, focusing on quality workmanship, safety, and timely execution.";

function Word({ p, i, n, children }: { p: MotionValue<number>; i: number; n: number; children: string }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.16, 1]);
  return <motion.span className="sw" style={{ opacity }}>{children}</motion.span>;
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.78", "end 0.42"] });
  const words = STATEMENT.split(" ");
  return (
    <section className="about" id="about">
      <div className="sec-label mono"><span>(01)</span> About Us</div>
      <p className="statement" ref={ref} aria-label={STATEMENT}>
        {words.map((w, i) => <span key={i}><Word p={scrollYProgress} i={i} n={words.length}>{w}</Word>{" "}</span>)}
      </p>
      <div className="about-grid">
        <figure className="about-img">
          <RevealImage src="images/about.jpg" alt="Shree Radha Engineering installation team on site" ratio="5 / 4" />
          <figcaption className="mono">On site — installation team</figcaption>
        </figure>
        <div className="pillars">
          {[["Quality", "Workmanship detailed to stay weather-tight for decades."], ["Safety", "Disciplined at-height practices on every single site."], ["Timeliness", "Execution planned around your milestones and handover."]].map(([t, d], i) => (
            <FadeUp key={t} className="pillar" delay={i * 0.08}><span className="mono">— {t}</span><p>{d}</p></FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   Services — rows + floating cursor preview
   ========================================================= */
export function Services() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 150, damping: 20, mass: 0.6 });
  const y = useSpring(my, { stiffness: 150, damping: 20, mass: 0.6 });
  const rotate = useTransform(useVelocity(x), [-1500, 1500], [-12, 12], { clamp: true });
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(0);
  const [have, setHave] = useState<boolean[]>([]);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(isFinePointer());
    Promise.all(SERVICES.map(s => new Promise<boolean>(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = s.img; }))).then(setHave);
  }, []);

  return (
    <section className="services" id="services" onMouseMove={e => { mx.set(e.clientX); my.set(e.clientY); }}>
      <div className="sec-head">
        <div className="sec-label mono"><span>(02)</span> Our Services</div>
        <SplitHeading parts={[{ t: "Complete roofing expertise," }, { t: "from sheet to seam.", em: true }]} />
      </div>
      <ul className="svc-list" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        {SERVICES.map((s, i) => (
          <FadeUp as="li" key={s.title} className="svc" delay={i * 0.06} data-hover="View" onMouseEnter={() => setActive(i)}>
            <span className="svc-num mono">0{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="svc-arrow">↗</span>
          </FadeUp>
        ))}
      </ul>
      {fine && (
        <motion.div className="svc-preview" aria-hidden="true" style={{ x, y, rotate }}
          initial={{ scale: 0 }} animate={{ scale: hover ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <motion.div key={active} className={`svc-preview-inner ${have[active] ? "" : "ph"}`}
            style={have[active] ? { backgroundImage: `url('${SERVICES[active].img}')` } : undefined}
            initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 0.9, ease: EASE }}>
            {!have[active] && <span>0{active + 1}</span>}
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

/* =========================================================
   Sectors — sticky horizontal scroll on desktop
   ========================================================= */
function SectorCard({ s, p, i }: { s: (typeof SECTORS)[number]; p: MotionValue<number>; i: number }) {
  const bx = useTransform(p, [0, 1], ["8%", "-8%"]);
  return (
    <motion.article className="sector" style={{ ["--img" as string]: `url('${s.img}')` }}
      initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 1.3, ease: EASE, delay: 0.1 + i * 0.1 }} data-hover="">
      <motion.div className="sector-bg" style={{ x: bx }} />
      <div className="sector-copy"><span className="mono">{s.code}</span><h3>{s.title}</h3><p>{s.text}</p></div>
    </motion.article>
  );
}

export function Sectors() {
  const section = useRef<HTMLElement>(null), pin = useRef<HTMLDivElement>(null), track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [desktop, setDesktop] = useState(false);

  useIsoLayout(() => {
    const mq = matchMedia("(min-width: 901px)");
    const measure = () => {
      setDesktop(mq.matches);
      if (!track.current || !pin.current) return;
      const pad = parseFloat(getComputedStyle(pin.current).paddingLeft);
      setDist(Math.max(0, track.current.scrollWidth - innerWidth + 2 * pad));
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(track.current!);
    mq.addEventListener("change", measure); addEventListener("resize", measure);
    return () => { ro.disconnect(); mq.removeEventListener("change", measure); removeEventListener("resize", measure); };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, desktop ? -dist : 0]);

  return (
    <section className="sectors" id="sectors" ref={section} style={{ height: desktop ? `calc(100vh + ${dist}px)` : "auto" }}>
      <div className="sectors-pin" ref={pin}>
        <motion.div className="sectors-track" ref={track} style={{ x }}>
          <div className="sectors-intro">
            <div className="sec-label mono"><span>(03)</span> Sectors</div>
            <SplitHeading parts={[{ t: "Built for projects" }, { t: "where failure isn’t an option.", em: true }]} />
            <p className="mono hint hide-sm">Scroll →</p>
          </div>
          {SECTORS.map((s, i) => <SectorCard key={s.title} s={s} p={scrollYProgress} i={i} />)}
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   Process — scroll-drawn line, steps activate
   ========================================================= */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.65", "end 0.65"] });
  const [count, setCount] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", v => setCount(v <= 0 ? 0 : Math.min(STEPS.length, Math.floor(v * (STEPS.length - 1) + 1.0001))));
  return (
    <section className="process" id="process">
      <div className="process-sticky">
        <div className="sec-label mono"><span>(04)</span> How We Work</div>
        <SplitHeading parts={[{ t: "A disciplined process," }, { t: "start to handover.", em: true }]} />
      </div>
      <ol className="steps" ref={ref}>
        <span className="steps-line" aria-hidden="true"><motion.span style={{ scaleY: scrollYProgress }} /></span>
        {STEPS.map((s, i) => (
          <FadeUp as="li" key={s.title} className={i < count ? "is-active" : ""}>
            <span className="mono">Step 0{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p>
          </FadeUp>
        ))}
      </ol>
    </section>
  );
}

/* =========================================================
   Work — staggered gallery, missing photos removed
   ========================================================= */
export function Work() {
  const [ok, setOk] = useState<boolean[] | null>(null);
  useEffect(() => {
    Promise.all(PROJECTS.map(p => new Promise<boolean>(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = p.img; }))).then(setOk);
  }, []);
  const list = ok ? PROJECTS.map((p, i) => ({ ...p, i })).filter(p => ok[p.i]) : [];
  return (
    <section className="work" id="work">
      <div className="sec-head">
        <div className="sec-label mono"><span>(05)</span> Selected Work</div>
        <SplitHeading parts={[{ t: "Projects that" }, { t: "speak for us.", em: true }]} />
      </div>
      {list.length > 0 ? (
        <div className="work-grid">
          {list.map(p => (
            <figure className="proj" key={p.i} data-hover="View">
              <RevealImage src={p.img} alt={`${p.name}, ${p.place}`} parallax />
              <figcaption><b>{p.name}</b><span className="mono">{p.place}</span></figcaption>
            </figure>
          ))}
        </div>
      ) : ok && <p className="work-empty mono">Project photography — coming soon</p>}
    </section>
  );
}

/* =========================================================
   Why choose us
   ========================================================= */
export function Why() {
  return (
    <section className="why" id="why">
      <div className="sec-head">
        <div className="sec-label mono"><span>(06)</span> Why Choose Us?</div>
        <SplitHeading parts={[{ t: "The contractor you can" }, { t: "build your schedule around.", em: true }]} />
      </div>
      <ul className="why-list">
        {WHY.map((w, i) => (
          <FadeUp as="li" key={w.title} delay={i * 0.06}><span className="mono">0{i + 1}</span><h3>{w.title}</h3><p>{w.text}</p></FadeUp>
        ))}
      </ul>
    </section>
  );
}

/* =========================================================
   Contact — enquiry builds a WhatsApp message
   ========================================================= */
const CHIPS = ["Aluminium Roofing", "Industrial & Metal", "Standing Seam", "Airport", "Rectification"];

export function Contact() {
  const [f, setF] = useState({ name: "", phone: "", location: "", details: "" });
  const [svc, setSvc] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const msg = ["New enquiry — Shree Radha Engineering website", `Name: ${f.name}`, `Phone: ${f.phone}`,
    f.location && `Location: ${f.location}`, svc.length ? `Service: ${svc.join(", ")}` : "", f.details && `Details: ${f.details}`].filter(Boolean).join("\n");
  const href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
  const valid = f.name.trim() && f.phone.trim();
  const lineV = { hidden: { y: "115%" }, show: { y: "0%", transition: { duration: 1.4, ease: EASE } } };

  return (
    <section className="contact" id="contact">
      <div className="sec-label mono"><span>(07)</span> Let’s Work Together</div>
      <motion.h2 className="contact-title" initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ staggerChildren: 0.1 }}>
        <span className="line"><motion.span className="li" variants={lineV}>Looking for a reliable</motion.span></span>
        <span className="line"><motion.span className="li" variants={lineV}><em>roofing contractor?</em></motion.span></span>
      </motion.h2>
      <FadeUp><p className="contact-sub">Contact Shree Radha Engineering for your upcoming projects.</p></FadeUp>

      <div className="contact-grid">
        <div className="contact-links">
          <FadeUp><a href={CONTACT.phoneHref}><span className="mono">Phone</span><b>{CONTACT.phone}</b><i>↗</i></a></FadeUp>
          <FadeUp delay={0.08}><a href={`mailto:${CONTACT.email}`}><span className="mono">Email</span><b>{CONTACT.email}</b><i>↗</i></a></FadeUp>
          <FadeUp delay={0.16}><a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer"><span className="mono">WhatsApp</span><b>Chat with us</b><i>↗</i></a></FadeUp>
        </div>

        <FadeUp>
          <form className="form" onSubmit={e => e.preventDefault()} noValidate>
            <p className="mono form-title">Project enquiry</p>
            <div className="field"><input id="f-name" value={f.name} onChange={set("name")} placeholder=" " autoComplete="name" /><label htmlFor="f-name">Your name</label></div>
            <div className="field"><input id="f-phone" type="tel" value={f.phone} onChange={set("phone")} placeholder=" " autoComplete="tel" /><label htmlFor="f-phone">Phone</label></div>
            <div className="field"><input id="f-loc" value={f.location} onChange={set("location")} placeholder=" " /><label htmlFor="f-loc">Project location</label></div>
            <div className="chips" role="group" aria-label="Service required">
              {CHIPS.map(c => (
                <label key={c}><input type="checkbox" checked={svc.includes(c)} onChange={e => setSvc(e.target.checked ? [...svc, c] : svc.filter(x => x !== c))} /><span>{c}</span></label>
              ))}
            </div>
            <div className="field"><textarea id="f-msg" rows={3} value={f.details} onChange={set("details")} placeholder=" " /><label htmlFor="f-msg">Area, timeline, scope…</label></div>
            {err && <p className="form-error" role="alert">{err}</p>}
            <Magnetic strength={0.15}>
              <a className="btn-round btn-wide" href={href} target="_blank" rel="noopener noreferrer" aria-disabled={!valid}
                onClick={e => { if (!valid) { e.preventDefault(); setErr("Please add your name and phone number."); } else setErr(""); }}>
                <span>Send enquiry on WhatsApp</span><Arrow />
              </a>
            </Magnetic>
          </form>
        </FadeUp>
      </div>
    </section>
  );
}

/* =========================================================
   Footer — rising wordmark
   ========================================================= */
export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["70%", "0%"]);
  return (
    <footer className="footer" ref={ref}>
      <div className="footer-row mono">
        <span>Industrial &amp; Aluminium Roofing Solutions</span>
        <a href="#top">Back to top ↑</a>
        <span>© {new Date().getFullYear()} Shree Radha Engineering</span>
      </div>
      <div className="footer-word" aria-hidden="true"><motion.span style={{ y }}>SHREE RADHA</motion.span></div>
    </footer>
  );
}
