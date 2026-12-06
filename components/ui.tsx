"use client";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useScroll, useTransform, type MotionValue } from "motion/react";
import { EASE } from "./data";

/* ---------- app-wide "intro finished" flag ---------- */
export const ReadyContext = createContext(false);
export const useReady = () => useContext(ReadyContext);

/* ---------- does an image exist? ---------- */
export function useImageExists(src: string) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setOk(true);
    i.onerror = () => setOk(false);
    i.src = src;
  }, [src]);
  return ok;
}

export const isFinePointer = () => typeof window !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- masked word-by-word heading reveal ---------- */
type Seg = { t: string; em?: boolean };
export function SplitHeading({ parts, className = "", as = "h2" }: { parts: Seg[]; className?: string; as?: "h2" | "h3" }) {
  const Tag = motion[as];
  const words = parts.flatMap(p => p.t.split(/\s+/).filter(Boolean).map(w => ({ w, em: p.em })));
  return (
    <Tag className={className} aria-label={parts.map(p => p.t).join(" ")}
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ staggerChildren: 0.035 }}>
      {words.map((x, i) => (
        <span className="w" key={i} aria-hidden="true">
          <motion.span className="wi" variants={{ hidden: { y: "115%" }, show: { y: "0%", transition: { duration: 1.3, ease: EASE } } }}>
            {x.em ? <em>{x.w}</em> : x.w}
          </motion.span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/* ---------- fade-up on enter ---------- */
type FadeProps = { children: ReactNode; delay?: number; className?: string; as?: "div" | "li"; onMouseEnter?: () => void; "data-hover"?: string };
export function FadeUp({ children, delay = 0, className, as = "div", ...rest }: FadeProps) {
  const Tag = motion[as];
  return (
    <Tag className={className} {...rest} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 1.2, ease: EASE, delay }}>
      {children}
    </Tag>
  );
}

/* ---------- clip-path image reveal with optional parallax ---------- */
export function RevealImage({ src, alt, ratio, parallax = false, onMissing }: { src: string; alt: string; ratio?: string; parallax?: boolean; onMissing?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-6%", "6%"] : ["0%", "0%"]);
  return (
    <motion.div ref={ref} className="img-inner" style={{ aspectRatio: ratio }}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }} whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 1.6, ease: [0.87, 0, 0.13, 1] }}>
      <motion.img src={src} alt={alt} decoding="async" onError={onMissing}
        style={{ y, height: parallax ? "112%" : "100%", marginTop: parallax ? "-6%" : 0 }}
        initial={{ scale: 1.35 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: EASE }} />
    </motion.div>
  );
}

/* ---------- magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.6 });
  return (
    <motion.span style={{ x: sx, y: sy, display: "inline-flex" }}
      onMouseMove={e => {
        if (!isFinePointer()) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength * 1.3);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.span>
  );
}

export const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
);

export type MV = MotionValue<number>;
