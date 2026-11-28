import { useState } from 'react';
import { projects } from '../data/projects';
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Projects() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setCurrent((i) => (i + 1) % projects.length);

  const project = projects[current];

  return (
    <section id="projects" className="py-24 md:py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="reveal">
            <div className="section-label text-accent/70 mb-4">Selected Work</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
              Projects I've Built
            </h2>
          </div>
          {/* Navigation */}
          <div className="reveal flex items-center gap-3">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/60 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-white/40 text-sm tabular-nums">
              {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/60 transition-all duration-200"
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
            <div className="relative min-h-64 lg:min-h-auto bg-gradient-to-br from-dark-card via-[#1e1e1e] to-[#242424] flex items-center justify-center p-10 border-b lg:border-b-0 lg:border-r border-dark-border">
              {/* Number watermark */}
              <div className="absolute top-6 left-6 font-display text-6xl font-black text-white/5 leading-none select-none">
                {project.number}
              </div>

              {/* Project visual placeholder */}
              <div className="relative w-full max-w-sm h-48 bg-dark rounded-2xl border border-dark-border/60 flex items-center justify-center group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
                <div className="text-center">
                  <div className="text-4xl font-display font-black text-white/10 mb-2">
                    {project.number}
                  </div>
                  <div className="text-white/30 text-sm font-medium">{project.title}</div>
                </div>
                {/* Replace with <img src={project.image} ... /> when available */}
              </div>
            </div>

            {/* Right – Details */}
            <div className="p-8 md:p-10 flex flex-col">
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
              <div className="flex flex-wrap gap-2 mb-6">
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
              <div className="flex flex-wrap gap-3 mt-auto">
                {project.liveUrl && project.liveUrl !== '#' ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light text-sm px-5 py-2.5"
                  >
                    Live Demo <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-white/10 text-white/30 rounded-full cursor-not-allowed">
                    Live Demo <ExternalLink size={14} />
                  </span>
                )}
                {project.githubUrl && project.githubUrl !== '#' ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light text-sm px-5 py-2.5"
                  >
                    GitHub <Github size={14} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 text-sm border border-white/10 text-white/30 rounded-full cursor-not-allowed">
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

