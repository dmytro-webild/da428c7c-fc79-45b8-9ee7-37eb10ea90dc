import LegalPageLayout from "@/components/legal/LegalPageLayout";
import Reveal from "@/components/kit/Reveal";

const tocItems = [
  { id: "cancellation-overview", title: "1. Subscription & Policy Overview" },
  { id: "cancellation-process", title: "2. How to Cancel Your Subscription" },
  { id: "cancellation-notice", title: "3. Notice Deadlines & Billing Cycles" },
  { id: "effect-of-cancellation", title: "4. Effect of Cancellation on Hosting & Site" },
  { id: "site-migration", title: "5. Website Transfer & File Export" },
  { id: "subscription-reactivation", title: "6. Subscription Reactivation Terms" },
  { id: "cancellation-owner-approval", title: "7. Contact & Owner Approval Placeholders" },
];

export default function CancellationPage() {
  return (
    <LegalPageLayout
      category="Cancellation Policy"
      title="Cancellation Policy"
      subtitle="Guidelines and procedures for canceling your mandatory $90 USD/month recurring website hosting and management subscription with VELIXA (ODEH LTD)."
      effectiveDate="December 2026"
      tocItems={tocItems}
    >
      {/* 1. Subscription & Policy Overview */}
      <section id="cancellation-overview" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">01</span>
            Subscription & Policy Overview
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              This Cancellation Policy governs the cancellation of recurring management services provided by <strong className="text-foreground">VELIXA</strong>, operated by <strong className="text-foreground">ODEH LTD</strong> (UK Company Registration No. <strong className="text-foreground">16244138</strong>, United Kingdom), accessible via <a href="https://velixaweb.com" target="_blank" rel="noopener noreferrer" className="text-accent underline font-mono">https://velixaweb.com</a>.
            </p>
            <p>
              Every custom website development project commissioned through VELIXA requires a one-time build fee of <strong className="text-foreground">$850 USD</strong> and a mandatory recurring management subscription of <strong className="text-foreground">$90 USD per month</strong> starting from the second month of service.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 2. How to Cancel */}
      <section id="cancellation-process" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">02</span>
            How to Cancel Your Subscription
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Clients may cancel their recurring $90/month management subscription at any time after the initial site build phase by submitting a formal cancellation request through:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li>Sending a written email to <code className="text-accent">[Insert Cancellation Request Email, e.g. ]</code>.</li>
              <li>Or completing the cancellation request form via our client portal at <code className="text-accent">[Insert Client Portal URL]</code>.</li>
            </ul>
            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              Please include your Business Name, Domain Name, and Invoice Number in all cancellation correspondence.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 3. Notice Deadlines */}
      <section id="cancellation-notice" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">03</span>
            Notice Deadlines & Billing Cycles
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              To prevent automatic renewal for the subsequent billing period, cancellation requests must be received at least <code className="text-accent font-mono">[Insert Cancellation Notice Period / Deadline for Owner Approval, e.g., 7 days or 14 days]</code> prior to your next scheduled monthly billing date.
            </p>
            <p>
              If a cancellation request is submitted after the notice deadline, the subscription will remain active until the conclusion of the paid billing cycle, and recurring charges will cease thereafter.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 4. Effect of Cancellation */}
      <section id="effect-of-cancellation" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">04</span>
            Effect of Cancellation on Hosting & Managed Services
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Upon termination of your $90/month management subscription, the following managed service features will cease at the end of the paid billing period:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li><strong className="text-foreground">Managed Cloud Hosting:</strong> Server hosting infrastructure and active domain routing will be deactivated.</li>
              <li><strong className="text-foreground">Security Maintenance:</strong> Continuous SSL certificate updates, firewall monitoring, and vulnerability patching will discontinue.</li>
              <li><strong className="text-foreground">Technical Support:</strong> Access to dedicated technical assistance and minor website updates will terminate.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 5. Website Transfer */}
      <section id="site-migration" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">05</span>
            Website Asset Export & Migration Assistance
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Provided all outstanding balance payments have been settled in full, clients who cancel their subscription may request a copy of their website's static HTML/CSS files, media assets, and custom copy.
            </p>
            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              [Insert Migration Assistance Details / Export Fee for Owner Approval, e.g., optional static archive export fee of $X USD].
            </p>
          </div>
        </Reveal>
      </section>

      {/* 6. Reactivation */}
      <section id="subscription-reactivation" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">06</span>
            Subscription Reactivation Terms
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              If you wish to reactivate a previously cancelled website management subscription, VELIXA can restore your site hosting and maintenance services subject to account verification and payment of the current $90 USD/month subscription fee.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 7. Contact & Owner Approval */}
      <section id="cancellation-owner-approval" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">07</span>
            Contact Details & Unconfirmed Information
          </h2>
          <div className="space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              For cancellation requests or subscription assistance, please contact VELIXA / ODEH LTD:
            </p>
            <div className="p-4 bg-background/80 border border-border/70 space-y-2 font-mono text-[length:var(--text-small)]">
              <p><strong className="text-foreground">Operating Entity:</strong> ODEH LTD (Company No. 16244138)</p>
              <p><strong className="text-foreground">Brand:</strong> VELIXA</p>
              <p><strong className="text-foreground">Website:</strong> https://velixaweb.com</p>
              <p><strong className="text-accent">Cancellation Support Email:</strong> <code className="text-accent">[Insert Support Email Address, e.g. ]</code></p>
              <p><strong className="text-accent">Registered Address:</strong> <code className="text-accent">[Insert Registered Business Address, United Kingdom]</code></p>
              <p><strong className="text-accent">Effective Date:</strong> <code className="text-accent">[Insert Effective Date for Owner Approval]</code></p>
            </div>
          </div>
        </Reveal>
      </section>
    </LegalPageLayout>
  );
}
