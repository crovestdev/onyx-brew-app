import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

const navItems = [
  { label: 'Heritage', path: '/heritage' },
  { label: 'Coffee', path: '/coffee' },
  { label: 'Roastery', path: '/roastery' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar = () => {
  const location = useLocation();
  const isDark = location.pathname === '/' || location.pathname === '/heritage' || location.pathname === '/contact';

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b border-primary/20 transition-all duration-300",
      isDark ? "bg-bg-dark/80 backdrop-blur-md" : "bg-bg-light/80 backdrop-blur-md"
    )}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="text-primary">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className={cn(
            "font-serif text-2xl font-bold tracking-tight uppercase",
            isDark ? "text-slate-100" : "text-slate-900"
          )}>
            Onyx Brew
          </h2>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm font-medium uppercase tracking-widest transition-colors hover:text-primary",
                location.pathname === item.path ? "text-primary" : (isDark ? "text-slate-100" : "text-slate-600")
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-bg-dark transition-all">
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-bg-dark transition-all">
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
