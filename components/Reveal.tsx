"use client";

import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";

/**
 * Fades a block up 8px the first time it scrolls into view (250ms ease-out).
 * Users with prefers-reduced-motion get no movement (MotionConfig + a CSS
 * override in globals.css), and a <noscript> rule in the layout keeps
 * everything visible without JavaScript.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          data-reveal
          className={className}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -64px 0px" }}
          transition={{ duration: 0.25, ease: "easeOut", delay }}
        >
          {children}
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
