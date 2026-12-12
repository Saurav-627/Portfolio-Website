import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Search, Filter, Code2 } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectCard from '../components/features/ProjectCard';
import ProjectDetailModal from '../components/features/ProjectDetailModal';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleProjects, setVisibleProjects] = useState(9);
  const [activeCaseStudyProject, setActiveCaseStudyProject] = useState(null);

  const categories = useMemo(() => {
    const cats = ['all', 'featured'];
    const preferred = ['React.js', 'Django', 'Node.js', 'MongoDB', 'Tailwind CSS', 'HTMX', 'TypeScript'];
    projects.forEach(p => {
      p.techStack.forEach(tech => {
        if (preferred.includes(tech) && !cats.includes(tech)) {
          cats.push(tech);
        }
      });
    });
    return cats;
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter(project => {
      const matchesCategory = selectedCategory === 'all'
        ? true
        : selectedCategory === 'featured'
          ? project.featured
          : project.techStack.includes(selectedCategory);

      const matchesSearch = !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some(t => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const displayedProjects = filteredProjects.slice(0, visibleProjects);

  const loadMore = () => {
    setVisibleProjects(prev => prev + 6);
  };

  return (
    <div className="pt-28 pb-16 min-h-screen relative overflow-hidden bg-[var(--bg-main)]">
      {/* Lightweight Radial Aurora Backdrop */}
      <div className="aurora-container">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
      </div>
      <div className="grid-overlay opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 md:mb-12"
        >
          <div className="mb-4 inline-flex items-center space-x-2.5 px-4 py-1.5 glass rounded-full border border-slate-200/80 dark:border-white/10">
            <LayoutGrid className="h-3.5 w-3.5 text-primary-500" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.22em] text-primary-600 dark:text-primary-400">
              Architectural Archives
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 tracking-tighter leading-tight text-slate-900 dark:text-white">
            Production <span className="text-gradient">Deployments</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-medium max-w-2xl mx-auto leading-relaxed">
            A comprehensive catalog of enterprise applications, open-source architectures, and professional client solutions.
          </p>
        </motion.div>

        {/* Search and Filters Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-8 p-4 sm:p-5 glass rounded-2xl shadow-lg border border-slate-200/80 dark:border-white/10"
        >
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              placeholder="Query stack, feature or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 focus:border-primary-500/50 rounded-xl outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 font-semibold transition-colors text-xs sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2">
            <div className="hidden sm:flex items-center gap-1 text-xs text-slate-500 font-black uppercase tracking-widest mr-1">
              <Filter className="h-3 w-3" />
              <span>Filter:</span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProjects(9);
                }}
                className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors border cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-primary-500 border-primary-500 text-white shadow-md shadow-primary-500/20'
                    : 'bg-transparent border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-white hover:border-primary-500/30'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 mb-10">
          {displayedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpenCaseStudy={(proj) => setActiveCaseStudyProject(proj)}
            />
          ))}
        </div>

        {/* Empty State */}
        {displayedProjects.length === 0 && (
          <div className="text-center py-16 glass rounded-2xl border border-dashed border-primary-500/20">
            <Code2 className="h-10 w-10 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-black mb-2 text-slate-900 dark:text-white">No matches found</h3>
            <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto mb-6 font-medium">
              We couldn&apos;t locate any records matching your search queries. Try resetting filters.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="btn-outline !px-5 !py-2 text-xs cursor-pointer mx-auto"
            >
              Reset Search Parameters
            </button>
          </div>
        )}

        {/* Load More Button */}
        {visibleProjects < filteredProjects.length && (
          <div className="text-center mt-8">
            <button
              onClick={loadMore}
              className="btn-outline !px-6 !py-2.5 text-xs font-black uppercase tracking-[0.2em] mx-auto cursor-pointer"
            >
              Access More Archives
            </button>
          </div>
        )}
      </div>

      {/* Case Study Details Modal Overlay */}
      <ProjectDetailModal
        project={activeCaseStudyProject}
        isOpen={activeCaseStudyProject !== null}
        onClose={() => setActiveCaseStudyProject(null)}
      />
    </div>
  );
};

export default Projects;
