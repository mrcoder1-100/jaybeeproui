import { LegalDocPage } from "@/components/shared/LegalDocPage";

export default function TermsOfUsePage() {
  return (
    <LegalDocPage
      eyebrow="Legal & Compliance"
      title="Terms of Use"
      updatedAt="December 2026"
      intro="These Terms of Use govern your access to and use of AdvocatePro, operated by Legal AI Coding Private Limited. By accessing the platform, you agree to use AdvocatePro in compliance with applicable laws and Bar Council of India professional standards."
      sections={[
        {
          title: "1. Professional Assistance, Not Legal Advice",
          body: "AdvocatePro provides AI-assisted drafting, research, call answering (CAAS), and live court tracking tools designed for qualified legal professionals. All outputs must be reviewed and verified by an advocate before filing or client delivery.",
        },
        {
          title: "2. Account & Chamber Responsibilities",
          body: "You are responsible for maintaining the confidentiality of your account credentials and for all activity conducted under your chamber workspace.",
        },
        {
          title: "3. Intellectual Property",
          body: "You retain full ownership of all uploaded documents, briefs, and generated drafts. Legal AI Coding Private Limited retains all rights to the AdvocatePro software, interface, and underlying JAYBEE AI architecture.",
        },
        {
          title: "4. Governing Law & Jurisdiction",
          body: "These Terms are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Bengaluru, Karnataka.",
        },
      ]}
    />
  );
}
