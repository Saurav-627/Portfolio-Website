import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronRight, Terminal, Trophy, Award, MapPin, Layers } from 'lucide-react';

const Experience = () => {
  const [expandedProject, setExpandedProject] = useState(0);

  const role = {
    title: 'Fullstack Developer',
    company: 'PocketSoft Pvt Ltd',
    location: 'Kathmandu, Nepal',
    period: 'October 2025 - Present',
    summary:
      'Building React interfaces and Django MVT web applications across client and product initiatives, including API-connected frontends, hotel and adventure booking workflows, payment integrations, and education-platform features.',
    projects: [
      {
        name: 'PocketPandit AI',
        scope: 'Frontend Development',
        highlights: [
          "Built PocketPandit AI's frontend from scratch using a modular, component-based architecture.",
          'Developed responsive, mobile-first user interfaces using SCSS.',
          'Collaborated with backend developers to connect interfaces to REST APIs and update the UI with application data.'
        ],
        stack: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS', 'REST APIs']
      },
      {
        name: 'Prem Durbar Hotel',
        scope: 'Full-stack Development',
        highlights: [
          'Built a Django MVT booking application with PostgreSQL, JavaScript, Alpine.js, and Tailwind CSS, covering room and zipline reservations, availability, checkout, and administration.',
          'Implemented NPR/USD pricing with base, discounted, and seasonal rates.',
          'Integrated Stripe, eSewa, and Khalti payments, including Stripe Checkout and webhook-based payment confirmation.',
          'Developed admin dashboards, inventory validation, and automated invoices and email notifications.'
        ],
        stack: ['Django MVT', 'Python', 'PostgreSQL', 'JavaScript', 'Alpine.js', 'Tailwind CSS', 'Stripe', 'eSewa', 'Khalti']
      },
      {
        name: 'trikonED',
        scope: 'Project-based Full-stack Development',
        highlights: [
          'Built education-platform features using Django MVT, Python, JavaScript, HTML, and Tailwind CSS.',
          'Implemented authentication, CRUD functionality, and responsive interfaces connected to Django views and templates.'
        ],
        stack: ['Django MVT', 'Python', 'JavaScript', 'HTML', 'Tailwind CSS', 'PostgreSQL']
      }
    ]
  };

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
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-xl mx-auto mt-2">
            My professional software engineering role and production projects delivered at PocketSoft Pvt Ltd.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Role Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.15 }}
            className="card-premium !p-5 sm:!p-6 border-primary-500/35 bg-white dark:bg-[#0F172A]"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight font-heading">
                  {role.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="text-primary-600 dark:text-primary-300 font-bold uppercase tracking-wider">
                    {role.company}
                  </span>
                  <span className="opacity-40">•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {role.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-primary-500/10 border border-primary-500/25 text-[10px] font-black uppercase tracking-widest text-primary-600 dark:text-accent-blue shrink-0">
                <Calendar className="h-3.5 w-3.5" />
                <span>{role.period}</span>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium mt-3 leading-relaxed">
              {role.summary}
            </p>
          </motion.div>

          {/* Projects Timeline Under Role (No individual dates) */}
          <div className="relative pl-6 sm:pl-9 border-l-2 border-slate-200 dark:border-white/10 space-y-5 sm:space-y-6">
            {role.projects.map((proj, index) => {
              const isExpanded = expandedProject === index;
              return (
                <motion.div
                  key={proj.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-[33px] sm:-left-[45px] top-5 w-4 h-4 rounded-full border-2 transition-transform duration-200 flex items-center justify-center ${
                      isExpanded
                        ? 'bg-primary-500 border-primary-500 shadow-[0_0_12px_var(--primary-glow)] scale-110'
                        : 'bg-[var(--bg-main)] border-slate-400 dark:border-slate-600'
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${isExpanded ? 'bg-white' : 'bg-slate-400 dark:bg-slate-600'}`} />
                  </div>

                  {/* Project Card */}
                  <div
                    onClick={() => setExpandedProject(isExpanded ? -1 : index)}
                    className={`card-premium cursor-pointer !p-4 sm:!p-5 ${
                      isExpanded
                        ? 'border-primary-500/40 bg-slate-50/90 dark:bg-slate-900/70'
                        : 'hover:border-slate-300 dark:hover:border-white/15 bg-white dark:bg-[#0F172A]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="p-1.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-600 dark:text-accent-blue">
                          <Layers className="h-3.5 w-3.5" />
                        </span>
                        <h4 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-heading">
                          Project: {proj.name}
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-white/10 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                          {proj.scope}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 font-bold">
                        <span className="hidden sm:inline">{isExpanded ? 'Hide' : 'Details'}</span>
                        <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronRight className="h-4 w-4" />
                        </motion.div>
                      </div>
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
                              <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary-600 dark:text-accent-blue flex items-center gap-2">
                                <Trophy className="h-3.5 w-3.5" />
                                Key Contributions
                              </h5>
                              <ul className="space-y-2">
                                {proj.highlights.map((hl, idx) => (
                                  <li key={idx} className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300">
                                    <Award className="h-4 w-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                                    <span className="font-medium text-xs sm:text-sm leading-relaxed">{hl}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-1.5">
                              <h5 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 flex items-center gap-2">
                                <Terminal className="h-3.5 w-3.5" />
                                Technologies
                              </h5>
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {proj.stack.map((t) => (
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
      </div>
    </section>
  );
};

export default Experience;
