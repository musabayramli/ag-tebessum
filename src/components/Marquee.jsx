import { MARQUEE } from "../data.js";

const item = "inline-flex items-center gap-[30px] px-[30px] font-display text-2xl font-bold tracking-tight after:size-3 after:-rotate-45 after:rounded-[50%_50%_50%_0] after:bg-sun";

export default function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div aria-hidden="true" className="group grid gap-1.5 overflow-hidden whitespace-nowrap bg-brand py-[18px] text-on-brand">
      <div className="inline-flex w-max animate-run group-hover:[animation-play-state:paused]">
        {[...row, ...row].map((t, k) => <span key={k} className={item}>{t}</span>)}
      </div>
      <div className="inline-flex w-max animate-run opacity-60 [animation-direction:reverse] group-hover:[animation-play-state:paused]">
        {[...row, ...row].reverse().map((t, k) => <span key={k} className={item}>{t}</span>)}
      </div>
    </div>
  );
}
