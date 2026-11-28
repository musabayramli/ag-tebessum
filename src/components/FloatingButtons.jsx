import { useEffect, useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { CLINIC } from "../data.js";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="fixed right-[18px] bottom-[18px] z-40 grid justify-items-end gap-3">
      <a href="#top" aria-label="Yuxarı" tabIndex={showTop ? 0 : -1}
        className={`grid size-11 place-items-center rounded-full border-[1.5px] border-line bg-surface transition duration-300 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2.5 opacity-0"}`}>
        <Icon icon={faArrowUp} />
      </a>
      <a href={"https://wa.me/" + CLINIC.phone} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp-da yazın"
        className="grid size-[58px] place-items-center rounded-full bg-[#1fa855] text-3xl text-white shadow-[0_12px_28px_-8px_rgba(0,0,0,.4)] transition hover:scale-110">
        <Icon icon={faWhatsapp} />
      </a>
    </div>
  );
}
