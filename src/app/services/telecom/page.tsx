import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";

export const metadata: Metadata = {
  title: "Telecom Recovery | L3 Strategy Partners",
  description: "Recover circuit and mobility billing errors, inactive lines, and contract rate mismatches.",
};

export default function TelecomRecoveryPage() {
  return (
    <ServicePage
      title="Telecom Recovery"
      subtitle="Recover circuit and mobility billing errors, inactive lines, and contract rate mismatches."
      summary="We reconcile carrier invoices, inventory, and contract rate cards to identify credits and billing errors across circuits, mobility, and data services."
      bullets={[
        "Inactive or disconnected lines still billed",
        "Rate mismatches vs contract pricing",
        "Incorrect taxes, fees, and surcharges",
        "Circuit inventory discrepancies",
        "Service Level Agreement (SLA) credits",
        "Duplicate or overlapping services"
      ]}
      proofPoints={[
        "Example finding: inactive lines billed after disconnect dates",
        "Example finding: contract rate mismatches on circuit invoices",
        "Example finding: missed SLA credits on service outages"
      ]}
      faqs={[
        {
          question: "How do you validate carrier invoices?",
          answer: "We reconcile invoices to inventory and contract rate cards, then document discrepancies with supporting evidence."
        },
        {
          question: "Can you handle multiple carriers?",
          answer: "Yes. We prioritize the top carriers and expand coverage based on recovery potential."
        },
        {
          question: "Do you need telecom inventory data?",
          answer: "Inventory data helps, but we can start with billing files and build inventory from invoices if needed."
        }
      ]}
      serviceParam="telecom"
    />
  );
}
