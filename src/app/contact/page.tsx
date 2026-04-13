"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { ContactForm } from "@/components/forms/ContactForm";

export default function ContactPage() {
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
              Let&apos;s <span className="text-gradient">talk</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground"
            >
              Tell us about your project or technology challenge. We&apos;ll respond within one business day.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="section-spacing">
        <div className="container">
          <div className="max-w-[680px] mx-auto">
            <Suspense fallback={<div className="text-white/70">Loading form...</div>}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Footer text */}
      <section className="pb-16">
        <div className="container">
          <p className="text-center text-white/60 text-sm">
            Houston, TX &middot; info@l3strategypartners.com
          </p>
        </div>
      </section>
    </div>
  );
}
