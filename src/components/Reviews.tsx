import { motion } from 'motion/react';
import { GEEK_REVIEWS } from '../data/menu';
import { Quote, MessageSquare, Star, Code2 } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-zinc-950/40 border-t border-zinc-900/60 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-3">
            // TESTIMONIAL_SOCKETS: FEEDBACK_HUB
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Retour d'expérience <span className="text-blue-400 text-glow-blue">du Hub</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base mt-2">
            Découvrez comment nos terminaux et compilations gustatives sont évalués par les plus grands experts de la tech mondiale.
          </p>
        </div>

        {/* Bento/Grid style reviews cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GEEK_REVIEWS.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 border border-zinc-805/80 hover:border-blue-500/40 rounded-3xl p-6 relative flex flex-col justify-between group transition-all shadow-md"
            >
              {/* Quote icon background decoration */}
              <div className="absolute top-4 right-4 text-zinc-950 pointer-events-none group-hover:text-blue-500/5 transition-colors">
                <Quote size={80} />
              </div>

              <div className="space-y-4">
                {/* Visual Score & Star representation */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-950">
                  <div className="flex items-center gap-1 text-amber-500 text-glow-orange">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(review.rating) ? 'fill-amber-500 text-amber-500' : 'text-zinc-750'}
                      />
                    ))}
                    <span className="text-xs font-mono font-bold text-slate-300 ml-2">({review.rating}/5)</span>
                  </div>

                  <span className="font-mono text-[9px] text-zinc-500">
                    STATUS_CODE: <span className="text-blue-400 font-bold">200_OK</span>
                  </span>
                </div>

                {/* Testimonial body */}
                <p className="text-slate-300 font-sans text-sm italic leading-relaxed relative z-10">
                  "{review.comment}"
                </p>
              </div>

              {/* Author Footer info */}
              <div className="flex items-center gap-3 pt-6 border-t border-zinc-950 mt-6 font-mono font-sans">
                {/* Custom simulated pixel profile badge */}
                <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-zinc-850 flex items-center justify-center text-blue-400 font-bold uppercase text-sm font-mono tracking-tighter">
                  {review.author.slice(0, 2)}
                </div>

                <div>
                  <h4 className="text-xs font-bold font-sans text-slate-200">{review.author}</h4>
                  <p className="text-[10px] text-zinc-500">{review.role}</p>
                </div>

                {/* Tech specifications column */}
                <div className="ml-auto hidden sm:flex flex-wrap gap-1 max-w-[150px] justify-end">
                  {review.techStack?.map((t) => (
                    <span
                      key={t}
                      className="text-[8px] bg-zinc-950 text-blue-400 border border-blue-500/10 rounded-lg px-2 py-0.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Humorous developer footer note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-zinc-900/30 border border-zinc-900 rounded-full p-2 px-5 font-mono text-xs text-zinc-500">
            <MessageSquare size={13} className="text-blue-400" />
            <span>Tous les avis sont signés numériquement et stockés de façon décentralisée // PGP Verified</span>
          </div>
        </div>
      </div>
    </section>
  );
}
