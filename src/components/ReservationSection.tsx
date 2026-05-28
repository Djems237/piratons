import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RESTAURANT_TABLES } from '../data/menu';
import { RestaurantTable, ReservationDetails } from '../types';
import { Calendar, Users, Phone, Mail, User, Info, CheckCircle, Server, Cpu } from 'lucide-react';

interface ReservationSectionProps {
  preselectedDishName?: string;
}

export default function ReservationSection({ preselectedDishName }: ReservationSectionProps) {
  const [tables, setTables] = useState<RestaurantTable[]>(RESTAURANT_TABLES);
  const [selectedTable, setSelectedTable] = useState<RestaurantTable | null>(null);
  
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [hardwareSetup, setHardwareSetup] = useState(false);
  const [requests, setRequests] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reservationHash, setReservationHash] = useState('');

  // Update table select from outside or visual click
  const handleTableClick = (table: RestaurantTable) => {
    if (table.status === 'occupied') return;

    setTables(prevTables =>
      prevTables.map(t => {
        if (t.id === table.id) {
          return { ...t, status: t.status === 'selected' ? 'available' : 'selected' };
        }
        // Deselect other tables
        return t.status === 'selected' ? { ...t, status: 'available' } : t;
      })
    );

    if (selectedTable?.id === table.id) {
      setSelectedTable(null);
    } else {
      setSelectedTable(table);
      setGuests(table.seats); // Default to full seats
    }
  };

  useEffect(() => {
    if (preselectedDishName && !requests.includes("Dîner pré-sélectionné :")) {
      setRequests(prev => `Dîner pré-sélectionné : ${preselectedDishName}\n` + prev);
    }
  }, [preselectedDishName]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert("Veuillez remplir les champs de sécurité critiques.");
      return;
    }

    // Generate simulated sha256 mock hash
    const hash = '0x' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setReservationHash(hash);
    setIsSubmitted(true);

    // Block table on client side
    if (selectedTable) {
      setTables(prev => prev.map(t => t.id === selectedTable.id ? { ...t, status: 'occupied' } : t));
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('20:00');
    setGuests(2);
    setHardwareSetup(false);
    setRequests('');
    setIsSubmitted(false);
    setSelectedTable(null);
    setTables(RESTAURANT_TABLES);
  };

  const zonesList = [
    { name: 'Mainframe Hub', color: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20', desc: 'Central, à proximité des baies serveurs.' },
    { name: 'The Sandbox', color: 'border-blue-500/30 text-blue-400 bg-blue-950/20', desc: 'Zone décontractée, canapés et tables hautes.' },
    { name: 'SSH Tunnel Booth', color: 'border-amber-500/30 text-amber-400 bg-amber-950/20', desc: 'Isolée phoniquement, confidentielle.' },
    { name: 'Fiber Optic Lounge', color: 'border-purple-500/30 text-purple-400 bg-purple-950/20', desc: 'Tabourets ergonomiques au bar lumineux.' },
  ];

  const timeSlots = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00', '22:30'];

  return (
    <section id="tables" className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900/60">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-3">
            // PROTOCOL_0x44: BOOK_A_SLOT
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Allocation de <span className="text-blue-400 text-glow-blue">Terminal</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-2">
            Consultez le plan d'architecture réseau en temps réel ci-dessous pour filtrer et sélectionner votre table idéale.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Interactive Map Schema */}
          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-850 rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-900">
              <h3 className="font-mono font-semibold text-xs uppercase tracking-wider text-slate-400">
                ARCHITECTURE_PLAN.svg (Interactif)
              </h3>
              
              {/* Table legends */}
              <div className="flex items-center gap-3 font-mono text-[9px]">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-2.5 h-2.5 rounded bg-zinc-900 border border-zinc-800 block" /> Disponible
                </span>
                <span className="flex items-center gap-1.5 text-rose-500">
                  <span className="w-2.5 h-2.5 rounded bg-rose-950/60 border border-rose-800 block" /> Occupé
                </span>
                <span className="flex items-center gap-1.5 text-blue-400">
                  <span className="w-2.5 h-2.5 rounded bg-blue-600 border border-blue-400 block animate-pulse" /> Sélectionné
                </span>
              </div>
            </div>

            {/* Simulated Server Map */}
            <div className="relative w-full aspect-[4/3] bg-zinc-950 border border-zinc-900 rounded-2xl overflow-hidden flex flex-col justify-end p-4">
              {/* Network grids background lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b55_1px,transparent_1px),linear-gradient(to_bottom,#18181b55_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
              
              {/* Render visual SVG coordinates */}
              <svg className="absolute inset-0 w-full h-full p-4 select-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Connection fiber lines */}
                <line x1="10" y1="20" x2="90" y2="20" stroke="#27272a" strokeWidth="0.5" strokeDasharray="1 2" />
                <line x1="10" y1="50" x2="90" y2="50" stroke="#27272a" strokeWidth="0.5" strokeDasharray="1 2" />
                <line x1="25" y1="10" x2="25" y2="90" stroke="#27272a" strokeWidth="0.5" strokeDasharray="1 2" />
                <line x1="65" y1="10" x2="65" y2="90" stroke="#27272a" strokeWidth="0.5" strokeDasharray="1 2" />

                {/* Draw Zone Labels borders */}
                {/* Mainframe Zone Hub */}
                <rect x="20" y="20" width="50" height="25" rx="3" fill="none" stroke="#2563eb" strokeWidth="0.25" strokeDasharray="1 3" />
                
                {/* Sandbox Zone */}
                <rect x="5" y="55" width="40" height="40" rx="3" fill="none" stroke="#06b6d4" strokeWidth="0.25" strokeDasharray="1 3" />
                
                {/* SSH Tunnel */}
                <rect x="50" y="55" width="37" height="40" rx="3" fill="none" stroke="#f59e0b" strokeWidth="0.25" strokeDasharray="1 3" />
              </svg>

              {/* Position HTML elements over the grid relative */}
              <div className="absolute inset-0 p-4">
                {tables.map((table) => {
                  const isAvailable = table.status === 'available';
                  const isOccupied = table.status === 'occupied';
                  const isSelected = table.status === 'selected';

                  let displayColor = 'bg-zinc-900 border-zinc-805 hover:border-zinc-750 text-slate-400';
                  if (isOccupied) displayColor = 'bg-rose-950/40 border-rose-900/40 text-rose-500 cursor-not-allowed';
                  if (isSelected) displayColor = 'bg-blue-600 border-blue-400 text-white font-bold glow-blue scale-105 rounded-xl';

                  return (
                    <motion.button
                      key={table.id}
                      onClick={() => handleTableClick(table)}
                      disabled={isOccupied}
                      style={{ left: `${table.x}%`, top: `${table.y}%` }}
                      className={`cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 w-14 h-12 rounded-xl border text-[8px] font-mono flex flex-col items-center justify-center gap-0.5 transition-all transition-colors ${displayColor}`}
                      whileHover={isAvailable ? { scale: 1.05 } : {}}
                      whileTap={isAvailable ? { scale: 0.95 } : {}}
                    >
                      <span className="font-bold underline">{table.id}</span>
                      <span className="opacity-95 text-[7px]">{table.seats}p</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Status bar description */}
              <div className="relative z-10 w-full bg-zinc-950/90 border border-zinc-900/60 p-3 rounded-xl font-mono text-[10px] space-y-1 mt-auto">
                {selectedTable ? (
                  <div className="flex items-center justify-between text-blue-400 text-glow-blue">
                    <span>SELECTIONNET_0x{selectedTable.id} : {selectedTable.name} ({selectedTable.seats} PLACES)</span>
                    <span className="underline">ZONE: {selectedTable.zone}</span>
                  </div>
                ) : (
                  <div className="text-zinc-500 italic">
                    💡 Astuce : Cliquez directement sur une table libre (en gris) pour réserver précisément cet emplacement réseau.
                  </div>
                )}
              </div>
            </div>

            {/* Zone Information Lists */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {zonesList.map((z) => (
                <div key={z.name} className={`p-3 rounded-xl border font-mono text-[9px] ${z.color}`}>
                  <div className="font-bold uppercase mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-current block" />
                    {z.name}
                  </div>
                  <p className="opacity-80 leading-normal">{z.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Dynamic Reservation Form */}
          <div className="lg:col-span-12 xl:col-span-5 bg-zinc-950 border border-zinc-850 rounded-3xl p-6 shadow-2xl">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <div className="pb-3 border-b border-zinc-900">
                    <span className="font-mono text-[10px] text-zinc-550 block uppercase mb-1">
                      --allocation-form
                    </span>
                    <h3 className="font-display font-bold text-lg text-white">
                      Formulaire de Réservation
                    </h3>
                  </div>

                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                      Nom complet / Hacker Alias <span className="text-blue-400">*</span>
                    </label>
                    <div className="relative">
                      <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        required
                        placeholder="Ada Lovelace"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 text-white placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                      />
                    </div>
                  </div>

                  {/* Contact Group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Email <span className="text-blue-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="email"
                          required
                          placeholder="ada@mainframe.org"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Téléphone <span className="text-blue-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="tel"
                          required
                          placeholder="+33 6 12 34 56 78"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Date & Time Slot Group */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Date <span className="text-blue-400">*</span>
                      </label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-800 text-white placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                        />
                      </div>
                    </div>

                    {/* Time selection */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Créneau Horaire <span className="text-blue-400">*</span>
                      </label>
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 text-slate-300 font-mono text-xs rounded-xl p-2 focus:outline-none focus:border-blue-500/40"
                      >
                        {timeSlots.map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Guest count & Preselected Table Bind label */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Nombre de places
                      </label>
                      <div className="relative">
                        <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          type="number"
                          min="1"
                          max="8"
                          disabled={selectedTable !== null}
                          value={guests}
                          onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                          className="w-full bg-zinc-900 border border-zinc-805 text-white disabled:text-zinc-650 placeholder-slate-500 rounded-xl p-2 pl-9 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                        Table sélectionnée
                      </label>
                      <div className="bg-zinc-900 border border-zinc-805 text-slate-300 rounded-xl p-2 text-xs font-mono">
                        {selectedTable ? (
                          <span className="text-blue-400 font-bold">0x{selectedTable.id} (Rétro-liée)</span>
                        ) : (
                          <span className="text-slate-500 italic">Allocation Auto</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Easter Egg Setup: Hardware equipment */}
                  <div className="bg-zinc-900/40 p-3 rounded-2xl border border-zinc-900 select-none space-y-2">
                    <label className="flex items-start gap-2.5 cursor-pointer text-slate-300 hover:text-blue-400">
                      <input
                        type="checkbox"
                        checked={hardwareSetup}
                        onChange={(e) => setHardwareSetup(e.target.checked)}
                        className="accent-blue-500 rounded mt-0.5"
                      />
                      <div className="font-mono text-[10px] space-y-0.5">
                        <span className="font-bold block uppercase tracking-wider">
                          🛠️ Intégration hardware à table
                        </span>
                        <span className="text-slate-500 block">
                          Cochez pour demander un écran déporté HDMI additionnel, un fer à souder ou des prises Ethernet RJ45 en direct.
                        </span>
                      </div>
                    </label>
                  </div>

                  {/* Special Requests */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                      Requêtes spéciales / Allergies / Notes à la cuisine
                    </label>
                    <textarea
                      placeholder="Indiquez vos besoins particuliers ou l'événement tech fêté ce soir..."
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      rows={3}
                      className="w-full bg-zinc-900 border border-zinc-800 text-white placeholder-slate-500 rounded-xl p-2 font-mono text-xs focus:outline-none focus:border-blue-500/40"
                    />
                  </div>

                  <button
                    type="submit"
                    className="cursor-pointer w-full p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold font-mono text-sm transition-all shadow-lg hover:shadow-blue-500/15 flex items-center justify-center gap-2 glow-blue"
                  >
                    <span>ALLOCATE_TABLE_PORT()</span>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-screen"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="flex justify-center flex-col items-center">
                    <div className="w-16 h-16 bg-blue-950/40 border border-blue-500/30 text-blue-400 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle size={32} className="animate-pulse" />
                    </div>
                    
                    <span className="font-mono text-xs text-blue-400 font-bold tracking-widest uppercase block mb-1">
                      // TRANSACTION_SUCCESS
                    </span>
                    <h3 className="font-display font-bold text-xl text-white">
                      Allocation validée !
                    </h3>
                  </div>

                  {/* Ticket Details summary */}
                  <div className="bg-zinc-900 border border-zinc-850 p-4 rounded-2xl text-left font-mono text-[11px] text-zinc-300 space-y-2 relative">
                    {/* Watermark logo */}
                    <div className="absolute top-4 right-4 text-blue-500/10 pointer-events-none">
                      <Server size={64} />
                    </div>

                    <div className="border-b border-zinc-950 pb-2 text-zinc-500 font-bold text-[9px] uppercase tracking-wider">
                      RESERVATION_RECEIPT
                    </div>
                    <div>
                      <span className="text-zinc-500 font-bold uppercase">HACHE_ID :</span>
                      <span className="text-amber-400 font-bold"> {reservationHash}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 font-bold uppercase">HACKER_ALIAS :</span>
                      <span className="text-slate-100"> {name}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 font-bold uppercase">DATE_HEURE :</span>
                      <span className="text-slate-100"> {date} @ {time}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500 font-bold uppercase">PLACES_TABLE :</span>
                      <span className="text-slate-100"> {guests} convives {selectedTable ? ` (Table 0x${selectedTable.id})` : ' (Sélection auto)'}</span>
                    </div>
                    {hardwareSetup && (
                      <div className="text-blue-400 flex items-center gap-1 font-bold">
                        <Cpu size={12} />
                        <span>HARDWARE_KIT_PROVISIONED=TRUE</span>
                      </div>
                    )}
                    {requests && (
                      <div className="border-t border-zinc-950 pt-2 mt-2">
                        <span className="text-zinc-500 uppercase font-bold block mb-1">NOTES_MEMOIRE_TRANSMISE_S :</span>
                        <p className="text-slate-400 italic font-mono text-[10px] whitespace-pre-line leading-relaxed">{requests}</p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-normal">
                    Félicitations, vos configurations ont été incluses avec succès dans les instructions de nos serveurs. Un e-mail de confirmation crypté de bout en bout vient de vous être envoyé.
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={handleReset}
                      className="cursor-pointer w-full p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-slate-300 font-mono text-xs transition-colors"
                    >
                      Nouvelle_Allocation()
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
