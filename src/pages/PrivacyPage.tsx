import LegalPageLayout from "@/components/legal/LegalPageLayout";
import Reveal from "@/components/kit/Reveal";

const tocItems = [
  { id: "data-controller", title: "1. Data Controller & Entity" },
  { id: "information-collected", title: "2. Information We Collect" },
  { id: "use-of-data", title: "3. How We Use Your Information" },
  { id: "billing-data", title: "4. Subscription & Payment Data" },
  { id: "data-sharing", title: "5. Third-Party Sharing & Services" },
  { id: "data-security", title: "6. Data Security & Storage" },
  { id: "gdpr-rights", title: "7. Your Rights Under UK GDPR" },
  { id: "cookies", title: "8. Cookies & Tracking" },
  { id: "privacy-contact", title: "9. Contact & Owner Approval" },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      category="Privacy Policy"
      title="Privacy Policy"
      subtitle="How VELIXA (ODEH LTD) collects, uses, protects, and handles personal data in accordance with United Kingdom data protection regulations and UK GDPR."
      effectiveDate="December 2026"
      tocItems={tocItems}
    >
      {/* 1. Data Controller */}
      <section id="data-controller" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">01</span>
            Data Controller & Entity
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              This Privacy Policy explains how <strong className="text-foreground">ODEH LTD</strong> (UK Company Registration No. <strong className="text-foreground">16244138</strong>), trading as <strong className="text-foreground">VELIXA</strong> ("VELIXA", "we", "us", or "our"), processes personal information collected through our website <a href="https://velixaweb.com" target="_blank" rel="noopener noreferrer" className="text-accent underline font-mono">https://velixaweb.com</a> and during our client engagements.
            </p>
            <p>
              ODEH LTD is the Data Controller responsible for your personal data under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 2. Information We Collect */}
      <section id="information-collected" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">02</span>
            Information We Collect
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              We collect information that you voluntarily provide when inquiring about our website design services, submitting forms, or entering into a contract for development and managed hosting:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li><strong className="text-foreground">Contact & Identity Data:</strong> Full name, business name, corporate email address, telephone number, and industry details.</li>
              <li><strong className="text-foreground">Project & Content Data:</strong> Information regarding your business goals, copy, assets, and design preferences.</li>
              <li><strong className="text-foreground">Billing & Payment Information:</strong> Payment card details, billing address, and transaction history (processed securely via PCI-compliant payment gateways).</li>
              <li><strong className="text-foreground">Technical Data:</strong> IP address, device type, browser specifications, and usage patterns recorded when visiting our site.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 3. How We Use Information */}
      <section id="use-of-data" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">03</span>
            How We Use Your Information
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              We utilize personal data strictly for legitimate business purposes, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li>Designing, building, and deploying your custom small business website.</li>
              <li>Managing your ongoing mandatory $90/month website hosting and technical subscription.</li>
              <li>Providing responsive technical support, security maintenance, and server management.</li>
              <li>Communicating project updates, invoice receipts, and administrative notices.</li>
              <li>Complying with statutory financial accounting obligations in the United Kingdom.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 4. Subscription & Payment Data */}
      <section id="billing-data" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">04</span>
            Subscription & Payment Data Processing
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Our fee structure comprises an upfront payment of <strong className="text-foreground">$850 USD</strong> for custom website development and a mandatory recurring management fee of <strong className="text-foreground">$90 USD/month</strong> starting from the second month.
            </p>
            <p>
              VELIXA does not directly store complete credit or debit card numbers on our local servers. Payment processing is handled by tier-one PCI-DSS compliant third-party payment processors.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 5. Third-Party Sharing */}
      <section id="data-sharing" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">05</span>
            Third-Party Data Sharing & Infrastructure
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              We do not sell, rent, or trade your personal data to third-party marketers. Data is shared exclusively with necessary service partners under strict confidentiality agreements:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li>Cloud hosting infrastructure and server providers for site operations.</li>
              <li>Payment gateways for recurring subscription billing and invoicing.</li>
              <li>Security and analytics partners to monitor server performance and threat protection.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 6. Data Security & Storage */}
      <section id="data-security" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">06</span>
            Data Security & International Transfers
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              We implement industry-standard encryption, SSL protocols, firewall protections, and strict access controls. Where personal data is transferred across borders, we ensure adequate safeguards in compliance with UK GDPR standards.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 7. UK GDPR Rights */}
      <section id="gdpr-rights" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">07</span>
            Your Data Rights Under UK GDPR
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Under United Kingdom data protection law, clients and website visitors possess specific rights regarding their personal data:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li><strong className="text-foreground">Right of Access:</strong> Request a copy of the personal information we hold about you.</li>
              <li><strong className="text-foreground">Right to Rectification:</strong> Request correction of inaccurate or incomplete data.</li>
              <li><strong className="text-foreground">Right to Erasure:</strong> Request deletion of your data where no overriding statutory basis exists.</li>
              <li><strong className="text-foreground">Right to Restriction & Objection:</strong> Limit or object to certain processing operations.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 8. Cookies */}
      <section id="cookies" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">08</span>
            Cookies & Technical Diagnostics
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Our website uses essential session cookies to ensure proper navigation and basic analytical tools to monitor platform efficiency and loading speeds. You may adjust your browser settings to block cookies if desired.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 9. Contact & Unconfirmed Info */}
      <section id="privacy-contact" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">09</span>
            Privacy Contact Details & Owner Approval
          </h2>
          <div className="space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              To exercise your data rights or make inquiries regarding this Privacy Policy, please contact our Data Protection Lead:
            </p>
            <div className="p-4 bg-background/80 border border-border/70 space-y-2 font-mono text-[length:var(--text-small)]">
              <p><strong className="text-foreground">Data Controller:</strong> ODEH LTD (Company No. 16244138)</p>
              <p><strong className="text-foreground">Country of Registration:</strong> United Kingdom</p>
              <p><strong className="text-foreground">Brand & Site:</strong> VELIXA (https://velixaweb.com)</p>
              <p><strong className="text-accent">Privacy Inquiry Email:</strong> <code className="text-accent">[Insert Privacy Contact Email, e.g. ]</code></p>
              <p><strong className="text-accent">Registered Address:</strong> <code className="text-accent">[Insert Registered Business Address, United Kingdom]</code></p>
              <p><strong className="text-accent">Effective Date:</strong> <code className="text-accent">[Insert Effective Date for Owner Approval]</code></p>
            </div>
          </div>
        </Reveal>
      </section>
    </LegalPageLayout>
  );
}
