import { useState } from 'react';
import { projects } from '../data/projects';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setCurrent((i) => (i + 1) % projects.length);

  const project = projects[current];

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="reveal">
            <div className="section-label text-accent/70 mb-4">Selected Work</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Projects I've Built
            </h2>
          </div>
          {/* Navigation */}
          <div className="reveal flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous project"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/60 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-white/40 text-sm tabular-nums">
              {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <button
              onClick={next}
              aria-label="Next project"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/60 transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Project Card */}
        <div
          className="reveal bg-dark-card rounded-3xl border border-dark-border overflow-hidden"
          key={project.id}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left – Image / Preview */}
            <div className="relative bg-gradient-to-br from-dark-card via-[#1e1e1e] to-[#242424] flex items-center justify-center p-5 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-dark-border">
              {/* Number watermark */}
              <div className="absolute top-4 left-5 sm:top-6 sm:left-6 font-display text-5xl sm:text-6xl font-black text-white/[0.06] leading-none select-none">
                {project.number}
              </div>

              {/* Project preview frame (maintains 16:10 aspect ratio, supports actual image if provided) */}
              <div className="relative w-full max-w-md aspect-[16/10] bg-dark rounded-2xl border border-dark-border/80 shadow-lg flex flex-col overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <div className="flex items-center gap-1.5 px-3.5 py-2.5 border-b border-dark-border/70 bg-[#161616]">
                      <span className="w-2 h-2 rounded-full bg-accent/80" />
                      <span className="w-2 h-2 rounded-full bg-white/15" />
                      <span className="w-2 h-2 rounded-full bg-white/10" />
                      <span className="ml-2 text-[10px] font-mono text-white/35 truncate">
                        {project.title.toLowerCase().replace(/\s+/g, '-')}
                      </span>
                    </div>
                    <div className="relative flex-1 flex flex-col items-center justify-center px-4 text-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
                      <div className="relative text-3xl sm:text-4xl font-display font-black text-white/15 mb-1.5">
                        {project.number}
                      </div>
                      <div className="relative text-white/75 text-sm sm:text-base font-display font-semibold">
                        {project.title}
                      </div>
                      <div className="relative text-white/40 text-xs mt-1 max-w-[240px] truncate">
                        {project.subtitle}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right – Details */}
            <div className="p-6 sm:p-8 md:p-10 flex flex-col">
              {/* Number label */}
              <div className="text-accent/70 text-xs font-semibold tracking-widest uppercase mb-3">
                Project {project.number}
              </div>

              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-white/40 text-sm mb-4">{project.subtitle}</p>

              <p className="text-white/60 leading-relaxed mb-6 text-sm">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span key={i} className="dark-tech-tag">
                    {t}
                  </span>
                ))}
              </div>

              {/* Features */}
              <div className="mb-8">
                <div className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-3">
                  Key Features
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {project.features.slice(0, 6).map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/50">
                      <div className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-auto">
                {project.liveUrl && project.liveUrl !== '#' ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light text-xs sm:text-sm px-4 sm:px-5 py-2.5"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm border border-white/10 text-white/30 rounded-full cursor-not-allowed">
                    Live Demo <ExternalLink size={14} />
                  </span>
                )}
                {project.githubUrl && project.githubUrl !== '#' ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light text-xs sm:text-sm px-4 sm:px-5 py-2.5"
                  >
                    GitHub <Github size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm border border-white/10 text-white/30 rounded-full cursor-not-allowed">
                    GitHub <Github size={14} />
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-accent' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

