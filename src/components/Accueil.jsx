import { useContext } from "react";
import { LanguageContext } from "../App";
import Photo from "../assets/photo.jpeg";
import FondAccueil from "../assets/arr_acc.png";
import { TypeAnimation } from "react-type-animation";
import FadeIn from "./FadeIn";

const Accueil = () => {
  const { language } = useContext(LanguageContext);
  const isFrench = language === "fr";
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Image d'arriÃ¨re-plan floue et Ã©claircie */}
      <img
        src={FondAccueil}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center
        blur-md brightness-125 scale-105"
      />

      {/* Voile blanc pour amÃ©liorer la lisibilitÃ© */}
      <div className="absolute inset-0 bg-white/55"></div>

      {/* Contenu */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">

          {/* Texte de prÃ©sentation */}
          <FadeIn
            direction="left"
            delay={0.2}
            className="flex-1 text-center lg:text-left"
          >

            <p className="text-blue-700 font-medium mb-3 tracking-wide">
              {isFrench ? "Bonjour, je suis" : "Hello, I'm"}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-gray-900 leading-tight mb-4">
              Boubacar <span className="text-blue-700">SAMAKE</span>
            </h1>

            <h2 className="text-2xl sm:text-4xl text-gray-700 font-medium mb-6 italic">
              <TypeAnimation
                sequence={isFrench ? ["D\u00e9veloppeur", 2000, "D\u00e9veloppeur junior", 2000, "Passionn\u00e9 du num\u00e9rique", 2000] : ["Developer", 2000, "Junior developer", 2000, "Digital enthusiast", 2000]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </h2>

            <p className="text-gray-700 text-base sm:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              {isFrench
                ? "Je crois en un num\u00e9rique qui ne se contente pas d'\u00eatre esth\u00e9tique, mais qui apporte de r\u00e9elles solutions. \u00c0 travers chaque projet, je cherche \u00e0 associer technologie, cr\u00e9ativit\u00e9 et simplicit\u00e9 pour cr\u00e9er des exp\u00e9riences utiles et durables."
                : "I believe digital should be more than beautiful: it should solve real problems. I combine technology, creativity and simplicity to build useful experiences that last."}
            </p>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">

              <a
                href="#projects"
                className="px-8 py-3.5 bg-blue-600 text-white font-semibold rounded-full
                hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-300
                transition-all duration-300 active:scale-95"
              >
                {isFrench ? "Voir mes projets" : "Explore my work"}
              </a>

              <a
                href="#contact"
                className="px-8 py-3.5 border-2 border-blue-600 text-blue-700 font-semibold rounded-full
                hover:bg-blue-600 hover:text-white
                transition-all duration-300 active:scale-95"
              >
                {isFrench ? "Me contacter" : "Get in touch"}
              </a>

            </div>
          </FadeIn>

          {/* Photo de profil */}
          <FadeIn
            direction="right"
            delay={0.4}
            className="flex-1 flex justify-center lg:justify-end"
          >

            <div className="profile-frame relative">

              <div className="profile-halo" aria-hidden="true" />
              <div className="profile-outline" aria-hidden="true" />

              <img
                src={Photo}
                alt="Photo de profil de Boubacar"
                className="profile-image relative object-cover shadow-2xl"
              />

              <div className="profile-tag"><span className="profile-tag-dot" /> Bamako, Mali</div>
              <div className="profile-signature"><span>BS</span><i /><small>DEVELOPPEUR</small></div>
              <span className="profile-index" aria-hidden="true">01 / 01</span>

            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default Accueil;

