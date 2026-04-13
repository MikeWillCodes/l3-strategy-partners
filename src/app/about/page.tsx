"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const stats = [
  { label: "Based in", value: "Houston, TX" },
  { label: "Focus", value: "SMB & Mid-Market" },
  { label: "Model", value: "Strategy \u2192 Delivery" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Prose Section */}
      <section className="section-spacing">
        <div className="container">
          <div className="narrow-wrapper">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-page-hero mb-10 text-center"
            >
              About L3 Strategy Partners
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-6 text-lg text-white/85 leading-relaxed"
            >
              <p>
                L3 Strategy Partners is a Houston-based IT consulting firm that helps organizations plan, architect, and implement technology solutions. We work with SMB and mid-market companies — typically 50 to 500 employees — that have outgrown ad-hoc IT decisions but don&apos;t need a Big Four engagement.
              </p>
              <p>
                We started L3 because too many organizations get sold technology they don&apos;t need by consultants who disappear after the slide deck. Strategy without implementation is shelf-ware. Implementation without strategy is rework. We do both — and we stay accountable through delivery.
              </p>
              <p>
                Our team brings backgrounds in product management, systems engineering, cloud architecture, and software development. We&apos;ve built and shipped systems across healthcare, energy, manufacturing, financial services, and education. That cross-industry experience means we bring pattern recognition to your problem — not a one-size-fits-all playbook.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding text-center"
              >
                <p className="text-sm text-white/60 uppercase tracking-widest mb-2">
                  {stat.label}
                </p>
                <p className="text-xl font-semibold text-white">{stat.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center narrow-wrapper"
          >
            <h2 className="text-section-hero mb-8">Ready to move forward?</h2>
            <Button asChild size="lg">
              <Link href="/contact">
                Start a Conversation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
