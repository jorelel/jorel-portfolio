"use client";

import { useEffect, useRef, useState } from "react";
import { certs, type Cert } from "@/data/portfolio";
import { Section, asset } from "./ui";

export default function Certifications() {
  const [open, setOpen] = useState<Cert | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      try { d.showModal(); } catch { d.setAttribute("open", ""); }
    }
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <Section id="certs" title="Certifications" intro="Click any certificate to view it in full.">
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => (
          <button key={c.title} type="button" onClick={() => setOpen(c)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-panel text-left transition hover:-translate-y-1 hover:border-fg/30 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue">
            <img src={asset(c.img)} alt={`${c.title} certificate`} className="aspect-[1.3] w-full bg-white object-cover object-top" style={{ borderBottom: `4px solid ${c.color}` }} />
            <div className="p-4">
              <strong className="block text-[17px] leading-snug">{c.title}</strong>
              <span className="mt-1 block text-sm text-mute">
                {c.issuer} · {c.date}{c.code ? ` · Code ${c.code}` : ""}
              </span>
            </div>
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm text-mute">
        Pearson credentials can be checked at{" "}
        <a className="underline hover:text-fg" href="https://verify.certiport.com" target="_blank" rel="noopener noreferrer">verify.certiport.com</a>{" "}
        with the code shown on each certificate.
      </p>

      <dialog ref={dialog} onClose={() => setOpen(null)} onClick={(e) => e.target === dialog.current && setOpen(null)}
        aria-label="Certificate" className="m-auto w-[min(980px,94vw)] overflow-hidden rounded-2xl bg-panel p-0 text-fg backdrop:bg-black/80">
        {open && (
          <>
            <div className="flex items-center gap-3 px-4 py-3">
              <p className="flex-1 font-bold">{open.title}</p>
              <button type="button" onClick={() => setOpen(null)} className="min-h-11 rounded-xl border border-line bg-panel-2 px-4 font-bold">Close</button>
            </div>
            <img src={asset(open.img)} alt={open.title} className="block h-auto w-full bg-white" />
          </>
        )}
      </dialog>
    </Section>
  );
}
