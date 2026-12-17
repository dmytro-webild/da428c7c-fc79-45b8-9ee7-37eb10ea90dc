import LegalPageLayout from "@/components/legal/LegalPageLayout";
import Reveal from "@/components/kit/Reveal";

const tocItems = [
  { id: "entity-acceptance", title: "1. Agreement & Operating Entity" },
  { id: "scope-services", title: "2. Scope of Web Agency Services" },
  { id: "pricing-payment", title: "3. Fees & Subscription Terms" },
  { id: "client-assets", title: "4. Client Obligations & Content" },
  { id: "intellectual-property", title: "5. Intellectual Property Rights" },
  { id: "hosting-maintenance", title: "6. Managed Hosting & Security" },
  { id: "termination-cancellation", title: "7. Termination & Subscription Duration" },
  { id: "limitation-liability", title: "8. Warranties & Liability" },
  { id: "governing-law", title: "9. Governing Law & Jurisdiction" },
  { id: "contact-approval", title: "10. Contact & Owner Approval" },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      category="Terms of Service"
      title="Terms of Service"
      subtitle="Comprehensive agreement governing website design, custom development, cloud hosting, and ongoing monthly management services provided by VELIXA (ODEH LTD)."
      effectiveDate="December 2026"
      tocItems={tocItems}
    >
      {/* 1. Agreement & Entity */}
      <section id="entity-acceptance" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">01</span>
            Agreement & Operating Entity
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              These Terms of Service ("Terms", "Agreement") constitute a legally binding agreement between the client ("Client", "you", or "your") and <strong className="text-foreground">ODEH LTD</strong>, a company registered in the <strong className="text-foreground">United Kingdom</strong> under Company Registration Number <strong className="text-foreground">16244138</strong>, operating under the brand name <strong className="text-foreground">VELIXA</strong> ("VELIXA", "Company", "we", "us", or "our"), accessible via <a href="https://velixaweb.com" target="_blank" rel="noopener noreferrer" className="text-accent underline font-mono">https://velixaweb.com</a>.
            </p>
            <p>
              By commissioning website design, engaging our development services, or enrolling in our managed hosting and maintenance subscription, you acknowledge that you have read, understood, and agreed to be bound by these Terms in full.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 2. Scope of Services */}
      <section id="scope-services" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">02</span>
            Scope of Web Agency Services
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              VELIXA operates as a specialized digital web design, development, cloud hosting, and management agency focused on small and growing businesses. Our core deliverables include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-2 font-mono text-[length:var(--text-small)]">
              <li>Custom responsive website design and front-end development.</li>
              <li>Mobile-first layout optimization across modern device viewpoints.</li>
              <li>Managed cloud hosting infrastructure and domain environment setup.</li>
              <li>Ongoing website maintenance, daily security patches, and automated site backups.</li>
              <li>Dedicated technical support and content updates.</li>
              <li>Basic search engine optimization (SEO) and lead contact form integrations.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      {/* 3. Fees & Subscription Terms */}
      <section id="pricing-payment" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">03</span>
            Fees & Mandatory Subscription Terms
          </h2>
          <div className="space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <div className="p-4 bg-background/60 border border-border/60">
              <h3 className="font-mono text-[length:var(--text-label)] uppercase text-accent font-bold mb-2">A. Initial Website Development Fee</h3>
              <p>
                All custom website builds require a <strong className="text-foreground">one-time payment of $850 USD</strong>. This upfront payment covers initial requirement analysis, custom website layout design, code development, basic SEO integration, and initial deployment preparations.
              </p>
            </div>

            <div className="p-4 bg-background/60 border border-border/60">
              <h3 className="font-mono text-[length:var(--text-label)] uppercase text-accent font-bold mb-2">B. Mandatory Monthly Management Subscription</h3>
              <p>
                All website development projects require a <strong className="text-foreground">mandatory recurring management subscription of $90 USD per month</strong>, commencing automatically starting from the second month of service.
              </p>
              <p className="mt-2">
                This mandatory subscription includes high-speed cloud hosting infrastructure, ongoing security patches, framework updates, routine backups, technical troubleshooting, and minor content updates.
              </p>
            </div>

            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              Payments are processed automatically via recurring credit card or debit card authorization. Failure to maintain an active subscription may result in temporary suspension of managed hosting services.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 4. Client Obligations & Content */}
      <section id="client-assets" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">04</span>
            Client Obligations & Content Provision
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              The Client agrees to provide accurate company logos, text copy, high-resolution imagery, and branding assets required for website construction in a timely manner.
            </p>
            <p>
              The Client warrants that all materials provided to VELIXA do not infringe upon any third-party intellectual property rights, copyrights, or trademarks.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 5. Intellectual Property Rights */}
      <section id="intellectual-property" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">05</span>
            Intellectual Property Rights
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Upon full settlement of the initial <strong className="text-foreground">$850 USD development fee</strong>, the Client owns the unique custom text copy, media assets, and final branding elements published on the website.
            </p>
            <p>
              ODEH LTD retains all rights, titles, and interests in any pre-existing proprietary codebase, reusable UI components, server configurations, design systems, and backend automation tools utilized in constructing or hosting the site.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 6. Managed Hosting & Security */}
      <section id="hosting-maintenance" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">06</span>
            Managed Hosting & Security Standards
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              As part of the mandatory $90/month management subscription, VELIXA handles website hosting on high-performance cloud servers. While we strive for 99.9% server uptime and continuous security vigilance, ODEH LTD shall not be held liable for temporary interruptions caused by third-party data center outages, force majeure events, or global internet backbone disturbances.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 7. Termination & Subscription Duration */}
      <section id="termination-cancellation" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">07</span>
            Termination & Subscription Duration
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              The monthly management subscription runs on a month-to-month basis starting from month two. Either party may cancel the recurring management subscription by providing written notice in accordance with our <a href="/cancellation" className="text-accent underline font-mono">Cancellation Policy</a>.
            </p>
            <p className="text-[length:var(--text-small)] font-mono text-muted-foreground">
              [Insert Notice Period / Deadline for Owner Approval, e.g., 14 days notice prior to the next billing billing cycle].
            </p>
          </div>
        </Reveal>
      </section>

      {/* 8. Warranties & Liability */}
      <section id="limitation-liability" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">08</span>
            Warranties & Limitation of Liability
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              Services are provided on an "as is" and "as available" basis. To the maximum extent permitted under applicable United Kingdom law, ODEH LTD excludes all implied warranties, including fitness for a particular commercial purpose. In no event shall ODEH LTD’s cumulative liability exceed the total amount paid by the Client to VELIXA in the three (3) months preceding any claim.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 9. Governing Law & Jurisdiction */}
      <section id="governing-law" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">09</span>
            Governing Law & Jurisdiction
          </h2>
          <div className="space-y-3 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              These Terms and any non-contractual obligations arising out of or in connection with them shall be governed by and construed in accordance with the laws of the <strong className="text-foreground">United Kingdom</strong>. Any disputes shall be subject to the exclusive jurisdiction of the courts of the United Kingdom.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 10. Contact & Owner Approval Placeholders */}
      <section id="contact-approval" className="kit-card p-6 md:p-8 space-y-4 border border-foreground/10">
        <Reveal variant="up">
          <h2 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight flex items-center gap-3">
            <span className="font-mono text-[length:var(--text-label)] text-accent font-semibold uppercase">10</span>
            Contact Details & Unconfirmed Information
          </h2>
          <div className="space-y-4 text-[length:var(--text-body)] text-muted-foreground leading-relaxed mt-4">
            <p>
              For legal inquiries, contract clarifications, or formal notices, please contact VELIXA / ODEH LTD using the details below:
            </p>
            <div className="p-4 bg-background/80 border border-border/70 space-y-2 font-mono text-[length:var(--text-small)]">
              <p><strong className="text-foreground">Legal Entity:</strong> ODEH LTD (Company No. 16244138)</p>
              <p><strong className="text-foreground">Brand:</strong> VELIXA</p>
              <p><strong className="text-foreground">Website:</strong> https://velixaweb.com</p>
              <p><strong className="text-accent">Contact Email:</strong> <code className="text-accent">[Insert Contact Email Address, e.g. ]</code></p>
              <p><strong className="text-accent">Registered Business Address:</strong> <code className="text-accent">[Insert Registered Business Address, United Kingdom]</code></p>
              <p><strong className="text-accent">Effective Date:</strong> <code className="text-accent">[Insert Effective Date for Business Owner Approval]</code></p>
            </div>
          </div>
        </Reveal>
      </section>
    </LegalPageLayout>
  );
}
