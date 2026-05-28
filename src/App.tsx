import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InteractiveMenu from './components/InteractiveMenu';
import ReservationSection from './components/ReservationSection';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import { MenuItem } from './types';
import { motion } from 'motion/react';
import { Star, Code2, Network, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [selectedDishName, setSelectedDishName] = useState<string>('');

  const handleOpenReservation = () => {
    const section = document.querySelector('#tables');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreMenu = () => {
    const section = document.querySelector('#menu');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectItem = (item: MenuItem) => {
    // Inject preselected item to form & go down
    setSelectedDishName(item.name);
    setTimeout(() => {
      const section = document.querySelector('#tables');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* 🚀 FIXED HEADER */}
      <Header onOpenReservation={handleOpenReservation} />

      {/* 🔮 HERO SECTION */}
      <Hero 
        onOpenReservation={handleOpenReservation} 
        onExploreMenu={handleExploreMenu} 
      />

      {/* 📦 CONCEPT SECTION */}
      <section id="concept" className="py-24 bg-slate-950 relative border-t border-slate-900/60 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="font-mono text-xs text-emerald-400 font-semibold tracking-widest uppercase mb-3">
              // CONCEPT_MANIFESTO: GET_TO_KNOW_US
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              Où le <span className="text-emerald-400 text-glow-green">code</span> et la <span className="text-emerald-400 text-glow-green">gastronomie</span> s'assemblent
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Piratons Ensemble n'est pas qu'un simple espace de restauration, c'est une infrastructure sociale pour hackers éthiques, sysadmins, développeuses et designers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-slate-950 border border-slate-900 rounded-xl p-6 relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Code2 size={20} className="animate-pulse" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Dîner compilés maison (0x0)
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Chaque ingrédient fait l'objet d'un audit de sécurité rigoureux. Nos viandes proviennent de fermes responsables et nos légumes maraîchers sont sourcés sans trackers chimiques nocifs.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-slate-950 border border-slate-900 rounded-xl p-6 relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Network size={20} className="animate-pulse" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Réseautage local actif
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Connectez-vous à notre réseau Wi-Fi sécurisé ultra-rapide en WPA3 ou échangez en direct dans nos cabines privées haut débit pour vos lancements de startups et de projets open-source.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-slate-950 border border-slate-900 rounded-xl p-6 relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <ShieldCheck size={20} className="animate-pulse" />
              </div>
              <h3 className="font-display font-bold text-lg text-white mb-3">
                Uptime culinaire garanti
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Notre architecture en cuisine répartit automatiquement la charge thermique pour que vos entrées et pennes ultra-épicées soient prêtes à être servies avec une latence quasi nulle.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 🍣 INTERACTIVE FOOD MENU */}
      <InteractiveMenu onSelectItem={handleSelectItem} />

      {/* 📅 TABLE ALLOCATION & RESERVATIONS */}
      <ReservationSection preselectedDishName={selectedDishName} />

      {/* ⭐️ VISITOR REVIEWS & HUB REPUTATION */}
      <Reviews />

      {/* 🛠️ TERMINAL FOOTER PORT */}
      <Footer />
    </div>
  );
}
