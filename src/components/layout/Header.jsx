import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Moon, Sun, Terminal, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { useScrollTo } from '../../hooks/useScrollTo';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isClickScrolling = useRef(false);
  const clickScrollTimeout = useRef(null);

  const getInitialSection = () => {
    if (typeof window === 'undefined') return 'home';
    const sectionIds = ['contact', 'projects', 'experience', 'skills', 'about', 'home'];
    const scrollPosition = window.scrollY + 160;
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el && scrollPosition >= el.offsetTop) {
        return id;
      }
    }
    return 'home';
  };

  const [activeSection, setActiveSection] = useState(getInitialSection);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollToSection } = useScrollTo();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 20);

        if (!isClickScrolling.current && location.pathname === '/') {
          if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120) {
            setActiveSection('contact');
          } else {
            const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];
            const scrollPosition = window.scrollY + 160;

            for (let i = sectionIds.length - 1; i >= 0; i--) {
              const el = document.getElementById(sectionIds[i]);
              if (el && scrollPosition >= el.offsetTop) {
                setActiveSection(sectionIds[i]);
                break;
              }
            }
          }
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (clickScrollTimeout.current) {
        clearTimeout(clickScrollTimeout.current);
      }
    };
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navigation = [
    { name: 'Home', href: '/', section: 'home' },
    { name: 'About', href: '/', section: 'about' },
    { name: 'Skills', href: '/', section: 'skills' },
    { name: 'Experience', href: '/', section: 'experience' },
    { name: 'Projects', href: '/projects', section: null },
    { name: 'Contact', href: '/', section: 'contact' }
  ];

  const handleNavClick = (item, e) => {
    if (item.section) {
      e.preventDefault();
      isClickScrolling.current = true;
      setActiveSection(item.section);

      if (clickScrollTimeout.current) {
        clearTimeout(clickScrollTimeout.current);
      }
      clickScrollTimeout.current = setTimeout(() => {
        isClickScrolling.current = false;
      }, 900);

      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          scrollToSection(item.section);
        }, 120);
      } else {
        scrollToSection(item.section);
      }
    }
    setIsMenuOpen(false);
  };

  const handleHireClick = (e) => {
    handleNavClick({ name: 'Contact', href: '/', section: 'contact' }, e);
  };

  const isItemActive = (item) => {
    if (location.pathname === '/projects') {
      return item.name === 'Projects';
    }
    if (location.pathname === '/') {
      if (activeSection === 'projects' && item.name === 'Projects') return true;
      return item.section === activeSection;
    }
    return location.pathname === item.href;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-[padding] duration-300 ${
        isScrolled ? 'py-2.5 sm:py-3.5' : 'py-3.5 sm:py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex justify-between items-center rounded-full transition-[padding,background-color,box-shadow,border-color] duration-300 ${
            isScrolled
              ? 'glass px-3.5 sm:px-5 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.14)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)] border-slate-200/90 dark:border-white/10'
              : 'glass px-3.5 sm:px-5 py-2.5 bg-white/60 dark:bg-slate-950/45 border-slate-200/70 dark:border-white/10 shadow-sm'
          }`}
        >
          {/* Left: Brand Monogram */}
          <Link to="/" className="group flex items-center space-x-2.5 sm:space-x-3 shrink-0">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary-500 via-accent-blue to-purple-500 rounded-xl blur-[3px] opacity-40 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="relative p-2 bg-white dark:bg-[#0B1120] rounded-xl border border-slate-200/80 dark:border-white/10 flex items-center justify-center">
                <Terminal className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-primary-600 dark:text-accent-blue" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-black tracking-tight leading-none text-slate-900 dark:text-white font-heading">
                SAURAV<span className="text-primary-500">.</span>
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                  Available
                </span>
              </div>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-1 px-1.5 py-1 rounded-full bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.06]">
            {navigation.map((item) => {
              const isActive = isItemActive(item);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`relative px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDesktopNav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-indigo-500 shadow-md shadow-primary-500/25"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Tablet (md) Compact Navigation */}
          <div className="hidden md:flex lg:hidden items-center space-x-0.5 px-1 py-1 rounded-full bg-slate-100/80 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/[0.06]">
            {navigation.map((item) => {
              const isActive = isItemActive(item);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={(e) => handleNavClick(item, e)}
                  className={`relative px-2.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabletNav"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-600 to-indigo-500 shadow-md shadow-primary-500/25"
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Actions & Theme Toggle */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-white/[0.05] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-primary-500/40 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
              whileTap={{ scale: 0.92 }}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4 text-slate-700" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" />
              )}
            </motion.button>

            <button
              onClick={handleHireClick}
              className="btn-primary !px-4 !py-2 !text-[11px] uppercase tracking-wider font-black cursor-pointer group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile UI Buttons */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-primary-300 border border-slate-200/80 dark:border-white/10 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-400" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-300 border border-primary-500/25 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/75 backdrop-blur-sm z-[90] md:hidden"
                onClick={() => setIsMenuOpen(false)}
              />

              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-20 left-4 right-4 p-4 sm:p-5 glass rounded-3xl md:hidden shadow-2xl z-[95] border-slate-200 dark:border-white/10 max-h-[calc(100vh-6rem)] overflow-y-auto"
              >
                <div className="flex flex-col space-y-1">
                  {navigation.map((item) => {
                    const isActive = isItemActive(item);
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={(e) => handleNavClick(item, e)}
                        className={`w-full px-4 py-3 rounded-xl text-sm font-black uppercase tracking-wider transition-colors flex items-center justify-between group ${
                          isActive
                            ? 'text-white bg-gradient-to-r from-primary-600 to-indigo-500 shadow-lg shadow-primary-500/25'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                        }`}
                      >
                        <span>{item.name}</span>
                        <div
                          className={`w-6 h-[2px] transition-transform origin-right ${
                            isActive ? 'bg-white scale-x-100' : 'bg-primary-500 scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10">
                  <button
                    onClick={handleHireClick}
                    className="btn-primary w-full !py-3 text-xs font-black uppercase tracking-widest cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;
