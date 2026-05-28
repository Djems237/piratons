import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Terminal, Cpu, Calendar } from 'lucide-react';

interface HeaderProps {
  onOpenReservation: () => void;
}

export default function Header({ onOpenReservation }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Le Concept', href: '#concept' },
    { name: 'Carte Interactive', href: '#menu' },
    { name: 'Plan des Tables', href: '#tables' },
    { name: 'Avis du Hub', href: '#reviews' },
    { name: 'Terminal CLI', href: '#terminal' }
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/80 p-3'
          : 'bg-transparent p-5'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <a 
          href="#"
          className="flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="p-1 px-2 rounded bg-blue-600/10 border border-blue-500/30 text-blue-400 font-mono text-xs flex items-center gap-1.5"
          >
            <Cpu size={14} className="animate-pulse" />
            <span>v2.0.4</span>
          </motion.div>
          
          <span className="font-display font-bold text-lg md:text-xl tracking-tight text-white flex items-center gap-1">
            <span className="text-blue-500 font-mono font-medium">&lt;</span>
            Piratons
            <span className="text-blue-400">Ensemble</span>
            <span className="text-blue-500 font-mono font-medium">/&gt;</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {menuItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="text-sm font-medium text-slate-300 hover:text-blue-400 hover:text-glow-blue transition-all duration-200 uppercase tracking-wider font-mono"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenReservation}
            className="cursor-pointer flex items-center gap-2 p-2 px-4 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-300 shadow-lg shadow-blue-500/20 font-mono glow-blue"
          >
            <Calendar size={15} />
            <span>RESERVER_TABLE</span>
          </motion.button>
        </nav>

        {/* Mobile Navbar Hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onOpenReservation}
            className="flex items-center gap-1 p-1.5 px-3 rounded bg-blue-600 text-white font-semibold text-xs font-mono"
          >
            <Calendar size={13} />
            <span>RESERVER</span>
          </motion.button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-blue-400 p-1"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-zinc-950/95 border-b border-zinc-800 absolute top-full left-0 w-full overflow-hidden"
          >
            <ul className="p-6 flex flex-col gap-4 font-mono text-center">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="block p-2 text-slate-300 hover:text-blue-400 transition-colors uppercase py-3"
                  >
                    _ {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
