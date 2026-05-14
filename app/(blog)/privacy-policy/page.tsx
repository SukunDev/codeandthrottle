import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Code & Throttle handles your data.",
  alternates: { canonical: "https://codeandthrottle.dev/privacy-policy" },
}

const thirdPartyServices = [
  ["Google Analytics", "Traffic analysis", "Anonymous usage data"],
  ["Google Fonts", "Typography", "IP address (transient)"],
  ["Neon (PostgreSQL)", "Contact form storage", "Form submission data"],
  ["Vercel", "Hosting", "Access logs"],
] as const

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-grow pt-[88px] pb-xxl px-gutter">
      {/* Header */}
      <header className="max-w-[1100px] mx-auto mt-xxl mb-xl">
        <nav className="font-mono text-[12px] tracking-widest uppercase text-[#C0C7D4] mb-md flex items-center gap-xs">
          <Link href="/" className="hover:text-[#A2C9FF] transition-colors duration-200">Home</Link>
          <span className="mx-xs text-[#414752]">→</span>
          <span>Legal</span>
          <span className="mx-xs text-[#414752]">→</span>
          <span className="text-[#58A6FF]">Privacy Policy</span>
        </nav>
        <h1 className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#E0E2EA] mb-sm">
          Privacy Policy
        </h1>
        <p className="font-mono text-[14px] text-[#C0C7D4]">Last updated: May 2025</p>
      </header>

      {/* Body */}
      <div className="max-w-[1060px] mx-auto flex flex-col gap-xl">

        {/* Short version callout */}
        <section className="bg-[#161B22] border-l-4 border-[#58A6FF] p-lg">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-md">
            The short version
          </h2>
          <ul className="flex flex-col gap-sm">
            {[
              "This blog does not sell your data to anyone.",
              "Google Analytics is used only to understand traffic patterns.",
              "No account creation or payment info is ever collected.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-sm">
                <span className="text-[#58A6FF] mt-[6px]">•</span>
                <span className="text-[18px] text-[#C0C7D4] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* What data is collected */}
        <section>
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">
            What data is collected
          </h2>
          <p className="text-[18px] text-[#C0C7D4] leading-relaxed">
            This site collects anonymous usage data via Google Analytics 4 (page views, session
            duration, referrers). No personally identifiable information is collected through
            analytics.
          </p>
          <p className="text-[18px] text-[#C0C7D4] leading-relaxed mt-md">
            If you submit the contact form, your name, email, subject, and message are stored in a
            private database solely for the purpose of replying to you.
          </p>
        </section>

        {/* Cookies */}
        <section>
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">Cookies</h2>
          <p className="text-[18px] text-[#C0C7D4] leading-relaxed">
            This site uses essential cookies for performance and analytics. Google Analytics sets
            cookies to distinguish users and sessions. We do not use advertising pixels or intrusive
            tracking cookies. You can configure your browser settings to reject cookies if you prefer
            a completely traceless experience.
          </p>
        </section>

        {/* Third-party services */}
        <section>
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">
            Third-party services
          </h2>
          <div className="bg-[#161B22] border border-[#30363D] mt-md overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#30363D] bg-[#1C2025]">
                  <th className="py-md px-lg font-mono text-[12px] uppercase tracking-widest text-[#C0C7D4]">
                    Service
                  </th>
                  <th className="py-md px-lg font-mono text-[12px] uppercase tracking-widest text-[#C0C7D4] border-l border-[#30363D]">
                    Purpose
                  </th>
                  <th className="py-md px-lg font-mono text-[12px] uppercase tracking-widest text-[#C0C7D4] border-l border-[#30363D]">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="font-mono text-[14px]">
                {thirdPartyServices.map(([service, purpose, data], i) => (
                  <tr
                    key={service}
                    className={`group hover:border-[#58A6FF] transition-colors ${i < thirdPartyServices.length - 1 ? "border-b border-[#30363D]" : ""}`}
                  >
                    <td className="py-md px-lg text-[#E0E2EA] group-hover:text-[#58A6FF] transition-colors">
                      {service}
                    </td>
                    <td className="py-md px-lg text-[#C0C7D4] border-l border-[#30363D]">
                      {purpose}
                    </td>
                    <td className="py-md px-lg text-[#C0C7D4] border-l border-[#30363D]">
                      {data}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Your rights */}
        <section>
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">
            Your rights
          </h2>
          <p className="text-[18px] text-[#C0C7D4] leading-relaxed">
            You have the right to request access to or deletion of any personal data we hold (which
            is primarily limited to email correspondence). You can opt out of Google Analytics
            entirely by installing the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#58A6FF] underline hover:text-[#A2C9FF] transition-colors"
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            . To request deletion of contact form data, email{" "}
            <a
              href="mailto:hello@codeandthrottle.dev"
              className="text-[#58A6FF] underline hover:text-[#A2C9FF] transition-colors"
            >
              hello@codeandthrottle.dev
            </a>
            .
          </p>
        </section>

        {/* Contact */}
        <section className="border-t border-[#30363D] pt-xl mt-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">Contact</h2>
          <div className="flex flex-col gap-sm">
            <p className="text-[18px] text-[#C0C7D4] leading-relaxed">
              For any privacy-related questions, reach out to:
            </p>
            <a
              href="mailto:hello@codeandthrottle.dev"
              className="font-mono text-[14px] text-[#3DDBD9] hover:text-[#58A6FF] transition-colors inline-block w-fit"
            >
              hello@codeandthrottle.dev
            </a>
            <Link
              href="/disclaimer"
              className="text-[16px] text-[#C0C7D4] hover:text-[#A2C9FF] transition-colors mt-md flex items-center gap-xs w-fit group"
            >
              <span className="text-[#58A6FF] group-hover:translate-x-1 transition-transform inline-block">
                →
              </span>{" "}
              Read our Disclaimer
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
