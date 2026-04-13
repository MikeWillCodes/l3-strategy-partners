"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { FeatureCard } from "@/components/site/FeatureCard";
import { LogosMarquee } from "@/components/site/LogosMarquee";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
    icon: Lightbulb,
    title: "IT Strategy & Advisory",
    description: "Technology roadmaps, vendor evaluation, and architecture planning aligned to your business objectives and budget.",
  },
  {
    icon: Boxes,
    title: "Systems Architecture & Design",
    description: "End-to-end system design — from infrastructure topology to application architecture — built for performance and scale.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description: "Cloud migration, hybrid infrastructure design, and environment optimization across AWS, Azure, and GCP.",
  },
  {
    icon: Workflow,
    title: "Implementation & Integration",
    description: "Software deployment, API integration, and workflow automation that connects your tools and eliminates manual gaps.",
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    description: "Data pipeline design, BI implementation, and analytics strategy to turn operational data into decision-ready insight.",
  },
  {
    icon: ShieldCheck,
    title: "Managed Services",
    description: "Ongoing monitoring, maintenance, and support to keep your systems running and your team focused on the business.",
  },
];

const phases = [
  {
    step: "01",
    title: "Discover",
    description: "We listen first. Stakeholder interviews, system audits, and gap analysis to understand where you are and where you need to go.",
  },
  {
    step: "02",
    title: "Design",
    description: "A clear roadmap with architecture decisions, vendor recommendations, and a realistic budget and timeline.",
  },
  {
    step: "03",
    title: "Deliver",
    description: "We build, configure, integrate, and deploy — with structured project management and direct access to the team doing the work.",
  },
];

const valueProps = [
  {
    title: "Business-first thinking",
    description: "Technology decisions start with your goals, not with a product pitch.",
  },
  {
    title: "Implementation, not just slides",
    description: "We build and deploy. Every engagement produces working systems, not shelf-ware strategy decks.",
  },
  {
    title: "Right-sized for your org",
    description: "Enterprise-grade methodology without the enterprise price tag or timeline bloat.",
  },
  {
    title: "Accountable delivery",
    description: "Fixed scope, clear milestones, and direct access to the people doing the work.",
  },
];

const faqs = [
  {
    question: "What size organizations do you work with?",
    answer: "We focus on SMB and mid-market organizations, typically 50 to 500 employees. Large enough to have real technology complexity, small enough that every dollar and decision matters.",
  },
  {
    question: "Do you work with specific technology platforms?",
    answer: "We are platform-agnostic. We recommend and implement the tools that fit your requirements, budget, and team — not the ones that pay us a referral fee.",
  },
  {
    question: "How are engagements structured?",
    answer: "Most engagements are either fixed-fee projects with defined scope and milestones, or monthly retainers for ongoing advisory and managed services.",
  },
  {
    question: "Where are you located?",
    answer: "We are based in the Houston, TX metro area with national coverage. Most of our work is done remotely, with on-site visits as needed.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "L3 Strategy Partners",
            description: "IT consulting, strategy, design, and implementation firm helping organizations architect, build, and scale technology solutions.",
            areaServed: "United States",
            serviceType: "IT Consulting",
            url: "https://l3strategypartners.com",
          }),
        }}
      />

      {/* Hero Section */}
      <Hero />

      {/* Capabilities Strip */}
      <LogosMarquee />

      {/* Section 1 — What we do */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">What we do</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              End-to-end technology consulting — from strategy through implementation and ongoing support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {services.map((service, index) => (
              <FeatureCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 2 — How we work */}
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
              A straightforward process that moves from understanding to action.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding h-full"
              >
                <span className="font-mono text-primary text-sm font-semibold">
                  {phase.step}
                </span>
                <h3 className="text-xl font-semibold text-white mt-3 mb-3">
                  {phase.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {phase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Why L3 */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Why L3</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12 max-w-3xl mx-auto">
            {valueProps.map((prop, index) => (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding h-full"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  {prop.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {prop.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — FAQs */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">FAQs</h2>
          </motion.div>

          <div className="max-w-3xl mx-auto mt-10 card card-padding">
            <Accordion type="single" collapsible>
              {faqs.map((faq) => (
                <AccordionItem key={faq.question} value={faq.question}>
                  <AccordionTrigger className="text-base text-white">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Section 5 — Closing CTA */}
      <section className="section-spacing border-t border-white/10">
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
