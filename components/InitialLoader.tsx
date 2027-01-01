"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Image from "next/image";

const STORAGE_KEY = "hasLoaded";
const VISIBLE_MS = 900;
const FADE_MS = 600;

const emptySubscribe = () => () => {};

function getHasLoadedSnapshot() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function getServerHasLoadedSnapshot() {
  return true;
}

export default function InitialLoader() {
  const alreadyLoaded = useSyncExternalStore(
    emptySubscribe,
    getHasLoadedSnapshot,
    getServerHasLoadedSnapshot
  );

  const [isDismissed, setIsDismissed] = useState(false);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (alreadyLoaded || isDismissed) return;

    const fadeTimer = setTimeout(() => setIsFading(true), VISIBLE_MS);
    const removeTimer = setTimeout(() => {
      setIsDismissed(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "true");
      } catch {
        // ignorujemy
      }
    }, VISIBLE_MS + FADE_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, [alreadyLoaded, isDismissed]);

  if (alreadyLoaded || isDismissed) return null;

  return (
    <div
      role="status"
      aria-label="Ładowanie strony"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-cream transition-opacity duration-[600ms] ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Samo duże, pulsujące logo bez dodatkowego tekstu */}
      <div className="relative h-40 w-40 animate-pulse motion-reduce:animate-none">
        <Image
          src="/images/Logo_Square.png"
          alt="Miody Staropolskie - Logo"
          width={160}
          height={160}
          className="h-full w-full object-contain drop-shadow-md"
          priority
        />
      </div>
    </div>
  );
}
