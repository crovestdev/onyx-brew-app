import React from 'react';
import { Sparkles, Share2, Mail, Globe, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="border-t border-primary/10 bg-bg-dark py-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="text-primary">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-white uppercase">Onyx Brew</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed">
              Dedicated to the pursuit of the perfect roast. We combine heritage French roasting techniques with globally sourced exceptional beans.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-primary hover:text-bg-dark transition-all">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-primary hover:text-bg-dark transition-all">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-slate-800 text-white hover:bg-primary hover:text-bg-dark transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-white">Explore</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/heritage" className="hover:text-primary">The Art of Roasting</Link></li>
              <li><Link to="/coffee" className="hover:text-primary">Sustainable Sourcing</Link></li>
              <li><Link to="/roastery" className="hover:text-primary">Brew Guides</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Wholesale</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-bold uppercase tracking-widest text-white">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li>12 Rue de la Roquette<br />75011 Paris, France</li>
              <li>Location: Paris, FR</li>
              <li>contact@onyxbrew.fr</li>
              <li>+33 1 45 67 89 00</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-800 pt-8 flex flex-col items-center justify-between gap-4 text-xs md:flex-row">
          <p>© 2024 Onyx Brew Coffee Roasters. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
