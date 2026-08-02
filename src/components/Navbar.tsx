import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/portfolio';
import { useActiveSection } from '@/hooks/useActiveSection';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navLinks.map((l) => l.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ink-50/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => handleClick('home')}
          className="flex items-center gap-3 group"
          aria-label="الصفحة الرئيسية"
        >
          <span
            className={`grid place-items-center w-10 h-10 rounded-sm transition-colors duration-500 ${
              scrolled ? 'bg-ink-900 text-ink-50' : 'bg-ink-50 text-ink-900'
            }`}
          >
            <span className="font-display text-xl leading-none">م</span>
          </span>
          <span className="text-right leading-tight">
            <span
              className={`block text-sm font-bold tracking-wide transition-colors duration-500 ${
                scrolled ? 'text-ink-900' : 'text-ink-50'
              }`}
            >
              محمد صالح
            </span>
            <span
              className={`block text-[10px] tracking-widest uppercase transition-colors duration-500 ${
                scrolled ? 'text-ink-400' : 'text-ink-100/80'
              }`}
            >
              Architect
            </span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active === link.id
                    ? scrolled
                      ? 'text-accent-600'
                      : 'text-accent-300'
                    : scrolled
                      ? 'text-ink-600 hover:text-ink-900'
                      : 'text-ink-100 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 right-1/2 translate-x-1/2 h-px bg-accent-400 transition-all duration-300 ${
                    active === link.id ? 'w-5' : 'w-0'
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden p-2 -mr-2 transition-colors ${
            scrolled ? 'text-ink-900' : 'text-ink-50'
          }`}
          aria-label="القائمة"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ease-out ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="px-6 pt-4 pb-6 space-y-1 bg-ink-50/95 backdrop-blur-md border-t border-ink-200">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleClick(link.id)}
                className={`block w-full text-right px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  active === link.id
                    ? 'bg-accent-100 text-accent-700'
                    : 'text-ink-700 hover:bg-ink-100'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
