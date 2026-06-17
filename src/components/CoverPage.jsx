import { BookOpen } from 'lucide-react';

export default function CoverPage({ onOpen }) {
  return (
    <div 
      className="h-full flex flex-col justify-between p-8 md:p-12 relative overflow-hidden select-none text-slate-100 rounded-lg border transition-all duration-500"
      style={{
        background: 'linear-gradient(135deg, var(--spine-color) 0%, var(--bg-app) 50%, var(--spine-color) 100%)',
        borderColor: 'rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Decorative book corner decorations */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[var(--color-highlight)]/40 rounded-tl-lg"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[var(--color-highlight)]/40 rounded-tr-lg"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[var(--color-highlight)]/40 rounded-bl-lg"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[var(--color-highlight)]/40 rounded-br-lg"></div>

      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-48 h-48 bg-[var(--color-highlight)]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header */}
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-highlight)] font-bold mb-1">
          Personal Portfolio
        </p>
        <div className="h-[1px] w-12 bg-[var(--color-highlight)]/30 mx-auto"></div>
      </div>

      {/* Center Title and Emblem */}
      <div className="flex flex-col items-center justify-center my-auto space-y-8">
        {/* Geometric central emblem */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <div className="absolute inset-0 border border-[var(--color-highlight)]/40 rotate-45 rounded-lg animate-[spin_10s_linear_infinite]"></div>
          <div className="absolute inset-2 border border-[var(--color-accent)]/30 -rotate-45 rounded-lg animate-[spin_15s_linear_infinite]"></div>
          <div className="w-16 h-16 bg-[var(--bg-page-secondary)] border border-[var(--color-highlight)]/60 flex items-center justify-center rotate-0 rounded-md z-10 shadow-lg">
            <span className="text-2xl font-outfit font-bold text-[var(--color-highlight)]">PS</span>
          </div>
        </div>

        {/* Developer Branding */}
        <div className="text-center space-y-4">
          <h1 
            className="text-4xl md:text-5xl font-outfit font-extrabold tracking-wide bg-clip-text text-transparent drop-shadow-md"
            style={{
              backgroundImage: 'linear-gradient(to right, #ffffff, var(--color-highlight), #f1f5f9)'
            }}
          >
            PRABHNOOR SINGH
          </h1>
          <p className="text-xs md:text-sm font-outfit font-bold text-slate-350 tracking-wider max-w-sm mx-auto leading-relaxed">
            Full Stack Developer &amp; Computer Science Undergraduate
          </p>
        </div>
      </div>

      {/* Bottom CTA to open book */}
      <div className="flex flex-col items-center space-y-4 no-print">
        <button
          onClick={onOpen}
          className="group relative px-8 py-3 bg-gradient-to-r from-[var(--spine-color)] to-[var(--color-accent)] hover:from-[var(--color-accent)] hover:to-[var(--color-highlight)] border border-[var(--color-highlight)]/45 rounded-full text-slate-200 text-sm font-bold tracking-wider transition-all duration-300 shadow-lg active:scale-95 flex items-center gap-3"
        >
          <span className="absolute inset-0 w-full h-full rounded-full bg-[var(--color-highlight)]/5 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></span>
          <BookOpen className="w-4 h-4 text-[var(--color-highlight)] group-hover:rotate-12 transition-transform duration-300" />
          <span>OPEN BOOK</span>
        </button>
        <p className="text-[9px] tracking-widest text-slate-400 uppercase">
          Yamunanagar, HR, India &bull; Est. 2026
        </p>
      </div>
    </div>
  );
}
