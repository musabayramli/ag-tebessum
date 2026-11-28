
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faLocationDot,
  faPhone,
  faArrowUp,
  faArrowRight
} from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faWhatsapp
} from "@fortawesome/free-brands-svg-icons";

import { CLINIC, LINKS } from "../data.js";
import { wrap } from "../ui.js";

export default function Footer() {
  const year = new Date().getFullYear();
  const whatsappPhone = String(CLINIC.phone).replace(/\D/g, "");

  return (
    <footer className="relative mt-16 border-t border-line bg-bg">

      {/* Main footer */}
      <div className={`${wrap} py-12 md:py-16`}>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">

          {/* Brand */}
          <div className="md:col-span-5">

            <a
              href="#top"
              className="inline-flex items-center gap-3 font-display text-xl font-extrabold tracking-tight"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-brand text-on-brand">
                <Icon icon={faTooth} />
              </span>

              {CLINIC.name}
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              Sağlam dişlər, gözəl gülüşlər.
              Müasir stomatoloji yanaşma və
              fərdi qayğı ilə hər zaman yanınızdayıq.
            </p>

            {/* Social media */}
            <div className="mt-6 flex items-center gap-3">

              {CLINIC.instagram && (
                <a
                  href={CLINIC.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid size-10 place-items-center rounded-xl border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-on-brand"
                >
                  <Icon icon={faInstagram} />
                </a>
              )}

              <a
                href={`https://wa.me/${whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid size-10 place-items-center rounded-xl border border-line text-muted transition hover:border-brand hover:bg-brand hover:text-on-brand"
              >
                <Icon icon={faWhatsapp} />
              </a>

            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">

            <h3 className="mb-5 font-display font-bold text-ink">
              Sürətli keçidlər
            </h3>

            <ul className="space-y-3.5">
              {LINKS.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition hover:text-ink"
                  >
                    <span className="size-1.5 rounded-full bg-brand opacity-0 transition group-hover:opacity-100" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* Contact */}
          <div className="md:col-span-4">

            <h3 className="mb-5 font-display font-bold text-ink">
              Əlaqə məlumatları
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon icon={faLocationDot} />
                </span>

                <div>
                  <p className="text-xs text-muted">Ünvanımız</p>
                  <p className="mt-1 text-sm leading-6 text-ink">
                    {CLINIC.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                  <Icon icon={faPhone} />
                </span>

                <div>
                  <p className="text-xs text-muted">Telefon</p>
                  <a
                    href={`tel:${CLINIC.phone}`}
                    className="mt-1 block text-sm font-medium text-ink transition hover:text-brand"
                  >
                    {CLINIC.phone}
                  </a>
                </div>
              </div>

            </div>

            <a
              href="#elaqe"
              className="mt-6 inline-flex items-center gap-3 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-on-brand transition hover:opacity-90"
            >
              Qəbula yazıl
              <Icon icon={faArrowRight} />
            </a>

          </div>

        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-line">

        <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-5 text-center sm:flex-row sm:text-left`}>

          <p className="text-xs text-muted">
            © {year} {CLINIC.name}. Bütün hüquqlar qorunur.
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-2 text-xs font-medium text-muted transition hover:text-ink"
          >
            Yuxarı qayıt
            <Icon icon={faArrowUp} />
          </a>

        </div>

      </div>

    </footer>
  );
}
