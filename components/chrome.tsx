"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { CONTACT, EASE } from "./data";
import { Magnetic, isFinePointer } from "./ui";

/* =========================================================
   Loader: counter, seam wipe, curtain up
   ========================================================= */
export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [show, setShow] = useState(true);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { setShow(false); onDone(); return; }
    const c = animate(0, 100, { duration: 1.9, ease: [0.45, 0, 0.55, 1], onUpdate: v => setN(Math.round(v)) });
    c.then(() => setShow(false));
    return () => c.stop();
  }, [reduce, onDone]);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="loader" aria-hidden="true" key="loader"
          exit={{ y: "-100%", transition: { duration: 1.1, ease: [0.87, 0, 0.13, 1], delay: 0.45 } }}>
          <div className="loader-seams">
            {Array.from({ length: 12 }, (_, i) => (
              <motion.i key={i} exit={{ scaleY: 0, transition: { duration: 0.9, ease: [0.87, 0, 0.13, 1], delay: Math.abs(i - 5.5) * 0.04 } }} />
            ))}
          </div>
          <motion.div className="loader-inner" exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}>
            <span className="loader-name">Shree Radha Engineering</span>
            <span className="loader-count">{n}%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* =========================================================
   Custom cursor (desktop only)
   ========================================================= */
export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [mode, setMode] = useState<"" | "hover" | "label">("");
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!isFinePointer()) return;
    setOn(true);
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-hover], a, button, label");
      const text = t?.dataset.hover || "";
      setMode(t ? (text ? "label" : "hover") : ""); setLabel(text);
    };
    addEventListener("mousemove", move); document.addEventListener("mouseover", over);
    return () => { removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); };
  }, [x, y]);

  if (!on) return null;
  return (
    <motion.div className={`cursor ${mode === "hover" ? "is-hover" : ""} ${mode === "label" ? "is-label" : ""}`} style={{ x: sx, y: sy }} aria-hidden="true">
      <span className="cursor-label">{label}</span>
    </motion.div>
  );
}

/* =========================================================
   Nav + full-screen menu
   ========================================================= */
const LINKS = [["about", "About"], ["services", "Services"], ["sectors", "Sectors"], ["work", "Work"], ["contact", "Contact"]] as const;

export function Nav({ ready }: { ready: boolean }) {
  const { scrollY } = useScroll();
  const lenis = useLenis();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", v => {
    setSolid(v > 60);
    setHidden(v > innerHeight * 0.8 && v > last.current && !open);
    last.current = v;
  });
  useEffect(() => { open ? lenis?.stop() : lenis?.start(); }, [open, lenis]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault(); setOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    lenis ? lenis.scrollTo(el, { duration: 1.6 }) : el.scrollIntoView({ behavior: "smooth" });
  };

  const item = (d: number) => ({ initial: { y: -30, opacity: 0 }, animate: ready ? { y: 0, opacity: 1 } : {}, transition: { duration: 1.2, ease: EASE, delay: 0.6 + d } });

  return (
    <>
      <header className={`nav ${solid ? "is-solid" : ""} ${hidden ? "is-hidden" : ""}`}>
        <motion.a href="#top" onClick={go("top")} className="logo" aria-label="Shree Radha Engineering — home" {...item(0)}>
          <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M4 24 22 8l18 16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" /><path d="M11 23v14M16.5 18.5v18.5M22 14v23M27.5 18.5v18.5M33 23v14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
          <span>Shree Radha<em>Engineering</em></span>
        </motion.a>
        <motion.nav className="nav-links" {...item(0.06)}>
          {LINKS.slice(0, 4).map(([id, t]) => <a key={id} href={`#${id}`} onClick={go(id)}>{t}</a>)}
        </motion.nav>
        <motion.div {...item(0.12)} className="nav-cta-wrap">
          <Magnetic><a href="#contact" onClick={go("contact")} className="nav-cta"><span>Start a project</span></a></Magnetic>
        </motion.div>
        <motion.button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)} {...item(0.12)}><i /><i /></motion.button>
      </header>

      <div className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav>
          {LINKS.map(([id, t], i) => <a key={id} href={`#${id}`} onClick={go(id)} tabIndex={open ? 0 : -1}><small>0{i + 1}</small><span>{t}</span></a>)}
        </nav>
        <p className="menu-foot mono">Industrial &amp; Aluminium Roofing · Pan-India</p>
      </div>
    </>
  );
}

/* =========================================================
   Floating WhatsApp (appears after the hero)
   ========================================================= */
export function WhatsAppFloat() {
  const { scrollY } = useScroll();
  const [on, setOn] = useState(false);
  useMotionValueEvent(scrollY, "change", v => setOn(v > innerHeight * 0.6));
  return (
    <a className={`wa ${on ? "" : "is-off"}`} href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.2-.5-.2-.7.1l-1 1.3c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 5 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5.3-.8.3-1.4.2-1.5l-.9-.4Z" /></svg>
    </a>
  );
}
