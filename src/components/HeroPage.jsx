import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';

export default function HeroPage({ onNavigate, onOpenResume, resumeData }) {
  const { hero, contact } = resumeData;

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset left-page binding shadow */}
      <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-black/15 to-transparent pointer-events-none rounded-r-lg z-25"></div>

      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">Introduction</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
          <MapPin className="w-3.5 h-3.5 text-[var(--color-highlight)]" />
          <span>{contact.location}</span>
        </div>
      </div>

      {/* Profile / Intro Details */}
      <div className="my-auto space-y-4 py-2">
        <div className="space-y-1.5">
          <span className="text-xs font-bold tracking-wider text-[var(--color-accent)] uppercase">
            Hello, I am
          </span>
          <h2 className="text-3xl md:text-4xl font-outfit font-extrabold text-[var(--text-primary)]">
            {hero.name}
          </h2>
          <p className="text-sm md:text-base font-outfit font-bold text-[var(--color-highlight)]">
            {hero.title}
          </p>
        </div>

        <p className="text-xs md:text-[11px] leading-relaxed text-[var(--text-secondary)] border-l-2 border-[var(--color-accent)]/60 pl-3.5 py-1">
          "{hero.introduction}"
        </p>

        {/* Custom Github contribution matrix mock for modern developer portfolio feel */}
        <div className="p-3 bg-[var(--bg-page-secondary)] rounded-lg border border-[var(--border-color)] space-y-2">
          <span className="text-[9px] text-[var(--text-secondary)] uppercase font-bold tracking-wider block">GitHub Contributions (Current Year)</span>
          <div className="flex gap-[3px] flex-wrap">
            {Array.from({ length: 48 }).map((_, i) => {
              const opacities = ["opacity-20", "opacity-45", "opacity-75", "opacity-100"];
              // Generate pseudo-random contribution intensity
              const intensity = (i * 7 + 3) % 4;
              
              // Bind colors dynamically to variables
              const colors = [
                "bg-[var(--border-color)]",
                "bg-[var(--color-accent)]/30",
                "bg-[var(--color-accent)]/60",
                "bg-[var(--color-accent)]"
              ];
              
              return (
                <div
                  key={i}
                  className={`w-3.5 h-3.5 rounded-sm ${colors[intensity]} ${opacities[intensity]} transition-transform duration-200 hover:scale-125`}
                  title={`${(i * 3) % 10} contributions`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="grid grid-cols-1 gap-2 pt-4 border-t border-[var(--border-color)]/60 no-print">
        <button
          onClick={() => onNavigate(2)} // Navigate to Projects (spread index 2)
          className="w-full flex items-center justify-between px-4 py-2.5 bg-[var(--color-accent)] hover:opacity-95 text-white rounded-lg text-xs font-semibold transition-all duration-200 shadow-sm hover:scale-[1.01] active:scale-[0.98]"
        >
          <span className="flex items-center gap-2">
            <ArrowRight className="w-3.5 h-3.5 text-white" />
            <span>{hero.ctas.viewProjects}</span>
          </span>
          <span className="text-[10px] bg-black/20 px-2 py-0.5 rounded text-white uppercase font-bold font-outfit">Page 4</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onOpenResume}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--bg-page-secondary)] hover:bg-[var(--bg-page-secondary)]/80 border border-[var(--border-color)] text-[var(--text-primary)] rounded-lg text-xs font-bold transition-all duration-200 hover:scale-[1.01] active:scale-[0.98]"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--color-highlight)]" />
            <span>Resume</span>
          </button>
          
          <button
            onClick={() => onNavigate(3)} // Navigate to Contact (spread index 3)
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--bg-page-secondary)] hover:bg-[var(--bg-page-secondary)]/80 border border-[var(--border-color)] text-[var(--text-primary)] rounded-lg text-xs font-bold transition-all duration-200 hover:scale-[1.01] active:scale-[0.98]"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--color-accent)]" />
            <span>Contact</span>
          </button>
        </div>
      </div>

      {/* Page number */}
      <div className="absolute bottom-2 left-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 1
      </div>
    </div>
  );
}
