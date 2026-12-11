"use client";

import { useEffect } from "react";

export default function StageLighting() {
  useEffect(() => {
    const page = document.getElementById("oap-experience");
    if (!page) return;

    function followPointer(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const panel = event.target.closest<HTMLElement>("[data-stage-light]");
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      panel.style.setProperty("--beam-x", `${event.clientX - box.left}px`);
      panel.style.setProperty("--beam-y", `${event.clientY - box.top}px`);
    }

    page.addEventListener("pointermove", followPointer, { passive: true });
    return () => page.removeEventListener("pointermove", followPointer);
  }, []);
  return null;
}
