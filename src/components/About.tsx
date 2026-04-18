"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TiltCard from "./TiltCard";

export default function About() {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const quickFacts = [
    { label: "Location", value: "Bangalore, India", icon: "📍" },
    { label: "Education", value: "NITK Surathkal", icon: "🎓" },
    { label: "Role", value: "Software Engineer 1", icon: "💻" },
    { label: "Company", value: "o9 Solutions", icon: "🏢" },
    { label: "Focus", value: "Performance + Ownership", icon: "✨" },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 relative overflow-hidden"
      ref={containerRef}
    >
      {/* Parallax background element */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none"
      >
        <div className="text-[20rem] font-bold leading-none text-right">
          A<br />B<br />O<br />U<br />T
        </div>
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#262626] bg-[#141414]/50 mb-6"
          >
            <span className="text-[#a78bfa]">{"/*"}</span>
            <span className="text-sm text-[#a1a1aa]">About Me</span>
            <span className="text-[#a78bfa]">{"*/"}</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Building the future,
            <br />
            <span className="gradient-text">one line at a time</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Main content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Intro paragraph with accent line */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative pl-6 border-l-2 border-[#a78bfa]/50"
            >
              <p className="text-lg md:text-xl text-[#fafafa] leading-relaxed">
                Software Engineer who prioritizes depth over speed, focused on
                performance-driven design and end-to-end ownership across
                enterprise infrastructure and full-stack product development.
              </p>
            </motion.div>

            {/* Story sections */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-[#141414]/50 border border-[#262626] rounded-2xl p-6 hover:border-[#363636] transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#a78bfa]/20 to-[#60a5fa]/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🎓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">The Beginning</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                      My journey started at{" "}
                      <span className="text-[#a78bfa]">NITK Surathkal</span>,
                      where I built a strong foundation in computer science,
                      DSA, and system-level thinking that now drives my
                      production engineering decisions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#141414]/50 border border-[#262626] rounded-2xl p-6 hover:border-[#363636] transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#60a5fa]/20 to-[#34d399]/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Growth at Scale</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                      During my internship at{" "}
                      <span className="text-[#60a5fa]">Amazon</span>, I
                      benchmarked cryptographic libraries for AWS Aurora and
                      contributed to a path that reduced processing cycles per
                      byte by roughly 29% with measurable read/write latency
                      gains.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#141414]/50 border border-[#262626] rounded-2xl p-6 hover:border-[#363636] transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#34d399]/20 to-[#fbbf24]/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">💼</span>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Current Chapter</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">
                      At <span className="text-[#34d399]">o9 Solutions</span>, I
                      build core backend features used by Apple, Nike, and
                      Samsung, while improving platform reliability with
                      large-scale testing, CI optimizations, and a
                      hackathon-winning migration utility.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Personal touch */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-4 p-4 rounded-xl bg-linear-to-r from-[#a78bfa]/5 to-[#60a5fa]/5 border border-[#262626]"
            >
              <span className="text-2xl">🌸</span>
              <p className="text-sm text-[#a1a1aa]">
                I value depth over speed and like taking complex systems from
                idea to production with measurable outcomes.
              </p>
            </motion.div>
          </div>

          {/* Quick facts card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <TiltCard>
                <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 relative overflow-hidden">
                  {/* Decorative corner */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-[#a78bfa]/10 to-transparent rounded-bl-full" />

                  <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#a78bfa]" />
                    Quick Facts
                  </h3>

                  <div className="space-y-4">
                    {quickFacts.map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="flex items-center justify-between p-3 rounded-xl bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#262626] transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{item.icon}</span>
                          <span className="text-sm text-[#a1a1aa]">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-[#fafafa] group-hover:text-[#a78bfa] transition-colors">
                          {item.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Status */}
                  <div className="mt-6 pt-6 border-t border-[#262626]">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-3 h-3 rounded-full bg-[#34d399]" />
                        <div className="absolute inset-0 w-3 h-3 rounded-full bg-[#34d399] animate-ping opacity-75" />
                      </div>
                      <span className="text-sm text-[#a1a1aa]">
                        Open to opportunities
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* Code snippet decoration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-6"
            >
              <div className="bg-[#141414] border border-[#262626] rounded-xl p-4 font-mono text-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <div className="space-y-1 text-xs">
                  <p>
                    <span className="text-[#a78bfa]">const</span>{" "}
                    <span className="text-[#fafafa]">developer</span>{" "}
                    <span className="text-[#a78bfa]">=</span> {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-[#60a5fa]">name</span>:{" "}
                    <span className="text-[#34d399]">&quot;Maitry&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#60a5fa]">focus</span>:{" "}
                    <span className="text-[#34d399]">
                      &quot;Performance + Ownership&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-[#60a5fa]">experience</span>:{" "}
                    <span className="text-[#fbbf24]">&quot;2+ years&quot;</span>
                  </p>
                  <p>{"}"};</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
