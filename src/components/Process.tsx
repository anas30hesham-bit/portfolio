import { processSteps } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export function Process() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="process" className="py-24 md:py-32 bg-sand-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`max-w-2xl mb-16 reveal ${visible ? 'is-visible' : ''}`}>
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-accent-500" />
            <span className="text-accent-600 text-sm tracking-widest uppercase font-medium">
              منهجية العمل
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-ink-900 leading-tight text-balance">
            رحلة واضحة من الفكرة إلى المبنى
          </h2>
          <p className="mt-5 text-ink-600 leading-relaxed text-lg">
            أتبع منهجية شفافة من أربع مراحل، تضمن لك المشاركة في كل قرار والاطمئنان
            على النتيجة في كل خطوة.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-20 right-0 left-0 h-px bg-gradient-to-l from-accent-300 via-accent-400 to-accent-300" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <StepCard key={step.id} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof processSteps)[number];
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const Icon = step.icon;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`relative reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="relative grid place-items-center w-16 h-16 rounded-full bg-ink-900 text-accent-300 z-10">
          <Icon size={26} strokeWidth={1.5} />
          <span className="absolute -top-2 -right-2 grid place-items-center w-7 h-7 rounded-full bg-accent-400 text-ink-900 text-xs font-bold">
            {step.step}
          </span>
        </span>
      </div>
      <h3 className="text-xl font-bold text-ink-900 mb-3">{step.title}</h3>
      <p className="text-ink-600 leading-relaxed text-sm">{step.description}</p>
    </div>
  );
}
