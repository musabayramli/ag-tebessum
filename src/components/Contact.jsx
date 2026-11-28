import { useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faLocationDot, faClock, faPhone } from "@fortawesome/free-solid-svg-icons";
import { CLINIC } from "../data.js";
import { wrap, section, head, headText, btn, btnAlt, btnWa } from "../ui.js";

const OPTIONS = ["Müayinə", "İmplantasiya", "Ağartma", "Ortodontiya", "Uşaq müalicəsi", "Təcili ağrı"];
const MAP_SRC = "https://www.google.com/maps?q=" + encodeURIComponent(CLINIC.address) + "&output=embed";
const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CLINIC.address);
const box = "rounded-[28px] border border-line bg-surface p-6 md:p-[34px]";
const label = "grid gap-1.5 text-[.95rem] font-semibold";
const field = "w-full rounded-[14px] border-[1.5px] border-line bg-bg px-4 py-3 font-normal text-ink outline-none focus:border-brand";

export default function Contact() {
  const [form, setForm] = useState({ ad: "", xidmet: OPTIONS[0], mesaj: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const text = `Salam, mən ${form.ad}. Xidmət: ${form.xidmet}.${form.mesaj ? " " + form.mesaj : ""} Qəbula yazılmaq istəyirəm.`;
    window.open(`https://wa.me/${CLINIC.phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="elaqe" className={section}>
      <div className={wrap}>
        <div className={head}>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold">Qəbula yazılın</h2>
          <p className={headText}>Formu doldurun, mesaj hazır şəkildə WhatsApp-da açılacaq. Adətən 10 dəqiqə ərzində cavab veririk.</p>
        </div>
        <div className="grid gap-[22px] md:grid-cols-2">
          <div className={box}>
            <h3 className="text-xl font-bold tracking-tight">WhatsApp ilə yazın</h3>
            <form onSubmit={send} className="mt-5 grid gap-4">
              <label className={label}>Adınız<input className={field} required value={form.ad} onChange={set("ad")} placeholder="Məsələn, Nigar" autoComplete="name" /></label>
              <label className={label}>Nə üçün müraciət edirsiniz
                <select className={field} value={form.xidmet} onChange={set("xidmet")}>{OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
              </label>
              <label className={label}>Qeyd (istəyə bağlı)<textarea className={`${field} min-h-[100px] resize-y`} value={form.mesaj} onChange={set("mesaj")} placeholder="Sizə hansı gün və saat uyğundur?" /></label>
              <button className={`${btnWa} justify-center`} type="submit"><Icon icon={faWhatsapp} /> WhatsApp-da göndər</button>
            </form>
          </div>
          <div className={box}>
            <h3 className="text-xl font-bold tracking-tight">Klinikamız</h3>
            <div className="my-5 h-60 overflow-hidden rounded-[18px] border border-line">
              <iframe title="Klinikanın xəritədə yeri" src={MAP_SRC} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block size-full border-0" />
            </div>
            <div className="grid gap-2.5 text-[.98rem] [&_p]:flex [&_p]:items-center [&_p]:gap-3 [&_svg]:w-[18px] [&_svg]:text-brand">
              <p><Icon icon={faLocationDot} />{CLINIC.address}, 2-ci mərtəbə</p>
              <p><Icon icon={faClock} />{CLINIC.hours}</p>
              <p><Icon icon={faPhone} /><a className="font-semibold" href={"tel:+" + CLINIC.phone}>{CLINIC.phoneView}</a></p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className={btn} href={MAP_LINK} target="_blank" rel="noopener noreferrer"><Icon icon={faLocationDot} /> Marşrut qur</a>
              <a className={btnAlt} href={"tel:+" + CLINIC.phone}><Icon icon={faPhone} /> Zəng et</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
