"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const phases = [
  {
    step: "01",
    title: "Discovery & Assessment",
    description:
      "We start by understanding your organization — its goals, its systems, and its constraints. Stakeholder interviews, system audits, and gap analysis give us a complete picture of where you are and what needs to change.",
    outcomes: [
      "Stakeholder interviews",
      "System audit report",
      "Gap analysis",
      "Current-state documentation",
    ],
  },
  {
    step: "02",
    title: "Strategy & Design",
    description:
      "With a clear understanding of the current state, we build a roadmap. Architecture decisions, vendor recommendations, budget estimates, and a phased timeline — all documented and reviewed with your team before we move forward.",
    outcomes: [
      "Technology roadmap",
      "Architecture design",
      "Vendor recommendations",
      "Budget and timeline",
    ],
  },
  {
    step: "03",
    title: "Implementation",
    description:
      "We build, configure, integrate, and deploy. Structured project management with clear milestones, regular check-ins, and direct access to the engineers doing the work. No hand-offs to junior staff after the sale.",
    outcomes: [
      "Project management",
      "Build and configuration",
      "Integration and testing",
      "Deployment and go-live",
    ],
  },
  {
    step: "04",
    title: "Support & Optimization",
    description:
      "After launch, we monitor performance, resolve issues, and optimize. Monthly reviews ensure your systems continue to meet business needs as your organization evolves.",
    outcomes: [
      "Monitoring and alerting",
      "Issue resolution",
      "Performance optimization",
      "Monthly reviews",
    ],
  },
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
              Our approach
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              Four phases that take you from assessment through ongoing optimization — with clear deliverables at every step.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button asChild size="lg">
                <Link href="/contact">Start a Conversation</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Explore Services</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-8">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding"
              >
                <span className="font-mono text-primary text-sm font-semibold">
                  {phase.step}
                </span>
                <h2 className="text-2xl font-semibold text-white mt-2 mb-4">
                  {phase.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {phase.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {phase.outcomes.map((outcome) => (
                    <Badge
                      key={outcome}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-primary/20"
                    >
                      {outcome}
                    </Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
