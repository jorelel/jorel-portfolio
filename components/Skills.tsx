import { skills } from "@/data/portfolio";
import { Icon, Section } from "./ui";

export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="What I bring to a team, grouped the way I use it.">
      <div className="mt-8 border-t-2 border-fg/80">
        {skills.map((s) => (
          <div key={s.title} className="grid gap-5 border-b border-line py-6 md:grid-cols-[1fr_1.5fr] md:gap-10" style={{ ["--c" as string]: s.color }}>
            <div className="flex items-start gap-4">
              <span className="grid h-13 w-13 flex-none place-items-center rounded-2xl bg-[color-mix(in_srgb,var(--c)_16%,transparent)] text-[var(--c)]">
                <Icon name={s.icon} />
              </span>
              <div>
                <h3 className="text-xl font-extrabold">{s.title}</h3>
                <p className="text-[15px] text-mute">{s.blurb}</p>
              </div>
            </div>
            <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {s.items.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5 font-medium text-soft">
                  <span className="h-2 w-2 flex-none -translate-y-0.5 rounded-[2px] bg-[var(--c)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
