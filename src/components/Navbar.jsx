
import { useEffect, useState } from "react";
import { FontAwesomeIcon as Icon } from "@fortawesome/react-fontawesome";
import {
  faTooth,
  faBars,
  faXmark,
  faMoon,
  faSun
} from "@fortawesome/free-solid-svg-icons";

import { CLINIC, LINKS } from "../data.js";
import { wrap, btn, iconBtn } from "../ui.js";

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-bg/85 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-line shadow-[0_8px_30px_-20px_rgba(0,0,0,.35)]"
          : "border-transparent"
      }`}
    >
      <div
        className={`${wrap} flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-16" : "h-[76px]"
        }`}
      >

        {/* Logo */}
        <a
          href="#top"
          aria-label={CLINIC.name}
          className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-base text-on-brand">
            <Icon icon={faTooth} />
          </span>

          {CLINIC.name}
        </a>

        {/* Navigation */}
        <ul
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-full flex-col border-b border-line bg-bg px-[22px] pb-4 lg:static lg:flex lg:flex-row lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a
                href={"#" + id}
                onClick={() => setOpen(false)}
                className={`
                  nav-link relative block py-3.5 font-medium
                  transition-colors duration-300
                  lg:py-1.5
                  hover:text-ink
                  ${active === id ? "text-ink active" : "text-muted"}
                `}
              >
                {label}
                <span
                  className={`nav-underline ${
                    active === id ? "nav-underline-active" : ""
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2.5">

          <button
            className={iconBtn}
            onClick={onToggleTheme}
            aria-label="Rəng rejimini dəyiş"
          >
            <Icon icon={dark ? faSun : faMoon} />
          </button>

          <a
            className={`${btn} hidden lg:inline-flex`}
            href="#elaqe"
          >
            Qəbula yazıl
          </a>

          <button
            className={`${iconBtn} lg:hidden`}
            aria-label="Menyu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon icon={open ? faXmark : faBars} />
          </button>

        </div>
      </div>

      {/* Animated underline styles */}
      <style>{`
        .nav-link {
          width: fit-content;
        }

        .nav-underline {
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 2px;
          border-radius: 10px;
          background: var(--color-aqua, #6fd3c8);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 350ms cubic-bezier(.22, 1, .36, 1);
        }

        .nav-link:hover .nav-underline,
        .nav-underline-active {
          transform: scaleX(1);
        }

        @media (prefers-reduced-motion: reduce) {
          .nav-underline {
            transition: none;
          }
        }
      `}</style>
    </header>
  );
}
