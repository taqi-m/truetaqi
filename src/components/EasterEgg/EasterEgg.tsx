"use client";

import { useEffect } from "react";

export default function EasterEgg() {
  useEffect(() => {
    let keyBuffer = "";
    const secret = "resume";

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if modifier keys are pressed (e.g. Cmd+R)
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key.length === 1) {
        keyBuffer += e.key.toLowerCase();
        
        // Keep buffer length bound to the secret length
        if (keyBuffer.length > secret.length) {
          keyBuffer = keyBuffer.slice(keyBuffer.length - secret.length);
        }

        if (keyBuffer === secret) {
          // Trigger the download
          const a = document.createElement("a");
          a.href = "/muhammad-taqi-resume.pdf";
          a.download = "Muhammad_Taqi_Resume.pdf";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          
          // Reset buffer
          keyBuffer = "";
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null;
}
