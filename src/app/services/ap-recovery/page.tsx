import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";

export const metadata: Metadata = {
  title: "AP Recovery | L3 Strategy Partners",
  description: "Recover duplicate payments, overpayments, and missed credits across Accounts Payable.",
};

export default function APRecoveryPage() {
  return (
    <ServicePage
      title="AP Recovery"
      subtitle="Recover duplicate payments, overpayments, and missed credits across Accounts Payable."
      summary="We analyze AP (Accounts Payable) data, vendor statements, and ERP (Enterprise Resource Planning) exports to find recoverable cash without adding work to your team."
      bullets={[
        "Duplicate invoices and payments",
        "Overpayments and short pays",
        "Unapplied cash and credits",
        "Vendor statement mismatches",
        "Pricing errors vs contracts",
        "Tax and freight misclassifications"
      ]}
      proofPoints={[
        "Example finding: duplicate invoice numbers across ERP exports and vendor portals",
        "Example finding: unapplied credits sitting on vendor statements",
        "Example finding: pricing mismatches vs contract rate cards"
      ]}
      faqs={[
        {
          question: "Do you need full AP history?",
          answer: "We typically start with 12 to 24 months of AP and vendor data. We can expand if the initial recovery estimate supports it."
        },
        {
          question: "Will this create extra work for AP?",
          answer: "Minimal. We handle analysis and vendor follow up. Your team only reviews high confidence findings."
        },
        {
          question: "How do you handle vendor disputes?",
          answer: "We document each claim with evidence and manage outreach. Your team approves final communications if required."
        }
      ]}
      serviceParam="ap-recovery"
    />
  );
}
