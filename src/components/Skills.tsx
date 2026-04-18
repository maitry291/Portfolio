"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import TiltCard from "./TiltCard";
import Marquee from "./Marquee";

const skillCategories = [
  {
    title: "Languages",
    icon: "💻",
    skills: [
      { name: "Java", level: 92 },
      { name: "JavaScript", level: 86 },
      { name: "TypeScript", level: 84 },
      { name: "SQL", level: 88 },
      { name: "HTML/CSS", level: 85 },
    ],
    color: "#a78bfa",
    gradient: "from-[#a78bfa] to-[#60a5fa]",
  },
  {
    title: "Frameworks",
    icon: "⚙️",
    skills: [
      { name: "Spring Boot", level: 90 },
      { name: "React", level: 88 },
      { name: "TanStack Query", level: 84 },
      { name: "Tailwind CSS", level: 86 },
      { name: "OAuth 2.0", level: 82 },
    ],
    color: "#60a5fa",
    gradient: "from-[#60a5fa] to-[#34d399]",
  },
  {
    title: "Databases",
    icon: "🗃️",
    skills: [
      { name: "PostgreSQL", level: 87 },
      { name: "MySQL", level: 82 },
      { name: "Relational Schema Design", level: 85 },
      { name: "Data Modeling", level: 84 },
    ],
    color: "#34d399",
    gradient: "from-[#34d399] to-[#fbbf24]",
  },
  {
    title: "DevOps & Core",
    icon: "🛠️",
    skills: [
      { name: "Git", level: 90 },
      { name: "CI/CD Pipelines", level: 88 },
      { name: "Azure DevOps", level: 82 },
      { name: "AWS (EC2)", level: 80 },
      { name: "System Design", level: 84 },
    ],
    color: "#fbbf24",
    gradient: "from-[#fbbf24] to-[#a78bfa]",
  },
];

const allSkills = [
  "Java",
  "JavaScript",
  "TypeScript",
  "SQL",
  "Spring Boot",
  "React",
  "TanStack Query",
  "Tailwind CSS",
  "OAuth 2.0",
  "PostgreSQL",
  "MySQL",
  "REST APIs",
  "Azure DevOps",
  "AWS (EC2)",
  "Git",
  "System Design",
  "OOP",
];

function SkillBar({
  name,
  level,
  color,
  delay,
}: {
  name: string;
  level: number;
  color: string;
  delay: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-[#a1a1aa] group-hover:text-[#fafafa] transition-colors">
          {name}
        </span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
          className="text-xs text-[#a1a1aa] font-mono"
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </div>
  );
}

function AnimatedCounter({ value, delay }: { value: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        let start = 0;
        const end = value;
        const duration = 2000;
        const increment = end / (duration / 16);

        const counter = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCount(end);
            clearInterval(counter);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);

        return () => clearInterval(counter);
      }, delay * 1000);

      return () => clearTimeout(timer);
    }
  }, [isInView, value, delay]);

  return <span ref={ref}>{count}</span>;
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Marquee background */}
      <div className="absolute inset-0 flex flex-col justify-center gap-4 opacity-[0.03] pointer-events-none">
        <Marquee items={allSkills} speed={30} direction="left" />
        <Marquee items={allSkills} speed={25} direction="right" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#262626] bg-[#141414]/50 mb-6"
          >
            <span className="text-[#a78bfa]">{"<"}</span>
            <span className="text-sm text-[#a1a1aa]">Skills</span>
            <span className="text-[#a78bfa]">{"/>"}</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technologies I work with
          </h2>
          <p className="text-[#a1a1aa] max-w-2xl mx-auto">
            Built from production backend ownership and full-stack product
            development across enterprise platforms.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {[
            { label: "Years Shipping Code", value: 2, suffix: "+" },
            { label: "Integration Tests", value: 100, suffix: "+" },
            { label: "Coverage Increase", value: 35, suffix: "%" },
            { label: "CI/CD Time Cut", value: 60, suffix: "%" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-[#141414] border border-[#262626] rounded-2xl p-6 text-center hover:border-[#363636] transition-colors"
            >
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                <AnimatedCounter value={stat.value} delay={0.5 + index * 0.1} />
                {stat.suffix}
              </div>
              <div className="text-sm text-[#a1a1aa]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === index
                  ? "bg-linear-to-r text-[#0a0a0a]"
                  : "bg-[#141414] border border-[#262626] text-[#a1a1aa] hover:text-[#fafafa] hover:border-[#363636]"
              }`}
              style={
                activeCategory === index
                  ? {
                      background: `linear-gradient(135deg, ${category.color}, ${skillCategories[(index + 1) % skillCategories.length].color})`,
                    }
                  : {}
              }
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="mr-2">{category.icon}</span>
              {category.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills display */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Active category detail */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <TiltCard className="h-full">
              <div className="bg-[#141414] border border-[#262626] rounded-2xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">
                    {skillCategories[activeCategory].icon}
                  </span>
                  <div>
                    <h3 className="text-2xl font-bold">
                      {skillCategories[activeCategory].title}
                    </h3>
                    <p className="text-sm text-[#a1a1aa]">
                      {skillCategories[activeCategory].skills.length} skills
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  {skillCategories[activeCategory].skills.map(
                    (skill, index) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        color={skillCategories[activeCategory].color}
                        delay={index * 0.1}
                      />
                    ),
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* All categories grid */}
          <div className="grid grid-cols-2 gap-4">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1 }}
                onClick={() => setActiveCategory(index)}
                className={`cursor-pointer bg-[#141414] border rounded-2xl p-5 transition-all duration-300 ${
                  activeCategory === index
                    ? "border-[#a78bfa]/50 shadow-lg shadow-[#a78bfa]/10"
                    : "border-[#262626] hover:border-[#363636]"
                }`}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <h4 className="font-semibold mb-1">{category.title}</h4>
                <p className="text-xs text-[#a1a1aa]">
                  {category.skills
                    .slice(0, 3)
                    .map((s) => s.name)
                    .join(", ")}
                  {category.skills.length > 3 && "..."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
