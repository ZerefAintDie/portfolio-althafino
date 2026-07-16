"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, hovering: false, active: false });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const updatePosition = (event: MouseEvent) => {
      setCursor((prev) => ({ ...prev, x: event.clientX, y: event.clientY }));
    };

    const updateHoverState = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, select, [role='button']");
      setCursor((prev) => ({ ...prev, hovering: Boolean(interactive) }));
    };

    const setActive = () => setCursor((prev) => ({ ...prev, active: true }));
    const unsetActive = () => setCursor((prev) => ({ ...prev, active: false }));

    document.addEventListener("mousemove", updatePosition);
    document.addEventListener("mouseover", updateHoverState);
    document.addEventListener("mousedown", setActive);
    document.addEventListener("mouseup", unsetActive);

    return () => {
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mouseover", updateHoverState);
      document.removeEventListener("mousedown", setActive);
      document.removeEventListener("mouseup", unsetActive);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`custom-cursor ${cursor.hovering ? "is-hovering" : ""} ${cursor.active ? "is-active" : ""}`}
      style={{
        left: cursor.x,
        top: cursor.y,
      }}
    />
  );
}
