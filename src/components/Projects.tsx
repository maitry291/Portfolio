"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Finsible",
    description:
      "Personal finance platform with a web app and backend service focused on secure auth, smooth large-data UX, and accurate settlement logic.",
    longDescription:
      "Built with React, TanStack Query, Spring Boot, and PostgreSQL. Designed for high-volume financial data workflows with optimized caching, optimistic updates, and secure session handling.",
    highlights: [
      "Decoupled server and UI state using TanStack Query with caching and optimistic updates to reduce redundant network fetches.",
      "Engineered infinite scrolling, offset pagination, and debouncing hooks for large datasets without UI jank.",
      "Replaced localStorage auth with OAuth 2.0 + Google Sign-In, HTTP-only secure cookies, and signed JWTs.",
      "Built a FIFO settlement engine with a 3-tier relational schema and immutable audit logging.",
    ],
    tech: [
      "React",
      "TanStack Query",
      "Tailwind CSS",
      "Spring Boot",
      "PostgreSQL",
      "OAuth 2.0",
      "JWT",
    ],
    status: "Ongoing",
    featured: true,
    color: "#a78bfa",
    metrics: [
      { label: "User Experience", value: "Infinite Scroll" },
      { label: "Auth", value: "OAuth 2.0 + JWT" },
      { label: "Settlement", value: "FIFO Engine" },
    ],
    projectUrl: "https://github.com/finsible",
    repoUrl: "https://github.com/finsible",
  },
  {
    title: "Config Migration Utility",
    description:
      "Designed and built a migration utility that automated customer config migrations from legacy structures to versioned configurations.",
    longDescription:
      "Built at o9 Solutions by owning schema design, API layer, and version control logic. Reduced migration cycles from days of manual effort to hours and won CTO's Favorite at the company hackathon.",
    tech: ["Java", "Spring Boot", "REST APIs", "Versioned Configs"],
    status: "CTO's Favorite",
    featured: false,
    color: "#60a5fa",
    projectUrl:
      "https://drive.google.com/file/d/1dlHR8KC4vbnad4CxsUowur6ee4dAegK4/view?usp=sharing",
  },
  {
    title: "Aurora Crypto Benchmarking",
    description:
      "Benchmarked encryption libraries and SIMD test workloads for AWS Aurora storage to improve secure read/write performance.",
    longDescription:
      "Internship project at Amazon that validated approximately 10-12% write latency and 4% read latency improvements in EC2 pre-production environments.",
    tech: ["AWS Aurora", "SIMD", "EC2", "Performance Testing"],
    status: "Internship Project",
    featured: false,
    color: "#34d399",
    projectUrl:
      "https://drive.google.com/file/d/1jdU_eNEsqGaE5HaQQb4TLL5_ymPXpkOB/view?usp=sharing",
  },
];

// Animated project card with hover effects
function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: (typeof projects)[0];
  index: number;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 28 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 28 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (reduceMotion) return;
    x.set(0);
    y.set(0);
  };

  const primaryUrl = project.projectUrl ?? project.repoUrl;
  const secondaryUrl =
    project.repoUrl && project.repoUrl !== primaryUrl
      ? project.repoUrl
      : undefined;

  if (project.featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="md:col-span-2"
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            reduceMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="relative bg-linear-to-br from-[#141414] to-[#0a0a0a] border border-[#262626] rounded-3xl p-8 md:p-10 overflow-hidden group hover:border-[#363636] transition-colors duration-500"
        >
          {/* Animated gradient border on hover */}
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at ${glareX} ${glareY}, ${project.color}15 0%, transparent 50%)`,
            }}
          />

          {/* Content */}
          <div className="relative z-10 md:flex md:items-start md:gap-12">
            <div className="flex-1">
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#a78bfa]/30 bg-[#a78bfa]/10 mb-4"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a78bfa] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#a78bfa]"></span>
                </span>
                <span className="text-xs text-[#a78bfa] font-medium">
                  {project.status}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 }}
                className="text-2xl md:text-4xl font-bold mb-4 group-hover:text-[#a78bfa] transition-colors duration-300"
              >
                {project.title}
              </motion.h3>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                className="text-[#a1a1aa] text-lg leading-relaxed mb-6"
              >
                {project.description}
              </motion.p>

              {project.longDescription && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.7 }}
                  className="text-[#a1a1aa]/70 text-sm leading-relaxed mb-6"
                >
                  {project.longDescription}
                </motion.p>
              )}

              {project.highlights?.length ? (
                <motion.ul
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.75 }}
                  className="text-[#a1a1aa]/80 text-sm leading-relaxed mb-6 list-disc pl-5 space-y-2"
                >
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </motion.ul>
              ) : null}

              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-2 mb-8"
              >
                {project.tech.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.9 + i * 0.05 }}
                    className="px-3 py-1.5 text-sm rounded-lg bg-[#1a1a1a] text-[#fafafa] border border-[#262626] hover:border-[#a78bfa]/50 hover:bg-[#a78bfa]/10 transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </motion.div>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1 }}
                className="flex gap-4"
              >
                {primaryUrl ? (
                  <motion.a
                    href={primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 bg-linear-to-r from-[#a78bfa] to-[#60a5fa] text-[#0a0a0a] font-medium rounded-xl flex items-center gap-2 hover:shadow-lg hover:shadow-[#a78bfa]/25 transition-shadow"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    {project.projectUrl ? "View Project" : "View Repository"}
                  </motion.a>
                ) : null}

                {secondaryUrl ? (
                  <motion.a
                    href={secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-3 border border-[#262626] text-[#fafafa] font-medium rounded-xl flex items-center gap-2 hover:bg-[#141414] hover:border-[#363636] transition-all"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Source Code
                  </motion.a>
                ) : null}
              </motion.div>
            </div>

            {/* Metrics / Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="hidden md:block w-72 shrink-0"
            >
              <div className="bg-[#0a0a0a] border border-[#262626] rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>

                {project.metrics?.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-sm text-[#a1a1aa]">
                      {metric.label}
                    </span>
                    <span className="text-lg font-bold text-[#a78bfa]">
                      {metric.value}
                    </span>
                  </div>
                ))}

                <div className="pt-4 border-t border-[#262626]">
                  <div className="flex items-center gap-2 text-sm text-[#a1a1aa]">
                    <div className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
                    Production-focused
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-4 right-4 text-6xl opacity-5 font-bold">
            01
          </div>
        </motion.div>
      </motion.div>
    );
  }

  // Regular project card
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative bg-[#141414] border border-[#262626] rounded-2xl p-6 h-full group hover:border-[#363636] transition-all duration-300 overflow-hidden"
      >
        {/* Hover glow */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${glareX} ${glareY}, ${project.color}10 0%, transparent 50%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <span
              className="px-2 py-0.5 text-xs rounded-full border"
              style={{
                borderColor: `${project.color}50`,
                backgroundColor: `${project.color}15`,
                color: project.color,
              }}
            >
              {project.status}
            </span>
            {primaryUrl ? (
              <motion.a
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 45 }}
                className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center"
              >
                <svg
                  className="w-4 h-4 text-[#a1a1aa]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </motion.a>
            ) : (
              <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] flex items-center justify-center opacity-40">
                <svg
                  className="w-4 h-4 text-[#a1a1aa]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </div>
            )}
          </div>

          <h3 className="text-xl font-semibold mb-3 group-hover:text-[#a78bfa] transition-colors">
            {project.title}
          </h3>
          <p className="text-[#a1a1aa] text-sm leading-relaxed mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-[#0a0a0a] text-[#a1a1aa] border border-[#262626]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Card number */}
        <div className="absolute bottom-4 right-4 text-4xl opacity-5 font-bold">
          {String(index + 1).padStart(2, "0")}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="py-24 px-6 relative overflow-hidden"
      ref={ref}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#a78bfa]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#60a5fa]/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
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
            <span className="text-[#a78bfa]">{"{"}</span>
            <span className="text-sm text-[#a1a1aa]">Projects</span>
            <span className="text-[#a78bfa]">{"}"}</span>
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Things I&apos;ve built
          </h2>
          <p className="text-[#a1a1aa] max-w-2xl mx-auto">
            Selected product and platform work spanning secure finance flows,
            enterprise migration tooling, and low-level performance
            benchmarking.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-[#a1a1aa] mb-4">Want to see more of my work?</p>
          <motion.a
            href="https://github.com/maitry291"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#262626] rounded-full text-[#fafafa] hover:bg-[#141414] hover:border-[#363636] transition-all"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            View GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
