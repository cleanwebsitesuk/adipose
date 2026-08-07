import Image from "next/image";

const features = [
  {
    title: "Subcutaneous Fat Quantification",
    description:
      "Automated segmentation and volumetric measurement of subcutaneous adipose tissue from cross-sectional imaging, delivered in seconds.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" strokeDasharray="2.5 2.5" />
      </svg>
    ),
  },
  {
    title: "Visceral Fat Analysis",
    description:
      "Precise delineation of visceral adipose tissue — a key biomarker for metabolic and cardiovascular risk stratification.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M12 3c4 3 7 5.5 7 9.5a7 7 0 1 1-14 0C5 8.5 8 6 12 3Z" />
        <path d="M9.5 13.5a2.5 2.5 0 0 0 5 0" />
      </svg>
    ),
  },
  {
    title: "Clinical Decision Support",
    description:
      "Structured, reproducible reports that integrate into existing workflows and give clinicians objective data at the point of care.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
        <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </svg>
    ),
  },
];

const steps = [
  {
    step: "01",
    title: "Upload imaging",
    description: "Securely upload CT or MRI studies through our DICOM-compatible interface.",
  },
  {
    step: "02",
    title: "AI analysis",
    description: "Deep-learning models segment and quantify subcutaneous and visceral adipose tissue automatically.",
  },
  {
    step: "03",
    title: "Actionable report",
    description: "Receive standardized measurements and visual overlays ready for clinical decision-making.",
  },
];

const stats = [
  { value: "<60s", label: "Analysis time per study" },
  { value: "SAT + VAT", label: "Dual-compartment quantification" },
  { value: "DICOM", label: "Native imaging compatibility" },
  { value: "100%", label: "Automated & reproducible" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <Image src="/logo.svg" alt="adipose.ai logo" width={40} height={40} priority />
            <span className="text-lg font-medium tracking-tight">
              adipose<span className="text-brand">.ai</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
            <a href="#platform" className="transition-colors hover:text-brand">Platform</a>
            <a href="#how-it-works" className="transition-colors hover:text-brand">How it works</a>
            <a href="#contact" className="transition-colors hover:text-brand">Contact</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-dark"
          >
            Request a demo
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-gradient-to-br from-brand-light/25 to-brand-dark/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 inline-block rounded-full bg-brand-faint px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-brand">
              AI-driven medical imaging analysis
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-stone-900 md:text-5xl">
              Body composition,{" "}
              <span className="bg-gradient-to-r from-brand-light to-brand-dark bg-clip-text text-transparent">
                quantified automatically
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
              adipose.ai provides automated quantification of subcutaneous and
              visceral adipose tissue from medical imaging — objective,
              reproducible measurements that support clinical decision-making.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-brand px-7 py-3 font-medium text-white shadow-md shadow-brand/25 transition-colors hover:bg-brand-dark"
              >
                Request a demo
              </a>
              <a
                href="#platform"
                className="rounded-full border border-stone-300 px-7 py-3 font-medium text-stone-700 transition-colors hover:border-brand hover:text-brand"
              >
                Explore the platform
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/logo.svg"
              alt="adipose.ai"
              width={340}
              height={340}
              priority
              className="drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-black/5 bg-stone-50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-semibold text-brand md:text-3xl">{s.value}</div>
              <div className="mt-1 text-sm text-stone-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform features */}
      <section id="platform" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
            One platform, complete adipose tissue analysis
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            From raw imaging to clinical insight — without manual segmentation.
          </p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-black/5 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-5 inline-flex rounded-xl bg-brand-faint p-3 text-brand">{f.icon}</div>
              <h3 className="text-lg font-semibold text-stone-900">{f.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-stone-900 md:text-4xl">
              How it works
            </h2>
            <p className="mt-4 text-lg text-stone-600">
              Three steps from scan to standardized measurement.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="relative rounded-2xl bg-white p-8 shadow-sm">
                <span className="text-sm font-semibold tracking-widest text-brand">{s.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-stone-900">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-stone-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="rounded-3xl bg-gradient-to-br from-brand-light to-brand-dark px-8 py-14 text-center text-white shadow-xl shadow-brand/20 md:px-16">
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Bring objective body composition data to your clinic
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">
              See how automated adipose tissue quantification can support your
              clinical decision-making.
            </p>
            <a
              href="mailto:hello@adipose.ai"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-brand-dark shadow-md transition-transform hover:scale-105"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-black/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-stone-500 md:flex-row">
          <div className="flex items-center gap-2">
            <Image src="/logo.svg" alt="" width={24} height={24} />
            <span>© {new Date().getFullYear()} adipose.ai — All rights reserved.</span>
          </div>
          <p>For research and clinical decision support. Not a substitute for professional medical judgment.</p>
        </div>
      </footer>
    </div>
  );
}
