import { timeline } from "@/data/portfolio";
import { Section } from "./ui";

export default function Timeline() {
  return (
    <Section id="education" title="Education & milestones">
      <ol className="relative mt-8 pl-10 before:absolute before:bottom-1.5 before:left-[11px] before:top-1.5 before:w-1.5 before:rounded before:bg-gradient-to-b before:from-blue before:to-green">
        {timeline.map((t) => (
          <li key={t.title} className="relative pb-7 before:absolute before:-left-[38px] before:top-0.5 before:h-[22px] before:w-[22px] before:rounded-full before:border-[5px] before:border-fg before:bg-bg">
            <span className="whitespace-nowrap text-[15px] font-bold text-blue">{t.when}</span>
            <h3 className="text-xl font-extrabold">{t.title}</h3>
            <p className="mt-1 text-mute">{t.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
