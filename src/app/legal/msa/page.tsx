import { LegalDocPage } from "@/components/shared/LegalDocPage";

export default function MsaPage() {
  return (
    <LegalDocPage
      eyebrow="Legal & Compliance"
      title="Master Services Agreement (MSA)"
      updatedAt="December 2026"
      intro="This Master Services Agreement outlines the commercial, service-level, and operational terms governing subscriptions to AdvocatePro for chambers, litigation practices, and legal teams."
      sections={[
        {
          title: "1. Scope of Services",
          body: "Legal AI Coding Private Limited provides access to the subscribed AdvocatePro modules—including Case Intelligence with Live Court Display Boards, Call Answering As A Service (CAAS), and the JAYBEE AI Workspace.",
        },
        {
          title: "2. Service Availability & Support",
          body: "AdvocatePro targets high-availability uptime during court and chamber hours, backed by dedicated onboarding and priority support from Monday to Friday, 10:00 AM to 6:00 PM IST.",
        },
        {
          title: "3. Fees, Taxes & Renewal",
          body: "Subscription fees are billed in INR according to the selected plan (plus or inclusive of applicable GST as stated on the Pricing and Checkout pages). Subscriptions renew on the agreed billing cycle unless cancelled prior to renewal.",
        },
      ]}
    />
  );
}
