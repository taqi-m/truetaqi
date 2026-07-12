"use client";

import { LazyMotion, m } from "framer-motion";
import { ReactNode } from "react";
import { domAnimation } from "./features";

interface NativeCardLiftProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "a";
  href?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

const SPRING_PHYSICS = {
  type: "spring",
  stiffness: 400,
  damping: 30,
};

export default function NativeCardLift({
  children,
  className = "",
  as = "div",
  ...props
}: NativeCardLiftProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component = m[as] as any;

  return (
    <LazyMotion features={domAnimation} strict>
      <Component
        className={className}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={SPRING_PHYSICS}
        {...props}
      >
        {children}
      </Component>
    </LazyMotion>
  );
}
