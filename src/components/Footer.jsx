import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

const navLinks = ['Home', 'About', 'Projects', 'Expertise', 'Education', 'Contact'];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark text-white relative overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[25vw] font-display font-black text-white/[0.025] leading-none tracking-tighter">
          AJAY
        </span>
      </div>

      {/* Top decoration */}
      <div className="relative border-t border-dark-border" />

      {/* CTA Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-14 sm:pt-20 pb-10 sm:pb-12">
        <div className="text-center mb-12 sm:mb-16">
          <div className="section-label text-accent/60 mb-6">Let's work together</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8 max-w-3xl mx-auto">
            Have a project or opportunity in mind?{' '}
            <span className="text-accent">Let's get to work.</span>
          </h2>
          <button
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-full hover:bg-accent-light transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Let's Talk
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-dark-border mb-12" />

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-xl mb-2">
              AJAY B<span className="text-accent">.</span>
            </div>
            <div className="text-white/40 text-sm mb-1">Full Stack Developer</div>
            <div className="text-white/30 text-sm">{personalInfo.locationShort}</div>
          </div>

          {/* Nav */}
          <div>
            <div className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-4">Navigation</div>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-sm text-white/50 hover:text-white text-left transition-colors duration-200"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="text-white/30 text-xs font-semibold tracking-widest uppercase mb-4">Contact</div>
            <div className="space-y-2">
              <a href={`mailto:${personalInfo.email}`} className="block text-sm text-white/50 hover:text-white transition-colors break-all">
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone}`} className="block text-sm text-white/50 hover:text-white transition-colors">
                {personalInfo.phone}
              </a>
            </div>
            <div className="flex gap-3 mt-5">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/40 transition-all duration-200"
              >
                <Github size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/40 transition-all duration-200"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/40 transition-all duration-200"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-dark-border mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Ajay B. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full border border-dark-border flex items-center justify-center hover:border-accent hover:text-accent text-white/30 transition-all duration-200 hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

