import { Github, Linkedin, Mail, Code2, Database, Server, Globe } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const techHighlights = [
  { icon: <Code2 size={14} />, label: 'JavaScript' },
  { icon: <Globe size={14} />, label: 'React.js' },
  { icon: <Server size={14} />, label: 'Node.js' },
  { icon: <Database size={14} />, label: 'MongoDB' },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* LEFT – Decorative Visual */}
          <div className="reveal flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Globe-like decorative element */}
              <div className="absolute inset-0 rounded-full border border-warm-gray/40" />
              <div className="absolute inset-6 rounded-full border border-warm-gray/30" />
              <div className="absolute inset-12 rounded-full border border-warm-gray/20" />

              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border border-dashed border-accent/20 animate-spin-slow"
                style={{ animationDuration: '30s' }}
              />

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                  <span className="font-display font-black text-base sm:text-xl tracking-tight text-accent">
                    AJAY
                  </span>
                </div>
              </div>

              {/* Orbiting dots */}
              {[0, 72, 144, 216, 288].map((deg, i) => (
                <div
                  key={i}
                  className="absolute inset-0 pointer-events-none"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-accent/40 mx-auto -mt-1.5" />
                </div>
              ))}

              {/* Tech labels */}
              {techHighlights.map((t, i) => {
                const angles = [30, 120, 210, 300];
                const angle = (angles[i] * Math.PI) / 180;
                const r = 42;
                const x = 50 + r * Math.cos(angle);
                const y = 50 + r * Math.sin(angle);
                return (
                  <div
                    key={i}
                    className="absolute bg-white rounded-xl border border-warm-gray/50 px-2.5 py-1.5 sm:px-3 sm:py-2 flex items-center gap-1.5 sm:gap-2 shadow-sm text-[11px] sm:text-xs font-medium text-text-secondary whitespace-nowrap"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <span className="text-accent">{t.icon}</span>
                    {t.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT – Content */}
          <div className="reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="section-label mb-4">Introduction</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary leading-tight mb-6 sm:mb-8">
              A developer who cares
              <span className="text-accent"> about the craft.</span>
            </h2>

            <div className="space-y-5 text-text-secondary leading-relaxed">
              <p>
                I build full-stack web applications with the MERN stack and modern JavaScript
                technologies. My focus is on creating responsive interfaces, developing RESTful APIs,
                implementing secure authentication and designing reliable database structures.
              </p>
              <p>
                I completed a MERN Stack Developer internship at Frenzo Academy, where I gained
                practical experience working across frontend and backend development.
              </p>
              <p>
                I continuously improve my programming fundamentals through Data Structures and
                Algorithms and hands-on development.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 my-8 py-6 sm:py-8 border-y border-warm-gray/50">
              {[
                { number: '2+', label: 'Projects Built' },
                { number: '100+', label: 'DSA Problems' },
                { number: '1', label: 'Internship' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-text-primary">{stat.number}</div>
                  <div className="text-[11px] sm:text-xs text-text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                <Github size={16} /> GitHub
              </a>
              <div className="w-px h-4 bg-warm-gray" />
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <div className="w-px h-4 bg-warm-gray" />
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                <Mail size={16} /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

