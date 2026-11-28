import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Process from "./components/Process.jsx";
import Reviews from "./components/Reviews.jsx";
import Team from "./components/Team.jsx";
import Faq from "./components/Faq.jsx";
import Contact from "./components/Contact.jsx";
import Marquee from "./components/Marquee.jsx";
import Footer from "./components/Footer.jsx";
import FloatingButtons from "./components/FloatingButtons.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "");
  useEffect(() => {
    const root = document.documentElement;
    if (theme) { root.setAttribute("data-theme", theme); localStorage.setItem("theme", theme); }
    else { root.removeAttribute("data-theme"); localStorage.removeItem("theme"); }
  }, [theme]);
  const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;

  return (
    <>
      <Navbar dark={dark} onToggleTheme={() => setTheme(dark ? "light" : "dark")} />
      <main>
        <Hero /><Services /><Process /><Reviews /><Team /><Faq /><Contact />
      </main>
      <Marquee /><Footer /><FloatingButtons />
    </>
  );
}
