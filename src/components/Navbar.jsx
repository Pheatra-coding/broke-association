import React from 'react';
import { Wallet, ShieldAlert, Home, Calculator, IdCard, FileText, ScrollText } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const navItems = [
    { id: 'home', label: 'ទំព័រដើម', shortLabel: 'ដើម', icon: Home },
    { id: 'calculator', label: 'គណនាថ្ងៃដាច់ខ្យល់', shortLabel: 'គណនា', icon: Calculator },
    { id: 'id-card', label: 'ធ្វើកាតសមាជិក', shortLabel: 'ធ្វើកាត', icon: IdCard },
    { id: 'slip', label: 'លិខិតសុំលើកលែង', shortLabel: 'លិខិត', icon: FileText },
    { id: 'rules', label: 'ច្បាប់សមាគម', shortLabel: 'ច្បាប់', icon: ScrollText },
  ];

  const handleNav = (id) => {
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Header (Desktop + Mobile Brand Bar) */}
      <header className="sticky top-0 z-40 shadow-xs">
        <div className="bg-amber-400 text-slate-950 text-[11px] sm:text-xs py-1 px-3 text-center font-semibold flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>គេហទំព័រកម្សាន្ត (Parody) — មិនមែនជាស្ថាប័នផ្លូវការទេ · Just for fun!</span>
        </div>

        <div className="bg-slate-950/95 backdrop-blur-md text-white px-4 py-2.5 border-b border-slate-800">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 group"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-moul text-sm text-amber-400 leading-normal">
                  សមាគមមនុស្សអត់លុយ
                </h1>
                <p className="text-[9px] tracking-wider text-slate-400 uppercase -mt-0.5">
                  Association of Broke People
                </p>
              </div>
            </button>

            {/* Desktop Navigation Tabs */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Sticky Bottom App Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-1 py-1.5 safe-area-pb">
        <div className="grid grid-cols-5 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}