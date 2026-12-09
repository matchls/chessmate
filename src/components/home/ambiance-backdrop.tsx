"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import {
  ambianceImage,
  chooseAmbiance,
  hemisphereFromTimeZone,
} from "@/lib/ambiance";
import { cn } from "@/lib/utils";

const REFRESH_MS = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, REFRESH_MS);
  // Timers are slowed down in hidden tabs: check again as soon as the screen is back.
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function currentImage() {
  const { timeZone } = Intl.DateTimeFormat().resolvedOptions();
  return ambianceImage(
    chooseAmbiance(new Date(), hemisphereFromTimeZone(timeZone)),
  );
}

/* The server does not know the visitor's time: nothing is drawn before the browser takes over. */
const serverImage = () => null;

/** Illustration matching the visitor's season and time of day, kept up to date. */
export function LiveAmbianceBackdrop() {
  const src = useSyncExternalStore(subscribe, currentImage, serverImage);
  return src ? <AmbianceBackdrop src={src} /> : null;
}

/** Covers its positioned parent; a new `src` fades in over the previous one. */
export function AmbianceBackdrop({ src }: { src: string }) {
  // Keyed by a counter, not by src: an image that comes back must remount to fade in again.
  const [layers, setLayers] = useState([{ src, id: 0 }]);
  const top = layers[layers.length - 1];
  if (top.src !== src) {
    setLayers([top, { src, id: top.id + 1 }]);
  }
  return layers.map((layer) => <FadingImage key={layer.id} src={layer.src} />);
}

function FadingImage({ src }: { src: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      src={src}
      alt="" // decorative
      fill
      // In portrait, "cover" makes the image wider than the screen (16:9 of its height).
      sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
      loading="eager"
      fetchPriority="high"
      onLoad={() => setLoaded(true)}
      className={cn(
        "object-cover object-center transition-opacity duration-1000 motion-reduce:transition-none",
        loaded ? "opacity-100" : "opacity-0",
      )}
    />
  );
}
