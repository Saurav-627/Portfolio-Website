import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Sparkles, MapPin, Layers, CheckCircle2, Terminal } from 'lucide-react';
import { useScrollTo } from '../../hooks/useScrollTo';
import profile from '/src/images/portfolio.jpeg';

const Hero = () => {
  const { scrollToSection } = useScrollTo();
  const heroRef = useRef(null);

  // Throttled pointer spotlight update (zero React re-renders)
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let rafId = null;
    const handleMouseMove = (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        rafId = null;
      });
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Saurav-627', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/sauravluitel/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:sauravluitel.work@gmail.com', label: 'Email' }
  ];

  const stackPills = ['React.js', 'Django', 'Tailwind CSS', 'PostgreSQL', 'Node.js'];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-[92svh] lg:min-h-[88svh] flex items-center justify-center overflow-hidden bg-transparent pt-24 pb-10 sm:pt-28 sm:pb-12 lg:py-16"
    >
      {/* Pointer Spotlight */}
      <div className="spotlight-overlay" />

      {/* Lightweight Radial Aurora Backdrop */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>

      {/* Grid Pattern overlay */}
      <div className="grid-overlay opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center space-x-2.5 px-4 py-1.5 glass rounded-full border border-slate-200/90 dark:border-white/10 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 dark:text-slate-200">
                Open for Senior Placements &amp; Contracts
              </span>
              <Sparkles className="h-3.5 w-3.5 text-primary-500 dark:text-accent-blue" />
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="font-black mb-5 leading-[1.06] tracking-tighter text-slate-900 dark:text-white font-heading"
                style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.85rem)' }}
              >
                Building software that{' '}
                <span className="text-gradient block sm:inline">people actually love</span>{' '}
                using.
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-600 dark:text-slate-400 text-sm sm:text-base md:text-lg font-medium max-w-2xl leading-relaxed mb-7"
            >
              Hi, I&apos;m{' '}
              <span className="text-slate-900 dark:text-white font-bold underline decoration-primary-500 decoration-2 underline-offset-4">
                Saurav Luitel
              </span>
              , a Full Stack Developer crafting high-performance web platforms, clean component architectures, and seamless user experiences.
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start items-center mb-7 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollToSection('projects')}
                className="btn-primary !px-6 !py-3 w-full sm:w-auto cursor-pointer group"
              >
                <span>Analyze My Work</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="btn-outline !px-6 !py-3 w-full sm:w-auto cursor-pointer"
              >
                Get in Touch
              </button>
            </motion.div>

            {/* Social Links & Quick Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <div className="flex gap-2.5">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 rounded-xl text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-white hover:border-primary-500/40 hover:-translate-y-0.5 shadow-sm transition-all duration-200"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>

              <div className="hidden sm:block h-7 w-[1px] bg-slate-300 dark:bg-white/10" />

              <div className="flex items-center gap-4 text-xs font-bold text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  15+ Shipped
                </span>
                <span className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-primary-500" />
                  98+ Lighthouse
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Developer Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none w-full"
          >
            {/* Floating Accent Badge Top-Right (GPU-only CSS float) */}
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl glass border border-slate-200/90 dark:border-white/10 shadow-lg absolute -top-4 -right-2 z-20 animate-float-slow">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-700 dark:text-slate-200">
                Production Ready
              </span>
            </div>

            {/* Main Showcase Card */}
            <div className="relative rounded-3xl p-5 sm:p-6 glass border border-slate-200/90 dark:border-white/10 shadow-2xl overflow-hidden">
              {/* Subtle top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-blue to-purple-500" />

              {/* Profile Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary-500 via-accent-blue to-purple-500 opacity-60 blur-[3px]" />
                  <img
                    src={profile}
                    alt="Saurav Luitel"
                    className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-white dark:border-slate-900 shadow-md"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white font-heading truncate">
                    Saurav Luitel
                  </h2>
                  <p className="text-xs font-bold text-primary-600 dark:text-accent-blue uppercase tracking-wider mt-0.5">
                    Full Stack Engineer
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1">
                    <MapPin className="h-3 w-3 text-primary-500 shrink-0" />
                    <span>Kathmandu, Nepal</span>
                  </div>
                </div>
              </div>

              {/* Mini Terminal / Code Card */}
              <div className="rounded-2xl bg-slate-950 text-slate-200 p-4 border border-white/10 font-mono text-[11px] sm:text-xs space-y-2 shadow-inner">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Terminal className="h-3 w-3 text-accent-blue" />
                    saurav.config.ts
                  </span>
                </div>

                <div className="space-y-1 leading-relaxed">
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-sky-300">engineer</span>{' '}
                    <span className="text-slate-400">=</span>{' '}
                    <span className="text-amber-300">{'{'}</span>
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">focus:</span>{' '}
                    <span className="text-emerald-400">&quot;Scalable Full-Stack Apps&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">frontend:</span>{' '}
                    <span className="text-emerald-400">&quot;React, Tailwind, SCSS&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">backend:</span>{' '}
                    <span className="text-emerald-400">&quot;Django, Node, PostgreSQL&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">status:</span>{' '}
                    <span className="text-sky-400">&quot;200 OK • Ready to Ship&quot;</span>
                  </p>
                  <p>
                    <span className="text-amber-300">{'}'}</span>;
                  </p>
                </div>
              </div>

              {/* Stack Chips */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {stackPills.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10 text-[10px] font-black uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Downward scrolling indicator */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 opacity-50 pointer-events-none">
        <div className="w-[1px] h-9 bg-gradient-to-b from-primary-500 to-transparent relative">
          <div className="absolute top-0 left-[-2px] w-[5px] h-[5px] bg-[#38BDF8] rounded-full animate-float-medium" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
