"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { FeatureCard } from "@/components/site/FeatureCard";
import { LogosMarquee } from "@/components/site/LogosMarquee";
import { ThreeStepProcess } from "@/components/graphics/ThreeStepProcess";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

import { 
  ClipboardCheck, 
  Layers, 
  Wifi, 
  PackageCheck,
  FileSearch2,
  ShieldCheck,
  ArrowRight
} from "lucide-react";

const features = [
  {
    icon: ClipboardCheck,
    title: "AP Recovery",
    description: "Duplicate payments, overpayments, missed credits, and unapplied vendor balances across Accounts Payable (AP)."
  },
  {
    icon: Layers,
    title: "SaaS + Cloud Spend Recovery",
    description: "Unused licenses, shelfware, auto-renewals, and tier pricing errors in Software as a Service (SaaS) and cloud."
  },
  {
    icon: Wifi,
    title: "Telecom Recovery",
    description: "Circuit and mobility billing errors, inactive lines, and contract rate mismatches."
  },
  {
    icon: PackageCheck,
    title: "Freight and Parcel Recovery",
    description: "Accessorials, late delivery credits, duplicate freight bills, and incorrect surcharges."
  },
  {
    icon: FileSearch2,
    title: "Contract Compliance Reviews",
    description: "Pricing, Service Level Agreement (SLA) credits, and Purchase Order (PO) adherence audits."
  },
  {
    icon: ShieldCheck,
    title: "Leakage Controls",
    description: "Process fixes that prevent repeat losses without adding overhead to your team."
  }
];

const exampleFindings = [
  {
    title: "Duplicate and overpayment recovery",
    detail: "Example finding: duplicate vendor invoices across AP and vendor portals with credits available."
  },
  {
    title: "Unused subscription cleanup",
    detail: "Example finding: overlapping SaaS licenses and auto-renewals that are not tied to active users."
  },
  {
    title: "Contract and SLA credits",
    detail: "Example finding: missed SLA credits and rate mismatches vs contract pricing."
  }
];

const faqs = [
  {
    question: "How much time do we need to commit?",
    answer: "Minimal. We request targeted exports and a short review to validate data sources. Your team stays focused on core finance operations."
  },
  {
    question: "What data do you need?",
    answer: "We start with ERP (Enterprise Resource Planning) and AP (Accounts Payable) exports, plus vendor invoices, contracts, and PO (Purchase Order) data where available."
  },
  {
    question: "How do fees work?",
    answer: "We offer contingency, hybrid, or retainer options. Fees align with the value recovered and the scope of work."
  },
  {
    question: "Do you work outside Houston?",
    answer: "Yes. We are Houston-based with national coverage."
  }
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
            description: "Spend recovery firm that recovers cash from billing errors, duplicate payments, contract non-compliance, and unused subscriptions.",
            areaServed: "United States",
            serviceType: "Spend Recovery",
            url: "https://l3strategypartners.com"
          })
        }}
      />
      {/* Hero Section */}
      <Hero />

      {/* Coverage Section */}
      <LogosMarquee />

      {/* Services Overview Section */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">
              Spend recovery services built for finance teams
            </h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Recovery specialists who find, validate, and collect missed credits and overpayments with low lift for your team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">
              How recovery works
            </h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Three steps, minimal disruption, and a clear ROI path from day one.
            </p>
          </motion.div>

          <div className="mt-12">
            <ThreeStepProcess />
          </div>
        </div>
      </section>

      {/* Example Findings Section */}
      <section className="section-spacing">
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
              These examples illustrate the types of recoveries we surface. No client outcomes are listed.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {exampleFindings.map((finding, index) => (
              <motion.div
                key={finding.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding h-full"
              >
                <h3 className="text-xl font-semibold text-white mb-3">{finding.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{finding.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Options Section */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Low lift, results-based options</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Choose a fee structure that matches your internal capacity and recovery goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {[
              {
                title: "Contingency",
                description: "Fees tied to recovered dollars. Ideal when you want upside with minimal fixed cost."
              },
              {
                title: "Hybrid",
                description: "Lower contingency with a modest monthly base for deeper audits and faster execution."
              },
              {
                title: "Retainer",
                description: "Fixed monthly support for ongoing recovery and controls monitoring."
              }
            ].map((option) => (
              <div key={option.title} className="card card-padding text-center">
                <h3 className="text-xl font-semibold text-white mb-3">{option.title}</h3>
                <p className="text-muted-foreground">{option.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-spacing">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">FAQs</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Direct answers to help you scope a recovery estimate.
            </p>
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

      {/* Closing CTA */}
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
              Get a clear recovery estimate in weeks, not months
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We handle analysis and vendor follow up so your team can focus on running finance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/contact?intent=recovery-estimate">
                  Get a Recovery Estimate
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact?intent=how-it-works">See How It Works</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
