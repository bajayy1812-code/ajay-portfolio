import { useEffect, useState, useRef } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import HeroUniverse3D from './HeroUniverse3D';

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 w-full py-10 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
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
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-text-primary leading-[1.1] mb-6">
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
            <HeroUniverse3D />
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className={`flex flex-col items-center gap-2 mt-10 lg:mt-16 transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}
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

