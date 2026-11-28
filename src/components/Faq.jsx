import { useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FAQ } from "../data.js";
import { wrap, section } from "../ui.js";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`${section} border-y border-line bg-surface`}>
      <div className={`${wrap} grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-12`}>
        <div>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Tez-tez verilən suallar</h2>
          <p className="mt-3.5 text-muted">Cavabını tapmadınızsa, WhatsApp-da yazın.</p>
        </div>
        <div>
          {FAQ.map(([q, a], k) => {
            const isOpen = open === k;
            return (
              <div key={q} className="border-b border-line">
                <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : k)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 py-[22px] text-left font-display text-[1.15rem] font-bold tracking-tight">
                  {q}
                  <Icon icon={faPlus} className={`shrink-0 text-brand transition-transform duration-300 ${isOpen ? "rotate-[135deg]" : ""}`} />
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden"><p className="pb-[22px] text-muted">{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
