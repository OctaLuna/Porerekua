import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Team Data (Oficial Porerekua) ---
const TEAM_CATEGORIES = [
  {
    id: 'coordinacion',
    label: 'Coordinación',
    members: [
      { initials: 'JL', name: 'Jessica Lanza Butrón', role: 'PhD. — Coordinación General', color: '#7A9A3E' },
      { initials: 'JC', name: 'Javier Andrés Claros Chavarría', role: 'PhD. — Coordinación General', color: '#7A9A3E' },
    ],
  },
  {
    id: 'investigacion',
    label: 'Investigación',
    members: [
      { initials: 'AC', name: 'Alison Choque Mamani', role: 'Auxiliar en Investigación', color: '#007BFF' },
      { initials: 'AQ', name: 'Arlenys Quispe Condori', role: 'Auxiliar en Investigación', color: '#007BFF' },
    ],
  },
  {
    id: 'tecnologia',
    label: 'Desarrollo y Tecnología',
    members: [
      { initials: 'JH', name: 'Jaime Ignacio Huaycho Clavel', role: 'Desarrollador Backend', color: '#F39C12' },
      { initials: 'OL', name: 'Octavio Luna Vargas', role: 'Desarrollador Backend', color: '#F39C12' },
      { initials: 'LI', name: 'Leonardo Ibarra López', role: 'Desarrollador Frontend', color: '#F39C12' },
    ],
  },
];

interface Member {
  initials: string;
  name: string;
  role: string;
  color?: string;
}

const ArrowDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

// --- Member Card ---
const MemberCard: React.FC<Member & { index: number }> = ({ initials, name, role, color, index }) => (
  <motion.div
    className="flex flex-col items-center text-center p-4 md:p-6 bg-blanco-puro/95 dark:bg-noche-selva/60 backdrop-blur-md rounded-xl shadow-medium border border-carbon/10 dark:border-white/10 transition-shadow duration-300 hover:shadow-lg"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
  >
    <div
      className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-3 md:mb-4 shadow-medium transition-transform duration-300"
      style={{ backgroundColor: color || 'var(--color-verde-hoja, #7A9A3E)' }}
    >
      <span className="text-white font-bold text-sm md:text-lg tracking-wide">{initials}</span>
    </div>
    <h3 className="font-bold font-serif text-carbon dark:text-beige-arena text-sm md:text-base mb-1 md:mb-2 leading-snug">
      {name}
    </h3>
    <p className="text-xs md:text-sm text-gris-piedra dark:text-beige-arena/60 leading-relaxed">{role}</p>
  </motion.div>
);

// --- About Info Item Component ---
interface AboutItemProps {
  title: string;
  content: string;
}

const AboutItem: React.FC<AboutItemProps> = ({ title, content }) => (
  <motion.div
    className="mb-4 lg:mb-6"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
  >
    <h3 className="text-base lg:text-xl font-bold font-serif text-verde-brote mb-2 lg:mb-3 uppercase tracking-widest">
      {title}
    </h3>
    <p className="text-sm lg:text-base text-gris-piedra dark:text-beige-arena/80 leading-relaxed">
      {content}
    </p>
  </motion.div>
);

// --- Page ---
const NosotrosPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const firstSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const sections = Array.from(container.querySelectorAll('section')) as HTMLElement[];
      const currentIndex = Math.round(container.scrollTop / window.innerHeight);

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        sections[Math.min(currentIndex + 1, sections.length - 1)]?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        sections[Math.max(currentIndex - 1, 0)]?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'Home') {
        e.preventDefault();
        sections[0]?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'End') {
        e.preventDefault();
        sections[sections.length - 1]?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <style>{`
        .snap-container {
          scroll-snap-type: y mandatory;
          scroll-behavior: smooth;
          overflow-y: scroll;
          -ms-overflow-style: none;
          scrollbar-width: none;
          height: 100vh;
          position: relative;
        }
        .snap-container::-webkit-scrollbar {
          display: none;
        }
        .snap-section {
          scroll-snap-align: start;
          scroll-snap-stop: always;
          position: relative;
          height: 100vh;
        }
      `}</style>

       <div ref={scrollContainerRef} className="snap-container">
         <section ref={firstSectionRef} className="snap-section relative w-full flex flex-col justify-center items-center text-center text-beige-arena pt-32 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-noche-selva">
           <div
             className="absolute inset-0 z-0 bg-cover bg-center filter blur-[8.5px] saturate-90 brightness-[0.75] scale-105"
             style={{ backgroundImage: 'url(/images/background/bg11.jpg)' }}
             aria-hidden="true"
           ></div>
           <div className="absolute inset-0 z-0 bg-noche-selva/40" aria-hidden="true"></div>
           <div className="relative z-10 w-full max-w-5xl my-auto">
              <div className="bg-blanco-puro/90 dark:bg-noche-selva/85 py-6 px-6 sm:py-10 sm:px-12 rounded-2xl shadow-2xl border border-carbon/10 dark:border-white/10 backdrop-blur-md max-h-[calc(100vh-14rem)] overflow-y-auto">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-carbon dark:text-beige-arena mb-6 sm:mb-8">
                  Una alianza entre bosque, comunidad y tecnología
                </h1>
                <div className="text-left space-y-4">
                  <AboutItem
                    title="El nombre"
                    content={`Porerekua, voz guaraní que significa "ser solidario, compartir lo que se tiene", alude a la construcción colectiva de la sostenibilidad amazónica mediante el intercambio de conocimientos, experiencias y capacidades entre los distintos actores comprometidos con el territorio.`}
                  />
                  <AboutItem
                    title="¿Quiénes somos?"
                    content={`Porerekua, "ser solidario, compartir lo que se tiene", surge en el marco de la Cátedra Nazaria Ignacia "Querida Amazonía" de la Universidad Católica Boliviana "San Pablo" como un proyecto que busca visibilizar y articular iniciativas sostenibles de empresas y fundaciones comprometidas con la conservación de la Amazonía boliviana y el desarrollo de sus comunidades, como expresión de un compromiso con la sostenibilidad.`}
                  />
                </div>
              </div>
           </div>

          <motion.div
            className="absolute bottom-6 z-20 text-beige-arena"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: 'easeOut' }}
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="cursor-pointer"
              onClick={() => {
                const next = firstSectionRef.current?.nextElementSibling as HTMLElement | null;
                next?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <ArrowDownIcon />
            </motion.div>
          </motion.div>
        </section>

        <section
          className="snap-section relative w-full flex flex-col justify-center items-center text-center text-beige-arena pt-32 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-noche-selva"
        >
          <div
            className="absolute inset-0 z-0 bg-cover bg-center filter blur-[8.5px] saturate-90 brightness-[0.75] scale-105"
            style={{ backgroundImage: 'url(/images/background/bg4.jpg)' }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-noche-selva/40"></div>
          <div className="relative z-10 w-full max-w-6xl my-auto max-h-[calc(100vh-10rem)] overflow-y-auto">
            <div className="rounded-2xl p-6 sm:p-8 backdrop-blur-md bg-blanco-puro/90 dark:bg-noche-selva/85 border border-carbon/10 dark:border-white/10 shadow-2xl">
              <div className="text-center mb-6 sm:mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracota mb-2">Ejes Estratégicos</p>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-carbon dark:text-beige-arena mt-1 mb-3">Nuestro Propósito</h2>
                <p className="text-sm sm:text-base text-gris-piedra dark:text-beige-arena/90 max-w-3xl mx-auto leading-relaxed">
                  Visibilizar y articular iniciativas sostenibles promovidas por empresas y fundaciones locales en la Amazonía boliviana, como aporte al fortalecimiento de acciones de conservación y al bienestar de las comunidades que la habitan.
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <div className="bg-beige-arena/50 dark:bg-noche-selva/50 p-5 lg:p-6 rounded-xl shadow-sm text-left backdrop-blur-sm border border-carbon/10 dark:border-white/10">
                  <h3 className="text-base lg:text-lg font-bold text-verde-brote mb-2">Conectar</h3>
                  <p className="text-xs lg:text-sm text-carbon/90 dark:text-beige-arena/80 leading-relaxed">Conectar empresas, fundaciones, la academia y sociedad civil en torno a iniciativas sostenibles en la Amazonía, promoviendo una plataforma de colaboración multiactor.</p>
                </div>
                <div className="bg-beige-arena/50 dark:bg-noche-selva/50 p-5 lg:p-6 rounded-xl shadow-sm text-left backdrop-blur-sm border border-carbon/10 dark:border-white/10">
                  <h3 className="text-base lg:text-lg font-bold text-verde-brote mb-2">Promover</h3>
                  <p className="text-xs lg:text-sm text-carbon/90 dark:text-beige-arena/80 leading-relaxed">Promover acciones orientadas a la conservación de la biodiversidad y la protección de los ecosistemas amazónicos.</p>
                </div>
                <div className="bg-beige-arena/50 dark:bg-noche-selva/50 p-5 lg:p-6 rounded-xl shadow-sm text-left backdrop-blur-sm border border-carbon/10 dark:border-white/10">
                  <h3 className="text-base lg:text-lg font-bold text-verde-brote mb-2">Empoderar</h3>
                  <p className="text-xs lg:text-sm text-carbon/90 dark:text-beige-arena/80 leading-relaxed">Empoderar a las comunidades locales e indígenas en procesos que fortalezcan su desarrollo y reconozcan sus saberes y prácticas.</p>
                </div>
                <div className="bg-beige-arena/50 dark:bg-noche-selva/50 p-5 lg:p-6 rounded-xl shadow-sm text-left backdrop-blur-sm border border-carbon/10 dark:border-white/10">
                  <h3 className="text-base lg:text-lg font-bold text-verde-brote mb-2">Garantizar</h3>
                  <p className="text-xs lg:text-sm text-carbon/90 dark:text-beige-arena/80 leading-relaxed">Garantizar el acceso a información sobre estas iniciativas a través de datos verificados y estructurados, que aporten a la investigación y a la formulación de políticas públicas basadas en evidencia.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="snap-section relative w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden pt-32 pb-10 bg-noche-selva">
          <div
            className="absolute inset-0 z-0 bg-cover bg-center filter blur-[8.5px] saturate-90 brightness-[0.75] scale-105"
            style={{ backgroundImage: 'url(/images/background/bg3.jpg)' }}
            aria-hidden="true"
          ></div>
          <div className="absolute inset-0 z-0 bg-noche-selva/40" aria-hidden="true"></div>

           <motion.div
             className="relative z-10 w-full max-w-5xl rounded-2xl backdrop-blur-md bg-blanco-puro/90 dark:bg-noche-selva/85 border border-carbon/10 dark:border-white/10 px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 shadow-2xl max-h-[calc(100vh-11rem)] overflow-y-auto"
             initial={{ opacity: 0, y: 40 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
           >
            <div className="text-center mb-6">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-terracota mb-2">Conoce a quienes impulsan Porerekua</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-carbon dark:text-beige-arena mt-1 mb-3">NUESTRO EQUIPO</h2>
            </div>

            <div className="flex justify-center flex-wrap gap-2 mb-5 md:mb-8">
              {TEAM_CATEGORIES.map((cat, i) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(i)}
                  className={`px-4 py-1.5 md:px-5 md:py-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-verde-brote/40 ${
                    activeCategory === i
                      ? 'bg-white dark:bg-blanco-puro/10 text-verde-brote border border-verde-brote/30 shadow-sm'
                      : 'bg-transparent text-gris-piedra dark:text-beige-arena/50 border border-transparent hover:text-carbon dark:hover:text-beige-arena'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
                  {TEAM_CATEGORIES[activeCategory].members.map((member, idx) => (
                    <MemberCard key={member.name} {...member} index={idx} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </section>
      </div>
    </>
  );
};

export default NosotrosPage;
