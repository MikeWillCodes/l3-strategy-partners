"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, ClipboardCheck, Layers, Wifi, PackageCheck, FileSearch2 } from "lucide-react";

const services = [
  {
    title: "AP Recovery",
    description: "Duplicate payments, overpayments, and missed credits across Accounts Payable (AP).",
    bullets: ["Duplicate payments", "Overpayments", "Vendor credits", "Unapplied cash"],
    pageLink: "/services/ap-recovery",
    ctaLink: "/contact?service=ap-recovery"
  },
  {
    title: "SaaS + Cloud Spend Recovery",
    description: "Unused licenses, auto-renewals, and pricing errors across Software as a Service (SaaS) and cloud.",
    bullets: ["Shelfware", "Auto-renewals", "Tier pricing", "Usage drift"],
    pageLink: "/services/saas-cloud",
    ctaLink: "/contact?service=saas-cloud"
  },
  {
    title: "Telecom Recovery",
    description: "Circuit and mobility billing errors, inactive lines, and contract rate issues.",
    bullets: ["Inactive lines", "Billing errors", "Rate mismatches", "SLA credits"],
    pageLink: "/services/telecom",
    ctaLink: "/contact?service=telecom"
  },
  {
    title: "Freight and Parcel Recovery",
    description: "Accessorials, late delivery credits, duplicate freight bills, and incorrect surcharges.",
    bullets: ["Late delivery credits", "Accessorials", "Duplicate freight bills", "Carrier errors"],
    pageLink: "/services/freight-parcel",
    ctaLink: "/contact?service=freight-parcel"
  },
  {
    title: "Contract Compliance Reviews",
    description: "Pricing, Service Level Agreement (SLA) credits, and Purchase Order (PO) compliance audits.",
    bullets: ["Pricing compliance", "SLA credits", "PO matching", "Contract terms"],
    pageLink: "/services/contract-compliance",
    ctaLink: "/contact?service=contract-compliance"
  }
];

const icons = [ClipboardCheck, Layers, Wifi, PackageCheck, FileSearch2];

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
              Spend recovery services that return cash to finance teams
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              L3 targets high leakage categories with minimal data pulls and results-based fee options.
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

      {/* Services Grid */}
      <section className="section-spacing">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card card-padding hover:bg-panel-strong transition-colors duration-300"
                >
                  <div className="flex flex-col gap-4 h-full">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    
                    <div className="flex flex-col gap-4 flex-1">
                      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed flex-1">{service.description}</p>
                      <ul className="space-y-2">
                        {service.bullets.map((bullet) => (
                          <li key={bullet} className="text-sm text-white/85">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col gap-3 mt-auto">
                        <Button asChild>
                          <Link href={service.ctaLink}>
                            Get a Recovery Estimate
                            <ArrowRight className="ml-2 w-4 h-4" />
                          </Link>
                        </Button>
                        <Link href={service.pageLink} className="text-primary text-sm font-medium hover:underline">
                          See service details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagement Options */}
      <section className="section-spacing border-y border-white/10 bg-panel/20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-section-hero mb-6">Engagement options</h2>
            <p className="text-xl text-muted-foreground narrow-wrapper">
              Choose a fee model that aligns with your recovery goals and internal capacity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
            {[
              {
                title: "Contingency",
                detail: "Fees are tied to recovered dollars. Best for quick wins with minimal fixed cost."
              },
              {
                title: "Hybrid",
                detail: "Lower contingency plus a modest base to cover deeper audits and continuous follow up."
              },
              {
                title: "Retainer",
                detail: "Ongoing recovery management and control recommendations for long-term savings."
              }
            ].map((option) => (
              <div key={option.title} className="card card-padding text-center">
                <h3 className="text-xl font-semibold text-white mb-3">{option.title}</h3>
                <p className="text-muted-foreground">{option.detail}</p>
              </div>
            ))}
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
              Ready to quantify recoverable cash?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We deliver a clear estimate and a prioritized recovery plan.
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