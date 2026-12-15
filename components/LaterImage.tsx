"use client";

import { useEffect, useState } from "react";

/** Event the scroll story fires once the opening bun has loaded (or the visitor scrolls). */
export const LOAD_REST_EVENT = "ember:load-rest";

declare global {
  interface Window {
    __emberLoadRest?: boolean;
  }
}

export function signalLoadRest() {
  window.__emberLoadRest = true;
  window.dispatchEvent(new Event(LOAD_REST_EVENT));
}

/** A plain <img> whose download waits until the opening bun is on screen. */
export default function LaterImage(props: React.ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const { src, alt = "", ...rest } = props;
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (window.__emberLoadRest) return setGo(true);
    const on = () => setGo(true);
    window.addEventListener(LOAD_REST_EVENT, on, { once: true });
    return () => window.removeEventListener(LOAD_REST_EVENT, on);
  }, []);
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...rest} src={go ? src : undefined} alt={alt} decoding="async" />;
}
