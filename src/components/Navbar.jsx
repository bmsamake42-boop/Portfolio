import { useContext, useEffect, useState } from "react";
import Logo from "../assets/Logo.jpeg";
import NavbarBg from "../assets/arr.jpeg";
import { LanguageContext } from "../App";

const Navbar = () => {
  const { language, setLanguage } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const links = language === "fr"
    ? [["home", "Accueil"], ["about", "À propos"], ["skills", "Compétences"], ["projects", "Projets"], ["contact", "Contact"]]
    : [["home", "Home"], ["about", "About"], ["skills", "Skills"], ["projects", "Projects"], ["contact", "Contact"]];

  useEffect(() => {
    const sections = ["home", "about", "skills", "projects", "contact"].map((id) => document.getElementById(id)).filter(Boolean);
    const handleScroll = () => {
      const current = [...sections].reverse().find((section) => section.getBoundingClientRect().top < 150);
      if (current) setActiveId(current.id);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contactLabel = language === "fr" ? "Me contacter" : "Get in touch";
  const toggleLanguage = () => setLanguage(language === "fr" ? "en" : "fr");

  return (
    <nav className="fixed top-0 left-0 w-full border-b border-gray-100/70 z-50 shadow-sm bg-cover bg-center bg-no-repeat navbar-shell" style={{ backgroundImage: `url(${NavbarBg})` }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px] gap-3">
          <a href="#home" className="flex items-center gap-2 group shrink-0" aria-label="Boubacar Samaké — home">
            <img src={Logo} alt="Logo" className="h-25 w-25 object-contain transition-transform duration-300 group-hover:scale-105" />
          </a>

          <div className="hidden md:flex items-center gap-1 border border-white/70 rounded-xl bg-white/90 backdrop-blur px-1 py-1">
            {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setActiveId(id)} className={`nav-link relative px-3 py-2 text-sm font-medium transition-all ${activeId === id ? "active" : ""}`}>{label}</a>)}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button type="button" className="language-switch" onClick={toggleLanguage} aria-label={language === "fr" ? "Switch to English" : "Passer en français"} title={language === "fr" ? "Switch to English" : "Passer en français"}>
              <span className={language === "fr" ? "selected" : ""}>FR</span><i/><span className={language === "en" ? "selected" : ""}>EN</span>
            </button>
            <a href="#contact" className="hidden lg:inline-flex items-center gap-3 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all">{contactLabel}<span aria-hidden="true">↗</span></a>
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-blue-600 bg-white border border-blue-100" aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen}>
              <span className="text-xl leading-none">{isOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[430px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-4 pt-3 pb-5 bg-white/95 backdrop-blur-xl border-t border-gray-100">
          <div className="space-y-1">{links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => { setActiveId(id); setIsOpen(false); }} className={`block px-4 py-3 rounded-xl text-sm font-medium ${activeId === id ? "bg-blue-50 text-blue-700" : "text-gray-600"}`}>{label}</a>)}</div>
          <a href="#contact" onClick={() => setIsOpen(false)} className="mt-4 flex items-center justify-center w-full py-3 text-sm font-semibold text-white bg-blue-600 rounded-xl">{contactLabel}</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
