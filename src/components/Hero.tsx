import { motion } from 'motion/react';
import { Terminal, Shield, ArrowDown, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

export default function Hero({ onOpenReservation, onExploreMenu }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "Compilez des discussions autour d'une bonne table.",
    "Où la cybersécurité rencontre la haute gastronomie.",
    "Le socket favori pour vos dîners et vos hacks nocturnes.",
    "Injectez de la truffe noire dans votre base de données.",
  ];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrases[phraseIdx];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
      }, 30);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
      }, 60);
    }

    // States transitions
    if (!isDeleting && typedText === currentPhrase) {
      timer = setTimeout(() => setIsDeleting(true), 2500); // Wait on full text
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  return (
    <section className="relative min-h-screen bg-zinc-950 flex items-center pt-24 pb-16 overflow-hidden">
      {/* Immersive Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f60d_1px,transparent_1px),linear-gradient(to_bottom,#3b82f60d_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Neon Glowing Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="relative max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-4 bg-blue-950/40 border border-blue-500/20 rounded-full p-1.5 px-4 w-fit"
          >
            <Shield size={14} className="text-blue-400 animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono text-blue-400 font-semibold">
              ACCÈS AUTORISÉ // HOST: PIRATONS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight"
          >
            Le premier restaurant pour les <span className="text-blue-400 text-glow-blue">sorciers de la tech</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="min-h-[50px] mb-8"
          >
            <span className="text-slate-400 text-lg sm:text-xl font-mono block">
              &gt; <span className="text-slate-200">{typedText}</span>
              <span className="inline-block w-2.5 h-5 ml-1 bg-blue-400 terminal-caret">_</span>
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={onOpenReservation}
              className="cursor-pointer flex items-center justify-center gap-2 p-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold font-mono text-sm transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 glow-blue"
            >
              <span>INITIALIZE_RESERVATION()</span>
              <ChevronRight size={16} />
            </button>
            <button
              onClick={onExploreMenu}
              className="cursor-pointer flex items-center justify-center gap-2 p-3 px-6 rounded-xl border border-zinc-700 hover:border-blue-500/50 hover:bg-zinc-90 w-fit hover:bg-zinc-900 text-white font-semibold font-mono text-sm transition-all"
            >
              <span>READ_MENU.md</span>
            </button>
          </motion.div>

          {/* Live Network Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-zinc-900 pt-8"
          >
            {[
              { label: 'IP LOCAL', val: '127.0.0.1' },
              { label: 'PORT', val: '3000' },
              { label: 'GASTRONOMIE UPTIME', val: '99.99%' },
              { label: 'LATENCY (CUISINE)', val: '< 0.4ms' }
            ].map((metric) => (
              <div key={metric.label}>
                <div className="text-[10px] font-mono font-semibold tracking-wider text-zinc-500 uppercase">
                  {metric.label}
                </div>
                <div className="text-base font-mono font-bold text-zinc-300">
                  {metric.val}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Console / Interactive Terminal Visualizer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 w-full bg-zinc-950 border border-zinc-800 rounded-2xl p-4 font-mono text-xs text-slate-400 shadow-2xl relative"
        >
          {/* Mac / Terminal Windows Bar */}
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500/80 inline-block" />
            </div>
            <div className="text-zinc-500 text-[10px]">piratons@mainframe: ~</div>
            <Terminal size={12} className="text-zinc-600" />
          </div>

          <div className="space-y-3 max-h-[320px] overflow-y-auto">
            <p className="text-zinc-500"># Initializing Chef Engine...</p>
            <p className="text-blue-400">➜ sudo apt-get update && apt-get install savory-dishes</p>
            <p className="text-zinc-300">Loading modules: [=======================] 100%</p>
            <p className="text-zinc-400">[OK] module 'TruffleJus' injected into Stew successfully.</p>
            <p className="text-zinc-400">[OK] component 'BufferOverflowBurger' scaled successfully.</p>
            <p className="text-blue-400">➜ curl -X GET https://piratons.ensemble/api/v1/today-special</p>
            <div className="bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-800 text-slate-300">
              <span className="text-amber-400">"special_du_jour"</span>: &#123;<br />
              &nbsp;&nbsp;name: <span className="text-cyan-400">"Brute-Force Black Truffle Ribs"</span>,<br />
              &nbsp;&nbsp;chef_rating: <span className="text-blue-400">5.0</span>,<br />
              &nbsp;&nbsp;spice_level: <span className="text-orange-400">"MODERATE"</span>,<br />
              &nbsp;&nbsp;status: <span className="text-blue-400">"READY_TO_COMPILE"</span><br />
              &#125;
            </div>
            <p className="text-zinc-400">[ALERT] Nightly developer meet-up in progress. Socket connection active.</p>
            <p className="text-blue-400">➜ piratons --reserve --now</p>
            <p className="text-zinc-200 animate-pulse">Scanning server slots... Table selected: 0xDEADBEEF</p>
          </div>

          <div className="absolute -bottom-3 -right-3 p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg backdrop-blur-md hidden md:flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            <span className="text-[10px] uppercase font-bold tracking-wider">Kitchen Queue: 0ms lag</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none">
        <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-mono">SCROLL_DOWN</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-blue-400 animate-bounce"
        >
          <ArrowDown size={14} />
        </motion.div>
      </div>
    </section>
  );
}
