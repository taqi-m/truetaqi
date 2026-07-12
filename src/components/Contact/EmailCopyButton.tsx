"use client";

import { useState } from "react";
import { m, AnimatePresence, LazyMotion, domAnimation } from "framer-motion";
import NativeTap from "../Motion/NativeTap";

interface EmailCopyButtonProps {
  email: string;
  className: string;
}

export default function EmailCopyButton({ email, className }: EmailCopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Detect desktop vs mobile. If mouse is primary input (desktop), we copy.
    // If touch is primary input (mobile), we let the native mailto: action proceed.
    if (window.matchMedia("(pointer: fine)").matches) {
      e.preventDefault();
      
      navigator.clipboard.writeText(email).then(() => {
        setIsCopied(true);
        setTimeout(() => {
          setIsCopied(false);
        }, 1000); // 1 second reset as requested
      });
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <NativeTap 
        as="a"
        href={`mailto:${email}`} 
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={handleClick}
        // Force the active styled state when copied
        style={isCopied ? { 
          background: 'var(--color-accent-surface)', 
          borderColor: 'var(--color-accent)', 
          color: 'var(--color-accent-text)' 
        } : {}}
      >
        <AnimatePresence mode="wait">
          {!isCopied ? (
            <m.div
              key="default"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Email
            </m.div>
          ) : (
            <m.div
              key="copied"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Copied!
            </m.div>
          )}
        </AnimatePresence>
      </NativeTap>
    </LazyMotion>
  );
}
