"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Applies Framer Motion's reduced-motion handling site-wide: when the user
 * has "prefers-reduced-motion" enabled, transform-based animations are skipped.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
