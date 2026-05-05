export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Security Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Map What Each{" "}
          <span className="text-[#58a6ff]">API Key</span>{" "}
          Can Access
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Scan your codebase and infrastructure configs to instantly visualize the blast radius of every API key — before an attacker does.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Analyzing — $25/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for free scan. Cancel anytime.</p>

        {/* Feature pills */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {["GitHub & GitLab sync", "Terraform & K8s support", "Visual blast radius maps", "Slack alerts", "SOC2 ready"].map((f) => (
            <span key={f} className="px-4 py-2 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#8b949e]">
              {f}
            </span>
          ))}
        </div>

        {/* Mock terminal */}
        <div className="mt-14 text-left rounded-xl bg-[#161b22] border border-[#30363d] p-6 font-mono text-sm">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <p className="text-[#58a6ff]">$ blast-radius scan ./infra</p>
          <p className="text-[#8b949e] mt-2">Scanning 1,204 files...</p>
          <p className="text-[#8b949e]">Found 14 API keys across 6 services</p>
          <p className="text-yellow-400 mt-2">⚠ STRIPE_SECRET_KEY — blast radius: 3 services, $42k MRR exposure</p>
          <p className="text-red-400">✖ AWS_ACCESS_KEY — blast radius: FULL ACCOUNT (S3, RDS, Lambda)</p>
          <p className="text-green-400 mt-2">✔ SENDGRID_API_KEY — blast radius: email only (low risk)</p>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8">
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-4xl font-bold text-white">$25</span>
            <span className="text-[#8b949e]">/month</span>
          </div>
          <p className="text-[#8b949e] mb-6">Everything you need to stay ahead of API key exposure.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited repository scans",
              "Visual blast radius reports",
              "Terraform, K8s, Docker support",
              "GitHub & GitLab integration",
              "Slack & email alerts",
              "Priority support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="rounded-xl bg-[#161b22] border border-[#30363d] p-6">
            <h3 className="font-semibold text-white mb-2">How does the scanner work?</h3>
            <p className="text-[#8b949e] text-sm">You connect your repository or upload a zip. We parse source files, IaC configs (Terraform, Helm, Docker), and CI/CD pipelines to detect API keys and trace every call site to map the services each key can reach.</p>
          </div>
          <div className="rounded-xl bg-[#161b22] border border-[#30363d] p-6">
            <h3 className="font-semibold text-white mb-2">Is my code stored on your servers?</h3>
            <p className="text-[#8b949e] text-sm">No. Scans run ephemerally and code is never persisted. Only the resulting blast radius metadata is stored so you can view reports later.</p>
          </div>
          <div className="rounded-xl bg-[#161b22] border border-[#30363d] p-6">
            <h3 className="font-semibold text-white mb-2">What languages and platforms are supported?</h3>
            <p className="text-[#8b949e] text-sm">JavaScript, TypeScript, Python, Go, Ruby, Java, and PHP. Infrastructure support includes Terraform, Kubernetes YAML, Helm charts, Dockerfiles, and GitHub Actions.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#6e7681]">
        © {new Date().getFullYear()} API Key Blast Radius Analyzer. All rights reserved.
      </footer>
    </main>
  );
}
