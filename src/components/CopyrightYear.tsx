"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Renders the current year on the client, so the value is never frozen at
 * build time. The server snapshot is empty, which avoids a hydration mismatch.
 */
export default function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => "",
  );
  return <>{year}</>;
}
