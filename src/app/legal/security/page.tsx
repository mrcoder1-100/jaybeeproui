import { LegalDocPage } from "@/components/shared/LegalDocPage";

export default function SecurityPage() {
  return (
    <LegalDocPage
      eyebrow="Trust & Security"
      title="Security Architecture"
      updatedAt="December 2026"
      intro="AdvocatePro is architected from the ground up to uphold advocate-client privilege and meet strict confidentiality obligations under applicable Bar Council rules."
      sections={[
        {
          title: "End-to-End Encryption",
          body: "AES-256 encryption at rest and TLS 1.3 encryption in transit protect every document, voice transcript, and court update.",
        },
        {
          title: "Matter-Level Access Control",
          body: "Role-based access separation enforced at the data layer ensures that team members can only access matters explicitly assigned to them.",
        },
        {
          title: "You Own Your Data",
          body: "Your chamber retains complete ownership of its files and records. AdvocatePro processes data strictly to operate your workspace and never sells or shares client information.",
        },
        {
          title: "Bar Council & DPDP Alignment",
          body: "Designed to help Indian advocates satisfy confidentiality duties under professional conduct rules alongside the Digital Personal Data Protection Act, 2023.",
        },
      ]}
    />
  );
}
