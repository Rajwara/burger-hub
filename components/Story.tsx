"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LaterImage, { signalLoadRest } from "./LaterImage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Ember = { left: string; dx: string; dur: string; delay: string; size: string };

const FLOATERS = [
  { cls: "f1", src: "/images/10-onion-ring.webp" },
  { cls: "f2", src: "/images/11-tomato-slice.webp" },
  { cls: "f3", src: "/images/11-tomato-slice.webp" },
  { cls: "f4", src: "/images/10-onion-ring.webp" },
  { cls: "f5", src: "/images/13-basil-leaf.webp" },
  { cls: "f6", src: "/images/12-mushroom-slice.webp" },
  { cls: "f7", src: "/images/13-basil-leaf.webp" },
];

const LAYERS = [
  { cls: "l-plate", src: "/images/09-black-plate.webp" },
  { cls: "l-bunb", src: "/images/01-bun-bottom.webp" },
  { cls: "l-patty", src: "/images/02-grilled-patty.webp" },
  { cls: "l-cheese", src: "/images/03-cheese-slice.webp" },
  { cls: "l-sauce", src: "/images/04-sauce-drip.webp" },
  { cls: "l-tomato", src: "/images/06-tomato-layer.webp" },
  { cls: "l-lettuce", src: "/images/05-lettuce-layer.webp" },
  { cls: "l-buntop", src: "/images/07-bun-top-sesame.webp" },
];

export default function Story() {
  const root = useRef<HTMLDivElement>(null);
  const [embers, setEmbers] = useState<Ember[]>([]);

  // Random embers are generated on the client only, to keep hydration stable.
  useEffect(() => {
    setEmbers(
      Array.from({ length: 46 }, () => {
        const s = 2 + Math.random() * 4;
        return {
          left: Math.random() * 100 + "%",
          dx: Math.random() * 160 - 80 + "px",
          dur: 3 + Math.random() * 4 + "s",
          delay: -Math.random() * 6 + "s",
          size: s + "px",
        };
      })
    );
  }, []);

  // Load the opening bun first; every other image waits until both halves have
  // loaded, or the visitor scrolls, or 4 s pass, whichever happens first.
  useEffect(() => {
    let fired = false;
    const go = () => {
      if (!fired) {
        fired = true;
        signalLoadRest();
      }
    };
    const pending = Array.from(
      root.current!.querySelectorAll<HTMLImageElement>(".l-bunb img, .l-buntop img")
    ).filter((img) => !img.complete);
    if (pending.length === 0) return go();
    let left = pending.length;
    const done = () => --left === 0 && go();
    pending.forEach((img) => {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    });
    window.addEventListener("scroll", go, { once: true, passive: true });
    const timer = setTimeout(go, 4000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", go);
      pending.forEach((img) => {
        img.removeEventListener("load", done);
        img.removeEventListener("error", done);
      });
    };
  }, []);

  useGSAP(
    () => {
      const nav = document.getElementById("nav");
      const progress = document.querySelector<HTMLElement>(".progress");
      const finalUI = root.current!.querySelector("#finalUI")!;
      const U = () =>
        innerWidth < 860 ? innerWidth * 0.016 : Math.min(innerWidth * 0.01, innerHeight * 0.016);
      const mobile = innerWidth < 860;

      /* initial state = hero: closed bun on the right, nothing else */
      gsap.set(".l-plate", { y: "60vh", opacity: 0 });
      gsap.set([".l-patty", ".l-cheese", ".l-tomato", ".l-lettuce"], { y: "-80vh", opacity: 0 });
      gsap.set(".l-sauce", { scaleY: 0, opacity: 1 });
      gsap.set(".layer", { xPercent: -50 });
      gsap.set(".l-buntop", { y: () => U() * 11 }); // sits directly on bottom bun (closed)
      gsap.set("#burger", { x: mobile ? 0 : "22vw", scale: mobile ? 0.9 : 1.15, rotate: -6 });
      gsap.set(".floater", { scale: 0.3 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "#story",
          start: "top top",
          end: "+=700%",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (progress) progress.style.width = p * 100 + "%";
            nav?.classList.toggle("dark", (p > 0.09 && p < 0.28) || (p > 0.45 && p < 0.8));
            finalUI.classList.toggle("on", p > 0.9);
          },
        },
      });

      /* 01 → bun slides to center, hero copy leaves, top bun lifts away */
      tl.to("#heroCopy", { x: "-30vw", opacity: 0, duration: 1 }, 0)
        .to("#burger", { x: 0, scale: 1, rotate: 0, duration: 1.2 }, 0)
        .to(".l-buntop", { y: "-100vh", rotate: -12, duration: 1 }, 0.9)
        /* 02 grill scene */
        .to(".bg-grill", { opacity: 1, duration: 0.8 }, 0.9)
        .to("#embers", { opacity: 1, duration: 0.6 }, 1.1)
        .to(".l-patty", { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, 1.4)
        .to("#smoke", { opacity: 1, y: -60, scale: 1.4, duration: 1.2 }, 1.9)
        .to("#cap1", { opacity: 1, y: 0, duration: 0.4 }, 1.8)
        .to("#cap1", { opacity: 0, duration: 0.3 }, 3.0)
        /* 03 yellow + cheese + ingredients burst in */
        .to(".bg-yellow", { opacity: 1, duration: 0.7 }, 3.0)
        .to(["#embers", "#smoke"], { opacity: 0, duration: 0.5 }, 3.0)
        .to(".l-cheese", { y: 0, opacity: 1, duration: 0.9, ease: "back.out(1.6)" }, 3.3)
        .fromTo(
          ".floater",
          {
            x: (i: number) => [-300, 300, -300, 300, -200, 200, -200][i],
            y: (i: number) => [-200, -200, 200, 200, 300, -300, -300][i],
            rotate: -90,
          },
          {
            opacity: 1,
            scale: 1,
            x: 0,
            y: 0,
            rotate: (i: number) => [25, -30, 40, -20, 15, -35, 30][i],
            duration: 1.1,
            stagger: 0.05,
            ease: "power3.out",
          },
          3.3
        )
        .to("#cap2", { opacity: 1, duration: 0.4 }, 3.6)
        .to("#cap2", { opacity: 0, duration: 0.3 }, 4.7)
        /* 04 rust + sauce drip */
        .to(".bg-rust", { opacity: 1, duration: 0.7 }, 4.7)
        .to(".l-sauce", { scaleY: 1, duration: 1.1, ease: "power1.in" }, 5.0)
        .to(
          ".floater",
          { y: (i: number) => [-30, 40, -50, 30, -20, 50, -40][i], rotate: "+=60", duration: 2, ease: "none" },
          4.7
        )
        .to("#cap3", { opacity: 1, duration: 0.4 }, 5.2)
        .to(".l-sauce", { opacity: 0, duration: 0.4 }, 6.3)
        .to("#cap3", { opacity: 0, duration: 0.3 }, 6.3)
        /* 05 assemble the stack */
        // smooth eases (no bounce): a bounce ease under scroll-scrub reads as stutter
        .to(".l-tomato", { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 6.4)
        .to(".l-lettuce", { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 6.9)
        .to(".l-buntop", { y: 0, rotate: 0, duration: 1.2, ease: "power3.out" }, 7.3)
        // gentle squash as the top bun lands, then settle back (origin = bottom of the stack)
        .to("#burger", { scaleX: 1.03, scaleY: 0.95, duration: 0.25, ease: "power2.out" }, 8.1)
        .to("#burger", { scaleX: 1, scaleY: 1, duration: 0.45, ease: "power2.inOut" }, 8.35)
        .to("#cap4", { opacity: 1, duration: 0.4 }, 6.6)
        .to("#cap4", { opacity: 0, duration: 0.3 }, 8.4)
        /* 06 final: cream, plate rises, ingredients fly out */
        .to(
          ".floater",
          { x: (i: number) => [-500, 500, -500, 500, -400, 400, -400][i], opacity: 0, duration: 0.9, ease: "power2.in" },
          8.4
        )
        .to(".bg-final", { opacity: 1, duration: 0.7 }, 8.5)
        .to(".l-plate", { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, 8.7)
        .to("#burger", { scale: 1.05, y: -10, duration: 0.9 }, 8.7)
        .to("#finalUI", { opacity: 1, duration: 0.6 }, 9.2)
        .to({}, { duration: 0.8 }); // hold on final frame
    },
    { scope: root }
  );

  return (
    // Extra wrapper keeps React's DOM stable while ScrollTrigger inserts its pin-spacer.
    <div ref={root}>
      <div className="story" id="story">
        <div className="bg bg-grill">
          <LaterImage className="real" src="/images/14-grill-background.webp" />
        </div>
        <div className="bg bg-yellow" />
        <div className="bg bg-rust" />
        <div className="bg bg-final" />
        <div className="embers" id="embers">
          {embers.map((e, i) => (
            <span
              key={i}
              className="ember"
              style={
                {
                  left: e.left,
                  "--dx": e.dx,
                  animationDuration: e.dur,
                  animationDelay: e.delay,
                  width: e.size,
                  height: e.size,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
        <div className="smoke" id="smoke" />

        {/* 01 hero */}
        <div className="hero-copy" id="heroCopy">
          <div className="eyebrow">Premium editorial</div>
          <h1>Crafted burgers, built layer by layer.</h1>
          <p>
            Flame-grilled beef, aged cheddar and bakery-fresh brioche. Scroll to watch your burger come together,
            one ingredient at a time.
          </p>
          <a className="btn" href="#menu">Read more</a>
        </div>

        {/* captions */}
        <div className="caption" id="cap1"><div className="num">01 / 04</div><h3>Flame-grilled patty</h3></div>
        <div className="caption ink" id="cap2"><div className="num">02 / 04</div><h3>Melted aged cheddar</h3></div>
        <div className="caption" id="cap3"><div className="num">03 / 04</div><h3>Signature smoky sauce</h3></div>
        <div className="caption" id="cap4"><div className="num">04 / 04</div><h3>Garden-fresh stack</h3></div>

        {/* floating ingredients */}
        <div className="floaters">
          {FLOATERS.map((f) => (
            <div key={f.cls} className={`floater ${f.cls}`}>
              <LaterImage className="real" src={f.src} />
            </div>
          ))}
        </div>

        {/* burger */}
        <div className="stage" id="stage">
          <div className="burger" id="burger">
            {LAYERS.map((l) => (
              <div key={l.cls} className={`layer ${l.cls}`}>
                {/* the opening bun is the first thing on screen: in the HTML, fetched first */}
                {l.cls === "l-bunb" || l.cls === "l-buntop" ? (
                  <img className="real" src={l.src} alt="" decoding="async" fetchPriority="high" />
                ) : (
                  <LaterImage className="real" src={l.src} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* final slide UI */}
        <div className="final-ui" id="finalUI">
          <div className="final-copy">
            <div className="eyebrow">Signature</div>
            <h2>The Classic Ember</h2>
            <div className="price">$12.90</div>
          </div>
          <div className="arrow l">
            <svg className="icon" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7" /></svg>
          </div>
          <div className="arrow r">
            <svg className="icon" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7" /></svg>
          </div>
          <div className="dots"><span /><span className="on" /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}
