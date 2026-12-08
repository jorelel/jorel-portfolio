import { stats } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="border-t border-line py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8">
        <h2 className="text-3xl font-extrabold md:text-4xl">About me</h2>
        <div className="space-y-4 text-[17px] leading-relaxed text-soft">
          <p>
            I&apos;m a fourth-year BSIT student at the University of the East – Manila. My work sits where web development meets
            security: I&apos;ve built point-of-sale, e-commerce and library systems end to end, and in each one I&apos;ve put real
            controls in place, such as role-based access control (RBAC), input escaping and XSS prevention.
          </p>
          <p>
            Alongside development, I&apos;ve earned Pearson IT Specialist certifications in Cloud Computing, Networking and
            Cybersecurity, and I&apos;m comfortable with network fundamentals and system troubleshooting. I also do my own testing,
            from manual tests to bug reports and regression checks.
          </p>
          <div className="grid gap-3 pt-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-panel p-5">
                <strong className="block text-3xl font-extrabold leading-none text-fg">{s.value}</strong>
                <span className="mt-2 block text-sm text-mute">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
