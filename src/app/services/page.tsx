"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Lightbulb,
  Boxes,
  Cloud,
  Workflow,
  BarChart3,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "strategy",
    icon: Lightbulb,
    title: "IT Strategy & Advisory",
    description:
      "We work with leadership to define a technology roadmap that supports business goals, fits the budget, and accounts for where the organization is today. This includes current-state assessments, vendor evaluation, architecture planning, and prioritization of initiatives based on impact and feasibility.",
    deliverables: [
      "Technology roadmap",
      "Vendor analysis",
      "Budget and timeline planning",
      "Risk assessment",
      "Stakeholder alignment",
    ],
  },
  {
    id: "architecture",
    icon: Boxes,
    title: "Systems Architecture & Design",
    description:
      "End-to-end system design — from infrastructure topology to application architecture. We design solutions that balance performance, reliability, and maintainability, whether you're modernizing legacy systems or building from scratch.",
    deliverables: [
      "Architecture blueprints",
      "System topology design",
      "Integration mapping",
      "Scalability planning",
      "Technical specifications",
    ],
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Cloud migration, hybrid infrastructure design, and environment optimization across AWS, Azure, and GCP. We help you choose the right platform, design the right architecture, and execute the migration without disrupting operations.",
    deliverables: [
      "Cloud migration plan",
      "Hybrid architecture design",
      "Cost optimization",
      "Security hardening",
      "Disaster recovery planning",
    ],
  },
  {
    id: "implementation",
    icon: Workflow,
    title: "Implementation & Integration",
    description:
      "Software deployment, API integration, and workflow automation. We connect your tools, eliminate manual gaps, and ensure that new systems work with your existing environment — not against it.",
    deliverables: [
      "Software deployment",
      "API integration",
      "Workflow automation",
      "Data migration",
      "User acceptance testing",
    ],
  },
  {
    id: "data",
    icon: BarChart3,
    title: "Data & Analytics",
    description:
      "Data pipeline design, BI implementation, and analytics strategy. We help organizations turn operational data into decision-ready insight — from building the infrastructure to designing the dashboards.",
    deliverables: [
      "Data pipeline architecture",
      "BI dashboard implementation",
      "Analytics strategy",
      "Data governance framework",
      "Reporting automation",
    ],
  },
  {
    id: "managed",
    icon: ShieldCheck,
    title: "Managed Services",
    description:
      "Ongoing monitoring, maintenance, and support to keep your systems running and your team focused on the business. We handle incident response, patch management, performance tuning, and proactive optimization.",
    deliverables: [
      "24/7 monitoring",
      "Incident response",
      "Patch management",
      "Performance optimization",
      "Monthly reporting",
    ],
  },
];

export default function ServicesPage() {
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
              Services built for organizations that need technology to work
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              From strategy through implementation and ongoing support — we cover the full lifecycle.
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
                <Link href="/how-it-works">Our Approach</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-spacing">
        <div className="container">
          <div className="space-y-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="card card-padding scroll-mt-24"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-semibold text-white mb-4">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((d) => (
                          <Badge
                            key={d}
                            variant="secondary"
                            className="bg-primary/10 text-primary border-primary/20"
                          >
                            {d}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing border-t border-white/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center narrow-wrapper"
          >
            <h2 className="text-section-hero mb-6">
              Ready to move forward?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Tell us about your project and we will outline a path forward.
            </p>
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
