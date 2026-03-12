import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, ChevronDown } from 'lucide-react';

export const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col"
    >
      {/* Hero Section */}
      <div className="w-full px-6 md:px-20 py-10">
        <div className="relative overflow-hidden rounded-xl aspect-[21/9] flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ 
              backgroundImage: 'linear-gradient(0deg, rgba(30, 27, 20, 0.8) 0%, rgba(30, 27, 20, 0) 50%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDz2rViZJiABuVl8tKCSz9a3yYNAkvrx5Z5jBmRwCG3NelnD9fZDf-syCFRuijY1RAvKmlJqv_9xpdyeTtOGzM9Hb62ig76g8joGM0ksy7ziQWgtuF--UW8Alh8A84EhzZq8AfxT6sMJ0zOw-gouh3oqZuXhZjA65ptkD71K1icqtAxC1rOs2UdOLufe2o-JT49uu8nlMVxsXEMi0_gUPeq1etridckOTg6ja3er4QX9FAXHFvBnfuHVTDk7BbpI2zYMx36SpJPNTc")' 
            }}
          ></div>
          <div className="relative p-8 md:p-16">
            <h1 className="text-white text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Visit the Atelier</h1>
            <p className="text-primary text-lg font-medium">Experience the art of roasting in the heart of Paris.</p>
          </div>
        </div>
      </div>

      {/* Contact & Info Grid */}
      <div className="px-6 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 py-12">
        {/* Left: Info & Map */}
        <div className="space-y-12">
          <div>
            <h2 className="text-slate-900 dark:text-slate-100 text-3xl font-bold mb-8 uppercase tracking-tight">The Paris Roastery</h2>
            <div className="space-y-6">
              <div className="flex flex-col border-t border-primary/20 py-6">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Location</span>
                <p className="text-slate-600 dark:text-slate-300 text-lg">12 Rue de la Paix, 75002 Paris, France</p>
              </div>
              <div className="flex flex-col border-t border-primary/20 py-6">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Hours of Operation</span>
                <div className="grid grid-cols-2 text-slate-600 dark:text-slate-300">
                  <span>Mon — Fri</span>
                  <span>08:00 AM - 07:00 PM</span>
                  <span>Sat — Sun</span>
                  <span>09:00 AM - 06:00 PM</span>
                </div>
              </div>
              <div className="flex flex-col border-t border-primary/20 py-6">
                <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Contact</span>
                <p className="text-slate-600 dark:text-slate-300 text-lg">+33 (0) 1 23 45 67 89</p>
                <p className="text-slate-600 dark:text-slate-300">atelier@onyxbrew.com</p>
              </div>
            </div>
          </div>
          {/* Map Placeholder */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5"></div>
            <div 
              className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBxQ83Tvyt5PMYtbyMMb0WmyprsJQO3vSte9EzgTTQT79csJICjv2prtA-QNiFOwGAaq11LN1r6GTxaSywScEdSlNnpX7ml0RE4Rxy9mWWKsddgsZXG31BOiezD4OocQHB9x6KbwRakYm5Qvp28RQYIJITGpnXk3-r1Tp0nJxvGaflaGtX9W0FfNty3HImBRDbFUTRpsht52qQcUvsMWsokKL4peqijQv8Wx5LB0ZhY98jPepYXATi-_YDMUR57LMbr2I4r593klvA")' }}
            >
            </div>
            <div className="absolute inset-0 bg-bg-dark/20 mix-blend-multiply"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <MapPin className="text-primary w-12 h-12" />
            </div>
          </div>
        </div>

        {/* Right: Inquiry Form */}
        <div className="bg-primary/5 dark:bg-primary/5 rounded-xl p-8 md:p-12 border border-primary/10 h-fit">
          <div className="mb-10">
            <h3 className="text-2xl font-bold mb-2">General Inquiries</h3>
            <p className="text-slate-500 dark:text-slate-400">Reach out for wholesale, events, or general questions.</p>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">First Name</label>
                <input className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-600/50 py-2" placeholder="Julian" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Last Name</label>
                <input className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-600/50 py-2" placeholder="Casablancas" type="text" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
              <input className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-600/50 py-2" placeholder="hello@example.com" type="email" />
            </div>
            <div className="space-y-2 relative">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Subject</label>
              <select className="w-full bg-transparent border-0 border-b border-primary/30 focus:border-primary focus:ring-0 text-slate-900 dark:text-slate-100 py-2 appearance-none">
                <option className="bg-bg-dark">Wholesale Inquiry</option>
                <option className="bg-bg-dark">Private Tasting</option>
                <option className="bg-bg-dark">Media & Press</option>
                <option className="bg-bg-dark">Other</option>
              </select>
              <ChevronDown className="absolute right-0 bottom-2 w-4 h-4 text-primary pointer-events-none" />
            </div>
            <div className="space-y-2 pt-4">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
              <textarea className="w-full bg-transparent border border-primary/30 rounded-lg focus:border-primary focus:ring-0 text-slate-900 dark:text-slate-100 placeholder-slate-600/50 p-4" placeholder="How can we help you?" rows={4}></textarea>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-bg-dark font-bold py-4 rounded-lg transition-all uppercase tracking-widest text-sm mt-4" type="submit">
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
