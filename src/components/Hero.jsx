import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faCheck, faClock, faStar } from "@fortawesome/free-solid-svg-icons";
import { wrap, btn, btnAlt } from "../ui.js";

const rise = (i) => ({ animationDelay: `${i * 0.08}s` });
const floatCard = "absolute flex items-center gap-3 rounded-2xl bg-surface px-[18px] py-3.5 text-sm leading-tight shadow-soft";
const dot = "grid size-[38px] shrink-0 place-items-center rounded-full bg-sun text-sm text-[#3a2a00]";

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden pt-[70px] pb-[50px] bg-[radial-gradient(60%_50%_at_85%_20%,color-mix(in_srgb,var(--aqua)_35%,transparent),transparent)]">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]`}>
        <div>
          <p style={rise(0)} className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-[7px] text-[.92rem] font-medium">
            <Icon icon={faStar} className="text-sun" /> Google-da 4,9 / 5, 860 rəy
          </p>
          <h1 style={rise(1)} className="animate-rise text-[clamp(2.7rem,7vw,5.4rem)] font-extrabold">
            Dişlərinizə <span className="block text-brand">sakit əllər</span>
          </h1>
          <p style={rise(2)} className="animate-rise mt-6 mb-8 max-w-[30em] text-[1.18rem] text-muted">
            Bakının mərkəzində, 3D diaqnostika və ağrısız müalicə ilə işləyən ailə stomatologiyası. İlk müayinədə plan və qiyməti yazılı veririk.
          </p>
          <div style={rise(3)} className="animate-rise flex flex-wrap gap-3.5">
            <a className={btn} href="#elaqe"><Icon icon={faCalendarCheck} /> Qəbula yazıl</a>
            <a className={btnAlt} href="#xidmetler">Xidmətlərə bax</a>
          </div>
          <dl style={rise(4)} className="animate-rise mt-11 flex flex-wrap gap-10">
            {[["12 000+", "müalicə olunmuş xəstə"], ["14 il", "eyni komanda"], ["2 il", "müalicəyə zəmanət"]].map(([n, l]) => (
              <div key={l}><dt className="font-display text-[2rem] font-extrabold leading-none">{n}</dt><dd className="mt-1 text-sm text-muted">{l}</dd></div>
            ))}
          </dl>
        </div>

        <div aria-hidden="true" className="relative ml-auto aspect-[1/1.02] w-full max-w-[520px] max-lg:mx-auto max-lg:mt-2.5 max-lg:max-w-[380px]">
          <div className="absolute inset-[4%_0_0_6%] animate-morph rounded-[46%_54%_38%_62%/52%_40%_60%_48%] bg-brand" />
          <div className="absolute inset-[-4%_8%_10%_-6%] animate-spin-slow rounded-full border-2 border-dashed border-brand/40" />
          <svg viewBox="0 0 400 400" className="absolute inset-0 size-full animate-bob">
            <path d="M120 120c0-34 36-46 60-34 18 9 42 9 60 0 24-12 60 0 60 34 0 52-18 66-26 118-5 34-22 34-30 0l-10-38c-4-14-16-14-20 0l-10 38c-8 34-25 34-30 0-8-52-26-66-26-118z" fill="#fff" stroke="#0b2f3a" strokeWidth="5" strokeLinejoin="round" />
            <path d="M150 118c10-8 22-8 30 0" stroke="#6fd3c8" strokeWidth="7" strokeLinecap="round" fill="none" />
            <circle cx="88" cy="96" r="9" fill="#f5c451" /><circle cx="326" cy="300" r="6" fill="#6fd3c8" />
          </svg>
          <div className={`${floatCard} -right-[2%] top-[8%] rounded-br-sm`}><span className={dot}><Icon icon={faCheck} /></span><div><b className="block font-display text-[1.05rem]">Ağrısız</b>anesteziya ilə</div></div>
          <div className={`${floatCard} -left-[2%] bottom-[14%]`}><span className={dot}><Icon icon={faClock} /></span><div><b className="block font-display text-[1.05rem]">Bu gün boş saat</b>14:30 · 16:00</div></div>
        </div>
      </div>
    </section>
  );
}
