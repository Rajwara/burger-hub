"use client";

import { useEffect, useState } from "react";
import { PH } from "@/lib/placeholders";

type Props = {
  src: string;
  ph?: string;
  className?: string;
};

/**
 * Shows a drawn SVG placeholder immediately, then swaps in the real image
 * from /public/images once it has loaded. If the file is missing the
 * placeholder stays (or nothing is rendered when there is no placeholder).
 */
export default function SmartImage({ src, ph, className }: Props) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoaded(true);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (loaded) {
    return (
      <div className={className} data-ph={ph}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="real" src={src} alt="" />
      </div>
    );
  }

  const svg = ph ? PH[ph] : undefined;
  return <div className={className} data-ph={ph} dangerouslySetInnerHTML={{ __html: svg ?? "" }} />;
}
