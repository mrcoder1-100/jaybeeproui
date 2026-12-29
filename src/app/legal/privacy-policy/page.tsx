import { LegalDocPage } from "@/components/shared/LegalDocPage";

export default function PrivacyPolicyPage() {
  return (
    <LegalDocPage
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      updatedAt="December 2026"
      intro="Legal AI Coding Private Limited (AdvocatePro) respects the confidentiality of every advocate, chamber, and client. This Privacy Policy explains how we collect, process, store, and safeguard data across our platform in accordance with Indian law, including the Digital Personal Data Protection Act, 2023 (DPDP Act)."
      sections={[
        {
          title: "1. Data Fiduciary & Client Confidentiality",
          body: "Your law firm or chamber remains the Data Fiduciary for all case files, client briefs, pleadings, and correspondence uploaded to AdvocatePro. We process this information solely to deliver the workspace features you request and never sell, rent, or share client data with third parties.",
        },
        {
          title: "2. Zero Training on Client Matters",
          body: "Case documents, drafts, and call transcripts handled inside AdvocatePro are isolated per matter and are never used to train public or third-party AI models.",
        },
        {
          title: "3. Encryption & Access Controls",
          body: "All data is encrypted using AES-256 at rest and TLS 1.3 in transit. Role-based, matter-level access separation ensures that only authorised chamber members can view or edit a specific matter.",
        },
        {
          title: "4. Contact & Grievance Officer",
          body: "For privacy inquiries, data export, or deletion requests, please write to hello@advocatepro.in or contact our Bengaluru office at 749, 7th Cross, 14th Main Rd, Mico Layout, BTM Layout 2nd Stage, Bengaluru - 560076.",
        },
      ]}
    />
  );
}
