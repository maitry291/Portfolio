"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const awards = [
  {
    title: "o9 Hackathon Winner - CTO's Favorite",
    issuer: "o9 Solutions",
    label: "Winner",
    link: "https://drive.google.com/file/d/1dlHR8KC4vbnad4CxsUowur6ee4dAegK4/view?usp=sharing",
  },
  {
    title: "o9 Solutions Spot Award",
    issuer: "o9 Solutions",
    label: "Recognition",
    link: "https://drive.google.com/file/d/1Mevbd5DWDoes1iZ_RoSPWGc2SNwGklb5/view?usp=sharing",
  },
  {
    title: "Flipkart Runway - Season 2",
    issuer: "Flipkart",
    label: "Program",
    link: "https://drive.google.com/file/d/10xEYEo0GCFCO6o8LMUhhY9jsI_sGBn3Q/view?usp=sharing",
  },
  {
    title: "MyCaptain Java Programming Workshop",
    issuer: "MyCaptain",
    label: "Certification",
    link: "https://drive.google.com/file/d/1G7uEnt3jALLqcluVkQ9N-bDCPpfYwUmZ/view?usp=drivesdk",
  },
];

export default function Awards() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="awards" className="py-24 px-6 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#a78bfa] text-sm tracking-widest uppercase mb-2">
            Awards & Certifications
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Milestones I am proud of
          </h2>
          <p className="text-[#a1a1aa] max-w-2xl mx-auto">
            Recognitions and learning credentials that shaped my engineering
            journey.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-[#141414] border border-[#262626] rounded-2xl p-6 hover:border-[#363636] transition-colors"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="px-2 py-0.5 text-xs rounded-full bg-[#a78bfa]/20 text-[#a78bfa]">
                  {award.label}
                </span>
                <span className="text-xs text-[#a1a1aa]">{award.issuer}</span>
              </div>

              <h3 className="text-lg font-semibold text-[#fafafa] mb-4 leading-snug">
                {award.title}
              </h3>

              <motion.a
                href={award.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 3 }}
                className="inline-flex items-center gap-2 text-sm text-[#60a5fa] hover:text-[#93c5fd] transition-colors"
              >
                View credential
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
