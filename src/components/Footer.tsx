import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks } from '@/data/portfolio';

export function Footer() {
  const [year] = useState(new Date().getFullYear());

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink-900 text-ink-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 pb-12 border-b border-ink-700">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="grid place-items-center w-10 h-10 rounded-sm bg-ink-50 text-ink-900">
                <span className="font-display text-xl leading-none">م</span>
              </span>
              <div>
                <p className="text-sm font-bold text-ink-50">محمد صالح</p>
                <p className="text-[10px] tracking-widest uppercase text-ink-400">
                  Architect
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              مهندس معماري متخصص في التصميم السكني والتجاري. أحوّل المساحات إلى
              تجارب تُعاش.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-bold text-ink-50 mb-4">روابط سريعة</h3>
            <ul className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleClick(link.id)}
                    className="text-sm text-ink-400 hover:text-accent-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-ink-50 mb-4">تواصل معي</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-ink-400">+966 50 123 4567</li>
              <li className="text-ink-400">mohamed@saleh-arch.com</li>
              <li className="text-ink-400">الرياض، السعودية</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            © {year} محمد صالح. جميع الحقوق محفوظة.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 text-xs text-ink-400 hover:text-accent-300 transition-colors"
          >
            العودة للأعلى
            <span className="grid place-items-center w-8 h-8 rounded-full border border-ink-600 group-hover:border-accent-400 transition-colors">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
