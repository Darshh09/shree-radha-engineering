"use client";
import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import { Cursor, Loader, Nav, WhatsAppFloat } from "./chrome";
import Hero from "./Hero";
import { About, Contact, Footer, Marquee, Process, Sectors, Services, Why, Work } from "./sections";
import { ReadyContext } from "./ui";

function ScrollLock({ locked }: { locked: boolean }) {
  const lenis = useLenis();
  useEffect(() => {
    document.body.classList.toggle("is-loading", locked);
    if (locked) { lenis?.stop(); scrollTo(0, 0); } else lenis?.start();
  }, [locked, lenis]);
  return null;
}

export default function Site() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: true }}>
      <MotionConfig reducedMotion="user">
        <ReadyContext.Provider value={ready}>
          <ScrollLock locked={!ready} />
          <Loader onDone={done} />
          <Cursor />
          <Nav ready={ready} />
          <main id="top">
            <Hero />
            <Marquee />
            <About />
            <Services />
            <Sectors />
            <Process />
            <Work />
            <Why />
            <Contact />
          </main>
          <Footer />
          <WhatsAppFloat />
        </ReadyContext.Provider>
      </MotionConfig>
    </ReactLenis>
  );
}
