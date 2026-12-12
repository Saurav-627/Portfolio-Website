import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight, Terminal, Trophy, Award, MapPin } from 'lucide-react';

const Experience = () => {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const experiences = [
    {
      role: 'Fullstack Developer',
      company: 'PocketSoft Pvt Ltd',
      project: 'Prem Durbar Hotel',
      location: 'Kathmandu, Nepal',
      period: 'January 2026 - Present',
      summary: 'Developed full-stack hotel and adventure booking applications for Prem Durbar Hotel using Django, Python, JavaScript, Tailwind CSS, Alpine.js, and PostgreSQL, complete with multi-currency pricing and payment gateway integrations.',
      highlights: [
        'Developed full-stack applications using Django, Python, JavaScript, Tailwind CSS, Alpine.js, and PostgreSQL.',
        'Built a hotel and adventure booking platform with room/zipline reservations, availability, pricing, checkout, and admin workflows.',
        'Implemented NPR/USD multi-currency pricing with base, discounted, and seasonal rates.',
        'Integrated Stripe, eSewa, and Khalti payments with Stripe Checkout and webhook-based payment confirmation.',
        'Developed admin dashboards, automated invoices/email notifications, inventory validation, and responsive booking interfaces with Git-based development and deployment workflows.'
      ],
      stack: ['Django', 'Python', 'JavaScript', 'Tailwind CSS', 'Alpine.js', 'PostgreSQL', 'Stripe', 'eSewa', 'Khalti', 'Git']
    },
    {
      role: 'Frontend Developer',
      company: 'PocketSoft Pvt Ltd',
      project: 'PocketPandit AI',
      location: 'Kathmandu, Nepal',
      period: 'Oct 2024 - January 2026',
      summary: 'Led frontend development of the PocketPandit AI application from scratch using a modular, component-based React architecture, modern SCSS styling, and seamless REST API integrations.',
      highlights: [
        'Led frontend development of a full-scale application from scratch using a modular, component-based architecture.',
        'Refactored over 20 legacy React components into modules, reducing page load time.',
        'Integrated third-party libraries (e.g., Formik, Swiper) for improved UI and accessibility.',
        'Collaborated with the backend team to implement REST APIs, ensuring seamless data handling and UI updates.',
        'Implemented modern styling techniques using SCSS, ensuring full responsiveness across devices with mobile-first design principles.'
      ],
      stack: ['React.js', 'SCSS', 'JavaScript', 'Formik', 'Swiper', 'REST APIs']
    },
    {
      role: 'Full Stack Developer',
      company: 'trikonED',
      project: 'trikonED',
      location: 'Kathmandu, Nepal',
      period: 'Project-Based',
      summary: 'Built full-stack international education platform features for trikonED using Django, Python, JavaScript, HTML, Tailwind CSS, and database-backed workflows.',
      highlights: [
        'Built full-stack education platform features using Django, Python, JavaScript, HTML, Tailwind CSS, and database-backed workflows.',
        'Developed backend logic, Django views/templates, authentication flows, and CRUD modules for application features.',
        'Created responsive user interfaces and connected frontend screens with Django-powered server-side functionality.',
        'Managed Git-based development, debugging, and deployment-ready code improvements for the trikonED platform.'
      ],
      stack: ['Django', 'Python', 'JavaScript', 'HTML5', 'Tailwind CSS', 'PostgreSQL', 'Git']
    }
  ];

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 grid-overlay opacity-25 pointer-events-none" />

      <div className="relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <div className="mb-3 inline-flex items-center space-x-2 px-3.5 py-1.5 glass rounded-full border border-slate-200/80 dark:border-white/10">
            <Briefcase className="h-3.5 w-3.5 text-primary-600 dark:text-accent-blue" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary-600 dark:text-accent-blue">
              Milestones
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight tracking-tighter text-slate-900 dark:text-white">
            Professional <span className="text-gradient">Timeline</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-xl mx-auto mt-2">
            A review of my corporate software engineering placements, responsibilities, and product outcomes.
          </p>
        </div>

        {/* Timeline content layout */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-9 border-l-2 border-slate-200 dark:border-white/10 space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, amount: 0.15 }}
                className="relative"
              >
                {/* Centered Timeline Node */}
                <div
                  className={`absolute -left-[33px] sm:-left-[45px] top-5 w-4 h-4 rounded-full border-2 transition-transform duration-200 flex items-center justify-center ${
                    isExpanded
                      ? 'bg-primary-500 border-primary-500 shadow-[0_0_12px_var(--primary-glow)] scale-110'
                      : 'bg-[var(--bg-main)] border-slate-400 dark:border-slate-600'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isExpanded ? 'bg-white' : 'bg-slate-400 dark:bg-slate-600'}`} />
                </div>

                {/* Experience Card */}
                <div
                  onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                  className={`card-premium cursor-pointer !p-4 sm:!p-5 md:!p-6 ${
                    isExpanded
                      ? 'border-primary-500/40 bg-slate-50/90 dark:bg-slate-900/70'
                      : 'hover:border-slate-300 dark:hover:border-white/15 bg-white dark:bg-[#0F172A]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div>
                      <h3 className="text-lg md:text-xl font-black text-slate-900 dark:text-white leading-tight font-heading">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span className="text-primary-600 dark:text-primary-300 font-bold uppercase tracking-wider">{exp.company}</span>
                        {exp.project && (
                          <>
                            <span className="opacity-40">•</span>
                            <span className="px-2 py-0.5 rounded-md bg-primary-500/10 border border-primary-500/20 text-primary-600 dark:text-accent-blue text-[10px] font-bold">
                              Project: {exp.project}
                            </span>
                          </>
                        )}
                        <span className="opacity-40">•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400 shrink-0">
                      <Calendar className="h-3 w-3 text-primary-600 dark:text-accent-blue" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium mt-3 leading-relaxed">
                    {exp.summary}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 mt-3 font-bold">
                    <span>{isExpanded ? 'Compress Details' : 'Analyze Contribution Outcomes'}</span>
                    <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </motion.div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/5 space-y-4">
                          <div className="space-y-2.5">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-primary-600 dark:text-accent-blue flex items-center gap-2">
                              <Trophy className="h-3.5 w-3.5" />
                              Key Outcomes &amp; Achievements
                            </h4>
                            <ul className="space-y-2">
                              {exp.highlights.map((hl, idx) => (
                                <li key={idx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                                  <Award className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                                  <span className="font-medium text-xs sm:text-sm leading-relaxed">{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1.5">
                            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 flex items-center gap-2">
                              <Terminal className="h-3.5 w-3.5" />
                              Utilized Technologies
                            </h4>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {exp.stack.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200/80 dark:bg-slate-900 dark:border-white/5 text-[10px] font-bold dark:text-slate-400"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
