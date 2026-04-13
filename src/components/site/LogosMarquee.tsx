"use client";

import { motion } from "framer-motion";

const capabilities = [
  "IT Strategy",
  "Cloud Architecture",
  "Systems Integration",
  "Data & Analytics",
  "Cybersecurity",
  "Network Design",
  "Software Implementation",
  "Infrastructure Modernization",
  "Digital Transformation",
  "Managed Services",
];

export function LogosMarquee() {
  return (
    <section className="py-16 border-y border-white/10 mt-8">
      <div className="container">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-white/60 mb-8 font-medium text-sm uppercase tracking-widest"
        >
          Capabilities
        </motion.p>

        <div className="flex flex-wrap justify-center gap-3">
          {capabilities.map((cap) => (
            <span
              key={cap}
              className="px-4 py-2 rounded-full border border-white/10 text-sm text-white/85 bg-panel/40"
            >
              {cap}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
