import { GraduationCap, Award, Briefcase, CheckCircle2 } from 'lucide-react';
import { education, certifications, achievements, experience } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 md:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="reveal text-center mb-10 sm:mb-14">
          <div className="section-label mb-4">Background</div>
          <h2 className="section-title">Education &amp; Credentials</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT CARD – Education & Certifications */}
          <div className="reveal card space-y-8">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <GraduationCap size={18} className="text-accent" />
                <h3 className="font-display font-bold text-text-primary">Education</h3>
              </div>
              <div className="space-y-5">
                {education.map((edu, i) => (
                  <div key={i} className="pl-4 border-l-2 border-warm-gray/60 hover:border-accent transition-colors duration-200">
                    <div className="text-sm font-semibold text-text-primary">{edu.institution}</div>
                    <div className="text-xs text-text-secondary mt-0.5">{edu.degree}</div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5">
                      <span className="text-xs text-text-muted">{edu.period}</span>
                      <span className="w-1 h-1 rounded-full bg-warm-gray" />
                      <span className="text-xs font-semibold text-accent">{edu.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-warm-gray/50" />

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <Award size={18} className="text-accent" />
                <h3 className="font-display font-bold text-text-primary">Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-xl bg-cream-dark hover:bg-warm-gray/30 transition-colors duration-150"
                  >
                    <div>
                      <div className="text-sm font-medium text-text-primary">{cert.name}</div>
                      <div className="text-xs text-text-muted">{cert.issuer}</div>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center">
                      <CheckCircle2 size={12} className="text-accent" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT CARD – Achievements & Experience */}
          <div className="reveal space-y-8" style={{ transitionDelay: '0.1s' }}>
            {/* Achievements */}
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Award size={18} className="text-accent" />
                <h3 className="font-display font-bold text-text-primary">Achievements</h3>
              </div>
              <div className="space-y-4">
                {achievements.map((a, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text-primary">{a.title}</div>
                      <div className="text-xs text-text-muted mt-0.5">{a.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Briefcase size={18} className="text-accent" />
                <h3 className="font-display font-bold text-text-primary">Experience</h3>
              </div>
              {experience.map((exp, i) => (
                <div key={i}>
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="text-sm font-bold text-text-primary">{exp.role}</div>
                      <div className="text-xs text-accent font-medium">{exp.company}</div>
                    </div>
                    <span className="text-xs text-text-muted bg-cream-dark px-2 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {exp.responsibilities.map((r, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-text-secondary">
                        <div className="w-1 h-1 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

