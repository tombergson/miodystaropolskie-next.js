"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(), // na kliencie
    () => 2027 // fallback podczas SSR / prerenderu
  );

  return <>{year}</>;
}
