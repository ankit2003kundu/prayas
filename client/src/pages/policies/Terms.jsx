import React, { memo, useMemo } from "react";
import { Link } from "react-router-dom";
import InkParticles from "../../components/fx/InkParticles";
import Button from "../../components/ui/Button";
import UnknownPill from "../../components/ui/UnknownPill";

function Section({ title, children }) {
  return (
    <section className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-8">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      <div className="mt-3 text-sm leading-relaxed text-[var(--ink2)]">
        {children}
      </div>
    </section>
  );
}

function Bullet({ children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-black/70" />
      <span>{children}</span>
    </li>
  );
}

function InlineUnknown({ label = "UNKNOWN" }) {
  return (
    <span className="mx-1 inline-flex align-middle">
      <UnknownPill label={label} />
    </span>
  );
}

function TermsPage() {
  const lastUpdated = useMemo(() => "UNKNOWN", []);
  const orgName = useMemo(() => "Prayas", []);

  return (
    <div className="relative">
      {/* full background */}
      <div className="fixed inset-0 -z-20 bg-[var(--bg)]" />
      <div className="fixed inset-0 -z-10">
        <InkParticles />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        {/* Header */}
        <header className="ink-border rounded-[var(--radius)] bg-[var(--surface)] p-6 shadow-ink md:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[var(--ink2)]">
                POLICIES • TERMS & CONDITIONS
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                Terms & Conditions
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink2)] md:text-base">
                This page is a frontend-only policy template. All
                organization-specific legal details must be provided explicitly;
                otherwise they appear as{" "}
                <span className="font-medium">UNKNOWN</span>.
              </p>
              <div className="mt-4 text-xs text-[var(--ink2)]">
                Applies to:{" "}
                <span className="font-medium text-[var(--ink)]">{orgName}</span>{" "}
                • Last updated: <InlineUnknown label={lastUpdated} />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button to="/policies/privacy" accent="indigo">
                Privacy
              </Button>
              <Button to="/policies/disclaimer" accent="burgundy">
                Disclaimer
              </Button>
              <Button to="/contact" accent="teal">
                Contact
              </Button>
            </div>
          </div>

          {/* Table of contents */}
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {[
              ["1. Acceptance of Terms", "#acceptance"],
              ["2. About the Organization", "#about-org"],
              ["3. Website Use", "#use"],
              ["4. Donations / Payments", "#donations"],
              ["5. Intellectual Property", "#ip"],
              ["6. Third-Party Links", "#third-party"],
              ["7. Privacy", "#privacy"],
              ["8. Disclaimers", "#disclaimers"],
              ["9. Limitation of Liability", "#liability"],
              ["10. Changes", "#changes"],
              ["11. Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="ink-border rounded-xl bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink2)] transition-colors hover:text-[var(--accent-indigo)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-indigo)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                {label}
              </a>
            ))}
          </div>
        </header>

        {/* Content */}
        <div className="mt-10 grid gap-6">
          <div id="acceptance">
            <Section title="1) Acceptance of Terms">
              By accessing or using this website, you agree to be bound by these
              Terms & Conditions. If you do not agree, please do not use the
              website.
            </Section>
          </div>

          <div id="about-org">
            <Section title="2) About the Organization">
              <ul className="mt-2 space-y-2">
                <Bullet>
                  Organization name: <InlineUnknown label="UNKNOWN" />
                </Bullet>
                <Bullet>
                  Registration / legal status: <InlineUnknown label="UNKNOWN" />
                </Bullet>
                <Bullet>
                  Registered address: <InlineUnknown label="UNKNOWN" />
                </Bullet>
              </ul>
              <p className="mt-4">
                Any description of mission, vision, leadership, or operational
                scope must be provided as verified content. Current status:{" "}
                <InlineUnknown label="UNKNOWN" />.
              </p>
            </Section>
          </div>

          <div id="use">
            <Section title="3) Website Use">
              <p>
                You agree to use the website lawfully and respectfully. You must
                not attempt to disrupt the website, access restricted areas, or
                use the site for illegal purposes.
              </p>
              <ul className="mt-4 space-y-2">
                <Bullet>
                  Do not upload malicious code or attempt to compromise site
                  security.
                </Bullet>
                <Bullet>
                  Do not misuse forms or submit false or abusive messages.
                </Bullet>
                <Bullet>
                  Do not copy or republish content without permission (see IP
                  section).
                </Bullet>
              </ul>
            </Section>
          </div>

          <div id="donations">
            <Section title="4) Donations / Payments (if applicable)">
              <p>
                Donation/payment functionality (if present) is subject to rules
                that must be explicitly defined by the organization, including
                receipts, refunds, cancellations, and processing fees.
              </p>
              <div className="mt-4 ink-border rounded-[var(--radius)] bg-[var(--bg)] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-semibold">
                    Donation policy details
                  </div>
                  <UnknownPill />
                </div>
                <p className="mt-2 text-sm text-[var(--ink2)]">
                  Refund/cancellation/receipt rules are currently{" "}
                  <span className="font-medium">UNKNOWN</span>. Provide official
                  policy text to replace this placeholder.
                </p>
              </div>
            </Section>
          </div>

          <div id="ip">
            <Section title="5) Intellectual Property">
              <p>
                Unless stated otherwise, the website’s design, layout, text, and
                media may be protected by applicable intellectual property laws.
                Unauthorized use may be restricted.
              </p>
              <p className="mt-3">
                Organization-specific licensing details:{" "}
                <InlineUnknown label="UNKNOWN" />.
              </p>
            </Section>
          </div>

          <div id="third-party">
            <Section title="6) Third-Party Links">
              This website may contain links to third-party websites. We do not
              control third-party content and are not responsible for their
              practices or policies.
            </Section>
          </div>

          <div id="privacy">
            <Section title="7) Privacy">
              Privacy practices are described in our{" "}
              <Link
                className="font-medium text-[var(--accent-indigo)] hover:underline"
                to="/policies/privacy"
              >
                Privacy Policy
              </Link>
              . Any organization-specific data handling details not stated there
              should be treated as <span className="font-medium">UNKNOWN</span>.
            </Section>
          </div>

          <div id="disclaimers">
            <Section title="8) Disclaimers">
              <p>
                The website is provided “as is” and “as available.” We make no
                warranties regarding uninterrupted access, error-free content,
                or suitability for a particular purpose.
              </p>
              <p className="mt-3">
                Additional disclaimers (organization-specific):{" "}
                <InlineUnknown label="UNKNOWN" />.
              </p>
            </Section>
          </div>

          <div id="liability">
            <Section title="9) Limitation of Liability">
              To the maximum extent permitted by law, the organization shall not
              be liable for any indirect, incidental, special, consequential, or
              punitive damages arising from your use of the website.
            </Section>
          </div>

          <div id="changes">
            <Section title="10) Changes to These Terms">
              We may update these Terms & Conditions from time to time. The
              “Last updated” date will change accordingly. Continued use of the
              site after changes indicates acceptance.
            </Section>
          </div>

          <div id="contact">
            <Section title="11) Contact">
              <p>
                For questions about these Terms, contact the organization
                through the Contact page.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button to="/contact" accent="teal">
                  Contact
                </Button>
                <Button to="/" accent="indigo">
                  Back to Home
                </Button>
              </div>

              <div className="mt-4 text-sm text-[var(--ink2)]">
                Email: <InlineUnknown label="UNKNOWN" /> • Phone:{" "}
                <InlineUnknown label="UNKNOWN" /> • Address:{" "}
                <InlineUnknown label="UNKNOWN" />
              </div>
            </Section>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-10 text-center text-xs text-[var(--ink2)]">
          This is a policy template. Replace{" "}
          <span className="font-medium">UNKNOWN</span> sections with verified,
          organization-approved legal text.
        </div>
      </div>
    </div>
  );
}

export const Component = memo(TermsPage);
