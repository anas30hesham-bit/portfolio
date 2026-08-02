import { stats } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="py-24 md:py-32 bg-ink-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center reveal ${visible ? 'is-visible' : ''}`}>
          {/* Image side */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img
                src="https://images.pexels.com/photos/5582599/pexels-photo-5582599.jpeg?auto=compress&cs=tinysrgb&h=1200&w=900"
                alt="المهندس محمد صالح في مكتبه"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-8 -left-4 sm:-left-8 bg-ink-900 text-ink-50 px-8 py-6 rounded-sm shadow-2xl max-w-[260px]">
              <p className="font-display text-3xl text-accent-300 leading-none">15+</p>
              <p className="mt-2 text-sm text-ink-200">سنة من الخبرة في التصميم المعماري</p>
            </div>
            {/* Decorative frame */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-accent-300/60 rounded-sm -z-10" />
          </div>

          {/* Text side */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-accent-500" />
              <span className="text-accent-600 text-sm tracking-widest uppercase font-medium">
                عن المصمم
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl text-ink-900 leading-tight text-balance">
              أُؤمن أن العمارة ليست مجرد مبانٍ، بل تجربة إنسانية تُعاش كل يوم.
            </h2>

            <div className="mt-6 space-y-4 text-ink-600 leading-relaxed text-lg">
              <p>
                أنا المهندس المعماري محمد صالح، حاصل على درجة الماجستير في
                العمارة من جامعة القاهرة، وعضو في نقابة المهندسين المعماريين.
                بدأت رحلتي قبل أكثر من 15 عامًا بشغف بسيط: تحويل المساحات إلى
                قصص تُروى.
              </p>
              <p>
                عملت على أكثر من 120 مشروعًا بين سكني وتجاري وضيافة، وحصلت على 9
                تكريمات محلية ودولية. فلسفتي تقوم على ثلاث ركائز: الجمال الذي
                يدوم، الوظيفة التي تخدم الحياة، والاستدامة التي تحترم البيئة.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-ink-200 pt-8">
              {stats.map((s) => (
                <div key={s.id}>
                  <p className="font-display text-3xl md:text-4xl text-ink-900 leading-none">
                    {s.value}
                  </p>
                  <p className="mt-2 text-xs text-ink-500 tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
