import { LegalDocPage } from "@/components/shared/LegalDocPage";

export default function EnterpriseAgreementPage() {
  return (
    <LegalDocPage
      eyebrow="Enterprise & Chambers"
      title="Enterprise Agreement"
      updatedAt="December 2026"
      intro="Designed for large law firms, multi-city chambers, and corporate legal departments requiring custom seat provisioning, dedicated SLA commitments, and tailored security reviews."
      sections={[
        {
          title: "1. Custom Seat & Matter Isolation",
          body: "Enterprise deployments support multi-team chambers with granular role permissions, partner oversight, and strict matter-level boundaries across practice groups.",
        },
        {
          title: "2. Dedicated Onboarding & SLA",
          body: "Enterprise partners receive custom workflow configuration, dedicated account engineering support, and tailored uptime commitments.",
        },
        {
          title: "3. Request Enterprise Terms",
          body: "To request a custom Enterprise Agreement or schedule a security review, contact our team at hello@advocatepro.in or submit a request via the Contact page.",
        },
      ]}
    />
  );
}
