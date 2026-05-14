import Link from "next/link"

export default function Footer() {
  return (
    <footer
      className="border-t mt-20"
      style={{ background: "#0D1117", borderColor: "#30363D" }}
    >
      <div className="max-w-[1100px] mx-auto px-6 pt-12 pb-8">
        {/* Top: Logo + tagline / Link columns */}
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
          {/* Left column */}
          <div className="flex-1">
            <Link
              href="/"
              className="inline-flex items-baseline text-[20px] font-bold tracking-tight leading-none"
            >
              <span style={{ color: "#E0E2EA" }}>Code </span>
              <span style={{ color: "#58A6FF" }} className="mx-[2px]">
                &amp;
              </span>
              <span style={{ color: "#E0E2EA" }}> Throttle</span>
            </Link>
            <p
              className="font-mono text-[11px] uppercase tracking-widest mt-3"
              style={{ color: "#C0C7D4", opacity: 0.6 }}
            >
              From the terminal to the sky.
            </p>
          </div>

          {/* Right: link columns */}
          <div className="flex gap-16">
            {/* Content column */}
            <div className="flex flex-col gap-4">
              <h4
                className="font-mono text-[11px] uppercase tracking-widest font-bold"
                style={{ color: "#C0C7D4" }}
              >
                Content
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link
                    href="/programming"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    Programming
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fpv"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    FPV
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    About
                  </Link>
                </li>
              </ul>
            </div>

            {/* Meta column */}
            <div className="flex flex-col gap-4">
              <h4
                className="font-mono text-[11px] uppercase tracking-widest font-bold"
                style={{ color: "#C0C7D4" }}
              >
                Meta
              </h4>
              <ul className="flex flex-col gap-3">
                <li>
                  <Link
                    href="/contact"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/disclaimer"
                    className="font-mono text-[12px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
                  >
                    Disclaimer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full mb-6" style={{ background: "#30363D" }} />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p
            className="font-mono text-[11px]"
            style={{ color: "#C0C7D4", opacity: 0.6 }}
          >
            &copy; 2024 Code &amp; Throttle
          </p>
          <p
            className="font-mono text-[11px]"
            style={{ color: "#C0C7D4", opacity: 0.4 }}
          >
            Built with passion from Semarang.
          </p>
        </div>
      </div>
    </footer>
  )
}
