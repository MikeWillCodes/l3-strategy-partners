"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThreeStepProcess } from "@/components/graphics/ThreeStepProcess";
import { ArrowRight, ShieldCheck, Users, Clock } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "Minimal lift",
    detail: "We request targeted exports and manage analysis and vendor follow up."
  },
  {
    icon: ShieldCheck,
    title: "Evidence-backed claims",
    detail: "Every recovery claim is documented and approved before outreach."
  },
  {
    icon: Users,
    title: "Finance-first delivery",
    detail: "Built for CFOs, Controllers, and AP leaders who need clear ROI."
  }
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="section-spacing">
        <div className="container">
          <div className="narrow-wrapper text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-page-hero mb-6"
            >
              How spend recovery works
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              A simple three-step process that turns billing errors into recovered cash.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg">
                <Link href="/contact?intent=recovery-estimate">Get a Recovery Estimate</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact?intent=how-it-works">See How It Works</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three-Step Process */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Our 3-step recovery process</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Data pull, recovery analysis, and recovery execution with full visibility.
            </p>
          </motion.div>

          <div className="mt-12">
            <ThreeStepProcess />
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Designed for finance teams</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="card card-padding text-center">
                <benefit.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing border-t border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center narrow-wrapper"
          >
            <h2 className="text-section-hero mb-6">
              Ready to quantify recovery potential?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We will estimate recoverable dollars and prioritize the highest value claims.
            </p>
            <Button asChild size="lg">
              <Link href="/contact?intent=recovery-estimate">
                Get a Recovery Estimate
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
