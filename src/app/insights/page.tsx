"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const posts = [
  {
    slug: "spend-recovery-data-exports",
    title: "The minimum data exports needed for a recovery estimate",
    excerpt: "A practical checklist of ERP and AP exports that speed up recovery analysis without overwhelming your team.",
    category: "Recovery Readiness",
    date: "Jan 2026",
    readTime: "5 min read"
  },
  {
    slug: "saas-renewal-risk",
    title: "How to spot SaaS renewal risk before it hits the budget",
    excerpt: "Key signals to flag unused licenses, auto-renewal traps, and tier pricing drift.",
    category: "SaaS Spend",
    date: "Jan 2026",
    readTime: "6 min read"
  },
  {
    slug: "contract-compliance-basics",
    title: "Contract compliance basics for finance teams",
    excerpt: "Where pricing and SLA credits leak, and how to close the gaps with minimal lift.",
    category: "Contract Compliance",
    date: "Jan 2026",
    readTime: "4 min read"
  }
];

export default function InsightsPage() {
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
              Insights for spend recovery leaders
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xl text-muted-foreground mb-8"
            >
              Practical guidance for CFOs, Controllers, and AP managers who want measurable recovery.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card card-padding h-full"
              >
                <p className="text-primary text-sm font-semibold mb-3">{post.category}</p>
                <h2 className="text-xl font-semibold text-white mb-3">{post.title}</h2>
                <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                <p className="text-sm text-white/70 mb-6">
                  {post.date} · {post.readTime}
                </p>
                <Link href={`/insights/${post.slug}`} className="text-primary font-medium">
                  Read the insight
                  <ArrowRight className="ml-2 inline h-4 w-4" />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
