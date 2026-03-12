import React from 'react';
import { motion } from 'motion/react';
import { Play, BookOpen, Coffee, Thermometer, Timer, Scale } from 'lucide-react';

export const Roastery = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-bg-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAGkEIc4kWAIPQZeCCWauzzfaq6zMYJAEMcpr7NYdo_tgsn92gCFI4XgrySLAkFiycA3SB9J8MZj-o7AiWmNcdbYCFlsdL_OgJ5eTgouk_12zxs95XNh-fi22u_xViuYT2JESodhf6iGCYUAtka-k0VSKF-HPSmoHNEfKF_2QsD2c-5LLVDl2q0IpYzNKBhdcc6ZXGwRtO1eUv92gU9tAkzdB_MPaINxZdie4JXByvhYZ_B6EgSP2GHqJovgbUv0g8oS0f6YtOZyg" 
            className="w-full h-full object-cover opacity-40"
            alt="Roastery Interior"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-dark"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4 block">The Heart of Onyx</span>
          <h1 className="font-serif text-5xl md:text-7xl text-white font-bold">The Paris Roastery</h1>
        </div>
      </section>

      {/* Visual Showcase */}
      <section className="py-24 px-6 md:px-20 bg-bg-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="font-serif text-4xl mb-6">Alchemy in the 3rd</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Our flagship roastery is more than a production facility; it's a sensory experience. Visitors can witness the transformation of green coffee cherries into our signature onyx-hued beans through our glass-walled roasting lab.
              </p>
              <div className="flex gap-4">
                <button className="flex items-center gap-2 bg-primary text-bg-dark px-6 py-3 rounded-lg font-bold uppercase tracking-widest text-sm">
                  <Play className="w-4 h-4" />
                  Watch the Process
                </button>
              </div>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD48b1lU25WcvgJcfgVNVR4qDpj61tJnwiBeihgipblI92dfHzQojaDiXO8vQn1BIiwS_9A7tea7uBiX-HMMnhINbFni_stea8TwYE0Ml0c9nGc3I_IkIQYxFAU8mCLQdvoeCyK6cNfl_qjcq7bUZmwR_KoGeJKEf5A3tbc-dD1B4BqxBJnJ1kji-u7kv8h7DvA38wiG9gLZe2CQempVo0mwCTMeXvRIWkr0HFmOg8ahY63oQuBDWrNciVEsGZekG-a3fo5cNA4wcY" 
                className="w-full h-full object-cover"
                alt="Roasting Machine"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-6">
                <Thermometer className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Precision Control</h4>
              <p className="text-slate-400 text-sm leading-relaxed">We utilize advanced thermal profiling to ensure every batch meets our exacting standards for sweetness and clarity.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-6">
                <Timer className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Slow Roasting</h4>
              <p className="text-slate-400 text-sm leading-relaxed">By extending the Maillard reaction, we develop deeper caramelization without introducing bitterness.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-primary/50 transition-all">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-6">
                <Scale className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold mb-4">Micro-Lot Selection</h4>
              <p className="text-slate-400 text-sm leading-relaxed">We roast in 12kg batches to maintain absolute control over the flavor development of our rarest beans.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brew Guides */}
      <section className="py-24 px-6 md:px-20 bg-bg-light">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Master the Pour</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Brewing Guides</h2>
            <p className="max-w-2xl mx-auto text-slate-600">Unlock the full potential of your Onyx beans with our curated brewing techniques.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { title: 'The V60 Pour Over', time: '3:30 min', temp: '94°C', ratio: '1:16' },
              { title: 'French Press Ritual', time: '4:00 min', temp: '96°C', ratio: '1:15' },
              { title: 'AeroPress Precision', time: '2:00 min', temp: '85°C', ratio: '1:13' },
            ].map((guide, i) => (
              <div key={i} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-200">
                <div className="aspect-video bg-slate-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-bg-dark/20 group-hover:bg-bg-dark/0 transition-all"></div>
                  <img 
                    src={`https://picsum.photos/seed/coffee${i}/800/600`} 
                    className="w-full h-full object-cover"
                    alt={guide.title}
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-primary text-bg-dark rounded-full flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-bold mb-6">{guide.title}</h4>
                  <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                    <div className="text-center">
                      <Timer className="w-4 h-4 text-primary mx-auto mb-2" />
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Time</span>
                      <span className="text-sm font-bold">{guide.time}</span>
                    </div>
                    <div className="text-center">
                      <Thermometer className="w-4 h-4 text-primary mx-auto mb-2" />
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Temp</span>
                      <span className="text-sm font-bold">{guide.temp}</span>
                    </div>
                    <div className="text-center">
                      <Scale className="w-4 h-4 text-primary mx-auto mb-2" />
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Ratio</span>
                      <span className="text-sm font-bold">{guide.ratio}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
