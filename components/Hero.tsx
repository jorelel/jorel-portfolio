import { profile } from "@/data/portfolio";
import { asset } from "./ui";

export default function Hero() {
  return (
    <header id="top" className="relative flex flex-col overflow-hidden pt-8 md:block md:h-[min(88vh,800px)] md:min-h-[580px] md:pt-0">
      {/* soft spotlight so the dark shirt separates from the background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_50%_70%,rgba(61,123,255,.28),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid)_1px,transparent_1px)] bg-[size:120px_100%]" />

      <p aria-hidden="true"
        className="rise relative select-none text-center text-[27vw] leading-[.8] font-extrabold tracking-[-0.04em] text-transparent md:absolute md:inset-x-0 md:top-[9%] md:text-[min(22vw,300px)]
                   bg-gradient-to-b from-[var(--word-a)] to-[var(--word-b)] bg-clip-text">
        {profile.firstName}
      </p>

      <img src={asset("/img/cutout.png")} alt="Jorel Metal" width={527} height={800}
        className="rise-late relative mx-auto -mt-[9vw] block w-[78%] max-w-[340px] drop-shadow-[0_0_40px_rgba(61,123,255,.35)]
                   md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:h-[82%] md:w-auto md:max-w-none md:-translate-x-1/2" />
      {/* fade the bottom edge of the photo into the page */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-gradient-to-t from-bg to-transparent md:block" />

      <div className="relative z-10 mx-5 mt-6 border-l-3 border-blue pl-4 md:absolute md:bottom-14 md:left-8 md:mx-0 md:max-w-[300px] lg:left-[5vw] lg:max-w-[340px]">
        <p className="mb-4 text-[16px] text-soft">
          <strong className="text-fg">{profile.name}</strong>, BS Information Technology at the University of the East – Manila.
          I build secure web systems and I&apos;m looking for {profile.goal}.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <a href="#projects" className="inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-[15px] font-bold text-bg transition hover:-translate-y-0.5">My projects</a>
          <a href="#contact" className="inline-flex min-h-11 items-center rounded-full border-2 border-fg/70 px-5 text-[15px] font-bold transition hover:-translate-y-0.5 hover:bg-fg/10">Contact me</a>
        </div>
      </div>

      <div className="relative z-10 mx-5 mb-10 mt-6 md:absolute md:bottom-14 md:right-8 md:m-0 md:max-w-[260px] md:text-right lg:right-[5vw]">
        <p className="text-lg font-extrabold">Pearson IT Specialist</p>
        <p className="text-[15px] text-soft">Cloud · Networking · Cybersecurity</p>
        <p className="text-[15px] text-mute">{profile.location}</p>
        <div aria-hidden="true" className="mt-2.5 flex gap-1.5 md:justify-end">
          {["bg-blue", "bg-green", "bg-amber", "bg-red"].map((c) => <span key={c} className={`h-3 w-3 rounded-full ${c}`} />)}
        </div>
      </div>
    </header>
  );
}
