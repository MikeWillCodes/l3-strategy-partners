"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Target, Users } from "lucide-react";

const principles = [
  {
    icon: Target,
    title: "Recovery first",
    description: "Every engagement starts with a clear recovery estimate and a prioritized claim list."
  },
  {
    icon: ShieldCheck,
    title: "Evidence driven",
    description: "We document each claim with data from ERP, AP, and vendor portals."
  },
  {
    icon: Users,
    title: "Low lift delivery",
    description: "We handle analysis and vendor follow up so finance teams stay focused."
  }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-16">
      <section className="section-spacing">
        <div className="container">
          <div className="narrow-wrapper text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-page-hero mb-6"
            >
              Spend recovery specialists based in Houston
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              We help finance teams recover cash from billing errors, duplicate payments, contract non-compliance, and unused subscriptions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Button asChild size="lg">
                <Link href="/contact?intent=recovery-estimate">
                  Get a Recovery Estimate
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">How we work</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              A direct, ROI-focused approach that keeps finance teams in control.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {principles.map((principle) => (
              <div key={principle.title} className="card card-padding text-center">
                <principle.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{principle.title}</h3>
                <p className="text-muted-foreground">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center narrow-wrapper"
          >
            <h2 className="text-section-hero mb-6">
              Finance leaders rely on clear outcomes
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We support CFOs, Controllers, and AP leaders with recovery-focused analysis and measured execution.
            </p>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact?intent=how-it-works">See How It Works</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}