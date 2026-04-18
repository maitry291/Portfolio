"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const smoothX = useSpring(x, { damping: 30, stiffness: 200, mass: 0.5 });
  const smoothY = useSpring(y, { damping: 30, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    let frame: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const flush = () => {
      x.set(lastX);
      y.set(lastY);
      frame = null;
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      opacity.set(1);

      if (frame === null) {
        frame = requestAnimationFrame(flush);
      }
    };

    const handleMouseLeave = () => {
      opacity.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [opacity, x, y]);

  return (
    <motion.div
      className="cursor-glow hidden md:block"
      style={{ x: smoothX, y: smoothY, opacity }}
    />
  );
}
