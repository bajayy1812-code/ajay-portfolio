import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { Layers, Code2, FolderGit2, Briefcase, Terminal as TerminalIcon } from 'lucide-react';

const TECH_ORBIT_ITEMS = [
  {
    id: 'javascript',
    name: 'JavaScript',
    short: 'JS',
    description: 'Core programming language for my development work.',
    orbit: 'inner',
    angle: 20,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10.5 14.5c0 1.4-.7 2.2-2 2.2-.8 0-1.4-.3-1.8-.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13.5 15.8c.4.6 1.1.9 1.9.9 1.1 0 1.8-.6 1.8-1.4 0-.9-.6-1.2-1.7-1.6l-.6-.2c-.9-.3-1.4-.7-1.4-1.5 0-.8.7-1.4 1.7-1.4.7 0 1.3.2 1.7.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'react',
    name: 'React.js',
    short: 'React',
    description: 'Building responsive and reusable user interfaces.',
    orbit: 'inner',
    angle: 200,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'node',
    name: 'Node.js',
    short: 'Node',
    description: 'Developing server-side applications.',
    orbit: 'outer',
    angle: 45,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9.5 15V9l5 6V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'express',
    name: 'Express.js',
    short: 'EX',
    description: 'Building RESTful APIs and backend services.',
    orbit: 'outer',
    angle: 165,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <path d="M4 8h7M4 12h5.5M4 16h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13.5 9l6 7M19.5 9l-6 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    short: 'DB',
    description: 'Database management and application data persistence.',
    orbit: 'outer',
    angle: 285,
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
        <path d="M12 3c2.8 3.2 4.5 6.4 4.5 9.8 0 3.3-2 5.9-4.5 7.2-2.5-1.3-4.5-3.9-4.5-7.2C7.5 9.4 9.2 6.2 12 3z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M12 10v11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

const TERMINAL_LINES = [
  { text: '$ npm run dev', type: 'command' },
  { text: '✓ Server running successfully', type: 'status' },
  { text: '✓ MongoDB Connected', type: 'status' },
  { text: '✓ API Status: 200 OK', type: 'status' },
];

const INFO_CARDS = [
  {
    id: 'role',
    title: 'Full Stack Developer',
    subtitle: 'MERN Stack Developer',
    icon: Layers,
    position: 'top-2 sm:-left-10 md:-left-14 lg:-left-4',
    delay: 0.15,
    depth: 18,
  },
  {
    id: 'dsa',
    title: '100+',
    subtitle: 'DSA Problems Solved',
    icon: Code2,
    position: 'top-6 sm:-right-10 md:-right-14 lg:-right-4',
    delay: 0.25,
    depth: 22,
  },
  {
    id: 'projects',
    title: '2+',
    subtitle: 'Projects Built',
    icon: FolderGit2,
    position: 'bottom-28 sm:-left-10 md:-left-14 lg:-left-6',
    delay: 0.35,
    depth: 16,
  },
  {
    id: 'internship',
    title: '1',
    subtitle: 'MERN Internship Completed',
    icon: Briefcase,
    position: 'bottom-24 sm:-right-10 md:-right-14 lg:-right-6',
    delay: 0.45,
    depth: 20,
  },
];

function FloatingTerminal({ parallaxX, parallaxY }) {
  const [typedCmd, setTypedCmd] = useState('');
  const [visibleLines, setVisibleLines] = useState(0);
  const fullCmd = TERMINAL_LINES[0].text;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedCmd(fullCmd);
      setVisibleLines(TERMINAL_LINES.length - 1);
      return;
    }

    let charIdx = 0;
    let lineTimers = [];

    const typeInterval = setInterval(() => {
      charIdx += 1;
      setTypedCmd(fullCmd.slice(0, charIdx));
      if (charIdx >= fullCmd.length) {
        clearInterval(typeInterval);
        TERMINAL_LINES.slice(1).forEach((_, idx) => {
          const t = setTimeout(() => {
            setVisibleLines(idx + 1);
          }, 350 * (idx + 1));
          lineTimers.push(t);
        });
      }
    }, 55);

    return () => {
      clearInterval(typeInterval);
      lineTimers.forEach(clearTimeout);
    };
  }, [fullCmd]);

  return (
    <motion.div
      style={{ x: parallaxX, y: parallaxY }}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="w-full max-w-[285px] sm:max-w-[310px] bg-dark-card text-cream rounded-2xl border border-dark-border shadow-xl overflow-hidden select-none"
      aria-label="Developer workflow illustration terminal"
    >
      {/* Terminal header */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#161616] border-b border-dark-border">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="w-2 h-2 rounded-full bg-warm-gray/30" />
          <span className="w-2 h-2 rounded-full bg-warm-gray/20" />
        </div>
        <div className="flex items-center gap-1 text-[11.5px] font-mono text-text-muted">
          <TerminalIcon size={11} className="text-accent" />
          <span>dev-server</span>
        </div>
      </div>

      {/* Terminal body */}
      <div className="px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed space-y-1 min-h-[92px]">
        <div className="text-cream flex items-center">
          <span className="text-accent mr-1.5 font-bold">&gt;</span>
          <span>{typedCmd.replace('$ ', '')}</span>
          {visibleLines < TERMINAL_LINES.length - 1 && (
            <span className="inline-block w-1.5 h-3.5 bg-accent ml-1 animate-blink" />
          )}
        </div>
        {TERMINAL_LINES.slice(1, visibleLines + 1).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className="text-cream/80 flex items-center gap-1.5"
          >
            <span className="text-accent font-bold">✓</span>
            <span>{line.text.replace('✓ ', '')}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function HeroUniverse3D() {
  const containerRef = useRef(null);
  const [activeTech, setActiveTech] = useState(null);
  const [isOrbitPaused, setIsOrbitPaused] = useState(false);

  // Motion values for smooth zero-rerender mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.6 });

  // Depth layers
  const bgX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const bgY = useTransform(smoothY, [-1, 1], [-14, 14]);

  const orbitX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const orbitY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const orbitRotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const orbitRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);

  const coreX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const coreY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const coreRotateX = useTransform(smoothY, [-1, 1], [12, -12]);
  const coreRotateY = useTransform(smoothX, [-1, 1], [-12, 12]);

  const cardX = useTransform(smoothX, [-1, 1], [10, -10]);
  const cardY = useTransform(smoothY, [-1, 1], [8, -8]);

  const terminalX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const terminalY = useTransform(smoothY, [-1, 1], [6, -6]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(Math.max(-1, Math.min(1, nx)));
    mouseY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleTechEnter = (tech) => {
    setActiveTech(tech);
    setIsOrbitPaused(true);
  };

  const handleTechLeave = () => {
    setActiveTech(null);
    setIsOrbitPaused(false);
  };

  const handleTechClick = (tech) => {
    if (activeTech?.id === tech.id) {
      setActiveTech(null);
      setIsOrbitPaused(false);
    } else {
      setActiveTech(tech);
      setIsOrbitPaused(true);
    }
  };

  const innerItems = TECH_ORBIT_ITEMS.filter((t) => t.orbit === 'inner');
  const outerItems = TECH_ORBIT_ITEMS.filter((t) => t.orbit === 'outer');

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[520px] mx-auto flex flex-col items-center justify-center py-4 sm:py-6 select-none"
    >
      {/* Background decorative elements (independent parallax layer) */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-4 rounded-full bg-gradient-to-br from-accent/10 via-cream-dark/40 to-transparent blur-2xl pointer-events-none"
      />
      <motion.div
        style={{ x: cardX, y: bgY }}
        className="absolute top-10 right-12 w-3 h-3 rounded-full bg-accent/25 pointer-events-none hidden sm:block"
      />
      <motion.div
        style={{ x: bgX, y: cardY }}
        className="absolute bottom-32 left-10 w-2.5 h-2.5 rounded-full border border-accent/40 pointer-events-none hidden sm:block"
      />

      {/* Interactive Tooltip HUD (always cleanly inside container, no clipping) */}
      <div className="h-14 mb-1 flex items-center justify-center w-full px-2 z-30">
        <AnimatePresence mode="wait">
          {activeTech ? (
            <motion.div
              key={activeTech.id}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              role="status"
              aria-live="polite"
              className="bg-white/95 border border-accent/30 shadow-md rounded-xl px-4 py-2 flex items-center gap-3 max-w-sm"
            >
              <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                {activeTech.icon}
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-text-primary">{activeTech.name}</div>
                <div className="text-xs text-text-secondary leading-snug">
                  {activeTech.description}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[12.5px] font-medium text-text-muted tracking-wide flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
              <span>Hover or tap an orbiting technology</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main 3D Orbital Stage */}
      <div className="relative w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] lg:w-[400px] lg:h-[400px] flex items-center justify-center universe-perspective">
        {/* Desktop/Tablet Floating Info Cards */}
        {INFO_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              style={{ x: cardX, y: cardY }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: card.delay }}
              className={`hidden sm:flex items-center gap-2.5 absolute z-20 bg-white/95 rounded-2xl border border-warm-gray/70 shadow-md px-3.5 py-2.5 backdrop-blur-sm ${card.position}`}
            >
              <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                <Icon size={14} />
              </div>
              <div className="leading-tight">
                <div className="text-[13.5px] font-bold text-text-primary">{card.title}</div>
                <div className="text-[11.5px] text-text-secondary">{card.subtitle}</div>
              </div>
            </motion.div>
          );
        })}

        {/* 3D Orbital System */}
        <motion.div
          style={{
            x: orbitX,
            y: orbitY,
            rotateX: orbitRotateX,
            rotateY: orbitRotateY,
          }}
          className={`relative w-full h-full flex items-center justify-center universe-preserve-3d ${
            isOrbitPaused ? 'orbit-paused' : ''
          }`}
        >
          {/* Outer Orbit Ring */}
          <div className="absolute w-[236px] h-[236px] sm:w-[320px] sm:h-[320px] lg:w-[356px] lg:h-[356px] rounded-full border border-warm-gray/70 shadow-[inset_0_0_24px_rgba(196,98,45,0.04)] pointer-events-none" />

          {/* Subtle tilted 3D decorative ring */}
          <div
            className="absolute w-[254px] h-[254px] sm:w-[344px] sm:h-[344px] lg:w-[380px] lg:h-[380px] rounded-full border border-dashed border-accent/20 pointer-events-none"
            style={{ transform: 'rotateX(62deg) rotateY(-14deg)' }}
          />

          {/* Inner Orbit Ring */}
          <div className="absolute w-[158px] h-[158px] sm:w-[216px] sm:h-[216px] lg:w-[240px] lg:h-[240px] rounded-full border border-accent/25 pointer-events-none" />

          {/* Outer Orbiting Icons (Node.js, Express.js, MongoDB) */}
          <div className="absolute w-[236px] h-[236px] sm:w-[320px] sm:h-[320px] lg:w-[356px] lg:h-[356px] animate-orbit-outer pointer-events-none">
            {outerItems.map((tech) => (
              <div
                key={tech.id}
                className="absolute inset-0 pointer-events-none"
                style={{ transform: `rotate(${tech.angle}deg)` }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-auto">
                  <div style={{ transform: `rotate(-${tech.angle}deg)` }}>
                    <div className="animate-orbit-outer-counter">
                      <button
                        type="button"
                        onMouseEnter={() => handleTechEnter(tech)}
                        onMouseLeave={handleTechLeave}
                        onFocus={() => handleTechEnter(tech)}
                        onBlur={handleTechLeave}
                        onClick={() => handleTechClick(tech)}
                        aria-label={`${tech.name}: ${tech.description}`}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border shadow-md transition-all duration-200 cursor-pointer ${
                          activeTech?.id === tech.id
                            ? 'bg-accent text-white border-accent scale-110 shadow-lg'
                            : 'bg-white text-text-primary border-warm-gray/80 hover:border-accent hover:text-accent hover:scale-110'
                        }`}
                      >
                        {tech.icon}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Inner Orbiting Icons (JavaScript, React.js) */}
          <div className="absolute w-[158px] h-[158px] sm:w-[216px] sm:h-[216px] lg:w-[240px] lg:h-[240px] animate-orbit-inner pointer-events-none">
            {innerItems.map((tech) => (
              <div
                key={tech.id}
                className="absolute inset-0 pointer-events-none"
                style={{ transform: `rotate(${tech.angle}deg)` }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-auto">
                  <div style={{ transform: `rotate(-${tech.angle}deg)` }}>
                    <div className="animate-orbit-inner-counter">
                      <button
                        type="button"
                        onMouseEnter={() => handleTechEnter(tech)}
                        onMouseLeave={handleTechLeave}
                        onFocus={() => handleTechEnter(tech)}
                        onBlur={handleTechLeave}
                        onClick={() => handleTechClick(tech)}
                        aria-label={`${tech.name}: ${tech.description}`}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border shadow-md transition-all duration-200 cursor-pointer ${
                          activeTech?.id === tech.id
                            ? 'bg-accent text-white border-accent scale-110 shadow-lg'
                            : 'bg-cream text-text-primary border-warm-gray/80 hover:border-accent hover:text-accent hover:scale-110'
                        }`}
                      >
                        {tech.icon}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Central 3D "AJ" Element */}
          <motion.div
            style={{
              x: coreX,
              y: coreY,
              rotateX: coreRotateX,
              rotateY: coreRotateY,
            }}
            className="relative z-10 universe-preserve-3d"
          >
            <div className="animate-sphere-float relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full flex items-center justify-center">
              {/* Ambient burnt-orange backlight */}
              <div className="absolute -inset-2 rounded-full bg-accent/15 blur-md pointer-events-none" />

              {/* Rotating burnt-orange highlight arc */}
              <div
                className="absolute -inset-1.5 rounded-full border-2 border-transparent border-t-accent/70 border-r-accent/30 animate-spin-slow pointer-events-none"
                style={{ animationDuration: '14s' }}
              />

              {/* 3D Soft Beige Sphere */}
              <div
                className="relative w-full h-full rounded-full border border-warm-gray/80 flex items-center justify-center overflow-hidden"
                style={{
                  background:
                    'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F5F0E8 36%, #E6DFD3 74%, #CEC7BA 100%)',
                  boxShadow:
                    '0 18px 36px -10px rgba(26, 26, 26, 0.22), 0 8px 20px -6px rgba(196, 98, 45, 0.22), inset -6px -8px 16px rgba(156, 149, 144, 0.35), inset 4px 5px 12px rgba(255, 255, 255, 0.9)',
                }}
              >
                {/* Specular highlight */}
                <div
                  className="absolute top-2.5 left-4 w-7 h-4 rounded-full bg-white/75 blur-[1px] pointer-events-none"
                  style={{ transform: 'rotate(-28deg)' }}
                />

                {/* Burnt-orange inner ring accent */}
                <div className="absolute inset-2 rounded-full border border-accent/20 pointer-events-none" />

                {/* AJAY Name */}
                <span
                  className="relative font-display font-black text-xl sm:text-2xl lg:text-[28px] tracking-tight text-text-primary"
                  style={{ textShadow: '0 1px 0 rgba(255,255,255,0.85)' }}
                >
                  AJA<span className="text-accent">Y</span>
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile-only compact 2x2 Info Cards (prevents overlap on small screens) */}
      <div className="grid grid-cols-2 gap-2.5 w-full mt-3 sm:hidden">
        {INFO_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="flex items-center gap-2 bg-white/95 rounded-xl border border-warm-gray/70 shadow-sm px-3 py-2"
            >
              <div className="w-6 h-6 rounded-md bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                <Icon size={12} />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-[12.5px] font-bold text-text-primary truncate">{card.title}</div>
                <div className="text-[11px] text-text-secondary truncate">{card.subtitle}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Terminal Window */}
      <div className="mt-4 sm:-mt-6 z-20 flex justify-center w-full">
        <FloatingTerminal parallaxX={terminalX} parallaxY={terminalY} />
      </div>
    </div>
  );
}
