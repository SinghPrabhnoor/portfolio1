import { useState, useEffect } from 'react';
import { Terminal, Code2, Database, CloudLightning, Cpu, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SkillsPage({ resumeData }) {
  const { skills } = resumeData;
  const [activeTab, setActiveTab] = useState('languages');
  const [animate, setAnimate] = useState(false);
  const [selectedSkillName, setSelectedSkillName] = useState(null);

  // Trigger animations on tab switch
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleTabClick = (catId) => {
    setActiveTab(catId);
    setAnimate(false);
    setSelectedSkillName(null);
  };

  const categories = [
    { id: 'languages', label: 'Languages', icon: Code2, data: skills.languages },
    { id: 'frontend', label: 'Frontend', icon: Cpu, data: skills.frontend },
    { id: 'backend', label: 'Backend/DB', icon: Database, data: [...skills.backend, ...skills.database] },
    { id: 'devopsCloud', label: 'DevOps & Tools', icon: CloudLightning, data: [...skills.devopsCloud, ...skills.tools] }
  ];

  const activeCategory = categories.find(cat => cat.id === activeTab);

  const handleSkillClick = (name) => {
    setSelectedSkillName(prev => prev === name ? null : name);
  };

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset left-page binding shadow */}
      <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-black/15 to-transparent pointer-events-none rounded-r-lg z-25"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)] font-inter">Technical Skills</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--color-accent)]">
          <Terminal className="w-4 h-4 text-[var(--color-highlight)]" />
          <span className="font-semibold font-outfit">Inventory</span>
        </div>
      </div>

      {/* Skills Tab and List Content */}
      <div className="my-auto space-y-4 py-2">
        {/* Category Selection Tabs */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-[var(--bg-page-secondary)] rounded-lg border border-[var(--border-color)]">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                onClick={() => handleTabClick(category.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-md transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--color-accent)] text-white shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 ${isActive ? 'text-white' : 'text-[var(--color-accent)]'}`} />
                <span className="text-[9px] font-bold tracking-wider font-outfit uppercase truncate max-w-full text-center">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skill Progress Bar Items */}
        <div className="space-y-2 min-h-[220px] max-h-[250px] overflow-y-auto pr-1 custom-scrollbar">
          {activeCategory.data.map((skill, idx) => {
            const isExpanded = selectedSkillName === skill.name;
            return (
              <div 
                key={idx} 
                onClick={() => handleSkillClick(skill.name)}
                className={`space-y-1 p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  isExpanded 
                    ? 'bg-[var(--bg-page-secondary)] shadow-sm' 
                    : 'hover:bg-[var(--bg-page-secondary)]/50'
                }`}
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[var(--text-primary)] flex items-center gap-1">
                    {skill.name}
                    <ChevronDown className={`w-3.5 h-3.5 text-[var(--text-secondary)] transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                  </span>
                  <span className="text-[10px] text-[var(--text-secondary)] font-outfit font-bold">{skill.level}%</span>
                </div>
                
                {/* Progress bar container */}
                <div className="w-full h-2 bg-[var(--bg-page-secondary)] rounded-full overflow-hidden border border-[var(--border-color)]">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-highlight)] rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: animate ? `${skill.level}%` : '0%',
                    }}
                  />
                </div>

                {/* Interactive Details Accordion */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed pt-1.5 pl-0.5 border-t border-[var(--border-color)]/30 mt-1 select-text">
                        {skill.description || "Applied across projects to ensure modular architecture, state verification, and smooth layout flow."}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Page number */}
      <div className="absolute bottom-2 left-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 3
      </div>
    </div>
  );
}
