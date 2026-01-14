import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";

export const metadata: Metadata = {
  title: "SaaS + Cloud Spend Recovery | L3 Strategy Partners",
  description: "Recover unused licenses, auto-renewals, and pricing errors across SaaS and cloud vendors.",
};

export default function SaaSCloudRecoveryPage() {
  return (
    <ServicePage
      title="SaaS + Cloud Spend Recovery"
      subtitle="Recover unused licenses, auto-renewals, and pricing errors across Software as a Service and cloud spend."
      summary="We review SaaS (Software as a Service) contracts, usage data, and billing files to surface shelfware, overprovisioned tiers, and renewal risks."
      bullets={[
        "Unused and inactive licenses",
        "Auto-renewals and missed cancellation windows",
        "Tier pricing misalignment vs actual usage",
        "Overlapping tools and duplicate subscriptions",
        "Cloud reserved capacity errors",
        "Shadow IT subscriptions and duplicate payments"
      ]}
      proofPoints={[
        "Example finding: licenses billed for inactive users across multiple departments",
        "Example finding: auto-renewals for tools with low active usage",
        "Example finding: cloud tier charges not aligned with consumption data"
      ]}
      faqs={[
        {
          question: "Do you need usage data from every tool?",
          answer: "No. We prioritize top vendors by spend and focus on the highest leakage categories first."
        },
        {
          question: "Can you help with upcoming renewals?",
          answer: "Yes. We flag renewals within 60 days so you can renegotiate or cancel with confidence."
        },
        {
          question: "What if we do not have usage exports?",
          answer: "We can start with invoices and contract terms, then request targeted usage data for the top findings."
        }
      ]}
      serviceParam="saas-cloud"
    />
  );
}
