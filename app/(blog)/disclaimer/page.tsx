import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Limitations and liability disclaimer for Code & Throttle content.",
  alternates: { canonical: "https://codeandthrottle.dev/disclaimer" },
}

export default function DisclaimerPage() {
  return (
    <main className="flex-grow w-full max-w-[1060px] mx-auto px-gutter py-xxl">
      {/* Page Header */}
      <header className="mb-xl">
        <nav className="font-mono text-[12px] tracking-widest uppercase text-[#C0C7D4] mb-md flex items-center gap-2">
          <Link href="/" className="hover:text-[#A2C9FF] transition-colors duration-200">Home</Link>
          <span className="text-[#414752]">→</span>
          <span>Legal</span>
          <span className="text-[#414752]">→</span>
          <span className="text-[#58A6FF]">Disclaimer</span>
        </nav>
        <h1 className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#E0E2EA] mb-sm">
          Disclaimer
        </h1>
        <p className="font-mono text-[12px] text-[#8B919D]">Last updated: May 2025</p>
        <div className="w-full border-b border-[#30363D] mt-lg" />
      </header>

      {/* Body Content */}
      <article className="space-y-xl text-[#C0C7D4]">

        {/* Short version */}
        <section className="bg-[#161B22] border-l-4 border-[#58A6FF] p-lg space-y-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            The Short Version
          </h2>
          <ul className="list-disc pl-lg space-y-sm text-[16px] leading-relaxed">
            <li>All content is based on personal experience.</li>
            <li>Nothing here is professional advice — technical, legal, or financial.</li>
            <li>FPV builds and configurations may produce different results for different setups.</li>
            <li>Code is provided as-is. Test before deploying to production.</li>
          </ul>
        </section>

        {/* General disclaimer */}
        <section className="space-y-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            General Information
          </h2>
          <p className="text-[16px] leading-relaxed">
            All content on Code &amp; Throttle is for informational and educational purposes only.
            It represents my personal experience and opinion — not professional advice. All
            information is provided in good faith, however we make no representation or warranty of
            any kind regarding accuracy, adequacy, validity, reliability, availability, or
            completeness of any information on the site.
          </p>
          <p className="text-[16px] leading-relaxed">
            Under no circumstance shall we have any liability to you for any loss or damage of any
            kind incurred as a result of the use of the site or reliance on any information provided.
            Your use of the site and reliance on any information is solely at your own risk.
          </p>
        </section>

        {/* FPV & Hardware */}
        <section className="border-l-4 border-[#3DDBD9] pl-lg py-sm space-y-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            FPV &amp; Hardware Liability
          </h2>
          <p className="text-[16px] leading-relaxed">
            Content related to First-Person View (FPV) drones — building, configuring (e.g.,
            Betaflight, CLI commands), and flying — involves inherent risks. Hardware configurations,
            firmware versions, and environmental factors vary. The author is not responsible for any
            damage to equipment, property, or personal injury resulting from following tutorials or
            guides on this site.
          </p>
          <p className="text-[16px] leading-relaxed">
            Build logs, PID settings, and component recommendations are based on personal experience
            in Semarang, Indonesia. Local regulations differ. Always check Indonesian DGCA rules
            before flying. Always test equipment on the bench without props attached and fly in safe,
            legal environments.
          </p>
        </section>

        {/* Software & Code */}
        <section className="border-l-4 border-[#58A6FF] pl-lg py-sm space-y-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            Software &amp; Code Provided &quot;As-Is&quot;
          </h2>
          <p className="text-[16px] leading-relaxed">
            Code snippets, architectural diagrams, and software deployment strategies are provided
            &quot;as-is&quot; without warranty of any kind. What works in a specific testing environment or
            specific version may not translate directly to production environments or different
            technology stacks. You are responsible for thoroughly testing any code or configurations
            before deploying to live or production environments.
          </p>
        </section>

        {/* External Links */}
        <section className="space-y-md">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            External Links Disclaimer
          </h2>
          <p className="text-[16px] leading-relaxed">
            The site may contain links to other websites or content belonging to third parties. Such
            external links are not investigated, monitored, or checked for accuracy, adequacy,
            validity, or reliability. We do not warrant, endorse, or assume responsibility for the
            accuracy or reliability of any information offered by third-party websites linked through
            the site. External links are not affiliate links unless explicitly stated.
          </p>
        </section>

        {/* Contact */}
        <section className="space-y-md pt-lg border-t border-[#30363D] mt-xl">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">Questions?</h2>
          <p className="text-[16px] leading-relaxed">
            If you have any questions about this Disclaimer, you can contact us at:
          </p>
          <a
            href="mailto:hello@codeandthrottle.dev"
            className="font-mono text-[14px] text-[#3DDBD9] hover:text-[#58A6FF] transition-colors mt-sm block"
          >
            hello@codeandthrottle.dev
          </a>
          <Link
            href="/privacy-policy"
            className="inline-block mt-lg text-[16px] text-[#58A6FF] hover:text-[#A2C9FF] transition-colors duration-200"
          >
            → Read our Privacy Policy
          </Link>
        </section>
      </article>
    </main>
  )
}
