import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { SERVICES } from "../data.js";
import { wrap, section, head, headText } from "../ui.js";

const radius = ["", "lg:rounded-bl-[90px]", "", "", "lg:rounded-tl-[90px]", ""];

export default function Services() {
  return (
    <section id="xidmetler" className={section}>
      <div className={wrap}>
        <div className={head}>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Nə ilə kömək edirik</h2>
          <p className={headText}>Qiymətlər başlanğıc üçündür. Dəqiq məbləği müayinədən sonra yazılı təqdim edirik.</p>
        </div>
        <div className="grid gap-[18px] lg:grid-cols-6">
          {SERVICES.map((s, i) => (
            <article key={s.title}
              className={`group flex flex-col rounded-3xl border p-[30px] transition duration-300 hover:-translate-y-1 hover:shadow-soft ${radius[i]} ${s.big ? "border-brand bg-brand text-on-brand lg:col-span-3" : "border-line bg-surface hover:border-brand lg:col-span-2"}`}>
              <div className={`mb-6 grid size-[54px] place-items-center rounded-2xl text-[1.35rem] transition duration-300 group-hover:-rotate-[8deg] lg:mb-14 ${s.big ? "bg-white/15 text-on-brand group-hover:bg-sun group-hover:text-[#3a2a00]" : "bg-aqua/45 text-brand group-hover:bg-brand group-hover:text-on-brand"}`}>
                <Icon icon={s.icon} />
              </div>
              <h3 className="text-xl font-bold tracking-tight">{s.title}</h3>
              <p className={`mt-2 text-[.98rem] ${s.big ? "opacity-85" : "text-muted"}`}>{s.text}</p>
              <div className="mt-auto pt-5 text-[.95rem] font-semibold">{s.price}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
