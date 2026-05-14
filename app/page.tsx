import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import ArticleCard from "@/components/blog/ArticleCard";
import ArticleRow from "@/components/blog/ArticleRow";

export const metadata: Metadata = {
  title: "Code & Throttle",
  description:
    "From the terminal to the sky. Programming tutorials, FPV build logs, and engineering stories from Semarang, Indonesia.",
  openGraph: {
    title: "Code & Throttle",
    description:
      "From the terminal to the sky. Programming and FPV from Semarang.",
    url: "https://codeandthrottle.dev",
  },
  alternates: { canonical: "https://codeandthrottle.dev" },
};

export default async function HomePage() {
  const [featured, recent] = await Promise.all([
    getPosts({ featured: true, limit: 2 }),
    getPosts({ limit: 5 }),
  ]);

  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section
        className="py-[80px] border-b mb-[80px] relative overflow-hidden"
        style={{ borderColor: "#30363D" }}
      >
        {/* Dot-grid background overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#30363D 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "center",
          }}
        />
        <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row items-start justify-between gap-12 ">
          {/* Left: text */}
          <div className="flex-1 z-10 max-w-2xl">
            {/* Eyebrow */}
            <div
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#C0C7D4] mb-6"
              style={{ opacity: 0.7 }}
            >
              <span>programming · fpv · builds</span>
              <span
                className="inline-block w-[2px] h-3 animate-pulse"
                style={{ background: "#58A6FF" }}
              />
            </div>

            {/* Headline */}
            <h1 className="text-[48px] font-bold leading-[1.1] tracking-tight text-[#E0E2EA] mb-6">
              From the terminal <br />
              to the sky.
            </h1>

            {/* Terminal-style tagline */}
            <p
              className="font-mono text-[14px] text-[#C0C7D4] mb-5 border-l-2 pl-4 py-2 leading-relaxed"
              style={{ borderColor: "#30363D" }}
            >
              &gt; A personal blog on programming and FPV drone — written from
              real experience. _
            </p>

            {/* Stats row */}
            <div
              className="flex items-center gap-6 text-[#C0C7D4] font-mono text-[11px] uppercase tracking-wider mb-[48px]"
              style={{ opacity: 0.8 }}
            >
              <span>12 articles published</span>
              <span className="w-px h-3 bg-[#30363D]" />
              <span>2 categories</span>
            </div>

            {/* CTA */}
            <Link
              href="/programming"
              className="inline-flex items-center gap-2 bg-[#58A6FF] text-[#0D1117] font-mono text-[13px] font-bold px-[48px] py-6 rounded hover:bg-[#A2C9FF] transition-colors duration-200 group"
            >
              Read latest posts
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Right: terminal code card */}
          <div className="hidden md:block z-10 flex-shrink-0 w-[380px]">
            <div
              className="border rounded-xl p-6 rotate-2"
              style={{ background: "#161B22", borderColor: "#30363D" }}
            >
              {/* Traffic lights */}
              <div className="flex gap-1.5 mb-4">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#ff5f57", opacity: 0.5 }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#febc2e", opacity: 0.5 }}
                />
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: "#28c840", opacity: 0.5 }}
                />
              </div>
              {/* Code snippet */}
              <pre className="font-mono text-[13px] leading-relaxed">
                <span style={{ color: "#3DDBD9" }}>func</span>{" "}
                <span style={{ color: "#58A6FF" }}>TunePID</span>
                {"() {\n"}
                {"  "}
                <span style={{ color: "#C0C7D4" }}>{`// Betaflight CLI`}</span>
                {"\n  "}
                <span style={{ color: "#58A6FF" }}>set</span>
                {" p_pitch = "}
                <span style={{ color: "#FFBA42" }}>45</span>
                {"\n  "}
                <span style={{ color: "#58A6FF" }}>set</span>
                {" i_pitch = "}
                <span style={{ color: "#FFBA42" }}>50</span>
                {"\n  "}
                <span style={{ color: "#58A6FF" }}>set</span>
                {" d_pitch = "}
                <span style={{ color: "#FFBA42" }}>27</span>
                {"\n  "}
                <span style={{ color: "#C0C7D4" }}>save</span>
                {"\n}"}
              </pre>
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-max mx-auto px-6 pb-[80px]">
        {/* ── Featured Articles ─────────────────────────────────────── */}
        {featured.posts.length > 0 && (
          <section className="mb-[80px]">
            {/* Section header */}
            <div
              className="flex justify-between items-end mb-6 pb-3 border-b"
              style={{ borderColor: "#30363D" }}
            >
              <div className="flex items-baseline gap-3">
                <h2 className="text-[24px] font-medium text-[#E0E2EA]">
                  Featured
                </h2>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#C0C7D4]">
                  handpicked reads
                </span>
              </div>
            </div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featured.posts.map((post) => (
                <ArticleCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* ── Recent Posts ──────────────────────────────────────────── */}
        <section className="mb-[80px]">
          {/* Section header */}
          <div
            className="flex justify-between items-end mb-6 pb-3 border-b"
            style={{ borderColor: "#30363D" }}
          >
            <h2 className="text-[24px] font-medium text-[#E0E2EA]">
              Recent posts
            </h2>
            <Link
              href="/programming"
              className="font-mono text-[11px] uppercase tracking-wider text-[#C0C7D4] hover:text-[#58A6FF] transition-colors flex items-center gap-1"
            >
              View all
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Post rows */}
          <div className="flex flex-col">
            {recent.posts.map((post) => (
              <ArticleRow key={post.id} post={post} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
