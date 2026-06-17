import { BookOpen } from 'lucide-react';

export default function BackCoverPage({ onClose }) {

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
      
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/3 w-48 h-48 bg-[var(--color-accent)]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-[var(--color-highlight)]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header */}
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-highlight)] font-bold mb-1">
          End of Book
        </p>
        <div className="h-[1px] w-12 bg-[var(--color-highlight)]/30 mx-auto"></div>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-center justify-center my-auto space-y-6 text-center">
        <div className="w-10 h-10 border border-[var(--color-highlight)]/40 rounded-full flex items-center justify-center bg-[var(--bg-page-secondary)] shadow-md">
          <span className="text-sm font-outfit text-[var(--color-highlight)] font-bold">PS</span>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl font-outfit font-bold text-slate-150">
            Thank You
          </h2>
          <p className="text-xs text-slate-350 max-w-xs mx-auto leading-relaxed">
            "Software is a great combination between artistry and engineering."
          </p>
        </div>

        {/* Mini barcode to mimic physical book detail */}
        <div className="p-2.5 bg-[var(--bg-page-secondary)] border border-[var(--border-color)]/30 rounded-lg inline-flex flex-col items-center gap-1 shadow-inner">
          <div className="flex items-center gap-[2px]">
            {[2, 4, 1, 3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3].map((w, idx) => (
              <div key={idx} className="bg-slate-400 h-6 opacity-80" style={{ width: `${w}px` }} />
            ))}
          </div>
          <span className="text-[7px] text-slate-500 font-mono tracking-widest uppercase">
            PRABHNOOR-SINGH-2026
          </span>
        </div>
      </div>

      {/* Bottom controls & footer */}
      <div className="flex flex-col items-center space-y-4 no-print">
        <button
          onClick={onClose}
          className="group relative px-6 py-2.5 bg-gradient-to-r from-[var(--spine-color)] to-[var(--color-accent)] hover:from-[var(--color-accent)] hover:to-[var(--color-highlight)] border border-[var(--color-highlight)]/45 rounded-full text-slate-200 text-xs font-bold tracking-wider transition-all duration-300 shadow-lg active:scale-95 flex items-center gap-2"
        >
          <BookOpen className="w-3.5 h-3.5 text-[var(--color-highlight)] group-hover:scale-110 transition-transform" />
          <span>CLOSE BOOK</span>
        </button>

        <p className="text-[9px] tracking-wider text-slate-500">
          &copy; {new Date().getFullYear()} Prabhnoor Singh &bull; All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
