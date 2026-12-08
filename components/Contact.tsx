import { profile } from "@/data/portfolio";
import { Icon } from "./ui";

const items = [
  { icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}` },
  { icon: "github", label: "GitHub", value: profile.githubLabel, href: profile.github },
  { icon: "pin", label: "Based in", value: "Quezon City, Metro Manila, Philippines" },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="border-t border-line bg-[radial-gradient(60%_80%_at_0%_100%,rgba(61,123,255,.22),transparent_70%)] py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-[1.2fr_1fr] md:px-8">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">Let&apos;s work together.</h2>
            <p className="mt-4 max-w-md text-soft">I&apos;m open to cloud computing and cybersecurity internships. Reach out by email or phone!</p>
          </div>
          <div className="grid gap-3">
            {items.map((it) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-blue/15 text-blue"><Icon name={it.icon} className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <small className="block text-[13px] text-mute">{it.label}</small>
                    <strong className="block break-words text-[17px]">{it.value}</strong>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-2xl border border-line bg-panel px-5 py-4";
              return it.href ? (
                <a key={it.label} href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
                  className={`${cls} transition hover:border-fg/30 focus-visible:outline-3 focus-visible:outline-blue`}>{inner}</a>
              ) : (
                <div key={it.label} className={cls}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>
      <footer className="border-t border-line py-6 text-center text-sm text-mute">
        © 2026 Jorel F. Metal · Built with Next.js &amp; Tailwind CSS
      </footer>
    </>
  );
}
