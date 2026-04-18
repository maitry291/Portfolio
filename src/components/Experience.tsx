"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    type: "work",
    title: "Software Engineer 1",
    organization: "o9 Solutions",
    location: "Bangalore, India",
    period: "Apr 2026 - Present",
    highlights: [
      "Promoted from Associate Software Engineer to Software Engineer 1 in April 2026.",
      "Lead end-to-end backend delivery for enterprise platform workflows used by Apple, Nike, and Samsung.",
      "Drive platform reliability and release quality through test strategy and CI improvements.",
    ],
    current: true,
  },
  {
    type: "work",
    title: "Associate Software Engineer",
    organization: "o9 Solutions",
    location: "Bangalore, India",
    period: "May 2024 - Mar 2026",
    highlights: [
      "Architected and built a config migration utility with schema, API layer, and version control logic; reduced migration effort from days to hours and won CTO's Favorite at the company hackathon.",
      "Optimized cross-tenant configuration packaging on a multi-tenant platform, resolving memory bottlenecks and reducing memory usage by 22%.",
      "Authored 100+ integration tests, increasing code coverage by 35% and improving build stability before release cycles.",
      "Refactored CI pipeline test execution strategy, reducing build deployment time by 60% and removing redundant test runs.",
    ],
    current: false,
  },
  {
    type: "work",
    title: "Software Development Engineer Intern",
    organization: "Amazon",
    location: "Bangalore, India",
    period: "May 2023 - Jul 2023",
    highlights: [
      "Evaluated cryptographic libraries for AWS Aurora data-at-rest encryption and identified an option with approximately 29% fewer processing cycles per byte.",
      "Designed SIMD-accelerated benchmark workloads to surface data-level parallelism opportunities for final library selection.",
      "Validated 10-12% write-latency and 4% read-latency improvements in EC2-based pre-production testing without compromising security.",
    ],
    current: false,
  },
  {
    type: "education",
    title: "B.Tech in Computer Science and Engineering",
    organization: "National Institute of Technology Karnataka, Surathkal",
    location: "Surathkal, India",
    period: "Graduated May 2024",
    highlights: [
      "Built strong computer science fundamentals across DSA, software engineering, and systems-oriented problem solving.",
    ],
    current: false,
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#a78bfa] text-sm tracking-widest uppercase mb-2">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">My journey so far</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-[#a78bfa] via-[#60a5fa] to-transparent md:transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.organization}-${exp.period}`}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`relative pl-8 md:pl-0 pb-12 last:pb-0 ${
                index % 2 === 0
                  ? "md:pr-[calc(50%+2rem)]"
                  : "md:pl-[calc(50%+2rem)]"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full transform -translate-x-1/2 ${
                  exp.current
                    ? "bg-linear-to-r from-[#a78bfa] to-[#60a5fa] shadow-lg shadow-[#a78bfa]/50"
                    : "bg-[#262626] border-2 border-[#363636]"
                }`}
              />

              <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 card-glow hover:border-[#363636] transition-colors duration-300">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      exp.type === "work"
                        ? "bg-[#60a5fa]/20 text-[#60a5fa]"
                        : "bg-[#34d399]/20 text-[#34d399]"
                    }`}
                  >
                    {exp.type === "work" ? "Work" : "Education"}
                  </span>
                  {exp.current && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-[#a78bfa]/20 text-[#a78bfa]">
                      Current
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-[#fafafa] mb-1">
                  {exp.title}
                </h3>
                <p className="text-[#a78bfa] text-sm mb-1">
                  {exp.organization}
                </p>
                <p className="text-[#a1a1aa] text-xs mb-3">
                  {exp.location} • {exp.period}
                </p>
                <ul className="text-[#a1a1aa] text-sm leading-relaxed list-disc pl-5 space-y-2">
                  {exp.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
