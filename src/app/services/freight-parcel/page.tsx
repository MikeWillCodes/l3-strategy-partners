import type { Metadata } from "next";
import { ServicePage } from "@/components/site/ServicePage";

export const metadata: Metadata = {
  title: "Freight and Parcel Recovery | L3 Strategy Partners",
  description: "Recover late delivery credits, accessorial errors, and duplicate freight charges.",
};

export default function FreightParcelRecoveryPage() {
  return (
    <ServicePage
      title="Freight and Parcel Recovery"
      subtitle="Recover late delivery credits, accessorial errors, and duplicate freight charges."
      summary="We audit carrier invoices, shipment data, and contract terms to identify recovery opportunities in freight and parcel spend."
      bullets={[
        "Late delivery credits",
        "Incorrect accessorial charges",
        "Duplicate freight bills",
        "Incorrect fuel surcharges",
        "Dimension and weight errors",
        "Contract pricing discrepancies"
      ]}
      proofPoints={[
        "Example finding: late delivery credits not applied to invoices",
        "Example finding: accessorial charges outside contract terms",
        "Example finding: duplicate freight bills across carriers"
      ]}
      faqs={[
        {
          question: "Do you need shipment tracking data?",
          answer: "It helps, but we can start with invoices and request tracking for claims that require proof of delivery timing."
        },
        {
          question: "Which carriers do you support?",
          answer: "We can review major parcel and freight carriers and prioritize by spend."
        },
        {
          question: "How are credits processed?",
          answer: "We document each claim and work with carriers to secure credits or refunds. Your team approves final submissions if needed."
        }
      ]}
      serviceParam="freight-parcel"
    />
  );
}
