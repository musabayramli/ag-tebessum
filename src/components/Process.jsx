import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { STEPS } from "../data.js";
import { wrap, section, head, headText } from "../ui.js";

export default function Process() {
  return (
    <section id="necə" className={`${section} border-y border-line bg-surface`}>
      <div className={wrap}>
        <div className={head}>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Qəbul necə keçir</h2>
          <p className={headText}>Dörd addım, hər birində nə olacağını əvvəlcədən bilirsiniz.</p>
        </div>
        <ol className="relative grid gap-7 md:grid-cols-4 md:before:absolute md:before:inset-x-7 md:before:top-7 md:before:border-t-2 md:before:border-dashed md:before:border-line">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative mb-5 grid size-14 place-items-center rounded-full border-2 border-brand bg-surface text-lg text-brand"><Icon icon={s.icon} /></span>
              <span className="absolute left-[38px] top-[-8px] z-10 grid size-6 place-items-center rounded-full bg-sun text-xs font-bold text-[#3a2a00]">{i + 1}</span>
              <h3 className="text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[.97rem] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
