import ThemeToggle from "./ThemeToggle";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Certifications", "#certs"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <nav aria-label="Main" className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 px-5 md:flex-nowrap md:px-8">
        <a href="#top" className="flex min-h-15 items-center gap-2.5 text-lg font-extrabold">
          <span className="inline-block h-3.5 w-3.5 rounded-full border-4 border-blue" />
          Jorel Metal
        </a>
        <div className="order-3 -mx-2 flex w-full gap-1 overflow-x-auto pb-2 md:order-none md:ml-auto md:w-auto md:pb-0">
          {links.map(([label, href]) => (
            <a key={href} href={href}
              className="flex-none rounded-lg px-3 py-2.5 text-[15px] font-semibold text-mute hover:bg-panel-2 hover:text-fg focus-visible:outline-3 focus-visible:outline-blue">
              {label}
            </a>
          ))}
        </div>
        <div className="ml-auto md:ml-0">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
