import { useState } from 'react';
import { projects } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { MapPin, Calendar, ArrowUpLeft } from 'lucide-react';

const categories = ['الكل', 'سكني', 'تجاري', 'داخلي', 'ضيافة'];

export function Projects() {
  const [filter, setFilter] = useState('الكل');
  const { ref, visible } = useReveal<HTMLDivElement>();

  const filtered =
    filter === 'الكل' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 md:py-32 bg-ink-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 reveal ${visible ? 'is-visible' : ''}`}>
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-accent-500" />
              <span className="text-accent-600 text-sm tracking-widest uppercase font-medium">
                الأعمال
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-ink-900 leading-tight text-balance">
              مشاريع مختارة تعكس فلسفة التصميم
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-ink-900 text-ink-50'
                    : 'bg-ink-100 text-ink-600 hover:bg-ink-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[320px]">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const spanClass =
    project.span === 'wide'
      ? 'md:col-span-2'
      : project.span === 'tall'
        ? 'lg:row-span-2'
        : '';

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 120}ms` }}
      className={`group relative overflow-hidden rounded-sm cursor-pointer reveal ${visible ? 'is-visible' : ''} ${spanClass}`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-500" />

      <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] tracking-widest uppercase text-accent-300 bg-accent-400/10 border border-accent-400/30 px-3 py-1 rounded-sm">
            {project.category}
          </span>
        </div>

        <h3 className="font-display text-2xl md:text-3xl text-ink-50 leading-tight">
          {project.title}
        </h3>

        {/* Hover details */}
        <div className="max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
          <p className="mt-3 text-sm text-ink-200 leading-relaxed">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-ink-300">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {project.year}
            </span>
          </div>
        </div>

        {/* Always visible meta */}
        <div className="mt-3 flex items-center justify-between md:opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="flex items-center gap-2 text-accent-300 text-sm font-medium">
            عرض المشروع <ArrowUpLeft size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
