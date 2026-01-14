"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const resultCards = [
  {
    title: "AP duplicate payments",
    summary: "Example findings from Accounts Payable (AP) data showing duplicate invoices and unapplied credits."
  },
  {
    title: "SaaS and cloud cleanup",
    summary: "Example findings from Software as a Service (SaaS) and cloud bills with unused licenses and tier mismatches."
  },
  {
    title: "Telecom billing errors",
    summary: "Example findings for circuit and mobility invoices with inactive lines and rate mismatches."
  },
  {
    title: "Freight and parcel credits",
    summary: "Example findings on late delivery credits, accessorials, and duplicate freight bills."
  },
  {
    title: "Contract compliance",
    summary: "Example findings for pricing, rebates, and Service Level Agreement (SLA) credits not applied."
  }
];

export default function ResultsPage() {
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
              Results without inflated claims
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              We share anonymized examples to illustrate the recovery opportunities we typically uncover.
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

      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Example findings</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Example findings are provided for illustration only. We do not publish client outcomes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {resultCards.map((card) => (
              <div key={card.title} className="card card-padding">
                <h3 className="text-xl font-semibold text-white mb-3">{card.title}</h3>
                <p className="text-muted-foreground">{card.summary}</p>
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
              Ready to see what is hiding in your spend?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We will validate recovery potential before any heavy lift from your team.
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
