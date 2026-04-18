"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient mesh */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-130 h-130 rounded-full opacity-25 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(167, 139, 250, 0.15) 0%, transparent 70%)",
          filter: "blur(46px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 80, 40, 0],
                y: [0, -40, 80, 0],
                scale: [1, 1.08, 0.94, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 24,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-105 h-105 rounded-full opacity-18 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(96, 165, 250, 0.15) 0%, transparent 70%)",
          filter: "blur(42px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -60, -10, 0],
                y: [0, 60, -30, 0],
                scale: [1, 0.94, 1.06, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 28,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />

      <motion.div
        className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full opacity-10 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(52, 211, 153, 0.15) 0%, transparent 70%)",
          filter: "blur(36px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 40, -40, 0],
                y: [0, -50, 25, 0],
                scale: [1, 1.12, 0.9, 1],
              }
        }
        transition={
          reduceMotion
            ? undefined
            : {
                duration: 34,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />
    </div>
  );
}
