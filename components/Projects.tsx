import { projects, type Project } from "@/data/portfolio";
import { Section } from "./ui";

const art: Record<Project["icon"], React.ReactNode> = {
  book: <g fill="#fff"><rect x="10" y="20" width="18" height="70" rx="3" /><rect x="32" y="10" width="16" height="80" rx="3" /><rect x="52" y="26" width="16" height="64" rx="3" /><rect x="72" y="16" width="18" height="74" rx="3" transform="rotate(8 81 53)" /></g>,
  cup: <g fill="#fff"><path d="M14 30h56v28a26 26 0 0 1-26 26h-4A26 26 0 0 1 14 58z" /><path d="M70 38h8a12 12 0 0 1 0 24h-8v-8h8a4 4 0 0 0 0-8h-8z" /><rect x="8" y="88" width="70" height="6" rx="3" /></g>,
  shoe: <g fill="#fff"><path d="M6 70c0-14 6-40 14-40 6 0 8 10 18 14s30 6 44 12c10 4 14 10 14 16v6H6z" /><rect x="6" y="80" width="90" height="8" rx="4" /></g>,
  web: <g fill="none" stroke="#fff" strokeWidth="7"><rect x="8" y="16" width="84" height="64" rx="8" /><path d="M8 32h84M34 50l-10 8 10 8M66 50l10 8-10 8" /></g>,
};

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Systems I've designed, built and tested — each one in use or available to try.">
      <div className="mt-8 grid gap-5">
        {projects.map((p) => (
          <article key={p.name} className="grid overflow-hidden rounded-3xl border border-line bg-panel md:grid-cols-[1fr_1.4fr]">
            <div className="relative flex min-h-44 text-white flex-col justify-between overflow-hidden p-7 md:min-h-56" style={{ background: p.color }}>
              <svg viewBox="0 0 100 100" className="absolute -bottom-5 -right-5 w-3/5 opacity-20" aria-hidden="true">{art[p.icon]}</svg>
              <span className="relative self-start rounded-full bg-white/20 px-3 py-1 text-sm font-bold">{p.role}</span>
              <div className="relative">
                <h3 className="text-2xl font-extrabold leading-tight md:text-[28px]">{p.name}</h3>
                <small className="text-[15px] opacity-90">{p.sub}</small>
              </div>
            </div>
            <div className="p-6 md:p-7">
              <ul className="mb-5 list-disc space-y-2 pl-5 text-soft marker:text-mute">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <div className="mb-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => <span key={t} className="rounded-md border border-line px-2.5 py-0.5 text-[13px] font-semibold text-soft">{t}</span>)}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-xl bg-panel-2 px-4 font-bold transition hover:bg-fg hover:text-bg focus-visible:outline-3 focus-visible:outline-blue">
                    {l.label} ↗
                  </a>
                ))}
                {p.note && <em className="text-sm not-italic text-mute">{p.note}</em>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
