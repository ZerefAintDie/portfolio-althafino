"use client";

import { useEffect, useRef, useCallback, useMemo } from "react";
import { gsap } from "gsap";

const TargetCursor = ({
  targetSelector = ".cursor-target",
  spinDuration = 2,
  hideDefaultCursor = true,
}) => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<NodeList | null>(null);
  const spinTl = useRef<gsap.core.Timeline | null>(null);

  const constants = useMemo(() => ({
    borderWidth: 3,
    cornerSize: 12,
    parallaxStrength: 0.05,
  }), []);

  const moveCursor = useCallback((x: number, y: number) => {
    if (!cursorRef.current) return;
    gsap.to(cursorRef.current, { x, y, duration: 0.1, ease: "power3.out" });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !cursorRef.current) return;

    const cursor = cursorRef.current;
    const originalCursor = document.body.style.cursor;
    if (hideDefaultCursor) document.body.style.cursor = 'none';

    cornersRef.current = cursor.querySelectorAll(".target-cursor-corner");

    // Inisialisasi posisi kursor
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    // Animasi putar (Spin)
    const createSpinTimeline = () => {
      spinTl.current = gsap.timeline({ repeat: -1 })
        .to(cursor, { rotation: 360, duration: spinDuration, ease: "none" });
    };
    createSpinTimeline();

    // Mouse Move
    const moveHandler = (e: MouseEvent) => moveCursor(e.clientX, e.clientY);
    window.addEventListener("mousemove", moveHandler);

    // Mouse Over Target
    const enterHandler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(targetSelector) as HTMLElement;
      if (!target || !cornersRef.current) return;

      spinTl.current?.pause();
      gsap.to(cursor, { rotation: 0, duration: 0.3 });

      const updateCorners = (mouseX?: number, mouseY?: number) => {
        const rect = target.getBoundingClientRect();
        const corners = Array.from(cornersRef.current!);
        
        corners.forEach((c, i) => {
          // Logika sederhana untuk posisi pojok di sekitar target
          gsap.to(c as HTMLElement, {
            x: i % 2 === 0 ? -10 : 10,
            y: i < 2 ? -10 : 10,
            duration: 0.3
          });
        });
      };
      updateCorners();
    };

    const leaveHandler = () => {
      spinTl.current?.play();
      gsap.to(Array.from(cornersRef.current!), { x: 0, y: 0, duration: 0.3 });
    };

    window.addEventListener("mouseover", enterHandler);
    window.addEventListener("mouseout", leaveHandler);

    return () => {
      window.removeEventListener("mousemove", moveHandler);
      window.removeEventListener("mouseover", enterHandler);
      window.removeEventListener("mouseout", leaveHandler);
      document.body.style.cursor = originalCursor;
      spinTl.current?.kill();
    };
  }, [targetSelector, spinDuration, moveCursor, hideDefaultCursor]);

  return (
    <div ref={cursorRef} className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center">
      <div className="w-1 h-1 bg-white rounded-full" />
      <div className="target-cursor-corner absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white" />
      <div className="target-cursor-corner absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white" />
      <div className="target-cursor-corner absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white" />
      <div className="target-cursor-corner absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white" />
    </div>
  );
};

export default TargetCursor;