"use client";

import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export default function Marquee({
  items,
  speed = 20,
  direction = "left",
  className = "",
}: MarqueeProps) {
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x:
            direction === "left"
              ? [0, -50 * items.length * 4]
              : [-50 * items.length * 4, 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed * items.length,
            ease: "linear",
          },
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-8 text-2xl md:text-4xl font-bold text-[#1a1a1a] hover:text-[#262626] transition-colors select-none"
          >
            <span className="text-[#a78bfa]/20">✦</span>
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
