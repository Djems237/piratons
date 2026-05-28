import { useState, useRef, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Github, Twitter, Mail, HelpCircle, Shield, Wifi } from 'lucide-react';

export default function Footer() {
  const [cliInput, setCliInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'System initialization successful.',
    'Ready for input. Type "help" or "--help" to explore CLI commands.',
  ]);

  const outputRef = useRef<HTMLDivElement>(null);

  // Auto scroll console logs to bottom
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  const handleCommandSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];

    switch (cmd) {
      case 'help':
      case '--help':
      case '?':
        response = [
          `➜ ${cliInput}`,
          'Commandes disponibles :',
          '  ls           - Lister les fichiers virtuels de la cuisine',
          '  cat <file>   - Ouvrir un fichier (ex: cat about.txt)',
          '  secret       - Essayer de casser notre pare-feu',
          '  sudo wifi    - Récupérer les identifiants Wi-Fi du restaurant',
          '  clear        - Nettoyer le terminal console',
        ];
        break;
      case 'ls':
        response = [
          `➜ ${cliInput}`,
          'Listing directory contents:',
          '  -rwxr-xr-x   about.txt',
          '  -rw-r--r--   wifi_config.gpg',
          '  -rw-r--r--   api_endpoints.json',
        ];
        break;
      case 'sudo wifi':
        response = [
          `➜ ${cliInput}`,
          '[sudo] password for guest: ****** (auto-auth)',
          'Accès autorisé au canal local 5GHz :',
          '  SSID : Piratons_Ensemble_Secure_5G',
          '  WPA3_KEY : decrypt_the_fries_99',
        ];
        break;
      case 'secret':
        response = [
          `➜ ${cliInput}`,
          'Scanning server vulnerabilities...',
          'Bypass firewall... Done.',
          'Injecting exploit...',
          '🎉 FÉLICITATIONS ! CODE EN DESSOUS UNLOCKED :',
          '=========================================',
          '   PROMO_CODE : HACK_THE_MENU_2026',
          '   (A présenter à table pour 10% de réduction)',
          '=========================================',
        ];
        break;
      case 'cat about.txt':
        response = [
          `➜ ${cliInput}`,
          'Piratons Ensemble est né de la volonté de créer un refuge physique',
          'de partage gastronomique pour tous les sorciers de la tech parisienne.',
          'Nos recettes combinent le meilleur du fait-maison traditionnel',
          'avec notre amour pour le hacking et les technologies sécurisées.',
        ];
        break;
      case 'cat wifi_config.gpg':
        response = [
          `➜ ${cliInput}`,
          'Erreur: Clé GPG manquante. Utilisez "sudo wifi" pour décrypter.',
        ];
        break;
      case 'cat api_endpoints.json':
        response = [
          `➜ ${cliInput}`,
          'Endpoints recensés :',
          '  - GET /api/v1/menu',
          '  - POST /api/v1/reservation',
          '  - GET /api/v1/ping-kitchen',
        ];
        break;
      case 'clear':
        setTerminalLogs([]);
        setCliInput('');
        return;
      default:
        response = [
          `➜ ${cliInput}`,
          `piratons_shell: command not found: "${cliInput}".`,
          'Type "help" for a list of valid parameters.',
        ];
    }

    setTerminalLogs((prev) => [...prev, ...response]);
    setCliInput('');
  };

  return (
    <footer id="terminal" className="bg-zinc-950 border-t border-zinc-900/60 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">
        
        {/* About Info Left */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-1 select-none">
            <span className="text-blue-500 font-mono font-medium">&lt;</span>
            Piratons
            <span className="text-blue-400 text-glow-blue">Ensemble</span>
            <span className="text-blue-500 font-mono font-medium">/&gt;</span>
          </span>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
            Un repaire immersif où les passionnés de tech, développeurs et hackers éthiques se retrouvent autour de plats savamment compilés et d’algorithmes savoureux.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4 text-slate-500">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              <Github size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
              <Twitter size={18} />
            </a>
            <a href="mailto:contact@piratons.ensemble" className="hover:text-blue-400 transition-colors">
              <Mail size={18} />
            </a>
          </div>

          <div className="text-[10px] font-mono text-zinc-500 space-y-1">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-400">
              <Shield size={11} className="text-blue-400 animate-pulse" /> Security Compliance :
            </span>
            <span>✓ SSL Secure Tunneling Enabled</span>
            <span className="block">✓ ISO 27001 Kitchen Safe Standards</span>
          </div>
        </div>

        {/* Traditional Footer Information */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-white border-b border-zinc-900 pb-2">
            Localisation & Contact
          </h4>
          <ul className="space-y-3 font-mono text-xs text-slate-400">
            <li>
              <span className="text-zinc-650 font-bold block">IP ADRESSE :</span>
              127.0.0.1 Mainframe Blvd
              <span className="text-[10px] text-slate-500 block">(42 Rue de l'Échiquier, 75010 Paris)</span>
            </li>
            <li>
              <span className="text-zinc-650 font-bold block">TEL SOCKET :</span>
              +33 (0)1 42 42 42 42
            </li>
            <li>
              <span className="text-zinc-650 font-bold block">UPTIME (HORAIRES) :</span>
              Mardi - Dimanche : 18:00 - 02:00
              <span className="text-[10px] text-rose-450 block font-bold mt-1">Lundi : Samedi (Maintenance Systèmes)</span>
            </li>
          </ul>
        </div>

        {/* Super Awesome Hacker Terminal CLI Column */}
        <div className="lg:col-span-4 bg-zinc-900 border border-zinc-850 rounded-2xl p-4 font-mono text-[11px] text-slate-400 flex flex-col justify-between h-[250px] shadow-2xl relative">
          
          <div className="flex items-center justify-between border-b border-zinc-950 pb-2 mb-2 text-zinc-500 text-[10px]">
            <span className="flex items-center gap-1.5 text-blue-400">
              <Terminal size={12} className="animate-pulse" /> CLI Console v1.0.1
            </span>
            <span className="text-[9px] text-zinc-600 bg-zinc-950 p-0.5 px-1.5 rounded-lg uppercase">SYS_LOGS</span>
          </div>

          {/* Console logs box */}
          <div ref={outputRef} className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin">
            {terminalLogs.map((log, index) => (
              <p
                key={index}
                className={
                  log.startsWith('➜')
                    ? 'text-slate-300 font-bold bg-zinc-950/20 py-0.5'
                    : log.includes('PROMO_CODE') || log.includes('WPA3_KEY')
                    ? 'text-glow-blue text-cyan-400 font-bold'
                    : 'text-slate-400'
                }
              >
                {log}
              </p>
            ))}
          </div>

          {/* Prompt CLI input form */}
          <form onSubmit={handleCommandSubmit} className="mt-3 border-t border-zinc-950 pt-3 flex items-center gap-1">
            <span className="text-blue-400 font-bold select-none">&gt;&nbsp;</span>
            <input
              type="text"
              value={cliInput}
              onChange={(e) => setCliInput(e.target.value)}
              placeholder="help..."
              className="flex-1 bg-transparent border-none text-slate-200 focus:outline-none placeholder-zinc-700 text-[11px]"
            />
            <button
              type="submit"
              className="cursor-pointer text-[10px] bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-slate-400 hover:text-white p-1 px-3.5 rounded-xl font-bold font-mono transition-colors"
            >
              RUN
            </button>
          </form>
        </div>

      </div>

      {/* Decorative Copyright lines */}
      <div className="max-w-7xl mx-auto px-4 border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-slate-500">
        <div>
          © {new Date().getFullYear()} Piratons Ensemble. Tous droits de copie autorisés (GPLv3).
        </div>
        <div className="flex items-center gap-2">
          <Wifi size={11} className="text-blue-400 animate-pulse" />
          <span>SYS_STATUS: ONLINE (100% Core Load)</span>
        </div>
      </div>
    </footer>
  );
}
