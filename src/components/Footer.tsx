"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-[#262626]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-[#a1a1aa] text-sm">
            © {currentYear} Maitry Makwana. All rights reserved.
          </p>
          <p className="text-[#a1a1aa] text-sm flex items-center gap-1">
            Built with{" "}
            <span className="inline-block">
              <svg
                className="w-4 h-4 text-[#a78bfa]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            </span>{" "}
            and lots of ☕
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
