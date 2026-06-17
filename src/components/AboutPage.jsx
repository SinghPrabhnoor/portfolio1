import { Award, GraduationCap } from 'lucide-react';

export default function AboutPage({ resumeData }) {
  const { about } = resumeData;

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset right-page binding shadow (creating the visual crease of the book) */}
      <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black/15 to-transparent pointer-events-none rounded-l-lg z-25"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">About Me</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--color-accent)]">
          <GraduationCap className="w-4 h-4 text-[var(--color-highlight)]" />
          <span className="font-semibold font-outfit">Academics</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="my-auto space-y-4 py-2">
        {/* Education Highlight Card */}
        <div className="p-4 bg-[var(--bg-page-secondary)] rounded-xl border border-[var(--border-color)] shadow-lg relative overflow-hidden group hover:border-[var(--border-active)] transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-accent)]/5 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="flex items-start gap-3">
            <div className="p-2 bg-[var(--color-accent)]/10 rounded-lg text-[var(--color-accent)] mt-1">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                {about.degree}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">{about.university}</p>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between border-t border-[var(--border-color)]/50 pt-2.5">
            <span className="text-xs text-[var(--text-secondary)] font-medium">Academic Standing</span>
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[var(--bg-page)] border border-[var(--border-color)] rounded-full text-[var(--color-accent)]">
              <Award className="w-3.5 h-3.5 text-[var(--color-highlight)]" />
              <span className="text-[11px] font-outfit font-bold tracking-wider">GPA {about.gpa}</span>
            </div>
          </div>
        </div>

        {/* CS Foundations */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-wider text-[var(--color-accent)] font-bold">
            Core Foundations
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {about.foundations.map((foundation, idx) => (
              <div 
                key={idx} 
                className="flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-page-secondary)]/80 border border-[var(--border-color)] rounded-lg hover:border-[var(--border-active)] transition-all duration-200"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"></div>
                <span className="text-[11px] text-[var(--text-primary)] font-medium font-inter truncate" title={foundation}>
                  {foundation}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Areas of Interest */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-wider text-[var(--text-secondary)] font-bold">
            Interests &amp; Focus Areas
          </h4>
          <div className="flex flex-wrap gap-2">
            {about.interests.map((interest, idx) => (
              <span 
                key={idx} 
                className="text-[10px] px-2.5 py-1 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] rounded-md font-bold tracking-wide uppercase shadow-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Page number */}
      <div className="absolute bottom-2 right-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 2
      </div>
    </div>
  );
}
