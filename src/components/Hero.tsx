import { ArrowDown, Star } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/17187918/pexels-photo-17187918.jpeg?auto=compress&cs=tinysrgb&h=1600&w=2400"
          alt="واجهة معمارية مودرن"
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/30" />
        <div className="absolute inset-0 grain opacity-[0.15] mix-blend-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-20 pt-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6 animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0 }}>
            <span className="h-px w-12 bg-accent-400" />
            <span className="text-accent-300 text-sm tracking-widest uppercase font-medium">
              مهندس معماري
            </span>
          </div>

          <h1
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink-50 leading-[1.05] text-balance animate-fade-up"
            style={{ animationDelay: '0.35s', opacity: 0 }}
          >
            محمد صالح
          </h1>

          <p
            className="mt-6 text-xl md:text-2xl text-ink-100/90 leading-relaxed font-light max-w-2xl animate-fade-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            أصمّم مساحات تجمع بين الجمال والوظيفة، وأحوّل رؤيتك إلى مبانٍ تعيش
            معك لأجيال. خبرة تتجاوز 15 عامًا في العمارة السكنية والتجارية.
          </p>

          <div
            className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
            style={{ animationDelay: '0.65s', opacity: 0 }}
          >
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group inline-flex items-center gap-3 bg-accent-400 hover:bg-accent-300 text-ink-900 font-bold px-8 py-4 rounded-sm transition-all duration-300 hover:shadow-xl hover:shadow-accent-400/20"
            >
              شاهد الأعمال
              <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-3 border border-ink-100/40 hover:border-ink-50 text-ink-50 font-medium px-8 py-4 rounded-sm transition-all duration-300 backdrop-blur-sm"
            >
              ابدأ مشروعك
            </button>
          </div>

          {/* Rating */}
          <div
            className="mt-12 flex items-center gap-4 animate-fade-in"
            style={{ animationDelay: '0.8s', opacity: 0 }}
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-accent-400 fill-accent-400" />
              ))}
            </div>
            <span className="text-ink-200 text-sm">
              موثوق من +80 عميل في المنطقة
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-ink-200/70">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <span className="w-px h-10 bg-ink-200/40 animate-pulse" />
      </div>
    </section>
  );
}
