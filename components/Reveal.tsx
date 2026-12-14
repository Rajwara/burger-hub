"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Fades `.reveal` elements in as they scroll into view. */
export default function Reveal() {
  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".reveal").forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        delay: (i % 3) * 0.08,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    });
  });
  return null;
}
