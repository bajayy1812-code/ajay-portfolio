import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const expertiseItems = [
  {
    id: 1,
    title: 'Frontend Engineering',
    description: 'Building responsive and interactive web interfaces.',
    skills: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design', 'Component-Based Architecture'],
  },
  {
    id: 2,
    title: 'Backend & RESTful APIs',
    description: 'Developing backend systems and integrating frontend applications with APIs.',
    skills: ['Node.js', 'Express.js', 'REST API Development', 'HTTP', 'CRUD Operations', 'JWT Authentication', 'Middleware', 'Role-Based Access Control'],
  },
  {
    id: 3,
    title: 'Databases & Architecture',
    description: 'Managing application data and building structured database-driven applications.',
    skills: ['MongoDB', 'MongoDB Atlas', 'Database Modelling', 'CRUD Operations', 'Backend Integration'],
  },
  {
    id: 4,
    title: 'Development & Problem Solving',
    description: 'Writing maintainable code, debugging applications and solving programming challenges.',
    skills: ['JavaScript', 'Python', 'Data Structures & Algorithms', 'Problem Solving', 'Git', 'GitHub', 'Debugging', 'VS Code'],
  },
];

export default function Expertise() {
  const [expanded, setExpanded] = useState(1);

  return (
    <section id="expertise" className="py-16 sm:py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-start">
          {/* Left */}
          <div className="reveal">
            <div className="section-label mb-4">What I Do Best</div>
            <h2 className="section-title mb-6">
              Turning ideas into{' '}
              <span className="text-accent">working software.</span>
            </h2>
            <p className="text-text-secondary leading-relaxed">
              I specialize in full-stack development with the MERN stack, building everything from
              user interfaces to RESTful APIs and database integrations.
            </p>
          </div>

          {/* Right – Accordion */}
          <div className="reveal" style={{ transitionDelay: '0.1s' }}>
            <div className="divide-y divide-warm-gray/50">
              {expertiseItems.map((item, idx) => {
                const isOpen = expanded === item.id;
                return (
                  <div key={item.id} className="py-5">
                    <button
                      className="w-full flex items-center justify-between gap-4 text-left group"
                      onClick={() => setExpanded(isOpen ? null : item.id)}
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span className="text-xs font-semibold text-text-muted tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={`font-display font-semibold text-base sm:text-lg transition-colors duration-200 ${
                            isOpen ? 'text-accent' : 'text-text-primary group-hover:text-accent'
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <div
                        className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                          isOpen ? 'border-accent bg-accent text-white' : 'border-warm-gray text-text-muted'
                        }`}
                      >
                        {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                      </div>
                    </button>

                    {/* Accordion content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-sm text-text-muted ml-6 sm:ml-9 mb-4">{item.description}</p>
                      <div className="ml-6 sm:ml-9 flex flex-wrap gap-2">
                        {item.skills.map((skill, i) => (
                          <span key={i} className="tech-tag">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

