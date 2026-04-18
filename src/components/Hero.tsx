"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import MagneticButton from "./MagneticButton";

const roles = [
  "Software Engineer 1",
  "Performance-Driven Builder",
  "Full-Stack Product Engineer",
  "End-to-End Owner",
];

// Character animation component
function AnimatedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: 0.2 },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.span
      className={`inline-flex ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block"
          style={{ transformOrigin: "bottom" }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.span>
  );
}

// Floating shapes for visual interest
function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Geometric shapes */}
      <motion.div
        className="absolute top-20 left-[10%] w-20 h-20 border border-[#a78bfa]/20 rounded-lg"
        animate={{
          rotate: [0, 180, 360],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute top-40 right-[15%] w-16 h-16 border border-[#60a5fa]/20 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-40 left-[20%] w-12 h-12 bg-linear-to-br from-[#a78bfa]/10 to-[#60a5fa]/10 rounded-lg"
        animate={{
          rotate: [0, -180, -360],
          x: [0, 20, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-60 right-[25%] w-8 h-8 border border-[#34d399]/20"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        animate={{
          rotate: [0, 360],
          scale: [1, 0.8, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      />

      {/* Code-like floating elements */}
      <motion.div
        className="absolute top-1/3 left-[5%] text-[#a78bfa]/10 font-mono text-sm hidden md:block"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        {"<code>"}
      </motion.div>
      <motion.div
        className="absolute top-1/2 right-[8%] text-[#60a5fa]/10 font-mono text-sm hidden md:block"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      >
        {"{ }"}
      </motion.div>
      <motion.div
        className="absolute bottom-1/3 left-[12%] text-[#34d399]/10 font-mono text-sm hidden md:block"
        animate={{ opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 6, repeat: Infinity, delay: 2 }}
      >
        {"</code>"}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayedText.length < currentRole.length) {
            setDisplayedText(currentRole.slice(0, displayedText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100,
    );

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentRoleIndex]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-6"
    >
      <FloatingShapes />

      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#262626] bg-[#141414]/50 backdrop-blur-sm mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34d399] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34d399]"></span>
          </span>
          <span className="text-sm text-[#a1a1aa]">
            Available for opportunities
          </span>
        </motion.div>

        {/* Main heading with character animation */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
          <AnimatedText text="Maitry " />
          <span className="gradient-text">
            <AnimatedText text="Makwana" />
          </span>
        </h1>

        {/* Typing effect role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl text-[#a1a1aa] mb-8 h-10 font-mono"
        >
          <span className="text-[#a78bfa]">const</span>{" "}
          <span className="text-[#fafafa]">role</span>{" "}
          <span className="text-[#a78bfa]">=</span>{" "}
          <span className="text-[#34d399]">&quot;{displayedText}&quot;</span>
          <span className="typing-cursor" />
        </motion.div>

        {/* Description with line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="relative max-w-2xl mx-auto mb-12"
        >
          <div className="absolute -left-4 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-[#a78bfa] to-transparent hidden md:block" />
          <p className="text-[#a1a1aa] text-base md:text-lg leading-relaxed md:pl-6">
            Software Engineer focused on{" "}
            <span className="text-[#fafafa] font-medium">
              performance-driven design
            </span>{" "}
            and end-to-end ownership. Over 2 years shipping production
            enterprise infrastructure and full-stack products from scratch at{" "}
            <span className="text-[#a78bfa] font-medium">o9 Solutions</span>.
          </p>
        </motion.div>

        {/* CTA Buttons with magnetic effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="relative z-20 flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <MagneticButton
            href="#projects"
            className="group inline-flex items-center justify-center relative px-8 py-4 bg-[#7f6df2] bg-linear-to-r from-[#a78bfa] to-[#60a5fa] text-[#fafafa] font-semibold rounded-full border border-[#9989ff] shadow-[0_10px_26px_rgba(127,109,242,0.32)] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <motion.svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
            </span>
          </MagneticButton>

          <MagneticButton
            href="#contact"
            className="group inline-flex items-center justify-center px-8 py-4 border border-[#4a5468] bg-[#141a24]/90 text-[#fafafa] font-semibold rounded-full hover:bg-[#192131] hover:border-[#677691] transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              Let&apos;s Talk
              <span className="w-2 h-2 rounded-full bg-[#a78bfa] group-hover:animate-pulse" />
            </span>
          </MagneticButton>
        </motion.div>

        {/* Tech stack mini showcase */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="mt-16 flex items-center justify-center gap-8 text-[#a1a1aa]/50"
        >
          <span className="text-xs uppercase tracking-widest">Tech Stack</span>
          <div className="h-px w-12 bg-[#262626]" />
          <div className="flex gap-4 text-sm font-mono">
            {["Java", "Spring Boot", "React", "PostgreSQL"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.7 + i * 0.1 }}
                className="text-[#a1a1aa] hover:text-[#a78bfa] transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[#a1a1aa] uppercase tracking-widest">
            Scroll
          </span>
          <div className="w-6 h-10 border-2 border-[#262626] rounded-full flex justify-center p-1">
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-1 h-1 bg-[#a78bfa] rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
