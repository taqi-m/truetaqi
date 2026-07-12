"use client";

import { useEffect, useRef } from "react";
import { useInView, useMotionValue, m, useTransform, animate, LazyMotion, domAnimation } from "framer-motion";

interface CountUpProps {
  endValue: number;
  suffix?: string;
}

export default function CountUp({ endValue, suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const display = useTransform(rounded, (latest) => `${latest}${suffix}`);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, endValue, {
        duration: 2,
        ease: "easeOut",
      });
      return controls.stop;
    }
  }, [isInView, endValue, count]);

  return (
    <LazyMotion features={domAnimation}>
      <m.span ref={ref}>{display}</m.span>
    </LazyMotion>
  );
}
