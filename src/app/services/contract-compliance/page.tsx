import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";

export const metadata: Metadata = {
  title: "Contract Compliance Reviews | L3 Strategy Partners",
  description: "Recover missed credits and pricing errors with contract compliance reviews.",
};

export default function ContractCompliancePage() {
  return (
    <ServicePage
      title="Contract Compliance Reviews"
      subtitle="Recover missed credits and pricing errors through contract compliance audits."
      summary="We compare invoices and purchasing data to contract terms, rate cards, and Service Level Agreements (SLAs) to find recoverable credits."
      bullets={[
        "Pricing compliance vs contract terms",
        "SLA credit enforcement",
        "Rebate and volume tier validation",
        "Purchase Order (PO) compliance",
        "Missed credits and allowances",
        "Renewal and term clause reviews"
      ]}
      proofPoints={[
        "Example finding: contract rate card not applied to billed invoices",
        "Example finding: SLA penalties not credited after service failures",
        "Example finding: volume tier discounts not applied at renewal"
      ]}
      faqs={[
        {
          question: "Do you need the original contracts?",
          answer: "Yes. We review signed agreements, amendments, and rate cards to validate invoice compliance."
        },
        {
          question: "Can you focus on a single vendor?",
          answer: "Yes. We can scope by vendor or category and expand after initial findings."
        },
        {
          question: "How do you handle disputed terms?",
          answer: "We document evidence and align with your legal and procurement teams before vendor outreach."
        }
      ]}
      serviceParam="contract-compliance"
    />
  );
}
