import { useState } from 'react';
import { categories } from '../data/skills';
import { Check } from 'lucide-react';

export default function Skills() {
  const [active, setActive] = useState('code');
  const current = categories.find((c) => c.id === active);

  return (
    <section id="skills" className="py-16 sm:py-24 md:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14 reveal">
          <div className="section-label mb-4">Technical Skills</div>
          <h2 className="section-title">What I work with</h2>
        </div>

        {/* Category Navigation */}
        <div className="reveal flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all duration-250 ${
                active === cat.id
                  ? 'bg-text-primary text-cream border-text-primary shadow-lg scale-105'
                  : 'bg-transparent text-text-secondary border-warm-gray hover:border-text-primary hover:text-text-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Category Content */}
        <div className="reveal max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border border-warm-gray/50 p-5 sm:p-8 md:p-10 shadow-sm">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <h3 className="text-xl font-display font-bold text-text-primary capitalize">
                  {current.label}
                </h3>
              </div>
              <p className="text-sm text-text-muted ml-5">{current.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {current.skills.map((skill, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream-dark transition-colors duration-150 group min-w-0"
                >
                  <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Check size={14} className="text-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-text-primary break-words">{skill.name}</div>
                    <div className="text-xs text-text-muted">{skill.level}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

