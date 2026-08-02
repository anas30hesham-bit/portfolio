import { useState } from 'react';
import { testimonials } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { Star, Quote, ChevronRight, ChevronLeft } from 'lucide-react';

export function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[active];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-ink-900 text-ink-50 relative overflow-hidden">
      {/* Large quote mark */}
      <Quote
        size={400}
        className="absolute -top-10 -left-10 text-ink-800 opacity-40 pointer-events-none"
        strokeWidth={0.5}
      />

      <div className="relative max-w-5xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-12 reveal ${visible ? 'is-visible' : ''}`}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-accent-400" />
            <span className="text-accent-300 text-sm tracking-widest uppercase font-medium">
              آراء العملاء
            </span>
            <span className="h-px w-10 bg-accent-400" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
            ثقة العملاء هي أعظم إنجازاتي
          </h2>
        </div>

        <div className="relative">
          <blockquote
            key={t.id}
            className="text-center animate-fade-in"
          >
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} size={20} className="text-accent-400 fill-accent-400" />
              ))}
            </div>
            <p className="font-display text-2xl md:text-3xl leading-relaxed text-ink-100 text-balance">
              «{t.quote}»
            </p>
            <footer className="mt-8">
              <p className="text-lg font-bold text-ink-50">{t.name}</p>
              <p className="text-sm text-accent-300 mt-1">{t.role}</p>
            </footer>
          </blockquote>

          {/* Controls */}
          <div className="mt-12 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="grid place-items-center w-11 h-11 rounded-full border border-ink-600 text-ink-300 hover:border-accent-400 hover:text-accent-300 transition-colors"
              aria-label="السابق"
            >
              <ChevronRight size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 bg-accent-400' : 'w-2 bg-ink-600'
                  }`}
                  aria-label={`الرأي ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="grid place-items-center w-11 h-11 rounded-full border border-ink-600 text-ink-300 hover:border-accent-400 hover:text-accent-300 transition-colors"
              aria-label="التالي"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
