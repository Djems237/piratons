import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem } from '../types';
import { Search, Hash, Lock, LayoutGrid, Terminal, Info, Shield, HelpCircle } from 'lucide-react';

interface InteractiveMenuProps {
  onSelectItem: (item: MenuItem) => void;
}

export default function InteractiveMenu({ onSelectItem }: InteractiveMenuProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'starters' | 'mains' | 'desserts' | 'drinks'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchSpicy, setSearchSpicy] = useState<boolean>(false);
  const [searchVegan, setSearchVegan] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'cards' | 'json'>('cards');
  const [selectedItemDetails, setSelectedItemDetails] = useState<MenuItem | null>(null);

  // Custom hamburger builder state (interactive game)
  const [burgerBase, setBurgerBase] = useState('Angus 180g');
  const [burgerLayers, setBurgerLayers] = useState<string[]>(['Cochon croustillant', 'Cheddar d\'alpage']);
  const [burgerInject, setBurgerInject] = useState('Truffille infusée');
  const [isSandboxAssembled, setIsSandboxAssembled] = useState(false);

  const categories = [
    { id: 'all', name: 'TOUT.md' },
    { id: 'starters', name: 'ENTREES.pkg' },
    { id: 'mains', name: 'PLATS.bin' },
    { id: 'desserts', name: 'DESSERTS.conf' },
    { id: 'drinks', name: 'BOISSONS.sh' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchQuery =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.techMetaphor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchSpicy = !searchSpicy || item.tags.includes('Épicé') || item.tags.includes('Très Épicé');
      const matchVegan = !searchVegan || item.healthIndicators?.isVegan === true;

      return matchCategory && matchQuery && matchSpicy && matchVegan;
    });
  }, [activeCategory, searchQuery, searchSpicy, searchVegan]);

  // JSON dump calculation for developer mode
  const jsonPayload = useMemo(() => {
    return JSON.stringify(filteredItems, null, 2);
  }, [filteredItems]);

  const handleLayerToggle = (layer: string) => {
    if (burgerLayers.includes(layer)) {
      setBurgerLayers(burgerLayers.filter((l) => l !== layer));
    } else {
      if (burgerLayers.length < 4) {
        setBurgerLayers([...burgerLayers, layer]);
      }
    }
  };

  return (
    <section id="menu" className="py-24 bg-zinc-950/40 relative border-t border-zinc-900/60">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title Section */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-3">
            // DATABASE_INDEX: FOOD_MENU
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Explorez notre carte <span className="text-blue-400 text-glow-blue">interactive</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-sans mt-2">
            Une architecture de saveurs spécifiquement conçue pour alimenter vos neurones de développeur et de hacker.
          </p>
        </div>

        {/* View mode toggle + Filtering system */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10 pb-6 border-b border-zinc-900">
          
          {/* Categories Tab selector */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`cursor-pointer p-2 px-4 rounded-xl font-mono text-xs transition-all ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white font-bold shadow-md shadow-blue-500/20'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* View Mode Toggle: Visual vs Payload */}
            <div className="flex items-center bg-zinc-900 rounded-xl p-1 gap-1">
              <button
                onClick={() => setViewMode('cards')}
                className={`cursor-pointer p-1.5 px-3 rounded-lg flex items-center gap-2 font-mono text-xs transition-all ${
                  viewMode === 'cards'
                    ? 'bg-zinc-805 bg-zinc-800 text-blue-400 font-bold'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <LayoutGrid size={13} />
                <span>VISUAL_MODE</span>
              </button>
              <button
                onClick={() => setViewMode('json')}
                className={`cursor-pointer p-1.5 px-3 rounded-lg flex items-center gap-2 font-mono text-xs transition-all ${
                  viewMode === 'json'
                    ? 'bg-zinc-805 bg-zinc-800 text-blue-400 font-bold'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <Terminal size={13} />
                <span>PAYLOAD_JSON</span>
              </button>
            </div>

            {/* Quick Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="search_dish()..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-900 border border-zinc-850 text-white placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs w-52 focus:outline-none focus:border-blue-500/40"
              />
            </div>
          </div>
        </div>

        {/* Quick parameters bar */}
        <div className="flex flex-wrap items-center gap-5 mb-8 bg-zinc-900/30 p-3 px-4 rounded-2xl border border-zinc-900 font-mono text-xs">
          <span className="text-zinc-500 flex items-center gap-1.5 font-bold uppercase">
            <Shield size={13} /> Filtres_Sécurité :
          </span>
          <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-blue-400 select-none">
            <input
              type="checkbox"
              checked={searchSpicy}
              onChange={() => setSearchSpicy(!searchSpicy)}
              className="accent-blue-500 rounded"
            />
            <span>--spicy-mode</span>
          </label>
          <label className="flex items-center gap-2 text-slate-300 cursor-pointer hover:text-blue-400 select-none">
            <input
              type="checkbox"
              checked={searchVegan}
              onChange={() => setSearchVegan(!searchVegan)}
              className="accent-blue-500 rounded"
            />
            <span>--vegan-only</span>
          </label>
          <span className="ml-auto text-zinc-500">
            Résultats chargés : {filteredItems.length}
          </span>
        </div>

        {/* Dynamic Menu Render Area */}
        <AnimatePresence mode="wait">
          {viewMode === 'cards' ? (
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  whileHover={{ y: -5 }}
                  className="bg-zinc-900 border border-zinc-800/60 hover:border-blue-500/40 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-md"
                >
                  <div>
                    {/* Card heading info */}
                    <div className="flex items-center justify-between mb-3 text-xs font-mono">
                      <span className="text-zinc-500 flex items-center gap-1">
                        <Hash size={11} className="text-zinc-600" />
                        {item.id}
                      </span>
                      <span className="text-blue-400 bg-blue-900/10 rounded-lg p-0.5 px-2">
                        {item.price} €
                      </span>
                    </div>

                    {/* Dish title & indicators */}
                    <h3 className="font-display font-semibold text-lg text-slate-100 mb-2 group-hover:text-blue-400 transition-colors">
                      {item.name}
                    </h3>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-zinc-950 text-slate-400 font-mono p-1 px-2 rounded-md">
                          {tag}
                        </span>
                      ))}
                      {item.healthIndicators?.isVegan && (
                        <span className="text-[10px] bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 font-mono p-1 px-2 rounded-md">
                          🌱 Vegan
                        </span>
                      )}
                      {item.healthIndicators?.isGlutenFree && (
                        <span className="text-[10px] bg-blue-950/40 text-blue-400 border border-blue-500/20 font-mono p-1 px-2 rounded-md">
                          🌾 Sans gluten
                        </span>
                      )}
                    </div>

                    <p className="text-slate-400 text-xs sm:text-sm line-clamp-3 mb-4 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>

                  {/* Metaphor explanation & Trigger button */}
                  <div className="pt-4 border-t border-zinc-950">
                    <p className="text-[10px] font-mono text-zinc-500 mb-4 bg-zinc-950 p-2 rounded-xl italic leading-relaxed">
                      <span className="text-amber-500 font-bold not-italic font-mono mr-1">HACK_CONCEPT:</span>
                      {item.techMetaphor}
                    </p>
                    
                    <button
                      onClick={() => setSelectedItemDetails(item)}
                      className="cursor-pointer w-full p-2 rounded-xl border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-slate-300 hover:text-white font-mono text-xs flex items-center justify-center gap-2 transition-all"
                    >
                      <Info size={13} className="text-blue-400 animate-pulse" />
                      <span>DECOMPILER_PLAT()</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-zinc-950 border border-zinc-850 rounded-2xl p-4 font-mono text-xs shadow-inner max-h-[500px] overflow-y-auto underline-offset-4"
            >
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-900 text-zinc-500">
                <span>// RESPONSE_BODY ({filteredItems.length} items decrypted)</span>
                <span className="text-blue-500">HTTP/1.1 200 OK</span>
              </div>
              <pre className="text-cyan-400 whitespace-pre-wrap">{jsonPayload}</pre>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Immersive Platform Interactive Sandbox: Craft-Your-Burger */}
        <div id="sandbox" className="mt-20 max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4">
            <span className="p-1 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-xs font-semibold">
              SANDBOX_V1
            </span>
            <h3 className="font-display font-bold text-lg text-white">
              Le Constructeur de Burger 0x0
            </h3>
          </div>

          <p className="text-slate-400 text-xs font-mono mb-6 leading-relaxed">
            Assemblez vos propres couches logicielles pour soumettre un injecteur à la cuisine lors de votre dîner. (Réservé aux détenteurs de l'accès root)
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Options selectors */}
            <div className="space-y-4">
              {/* Steaks selection */}
              <div>
                <span className="text-[10px] font-mono font-bold text-zinc-500 block mb-1.5 uppercase">
                  --base-cpu (Viande)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Angus 180g', 'Galette Vegan', 'Cœur effiloché'].map((base) => (
                    <button
                      key={base}
                      onClick={() => { setBurgerBase(base); setIsSandboxAssembled(false); }}
                      className={`cursor-pointer p-1.5 px-2 rounded-lg font-mono text-[10px] text-center transition-all ${
                        burgerBase === base
                          ? 'bg-blue-600 text-white font-bold'
                          : 'bg-zinc-950 text-slate-400 hover:bg-zinc-800'
                      }`}
                    >
                      {base}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Layers selection */}
              <div>
                <span className="text-[10px] font-mono font-bold text-zinc-500 block mb-1.5 uppercase">
                  --extra-modules (Max 4)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Cochon croustillant',
                    'Cheddar d\'alpage',
                    'Oignon confit',
                    'Champignon infusé',
                    'Piment de feu',
                    'Avocat écrasé'
                  ].map((layer) => (
                    <button
                      key={layer}
                      onClick={() => { handleLayerToggle(layer); setIsSandboxAssembled(false); }}
                      className={`cursor-pointer p-1.5 px-2 text-left rounded-lg font-mono text-[10px] transition-all flex items-center justify-between ${
                        burgerLayers.includes(layer)
                          ? 'bg-blue-950/60 border border-blue-500/40 text-blue-455 text-blue-400'
                          : 'bg-zinc-950 border border-transparent text-slate-400 hover:bg-zinc-805 hover:bg-zinc-800'
                      }`}
                    >
                      <span>{layer}</span>
                      {burgerLayers.includes(layer) && <span className="text-blue-400 font-bold">✓</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inject sauce selection */}
              <div>
                <span className="text-[10px] font-mono font-bold text-zinc-500 block mb-1.5 uppercase">
                  --sauce-injection (Seringue)
                </span>
                <select
                  value={burgerInject}
                  onChange={(e) => { setBurgerInject(e.target.value); setIsSandboxAssembled(false); }}
                  className="w-full bg-zinc-950 border border-zinc-800 text-slate-300 font-mono text-[10px] rounded-lg p-2 focus:outline-none focus:border-blue-500/40"
                >
                  <option value="Truffille infusée">Syringe jus de truffe noire</option>
                  <option value="Sriracha DDoS">Seringue BBQ Sriracha Ultra-épicée</option>
                  <option value="Mayonnaise Crypto">Aïoli fumé déchiffré</option>
                  <option value="Yuzu Exploit">Jus d'agrumes Yuzu acide</option>
                </select>
              </div>

              <button
                onClick={() => setIsSandboxAssembled(true)}
                className="cursor-pointer w-full p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold font-mono text-xs transition-transform transform active:scale-95 shadow-lg shadow-blue-500/20"
              >
                COMPILE_BURGER()
              </button>
            </div>

            {/* Visual Build Output */}
            <div className="bg-zinc-950/60 border border-zinc-850 rounded-2xl p-5 text-center flex flex-col items-center justify-center min-h-[220px]">
              <div className="w-full text-left font-mono text-[10px] text-zinc-550 mb-4 pb-2 border-b border-zinc-950">
                BUILD STATUS: {isSandboxAssembled ? 'SUCCESS (0x0)' : 'STALE // COMPILE_NEEDED'}
              </div>

              {/* Staggered visual of layers */}
              <div className="flex flex-col-reverse items-center justify-center -space-y-2 mb-4">
                {/* Bun Bottom to Bun Top */}
                <div className="w-24 h-5 rounded-t-full bg-amber-750/80 border border-amber-600 flex items-center justify-center text-[8px] text-amber-100 font-mono">
                  BUN_TOP
                </div>

                {/* Sauce injection tracer */}
                <div className="w-16 h-1 bg-cyan-500/80 animate-pulse text-[6px] text-center text-white select-none">
                  {burgerInject}
                </div>

                {/* Dynamic Layers */}
                {burgerLayers.map((l, i) => (
                  <div
                    key={l + i}
                    className="w-20 h-4 rounded bg-blue-900/40 border border-blue-500/20 flex items-center justify-center text-[7px] text-slate-300 font-mono"
                  >
                    {l.toUpperCase()}
                  </div>
                ))}

                {/* Base Viande */}
                <div className="w-22 h-4 rounded bg-rose-950/80 border border-rose-800 flex items-center justify-center text-[8px] text-rose-300 font-mono">
                  {burgerBase.toUpperCase()}
                </div>

                {/* Bun Bottom */}
                <div className="w-24 h-3.5 rounded-b-md bg-amber-800/80 border border-amber-700 flex items-center justify-center text-[8px] text-amber-200 font-mono">
                  BUN_BTM
                </div>
              </div>

              <AnimatePresence>
                {isSandboxAssembled && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-cyan-400 font-mono text-[10px] leading-tight flex flex-col gap-1 items-center"
                  >
                    <span className="font-bold">✓ BURGER COMPILED SUCCESSFULLY !</span>
                    <span className="text-zinc-500">Ajouté en tant que prototype bonus à votre profil de réservation.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* DISH DECOMPILER MODAL (Details/Easter eggs of each plate) */}
      <AnimatePresence>
        {selectedItemDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/90 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden"
            >
              {/* Head */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-950 mb-4 font-mono text-xs">
                <span className="text-blue-400 flex items-center gap-1">
                  <Terminal size={12} className="text-blue-400 animate-pulse" />
                  DECOMPILER_OUTPUT : 0x{selectedItemDetails.id.length}
                </span>
                <button
                  onClick={() => setSelectedItemDetails(null)}
                  className="p-1 text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
                >
                  [fermer_x]
                </button>
              </div>

              {/* Visual Grid Specs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div>
                  <h3 className="text-lg font-display font-medium text-white mb-2">
                    {selectedItemDetails.name}
                  </h3>
                  <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                    {selectedItemDetails.description}
                  </p>
                  <p className="text-xs text-blue-400 font-mono bg-blue-950/20 p-2 rounded-lg border border-blue-500/20 inline-block mt-2">
                    PRIX_UNITAIRE : {selectedItemDetails.price}.00 €
                  </p>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 font-mono text-[10px] text-slate-300 space-y-2">
                  <span className="text-zinc-500 block font-bold uppercase pb-1 border-b border-zinc-900">
                    --performance-specs
                  </span>
                  <div>
                    <span className="text-zinc-500">PREP_TIME (LIVRAISON) :</span>
                    <span className="text-slate-200"> {selectedItemDetails.prepTime} minutes</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">DIFFICULTE CHILI (CRACKING) :</span>
                    <span className="text-amber-500"> {'★'.repeat(selectedItemDetails?.healthIndicators?.difficulty || 1)}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">CATEGORIE :</span>
                    <span className="text-slate-200"> {selectedItemDetails.category.toUpperCase()}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500">STATUS :</span>
                    <span className="text-blue-400"> AGNOSTIC_STABLE</span>
                  </div>
                </div>
              </div>

              {/* Tech Explanation Section */}
              <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850">
                <span className="text-[10px] font-mono font-bold text-zinc-500 block mb-1 uppercase">
                  Explication_Securite.log
                </span>
                <p className="text-xs font-mono text-cyan-400 leading-relaxed italic">
                  "{selectedItemDetails.techMetaphor}"
                </p>
              </div>

              {/* Action Button */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => {
                    onSelectItem(selectedItemDetails);
                    setSelectedItemDetails(null);
                  }}
                  className="cursor-pointer font-mono text-xs p-2.5 px-5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-colors shadow-md shadow-blue-500/20"
                >
                  Sélectionner_Comme_Favori()
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
