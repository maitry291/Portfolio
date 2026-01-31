"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    type: "work",
    title: "Full Stack Developer",
    organization: "o9 Solutions",
    location: "India",
    period: "2024 - Present",
    description:
      "Building scalable applications and working on end-to-end features using React and Java Spring Boot.",
    current: true,
  },
  {
    type: "work",
    title: "Software Development Intern",
    organization: "Amazon",
    location: "Bangalore, India",
    period: "2023",
    description:
      "Worked on impactful projects during summer internship, gaining experience in large-scale systems.",
    current: false,
  },
  {
    type: "education",
    title: "B.Tech in Computer Science Engineering",
    organization: "National Institute of Technology Karnataka",
    location: "Surathkal, India",
    period: "2020 - 2024",
    description:
      "Graduated with a strong foundation in computer science, data structures, algorithms, and software engineering.",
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
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#a78bfa] via-[#60a5fa] to-transparent md:transform md:-translate-x-1/2" />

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
                    ? "bg-gradient-to-r from-[#a78bfa] to-[#60a5fa] shadow-lg shadow-[#a78bfa]/50"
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
                <p className="text-[#a1a1aa] text-sm leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
