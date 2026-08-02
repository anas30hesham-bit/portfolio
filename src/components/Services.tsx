import { services } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="py-24 md:py-32 bg-ink-900 text-ink-50 relative overflow-hidden">
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div ref={ref} className={`max-w-2xl mb-16 reveal ${visible ? 'is-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-accent-400" />
            <span className="text-accent-300 text-sm tracking-widest uppercase font-medium">
              الخدمات
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
            خدمات معمارية متكاملة من الفكرة حتى التسليم
          </h2>
          <p className="mt-5 text-ink-300 leading-relaxed text-lg">
            أقدّم حلولًا معمارية شاملة تغطي كل مراحل المشروع، مصمّمة خصيصًا
            لاحتياجاتك وأسلوب حياتك.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-700/40">
          {services.map((service, i) => {
            const Icon = service.icon;
            return <ServiceCard key={service.id} service={service} Icon={Icon} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
  index,
}: {
  service: (typeof services)[number];
  Icon: (typeof services)[number]['icon'];
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 100}ms` }}
      className={`group bg-ink-900 p-8 md:p-10 hover:bg-ink-800 transition-colors duration-500 reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="flex items-start justify-between mb-6">
        <span className="grid place-items-center w-14 h-14 rounded-sm bg-ink-800 group-hover:bg-accent-400 group-hover:text-ink-900 text-accent-300 transition-all duration-500">
          <Icon size={26} strokeWidth={1.5} />
        </span>
        <span className="font-display text-5xl text-ink-700 group-hover:text-accent-400/40 transition-colors duration-500 leading-none">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="text-xl font-bold mb-3 text-ink-50">{service.title}</h3>
      <p className="text-ink-400 leading-relaxed text-sm">{service.description}</p>
    </div>
  );
}
