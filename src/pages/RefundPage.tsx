import LegalPageLayout from "@/components/legal/LegalPageLayout";
import Reveal from "@/components/kit/Reveal";

const tocItems = [
  { id: "refund-overview", title: "1. Policy Overview & Pricing Model" },
  { id: "development-fee-refund", title: "2. Initial $850 Build Fee Conditions" },
  { id: "subscription-fee-refund", title: "3. Monthly $90 Subscription Conditions" },
  { id: "chargebacks-disputes", title: "4. Chargebacks & Payment Disputes" },
  { id: "how-to-request", title: "5. How to Request a Refund" },
  { id: "processing-timeframe", title: "6. Refund Processing & Timelines" },
  { id: "refund-owner-approval", title: "7. Contact & Owner Approval Placeholders" },
];

export default function RefundPage() {
  return (
    <LegalPageLayout
      category="Refund Policy"
      title="Refund Policy"
      subtitle="Clear, transparent terms regarding refund eligibility for VELIXA’s $850 USD initial website build fee and mandatory $90 USD/month recurring website management subscription."
      effectiveDate="December 2026"
      tocItems={tocItems}
    >
      {/* 1. Policy Overview */}
      <section id="refund-overview" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">01</span>
            Policy Overview & Pricing Model
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              This Refund Policy applies to all services offered by <strong className="text-foreground">VELIXA</strong>, operated by <strong className="text-foreground">ODEH LTD</strong> (UK Company Registration No. <strong className="text-foreground">16244138</strong>, United Kingdom), accessible at <a href="https://velixaweb.com" target="_blank" rel="noopener noreferrer" className="text-accent underline font-mono">https://velixaweb.com</a>.
            </p>
            <p>
              Our fee structure consists of two components:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li><strong className="text-foreground">Initial Website Build Fee:</strong> A one-time payment of $850 USD for custom design and development.</li>
              <li><strong className="text-foreground">Mandatory Management Subscription:</strong> A recurring payment of $90 USD per month starting from the second month for cloud hosting, maintenance, security, and technical support.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 2. Initial $850 Build Fee */}
      <section id="development-fee-refund" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">02</span>
            Initial $850 USD Build Fee Refund Conditions
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              The $850 USD fee covers bespoke design layout creation, custom front-end development, graphic integration, and initial deployment preparations.
            </p>
            <div className="p-4 bg-background/60 border border-border/60 space-y-2">
              <h3 className="font-mono text-[length:var(--text-label)] text-accent font-bold uppercase">Draft Refund Terms (Subject to Owner Final Approval):</h3>
              <ul className="list-disc list-inside space-y-1.5 text-[length:var(--text-small)] text-muted-foreground">
                <li><strong className="text-foreground">Before Work Commences:</strong> Full or partial refund may be requested within <code className="text-accent">[Insert Cancellation Window, e.g., 48 hours]</code> of initial deposit, provided design work has not started.</li>
                <li><strong className="text-foreground">Work-in-Progress Phase:</strong> Once initial design concepts or codebase drafting has commenced, refunds are evaluated on a pro-rata basis subtracting incurred labor and design expenses.</li>
                <li><strong className="text-foreground">Post-Launch & Approval:</strong> Once the website design has been approved by the Client and launched on the live web domain, the initial $850 USD development fee is strictly non-refundable.</li>
              </ul>
            </div>
            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              [Insert Specific Refund Conditions & Window for Business Owner Approval].
            </p>
          </div>
        </Reveal>
      </section>

      {/* 3. Monthly $90 Subscription */}
      <section id="subscription-fee-refund" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">03</span>
            Monthly $90 USD Subscription Refund Conditions
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              The mandatory $90 USD monthly subscription covers active cloud server hosting infrastructure, continuous SSL certificates, daily security monitoring, and technical maintenance.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li>Monthly management fees are billed at the start of each monthly billing cycle starting from month two.</li>
              <li>Completed billing periods during which server hosting and maintenance were actively rendered are non-refundable.</li>
              <li>If a recurring charge is billed due to a billing system processing error, VELIXA will issue a full refund for the affected transaction.</li>
            </ul>
            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              [Insert Subscription Refund Exceptions for Owner Approval].
            </p>
          </div>
        </Reveal>
      </section>

      {/* 4. Chargebacks & Disputes */}
      <section id="chargebacks-disputes" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">04</span>
            Chargebacks & Billing Disputes
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Clients are requested to contact VELIXA customer support directly to resolve any billing questions or concerns prior to initiating a credit card chargeback or bank dispute. Unjustified chargebacks may result in immediate suspension of website hosting and server management services.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 5. How to Request */}
      <section id="how-to-request" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">05</span>
            How to Request a Refund
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              To submit a formal refund request, please send a written communication containing the following details:
            </p>
            <ul className="list-disc list-inside space-y-1.5 font-mono text-[length:var(--text-small)] text-muted-foreground">
              <li>Account / Client Full Name and Business Name.</li>
              <li>Associated Email Address and Invoice Number.</li>
              <li>Specific reason for the refund request.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 6. Processing Timeframes */}
      <section id="processing-timeframe" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">06</span>
            Refund Processing & Timelines
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Approved refunds will be processed within <code className="text-accent font-mono">[Insert Processing Days, e.g., 5 to 10 business days]</code> back to the original payment card or billing method used during initial checkout.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 7. Contact & Owner Approval */}
      <section id="refund-owner-approval" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">07</span>
            Contact Information & Unconfirmed Details
          </h2>
          <div className="space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              For refund inquiries or billing assistance, please reach out to VELIXA / ODEH LTD:
            </p>
            <div className="p-4 bg-background/80 border border-border/70 space-y-2 font-mono text-[length:var(--text-small)]">
              <p><strong className="text-foreground">Operating Company:</strong> ODEH LTD (UK Company No. 16244138)</p>
              <p><strong className="text-foreground">Brand:</strong> VELIXA</p>
              <p><strong className="text-foreground">Website:</strong> https://velixaweb.com</p>
              <p><strong className="text-accent">Billing Support Email:</strong> <code className="text-accent">[Insert Billing Contact Email, e.g. ]</code></p>
              <p><strong className="text-accent">Business Address:</strong> <code className="text-accent">[Insert Registered Business Address, United Kingdom]</code></p>
              <p><strong className="text-accent">Effective Date:</strong> <code className="text-accent">[Insert Effective Date for Owner Approval]</code></p>
            </div>
          </div>
        </Reveal>
      </section>
    </LegalPageLayout>
  );
}
