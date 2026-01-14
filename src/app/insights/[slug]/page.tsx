import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const posts = {
  "spend-recovery-data-exports": {
    title: "The minimum data exports needed for a recovery estimate",
    description: "A checklist of ERP and AP exports that speed recovery analysis.",
    date: "Jan 2026",
    readTime: "5 min read",
    content: [
      "Start with ERP (Enterprise Resource Planning) and AP (Accounts Payable) exports that cover vendor invoices, payments, and open credits. This is enough to scope recovery potential without a heavy lift.",
      "Focus on the last 12 to 24 months. That range typically captures duplicates, missed credits, and contract rate mismatches without forcing deep archive pulls.",
      "Include vendor master data and basic contract lists so we can align invoice rates to contracted terms and Service Level Agreement (SLA) credits."
    ],
    checklist: [
      "AP invoice register with invoice number, vendor, date, amount",
      "AP payment register with payment date and payment method",
      "Open credits and unapplied cash summary",
      "Vendor master list with IDs and payment terms",
      "Top vendor contracts or rate cards where available"
    ]
  },
  "saas-renewal-risk": {
    title: "How to spot SaaS renewal risk before it hits the budget",
    description: "Signals that indicate unused licenses and auto-renewal exposure.",
    date: "Jan 2026",
    readTime: "6 min read",
    content: [
      "SaaS (Software as a Service) renewal risk is often hidden in usage drift and tier misalignment. Look for tools with falling active usage and rising seat counts.",
      "Auto-renewals are a common leakage point. Track renewal dates and cancellation windows for your top ten vendors by spend.",
      "Compare license counts to active users. The gap is often the fastest path to savings and recovery."
    ],
    checklist: [
      "Top SaaS vendors by spend with renewal dates",
      "Active user counts vs licensed seats",
      "Billing tiers and contract commitments",
      "List of auto-renewal clauses and notice windows"
    ]
  },
  "contract-compliance-basics": {
    title: "Contract compliance basics for finance teams",
    description: "Where pricing and SLA credits leak and how to close the gaps.",
    date: "Jan 2026",
    readTime: "4 min read",
    content: [
      "Contract compliance reviews compare invoiced rates to contract terms. Pricing errors and missed SLA credits are common and usually recoverable.",
      "Start with a short list of contracts tied to your highest spend categories. These yield the fastest recoveries.",
      "Match Purchase Orders (PO) and invoice data to identify where pricing or discounts are not applied."
    ],
    checklist: [
      "Signed contracts and amendments",
      "Rate cards and pricing schedules",
      "SLA terms and credit clauses",
      "PO and invoice matching data"
    ]
  }
} as const;

type PostKey = keyof typeof posts;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = posts[resolvedParams.slug as PostKey];
  if (!post) {
    return {};
  }
  return {
    title: `${post.title} | L3 Strategy Partners`,
    description: post.description
  };
}

export default async function InsightPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = posts[resolvedParams.slug as PostKey];
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-16">
      <section className="section-spacing">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-page-hero mb-6">{post.title}</h1>
            <p className="text-muted-foreground mb-6">
              {post.date} · {post.readTime}
            </p>
            <div className="space-y-6 text-lg text-muted-foreground">
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="card card-padding mt-10">
              <h2 className="text-xl font-semibold text-white mb-4">Checklist</h2>
              <ul className="space-y-2 text-muted-foreground">
                {post.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg">
                <Link href="/contact?intent=recovery-estimate">
                  Get a Recovery Estimate
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/insights">Back to Insights</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
