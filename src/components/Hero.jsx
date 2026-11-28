import { useEffect, useState, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, ArrowRight, MapPin } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';

function useTyping(words, speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef(null);

  useEffect(() => {
    const current = words[wordIndex];
    if (!deleting && charIndex <= current.length) {
      timeout.current = setTimeout(() => setCharIndex((c) => c + 1), speed);
    } else if (!deleting && charIndex > current.length) {
      timeout.current = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIndex > 0) {
      timeout.current = setTimeout(() => setCharIndex((c) => c - 1), speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }
    setDisplayed(current.slice(0, charIndex));
    return () => clearTimeout(timeout.current);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return displayed;
}

function FloatingCard({ className, children }) {
  return (
    <div
      className={`absolute bg-white/90 backdrop-blur-sm rounded-2xl border border-warm-gray/50 shadow-lg p-4 animate-float ${className}`}
    >
      {children}
    </div>
  );
}

export default function Hero() {
  const typedText = useTyping(personalInfo.typingRoles);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToWork = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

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

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT */}
          <div
            className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cream-dark rounded-full border border-warm-gray/50 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-slow" />
              <span className="text-xs font-semibold text-text-secondary tracking-widest uppercase">
                Hello, I'm Ajay B.
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-text-primary leading-[1.1] mb-6">
              Building thoughtful
              <br />
              <span className="text-accent">digital experiences</span>
              <br />
              with clean code.
            </h1>

            {/* Typing */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-accent" />
              <span className="text-base md:text-lg font-medium text-text-secondary">
                <span className="text-text-primary typing-cursor">{typedText}</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-text-secondary leading-relaxed max-w-lg mb-8">
              {personalInfo.heroDescription}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              <button onClick={scrollToWork} className="btn-primary">
                Explore My Work <ArrowRight size={16} />
              </button>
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Github size={16} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="w-10 h-10 rounded-full border border-warm-gray/50 flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-200"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className={`relative flex justify-center transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Portrait container */}
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Background shape */}
              <div className="absolute inset-0 bg-accent/10 rounded-[40%_60%_60%_40%/40%_40%_60%_60%] animate-spin-slow" />

              {/* Profile image placeholder */}
              <div className="absolute inset-4 bg-cream-dark rounded-[38%_62%_58%_42%/42%_38%_62%_58%] overflow-hidden border-2 border-cream">
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-cream-dark to-warm-gray">
                  {/* Silhouette placeholder */}
                  <div className="w-20 h-20 rounded-full bg-warm-gray/80 mb-2" />
                  <div className="w-28 h-16 rounded-t-full bg-warm-gray/60" />
                  {/* Add your photo: replace this div with <img src="/your-photo.jpg" ... /> */}
                </div>
              </div>

              {/* Floating card – stack */}
              <FloatingCard className="-top-4 -left-8 md:-left-14 min-w-[140px]" style={{ animationDelay: '0s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                    <span className="text-accent text-xs font-bold">JS</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-text-primary">Full Stack</div>
                    <div className="text-[10px] text-text-muted">MERN Developer</div>
                  </div>
                </div>
              </FloatingCard>

              {/* Floating card – location */}
              <FloatingCard className="-bottom-4 -right-8 md:-right-10" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-accent" />
                  <div>
                    <div className="text-xs font-bold text-text-primary">Coimbatore</div>
                    <div className="text-[10px] text-text-muted">Tamil Nadu, India</div>
                  </div>
                </div>
              </FloatingCard>

              {/* Floating card – DSA */}
              <FloatingCard className="bottom-12 -left-10 md:-left-16" style={{ animationDelay: '3.5s' }}>
                <div className="text-center">
                  <div className="text-lg font-bold text-text-primary">100+</div>
                  <div className="text-[10px] text-text-muted">DSA Problems</div>
                </div>
              </FloatingCard>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`flex flex-col items-center gap-2 mt-16 transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
        >
          <span className="text-xs text-text-muted tracking-widest uppercase">Scroll</span>
          <button
            onClick={scrollToAbout}
            className="w-8 h-12 rounded-full border border-warm-gray flex items-center justify-center hover:border-accent transition-colors duration-200 group"
          >
            <ArrowDown size={14} className="text-text-muted group-hover:text-accent transition-colors animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}

