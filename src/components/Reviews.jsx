import { useEffect, useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight, faStar } from "@fortawesome/free-solid-svg-icons";
import { REVIEWS } from "../data.js";
import { wrap, section, head } from "../ui.js";

const DELAY = 6000;
const arrow = "grid size-12 cursor-pointer place-items-center rounded-full border-[1.5px] border-line bg-surface text-ink transition hover:border-brand hover:bg-brand hover:text-on-brand";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const n = REVIEWS.length;

  useEffect(() => {
    if (hold) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), DELAY);
    return () => clearTimeout(t);
  }, [i, hold, n]);

  return (
    <section id="reyler" className={section}>
      <div className={wrap}>
        <div className={head}><h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Xəstələrimiz nə deyir</h2></div>
        <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="overflow-hidden rounded-[30px]" role="region" aria-roledescription="karusel" aria-label="Xəstə rəyləri">
            <div className="flex transition-transform duration-700 ease-[cubic-bezier(.65,0,.25,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
              {REVIEWS.map((r, k) => (
                <figure key={r.name} aria-hidden={k !== i}
                  className="grid min-h-[300px] shrink-0 basis-full items-center gap-5 rounded-[30px] border border-line bg-surface p-7 sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-12 lg:p-16">
                  <div className="grid size-[72px] place-items-center rounded-[38%_62%_55%_45%/50%_40%_60%_50%] bg-aqua font-display text-2xl font-extrabold text-ink sm:size-[108px] sm:text-4xl">{r.name[0]}</div>
                  <div>
                    <div className="flex gap-1 text-sun">{[0, 1, 2, 3, 4].map((s) => <Icon key={s} icon={faStar} />)}</div>
                    <blockquote className="mt-3 font-display text-[clamp(1.3rem,3vw,2rem)] font-bold leading-tight tracking-tight">“{r.text}”</blockquote>
                    <figcaption className="mt-5 text-[.98rem] text-muted"><b className="text-ink">{r.name}</b>, {r.service}</figcaption>
                  </div>
                </figure>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {REVIEWS.map((r, k) => (
                <button key={r.name} aria-label={`Rəy ${k + 1}`} onClick={() => setI(k)}
                  className={`relative h-2.5 cursor-pointer overflow-hidden rounded-full transition-[width] duration-500 ${k === i ? "w-11" : "w-2.5"} ${k === i && hold ? "bg-brand" : "bg-line"}`}>
                  {k === i && !hold && <i key={i} style={{ animationDuration: DELAY + "ms" }} className="absolute inset-0 origin-left animate-fill bg-brand" />}
                </button>
              ))}
            </div>
            <div className="flex gap-2.5">
              <button className={arrow} aria-label="Əvvəlki" onClick={() => setI((i + n - 1) % n)}><Icon icon={faArrowLeft} /></button>
              <button className={arrow} aria-label="Növbəti" onClick={() => setI((i + 1) % n)}><Icon icon={faArrowRight} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
