"use client";

import { motion } from "framer-motion";

const spendAreas = [
  "Accounts Payable (AP) recovery",
  "Software as a Service (SaaS) and cloud",
  "Telecom circuits and mobility",
  "Freight and parcel accessorials",
  "Contract compliance and SLA credits",
  "Duplicate payments and overpayments",
  "Unused subscriptions and auto-renewals",
  "Enterprise Resource Planning (ERP) data",
  "Purchase Order (PO) matching",
  "Vendor credits and disputes"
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
          className="text-center text-white/85 mb-8 font-medium text-lg"
        >
          Where we find recoveries
        </motion.p>

        <div className="flex flex-wrap justify-center gap-3">
          {spendAreas.map((area) => (
            <span
              key={area}
              className="px-4 py-2 rounded-full border border-white/10 text-sm text-white/85 bg-panel/40"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
