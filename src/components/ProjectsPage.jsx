import { useState } from 'react';
import { Briefcase } from 'lucide-react';
import { GithubIcon } from './CustomIcons';

export default function ProjectsPage({ resumeData }) {
  const { projects } = resumeData;
  const [filter, setFilter] = useState('All');

  // Filter options
  const filterOptions = ['All', 'Full Stack', 'Frontend', 'DevOps'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset right-page binding shadow */}
      <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black/15 to-transparent pointer-events-none rounded-l-lg z-25"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">Showcase</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--color-accent)]">
          <Briefcase className="w-4 h-4 text-[var(--color-highlight)]" />
          <span className="font-semibold font-outfit">Projects</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="my-auto space-y-4 py-2">
        {/* Project Filters */}
        <div className="flex flex-wrap gap-1.5">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setFilter(opt)}
              className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all duration-200 border ${
                filter === opt
                  ? 'bg-[var(--color-accent)] border-[var(--border-active)] text-white shadow-md'
                  : 'bg-[var(--bg-page-secondary)] border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        {/* Project Cards Grid / Vertical Scroll */}
        <div className="space-y-3 overflow-y-auto max-h-[250px] pr-1 custom-scrollbar">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="p-3 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-xl space-y-2.5 transition-all duration-300 hover:border-[var(--border-active)] group hover:shadow-lg relative overflow-hidden"
            >
              {/* Card ambient color dot */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-accent)]/5 rounded-full blur-xl pointer-events-none"></div>

              {/* Layout Split: Left Details, Right Thumbnail */}
              <div className="flex gap-3 items-start justify-between">
                <div className="flex-1 space-y-2">
                  
                  {/* Title, Category & Github link */}
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <h3 className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[8px] px-1.5 py-0.2 bg-[var(--bg-page)] border border-[var(--border-color)] rounded text-[var(--text-secondary)] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-[var(--bg-page)] hover:bg-[var(--bg-page-secondary)] border border-[var(--border-color)] hover:border-[var(--border-active)] text-[var(--text-secondary)] hover:text-[var(--color-highlight)] rounded-lg transition-all no-print"
                      title="View Source on GitHub"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Feature bullet list */}
                  <ul className="grid grid-cols-1 gap-1 text-[10px] text-[var(--text-secondary)]">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 leading-tight">
                        <span className="text-[var(--color-accent)] text-xs select-none leading-[10px]">&#8226;</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                </div>

                {/* Project Visual Mockup (Right side on desktop, hidden on very narrow screens) */}
                {project.image && (
                  <div className="w-24 h-16 hidden sm:block relative rounded-lg overflow-hidden border border-[var(--border-color)] flex-shrink-0 group/img shadow-sm">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-115"
                    />
                    <div className="absolute inset-0 bg-[var(--color-accent)]/10 opacity-0 group-hover/img:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <p className="text-xs text-[var(--text-secondary)] text-center py-8">
              No projects found in this category.
            </p>
          )}
        </div>
      </div>

      {/* Page number */}
      <div className="absolute bottom-2 right-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 4
      </div>
    </div>
  );
}
