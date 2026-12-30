import { ArrowDown, Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import HeroUniverse3D from './HeroUniverse3D';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-16 flex items-center relative overflow-hidden bg-cream"
    >
      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[20vw] font-display font-black text-text-primary/[0.03] leading-none tracking-tighter whitespace-nowrap">
          AJAY
        </span>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-accent/8 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 w-full py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* LEFT */}
          <div>
            <p className="section-label mb-4">Ajay B</p>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold text-text-primary leading-[1.1] mb-6">
              Full-stack developer
            </h1>

            {/* Description */}
            <p className="text-text-secondary leading-relaxed max-w-lg mb-8">
              {personalInfo.heroDescription}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <a href="#projects" className="btn-primary">
                View Projects <ArrowRight size={16} />
              </a>
              <a
                href={personalInfo.resume}
                download={personalInfo.resumeFilename}
                className="btn-secondary"
              >
                Download Resume <Download size={16} />
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <span className="text-xs text-text-muted font-medium tracking-widest uppercase">Connect</span>
              <div className="flex gap-3">
                <a
                  href={personalInfo.github}
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Github size={16} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email Ajay"
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="relative flex justify-center"
          >
            <HeroUniverse3D />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="flex flex-col items-center gap-2 mt-10 lg:mt-16"
        >
          <span className="text-xs text-text-muted tracking-widest uppercase">Scroll</span>
          <a
            href="#about"
            aria-label="About Ajay"
            className="w-8 h-12 rounded-full border border-warm-gray flex items-center justify-center hover:border-accent transition-colors duration-200 group"
          >
            <ArrowDown size={14} className="text-text-muted group-hover:text-accent transition-colors animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
