// Təkrar istifadə olunan Tailwind sinif birləşmələri
export const wrap = "mx-auto w-full max-w-[1160px] px-[22px]";
export const section = "py-16 lg:py-24";
export const head = "mb-12 flex flex-wrap items-end justify-between gap-7";
export const headText = "max-w-[26em] text-muted";

// const btnBase = "inline-flex cursor-pointer items-center gap-2.5 rounded-full px-6 py-3.5 font-semibold transition duration-200 hover:-translate-y-0.5";
// export const btn = `${btnBase} bg-brand text-on-brand hover:shadow-[0_12px_26px_-12px_var(--brand)]`;
// export const btnAlt = `${btnBase} bg-transparent text-ink shadow-[inset_0_0_0_1.5px_var(--ink)]`;
// export const btnWa = `${btnBase} bg-[#1fa855] text-white`;

const btnBase = "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5";
const btnLg = "px-6 py-3.5";
export const btn = `${btnBase} ${btnLg} bg-brand text-on-brand hover:shadow-[0_12px_26px_-12px_var(--brand)]`;
export const btnAlt = `${btnBase} ${btnLg} bg-transparent text-ink shadow-[inset_0_0_0_1.5px_var(--ink)]`;
export const btnWa = `${btnBase} ${btnLg} bg-[#1fa855] text-white`;

// Header üçün kiçik düymə (hündürlük 42px, ikon düymələrlə eyni)
export const btnSm = `${btnBase} h-[42px] whitespace-nowrap bg-brand px-5 text-[.95rem] text-on-brand hover:shadow-[0_10px_22px_-12px_var(--brand)]`;
export const iconBtn = "grid size-[42px] cursor-pointer place-items-center rounded-full border-[1.5px] border-line bg-surface text-ink hover:border-brand";
