import { DOCTORS } from "../data.js";
import { wrap, section, head, headText } from "../ui.js";

const grads = [
  "bg-linear-[150deg] from-[#0b4d5c] to-[#2a8f93] text-white/90",
  "bg-linear-[150deg] from-[#2a8f93] to-[#6fd3c8] text-[#0b2f3a]",
  "bg-linear-[150deg] from-[#f5c451] to-[#e99a3c] text-[#3a2a00]",
];

export default function Team() {
  return (
    <section id="komanda" className={section}>
      <div className={wrap}>
        <div className={head}>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Sizi qəbul edən həkimlər</h2>
          <p className={headText}>Hər xəstənin müalicəsini başdan sona eyni həkim aparır.</p>
        </div>
        <div className="grid gap-[22px] md:grid-cols-3">
          {DOCTORS.map((d, i) => (
            <article key={d.name} className="rounded-[28px] border border-line bg-surface p-[26px]">
              <div className={`mb-[22px] grid h-[200px] place-items-end justify-items-start rounded-[20px] p-4 font-display text-6xl font-extrabold ${grads[i]}`}>{d.initials}</div>
              <h3 className="text-xl font-bold tracking-tight">{d.name}</h3>
              <p className="mt-1 mb-2.5 font-semibold text-brand">{d.role}</p>
              <p className="text-[.96rem] text-muted">{d.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
