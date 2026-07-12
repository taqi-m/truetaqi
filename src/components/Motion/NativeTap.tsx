"use client";

import { LazyMotion, m } from "framer-motion";
import { ReactNode } from "react";
import { domAnimation } from "./features";

interface NativeTapProps {
  children: ReactNode;
  as?: "button" | "div" | "a";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  href?: string;
  target?: string;
  rel?: string;
  style?: React.CSSProperties;
}

const SPRING_PHYSICS = {
  type: "spring",
  stiffness: 400,
  damping: 30,
};

export default function NativeTap({
  children,
  as = "div",
  className = "",
  onClick,
  ...props
}: NativeTapProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component = m[as] as any;

  return (
    <LazyMotion features={domAnimation} strict>
      <Component
        className={className}
        onClick={onClick}
        whileTap={{ scale: 0.96 }}
        transition={SPRING_PHYSICS}
        {...props}
      >
        {children}
      </Component>
    </LazyMotion>
  );
}
