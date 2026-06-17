import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, User, Cpu, Briefcase, Award, Mail, BookOpen, 
  Volume2, VolumeX, Printer, X, FileText 
} from 'lucide-react';

import { resumeData } from './data/resumeData';
import BookPage from './components/BookPage';
import CoverPage from './components/CoverPage';
import HeroPage from './components/HeroPage';
import AboutPage from './components/AboutPage';
import SkillsPage from './components/SkillsPage';
import ProjectsPage from './components/ProjectsPage';
import EducationCertificationsPage from './components/EducationCertificationsPage';
import LeadershipContactPage from './components/LeadershipContactPage';
import BackCoverPage from './components/BackCoverPage';

// Programmatic Web Audio Synthesizer for page flips (Moved outside App component to preserve render purity)
const playPageFlipSound = (soundEnabled) => {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    const now = ctx.currentTime;
    const duration = 0.32; // 320ms, snappy and crisp page turning

    // 1. White Noise for Rustling Paper
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;

    // Bandpass filter centered around crisp high frequencies (1.2kHz to 3.6kHz)
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.Q.setValueAtTime(5, now); // Higher Q = sharper resonance
    bandpass.frequency.setValueAtTime(1200, now);
    bandpass.frequency.exponentialRampToValueAtTime(3600, now + 0.1);
    bandpass.frequency.exponentialRampToValueAtTime(800, now + duration);

    // Highpass filter cut to remove muddy low-mid frequencies
    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(600, now); // Higher cutoff for extra crispness

    // Volume envelope: sharp crackle transient at start, quick fade out
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, now);
    noiseGain.gain.linearRampToValueAtTime(0.12, now + 0.02); // Sharp initial page pinch
    noiseGain.gain.exponentialRampToValueAtTime(0.03, now + 0.12); // Paper sliding
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration); // Snap landing fade

    // Connect noise
    noiseSource.connect(bandpass);
    bandpass.connect(highpass);
    highpass.connect(noiseGain);
    noiseGain.connect(ctx.destination);

    // 2. Light Paper Slap (Low frequency, very fast decay)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);

    oscGain.gain.setValueAtTime(0.08, now); // Quiet, tight thud
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12); // Decays in 120ms

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);

    // Run sound nodes
    noiseSource.start(now);
    noiseSource.stop(now + duration);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch (err) {
    console.warn("Audio Context sound failed to play:", err);
  }
};

// Background themed drawing instruments & stationery (Updated with parent-child wrapper for conflict-free hover transforms)
const BackgroundPen = () => (
  <div className="absolute left-[1.5%] top-[12%] w-[120px] h-[75vh] z-10 rotate-[-22deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-108 hover:translate-y-[-10px] hover:rotate-[4deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Luxury Fountain Pen"
    >
      <svg viewBox="0 0 100 500" className="w-full h-full text-[var(--color-accent)]" fill="none">
        {/* Pen Barrel (Body) */}
        <path d="M38 50 L62 50 L60 300 L40 300 Z" fill="var(--spine-color)" stroke="currentColor" strokeWidth="2" />
        {/* Gold Barrel Ring */}
        <path d="M40 300 L60 300 L58 312 L42 312 Z" fill="var(--color-highlight)" stroke="none" />
        {/* Grip Section */}
        <path d="M42 312 L58 312 L55 380 L45 380 Z" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.5" />
        {/* Gold Nib Coupler */}
        <path d="M45 380 L55 380 L54 390 L46 390 Z" fill="var(--color-highlight)" stroke="none" />
        {/* Fountain Pen Nib */}
        <path d="M47 390 C47 410 40 430 35 450 L50 470 L65 450 C60 430 53 410 53 390 Z" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.5" />
        {/* Inner Nib Design (Gold overlay) */}
        <path d="M48 400 C48 412 44 425 40 440 L50 455 L60 440 C56 425 52 412 52 400 Z" fill="var(--color-highlight)" opacity="0.4" stroke="none" />
        {/* Nib Breather Hole & Slit */}
        <circle cx="50" cy="425" r="2.5" fill="var(--bg-app)" stroke="currentColor" strokeWidth="1" />
        <line x1="50" y1="427" x2="50" y2="470" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  </div>
);

const BackgroundRuler = () => {
  const ticks = [];
  for (let i = 0; i < 35; i++) {
    const y = 40 + i * 20;
    const isMajor = i % 5 === 0;
    const isMedium = i % 5 !== 0 && i % 2 === 0;
    const tickLength = isMajor ? 16 : isMedium ? 10 : 6;
    
    ticks.push(
      <g key={i}>
        <line 
          x1={10} 
          y1={y} 
          x2={10 + tickLength} 
          y2={y} 
          stroke="currentColor" 
          strokeWidth={isMajor ? 1.5 : 1} 
        />
        {isMajor && (
          <text 
            x={32} 
            y={y + 3} 
            fill="currentColor" 
            fontSize="8" 
            fontWeight="bold"
            fontFamily="monospace"
            className="opacity-70 select-none"
          >
            {i / 5}
          </text>
        )}
      </g>
    );
  }

  return (
    <div className="absolute right-[2%] top-[8%] w-[80px] h-[80vh] z-10 rotate-[8deg] hidden xl:block select-none">
      <div 
        className="w-full h-full transition-all duration-500 hover:scale-105 hover:translate-y-[-10px] hover:rotate-[-2deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
        style={{ opacity: 'var(--bg-obj-opacity)' }}
        title="Brass Ruler"
      >
        <svg viewBox="0 0 80 760" className="w-full h-full text-[var(--color-accent)]" fill="none">
          {/* Ruler Base */}
          <rect x="5" y="20" width="45" height="720" rx="3" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
          {/* Brass Line Accents */}
          <line x1="23" y1="30" x2="23" y2="730" stroke="var(--color-highlight)" strokeWidth="1" strokeDasharray="40 10 20 30" opacity="0.5" />
          {ticks}
        </svg>
      </div>
    </div>
  );
};

const BackgroundPencil = () => (
  <div className="absolute right-[4%] top-[40%] w-[45px] h-[55vh] z-10 rotate-[15deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-108 hover:translate-y-[-10px] hover:rotate-[3deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Drafting Pencil"
    >
      <svg viewBox="0 0 40 400" className="w-full h-full text-[var(--color-accent)]" fill="none">
        {/* Pencil Body - Hexagonal stripes */}
        <path d="M12 40 L28 40 L28 320 L12 320 Z" fill="var(--color-accent)" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 40 L23 40 L23 320 L17 320 Z" fill="var(--color-highlight)" stroke="none" opacity="0.3" />
        {/* Ferrule (Metal Band) */}
        <path d="M12 25 L28 25 L28 40 L12 40 Z" fill="var(--color-highlight)" stroke="currentColor" strokeWidth="1.5" />
        <line x1="12" y1="32" x2="28" y2="32" stroke="currentColor" strokeWidth="1" />
        {/* Pink Eraser */}
        <path d="M12 25 C12 10 28 10 28 25 Z" fill="var(--color-accent)" opacity="0.6" stroke="currentColor" strokeWidth="1.5" />
        {/* Pencil Tip (Sharpened Wood) */}
        <path d="M12 320 L20 370 L28 320 Z" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.5" />
        {/* Lead Tip */}
        <path d="M17 350 L20 370 L23 350 Z" fill="var(--spine-color)" stroke="none" />
      </svg>
    </div>
  </div>
);

const BackgroundEraser = () => (
  <div className="absolute right-[6%] bottom-[32%] w-[60px] h-[80px] z-10 rotate-[-12deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-110 hover:translate-y-[-5px] hover:rotate-[4deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Vinyl Eraser"
    >
      <svg viewBox="0 0 60 80" className="w-full h-full text-[var(--color-accent)]" fill="none">
        {/* Eraser Body */}
        <rect x="5" y="10" width="50" height="60" rx="3" fill="var(--color-accent)" opacity="0.3" stroke="currentColor" strokeWidth="2" />
        {/* Sleeve */}
        <rect x="5" y="25" width="50" height="30" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.5" />
        {/* Sleeve Lines / Text */}
        <line x1="10" y1="32" x2="50" y2="32" stroke="var(--color-highlight)" strokeWidth="2" />
        <line x1="10" y1="40" x2="50" y2="40" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <text x="30" y="50" fill="currentColor" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">ERASER</text>
      </svg>
    </div>
  </div>
);

const BackgroundGlasses = () => (
  <div className="absolute left-[2%] bottom-[28%] w-[110px] h-[60px] z-10 rotate-[12deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-108 hover:translate-y-[-5px] hover:rotate-[-4deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Reading Glasses"
    >
      <svg viewBox="0 0 110 60" className="w-full h-full text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        {/* Left Lens Frame */}
        <circle cx="30" cy="30" r="20" fill="var(--bg-page-secondary)" fillOpacity="0.2" />
        {/* Right Lens Frame */}
        <circle cx="80" cy="30" r="20" fill="var(--bg-page-secondary)" fillOpacity="0.2" />
        {/* Bridge */}
        <path d="M50 25 Q55 20 60 25" />
        {/* Left Temple (Arm) */}
        <path d="M10 30 C 5 25, 2 15, 2 5" strokeWidth="1.5" />
        {/* Right Temple (Arm) */}
        <path d="M100 30 C 105 25, 108 15, 108 5" strokeWidth="1.5" />
        {/* Glass Reflection highlights */}
        <path d="M22 18 Q 30 14 38 18" stroke="var(--color-highlight)" strokeWidth="1.5" opacity="0.6" />
        <path d="M72 18 Q 80 14 88 18" stroke="var(--color-highlight)" strokeWidth="1.5" opacity="0.6" />
      </svg>
    </div>
  </div>
);

const BackgroundCoffeeMug = () => (
  <div className="absolute left-[3%] bottom-[8%] w-[100px] h-[100px] z-10 hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-108 hover:translate-y-[-6px] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Coffee Mug"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* Mug Outer Circle */}
        <circle cx="45" cy="50" r="32" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2.5" />
        {/* Mug Handle */}
        <path d="M77 50 C92 50 92 70 77 70" fill="none" stroke="currentColor" strokeWidth="3" />
        {/* Coffee Inner */}
        <circle cx="45" cy="50" r="26" fill="var(--spine-color)" stroke="none" />
        {/* Steam lines */}
        <path d="M38 42 Q42 36 38 30 M46 45 Q50 38 46 32 M30 45 Q34 38 30 32" stroke="var(--color-highlight)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    </div>
  </div>
);

const BackgroundCoffeeStain = () => (
  <div className="absolute left-[4.5%] bottom-[6%] w-[120px] h-[120px] pointer-events-none z-0 rotate-[-15deg] transition-all duration-500 hidden xl:block select-none">
    <div 
      className="w-full h-full"
      style={{ opacity: 'calc(var(--bg-obj-opacity) * 0.7)' }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeLinecap="round">
        {/* Outer splattered ring */}
        <path 
          d="M 60 15 C 85 15, 105 35, 105 60 C 105 85, 85 105, 60 105 C 35 105, 15 85, 15 60 C 15 45, 25 25, 45 18" 
          strokeWidth="2.5" 
          strokeDasharray="30 5 10 15 40 8" 
          opacity="0.8"
        />
        {/* Inner thin ring */}
        <circle cx="60" cy="60" r="41" strokeWidth="1" strokeDasharray="10 20 30 10" opacity="0.5" />
        {/* Tiny splatters */}
        <circle cx="110" cy="40" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="15" cy="85" r="2" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="35" cy="20" r="1" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="95" cy="90" r="1.2" fill="currentColor" stroke="none" opacity="0.6" />
        {/* Faded JAVA logo in stain */}
        <path d="M48 65 C48 57 54 55 54 53 M52 67 C52 60 58 58 58 55" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        <path d="M45 72 Q55 76 65 72 L62 75 Q55 78 48 75 Z" fill="currentColor" opacity="0.4" stroke="none" />
        <text x="60" y="86" fill="currentColor" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle" opacity="0.4">JAVA</text>
      </svg>
    </div>
  </div>
);

const BackgroundStickyNote = () => (
  <div className="absolute right-[11%] top-[3%] w-[90px] h-[90px] z-10 rotate-[-6deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-108 hover:translate-y-[-5px] hover:rotate-[2deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Tech Stack Note"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full text-[var(--color-accent)]" fill="none">
        {/* Shadow */}
        <path d="M 4 8 L 94 8 L 96 94 Q 50 96 4 90 Z" fill="black" opacity="0.15" />
        {/* Note Paper */}
        <path d="M 2 4 L 92 4 L 92 90 Q 48 95 2 86 Z" fill="var(--color-highlight)" opacity="0.25" stroke="currentColor" strokeWidth="1.5" />
        {/* Text checklist */}
        <text x="12" y="24" fill="currentColor" fontSize="8.5" fontWeight="bold" fontFamily="monospace">TODO:</text>
        <text x="12" y="40" fill="currentColor" fontSize="8" fontFamily="monospace">✔ Java ☕</text>
        <text x="12" y="56" fill="currentColor" fontSize="8" fontFamily="monospace">✔ C++ / C 🛠️</text>
        <text x="12" y="72" fill="currentColor" fontSize="8" fontFamily="monospace">✔ JS / TS ⚡</text>
      </svg>
    </div>
  </div>
);

const BackgroundPaperclip = ({ className, rotation }) => (
  <div 
    className={`absolute w-[24px] h-[50px] z-10 hidden xl:block select-none ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-120 hover:translate-y-[-3px] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Paperclip"
    >
      <svg viewBox="0 0 24 60" className="w-full h-full text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <path d="M 6 45 L 6 15 A 6 6 0 0 1 18 15 L 18 38 A 4 4 0 0 1 10 38 L 10 20 A 2 2 0 0 1 14 20 L 14 34" />
      </svg>
    </div>
  </div>
);

const BackgroundPushpin = ({ className, color = "var(--color-accent)", rotation = 0 }) => (
  <div 
    className={`absolute w-[16px] h-[30px] z-20 hidden xl:block select-none ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <div 
      className="w-full h-full transition-all duration-300 hover:scale-125 hover:translate-y-[-2px] cursor-pointer pointer-events-auto"
      style={{ opacity: 'calc(var(--bg-obj-opacity) * 2.5)' }}
      title="Pushpin"
    >
      <svg viewBox="0 0 16 32" className="w-full h-full" fill="none">
        {/* Shadow */}
        <path d="M6 22 L2 30 L10 26 Z" fill="black" opacity="0.3" />
        {/* Needle */}
        <line x1="8" y1="18" x2="8" y2="30" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" />
        {/* Plastic Pin head */}
        <path d="M4 6 C4 2, 12 2, 12 6 L11 10 L13 14 C13 16, 3 16, 3 14 L5 10 Z" fill={color} stroke="currentColor" strokeWidth="1" />
        {/* Shine highlight */}
        <path d="M6 5 C6 4, 8 4, 8 5" stroke="white" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      </svg>
    </div>
  </div>
);

const StickerJS = () => (
  <div className="absolute left-[8%] top-[55%] w-[48px] h-[48px] z-10 rotate-[12deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-6px] hover:rotate-[-5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="JavaScript Sticker"
    >
      <svg viewBox="0 0 50 50" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <rect x="2" y="2" width="46" height="46" rx="6" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
        <text 
          x="24" 
          y="36" 
          fill="var(--color-accent)" 
          fontSize="20" 
          fontWeight="900" 
          fontFamily="sans-serif"
          textAnchor="middle"
        >
          JS
        </text>
      </svg>
    </div>
  </div>
);

const StickerJava = () => (
  <div className="absolute left-[6%] top-[35%] w-[52px] h-[52px] z-10 rotate-[-15deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-6px] hover:rotate-[5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Java Sticker"
    >
      <svg viewBox="0 0 50 50" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <circle cx="25" cy="25" r="22" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
        <path d="M18 20 C18 12 24 10 24 8 M22 22 C22 15 28 13 28 10" stroke="var(--color-highlight)" strokeWidth="2" strokeLinecap="round" />
        <path d="M15 30 Q25 36 35 30 L32 34 Q25 38 18 34 Z" fill="currentColor" />
      </svg>
    </div>
  </div>
);

const StickerCpp = () => (
  <div className="absolute right-[8%] top-[60%] w-[52px] h-[52px] z-10 rotate-[-10deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-6px] hover:rotate-[5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="C++ Sticker"
    >
      <svg viewBox="0 0 50 50" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <polygon points="25,3 47,15 47,39 25,49 3,39 3,15" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
        <text 
          x="25" 
          y="31" 
          fill="var(--color-accent)" 
          fontSize="13" 
          fontWeight="900" 
          fontFamily="sans-serif"
          textAnchor="middle"
        >
          C++
        </text>
      </svg>
    </div>
  </div>
);

const StickerC = () => (
  <div className="absolute right-[6%] top-[30%] w-[46px] h-[46px] z-10 rotate-[18deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-6px] hover:rotate-[-5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="C Sticker"
    >
      <svg viewBox="0 0 50 50" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <polygon points="25,3 44,11 44,39 25,47 6,39 6,11" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
        <text 
          x="25" 
          y="32" 
          fill="var(--color-accent)" 
          fontSize="17" 
          fontWeight="900" 
          fontFamily="sans-serif"
          textAnchor="middle"
        >
          C
        </text>
      </svg>
    </div>
  </div>
);

const StampJavaCoffee = () => (
  <div className="absolute left-[9%] top-[24%] w-[60px] h-[60px] z-10 rotate-[-8deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-5px] hover:rotate-[5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="Java Rubber Stamp"
    >
      <svg viewBox="0 0 60 60" className="w-full h-full text-[var(--color-accent)]" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="30" cy="30" r="27" strokeDasharray="3 2" />
        <circle cx="30" cy="30" r="24" strokeWidth="1" />
        <path d="M25 28 C25 22 29 21 29 19 M28 29 C28 24 32 23 32 20" stroke="currentColor" strokeWidth="1.2" />
        <path d="M22 34 C22 39 38 39 38 34" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M38 34 C41 34 41 37 38 37" stroke="currentColor" strokeWidth="1" fill="none" />
        <text x="30" y="47" fill="currentColor" fontSize="7" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="1">JAVA</text>
        <text x="30" y="14" fill="currentColor" fontSize="5" fontWeight="bold" fontFamily="monospace" textAnchor="middle">EST. 1995</text>
      </svg>
    </div>
  </div>
);

const TapeStickerJS = () => (
  <div className="absolute left-[14%] top-[72%] w-[70px] h-[70px] z-10 rotate-[14deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-5px] hover:rotate-[-4deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="JavaScript Tape Sticker"
    >
      <svg viewBox="0 0 70 70" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <rect x="5" y="10" width="60" height="50" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.5" />
        <line x1="5" y1="20" x2="65" y2="20" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="5" y1="30" x2="65" y2="30" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="5" y1="45" x2="65" y2="45" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="5" y1="55" x2="65" y2="55" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="20" y1="10" x2="20" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="35" y1="10" x2="35" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <line x1="50" y1="10" x2="50" y2="60" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        <text x="35" y="42" fill="currentColor" fontSize="18" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">JS</text>
        <path d="M 20 2 L 50 8 L 48 16 L 18 10 Z" fill="var(--color-highlight)" opacity="0.5" stroke="currentColor" strokeWidth="0.5" />
      </svg>
    </div>
  </div>
);

const MetalPaqueCpp = () => (
  <div className="absolute right-[13%] top-[22%] w-[75px] h-[55px] z-10 rotate-[-5deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-5px] hover:rotate-[3deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="C++ Engraving"
    >
      <svg viewBox="0 0 75 55" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <rect x="2" y="2" width="71" height="51" rx="4" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="2" />
        <rect x="6" y="6" width="63" height="43" rx="2" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
        <circle cx="9" cy="9" r="1.5" fill="currentColor" />
        <circle cx="66" cy="9" r="1.5" fill="currentColor" />
        <circle cx="9" cy="46" r="1.5" fill="currentColor" />
        <circle cx="66" cy="46" r="1.5" fill="currentColor" />
        <text x="37.5" y="30" fill="currentColor" fontSize="13" fontWeight="bold" fontFamily="monospace" textAnchor="middle">C++</text>
        <text x="37.5" y="40" fill="var(--color-highlight)" fontSize="7" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">std::engine</text>
      </svg>
    </div>
  </div>
);

const VintageTagC = () => (
  <div className="absolute right-[14%] bottom-[20%] w-[55px] h-[85px] z-10 rotate-[22deg] hidden xl:block select-none">
    <div 
      className="w-full h-full transition-all duration-500 hover:scale-115 hover:translate-y-[-5px] hover:rotate-[-5deg] hover:!opacity-100 cursor-pointer pointer-events-auto"
      style={{ opacity: 'var(--bg-obj-opacity)' }}
      title="C Tag Sign"
    >
      <svg viewBox="0 0 55 85" className="w-full h-full text-[var(--color-accent)]" fill="none">
        <path d="M 18 5 L 37 5 L 50 18 L 50 80 L 5 80 L 5 18 Z" fill="var(--bg-page-secondary)" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="27.5" cy="15" r="3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M 27.5 12 Q 27.5 2, 20 0 T 5 5" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.7" />
        <text x="27.5" y="52" fill="currentColor" fontSize="26" fontWeight="bold" fontFamily="serif" textAnchor="middle">C</text>
        <text x="27.5" y="68" fill="var(--color-highlight)" fontSize="7" fontWeight="bold" fontFamily="monospace" textAnchor="middle">K&R 1972</text>
        <line x1="10" y1="73" x2="45" y2="73" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" />
      </svg>
    </div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState(0); // 0 to 4 in desktop, 0 to 7 in mobile
  const [isMobile, setIsMobile] = useState(false);
  const [direction, setDirection] = useState(0); // 1 = forward, -1 = backward
  
  // Theme and Sound Settings (Loaded from LocalStorage or Defaults)
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'parchment');
  const [soundEnabled, setSoundEnabled] = useState(() => {
    const saved = localStorage.getItem('portfolio-sound');
    return saved !== null ? JSON.parse(saved) : true;
  });
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  // Sync settings with LocalStorage
  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('portfolio-sound', JSON.stringify(soundEnabled));
  }, [soundEnabled]);

  // Detect mobile viewport
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // Reset page index on resize to avoid mismatched page numbers
      setCurrentPage(0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalDesktopSpreads = 5;
  const totalMobilePages = 8;
  const maxPage = isMobile ? totalMobilePages - 1 : totalDesktopSpreads - 1;

  const navigateTo = (pageIndex) => {
    if (pageIndex === currentPage) return;
    playPageFlipSound(soundEnabled);
    setDirection(pageIndex > currentPage ? 1 : -1);
    setCurrentPage(pageIndex);
  };

  const handleNext = () => {
    if (currentPage < maxPage) {
      playPageFlipSound(soundEnabled);
      setDirection(1);
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      playPageFlipSound(soundEnabled);
      setDirection(-1);
      setCurrentPage(prev => prev - 1);
    }
  };

  // Bookmark list for sidebar navigation
  const bookmarks = [
    { label: 'Cover', icon: BookOpen, desktopIndex: 0, mobileIndex: 0 },
    { label: 'About', icon: User, desktopIndex: 1, mobileIndex: 2 },
    { label: 'Skills', icon: Cpu, desktopIndex: 2, mobileIndex: 3 },
    { label: 'Projects', icon: Briefcase, desktopIndex: 2, mobileIndex: 4 },
    { label: 'Credentials', icon: Award, desktopIndex: 3, mobileIndex: 5 },
    { label: 'Contact', icon: Mail, desktopIndex: 3, mobileIndex: 6 },
    { label: 'Back', icon: BookOpen, desktopIndex: 4, mobileIndex: 7 },
  ];

  return (
    <div 
      className={`min-h-screen relative overflow-hidden flex flex-col justify-between p-4 md:p-6 select-none font-inter transition-colors duration-500 theme-${theme}`}
      style={{ backgroundImage: 'var(--bg-grid-glow)' }}
    >
      {/* Background ambient glows (Colors bound to CSS variables) */}
      <div 
        className="absolute top-10 left-10 w-96 h-96 bg-[var(--color-accent)] rounded-full blur-[120px] pointer-events-none animate-pulse transition-all duration-500"
        style={{ opacity: 'var(--glow-opacity)' }}
      ></div>
      <div 
        className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--color-highlight)] rounded-full blur-[120px] pointer-events-none animate-pulse transition-all duration-500"
        style={{ opacity: 'var(--glow-opacity)' }}
      ></div>

      {/* Background themed drawing instruments & stationery */}
      <BackgroundPen />
      <BackgroundRuler />
      <BackgroundPencil />
      <BackgroundEraser />
      <BackgroundGlasses />
      <BackgroundCoffeeMug />
      <BackgroundCoffeeStain />
      <BackgroundStickyNote />
      <BackgroundPaperclip className="left-[14%] top-[18%]" rotation={35} />
      <BackgroundPaperclip className="right-[15%] bottom-[10%]" rotation={-45} />
      <BackgroundPushpin className="left-[7.8%] top-[34.2%]" color="var(--color-accent)" rotation={15} />
      <BackgroundPushpin className="left-[9.8%] top-[54.2%]" color="var(--color-highlight)" rotation={-25} />
      <BackgroundPushpin className="right-[10.5%] top-[2.5%]" color="var(--color-accent)" rotation={5} />
      
      {/* Language Signs & Stickers */}
      <StickerJS />
      <StickerJava />
      <StickerCpp />
      <StickerC />
      <StampJavaCoffee />
      <TapeStickerJS />
      <MetalPaqueCpp />
      <VintageTagC />

      {/* 1. Header Toolbar (Theme selectors, mute and print button) */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2 px-4 bg-[var(--bg-page-secondary)]/80 backdrop-blur-md rounded-2xl border border-[var(--border-color)] shadow-md z-30 transition-all">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4.5 h-4.5 text-[var(--color-accent)]" />
          <span className="text-xs uppercase font-extrabold tracking-widest text-[var(--text-primary)] font-outfit">
            Prabhnoor Singh
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Theme cycle controls */}
          <div className="flex items-center gap-1 bg-[var(--bg-page)] border border-[var(--border-color)] rounded-xl p-0.5 shadow-inner">
            {[
              { id: 'parchment', label: '📜 Warm' },
              { id: 'indigo', label: '🌌 Cyber' },
              { id: 'cyber', label: '💻 Terminal' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`text-[9px] uppercase font-bold tracking-wider px-2 py-1 rounded-lg transition-all ${
                  theme === t.id 
                    ? 'bg-[var(--color-accent)] text-white shadow-sm' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
                title={`Switch to ${t.label}`}
              >
                {t.label.split(' ')[1]}
              </button>
            ))}
          </div>

          {/* Audio toggle button */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1.5 bg-[var(--bg-page)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-active)] rounded-xl shadow-sm transition-all"
            title={soundEnabled ? "Mute Page Flip Sound" : "Enable Page Flip Sound"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-500" /> : <VolumeX className="w-4 h-4 text-rose-500" />}
          </button>

          {/* ATS printable Resume modal button */}
          <button
            onClick={() => setIsResumeOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-page)] border border-[var(--border-color)] hover:border-[var(--border-active)] text-xs font-bold font-outfit uppercase tracking-wider text-[var(--text-primary)] rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-all"
            title="Open ATS Resume view"
          >
            <FileText className="w-4 h-4 text-[var(--color-accent)]" />
            <span className="hidden sm:inline">Resume</span>
          </button>
        </div>
      </header>

      {/* Main Book Shell Container */}
      <div className="w-full max-w-5xl mx-auto my-auto flex flex-col md:flex-row items-center justify-center relative perspective-2000 py-6">
        
        {/* Bookmarks (Tabs) - LEFT SIDE (Shows when book is opened) */}
        {!isMobile && currentPage > 0 && currentPage < maxPage && (
          <div className="absolute -left-12 top-12 flex flex-col gap-1.5 z-20">
            {bookmarks.slice(0, 3).map((bookmark, idx) => {
              const isActive = currentPage === bookmark.desktopIndex;
              const Icon = bookmark.icon;
              return (
                <button
                  key={idx}
                  onClick={() => navigateTo(bookmark.desktopIndex)}
                  className={`flex items-center justify-end gap-2.5 px-4 py-2 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-l-lg hover:text-[var(--text-primary)] transition-all duration-300 origin-right ${
                    isActive 
                      ? 'text-[var(--border-active)] border-r-transparent translate-x-1 shadow-lg font-bold' 
                      : 'text-[var(--text-secondary)] hover:translate-x-0.5'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-wider font-outfit hidden lg:inline">
                    {bookmark.label}
                  </span>
                  <Icon className="w-4 h-4 text-[var(--color-accent)]" />
                </button>
              );
            })}
          </div>
        )}

        {/* Bookmarks (Tabs) - RIGHT SIDE (Shows when book is opened) */}
        {!isMobile && currentPage > 0 && currentPage < maxPage && (
          <div className="absolute -right-12 top-12 flex flex-col gap-1.5 z-20">
            {bookmarks.slice(3, 7).map((bookmark, idx) => {
              const isActive = currentPage === bookmark.desktopIndex;
              const Icon = bookmark.icon;
              return (
                <button
                  key={idx}
                  onClick={() => navigateTo(bookmark.desktopIndex)}
                  className={`flex items-center gap-2.5 px-4 py-2 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-r-lg hover:text-[var(--text-primary)] transition-all duration-300 origin-left ${
                    isActive 
                      ? 'text-[var(--border-active)] border-l-transparent -translate-x-1 shadow-lg font-bold' 
                      : 'text-[var(--text-secondary)] hover:-translate-x-0.5'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[var(--color-accent)]" />
                  <span className="text-[10px] uppercase font-bold tracking-wider font-outfit hidden lg:inline">
                    {bookmark.label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Main Book Frame */}
        <div className={`relative w-full overflow-hidden flex transition-all duration-500 ease-in-out bg-[var(--bg-page-secondary)] rounded-2xl p-2 md:p-3 shadow-book-shadow border border-[var(--border-color)] ${
          isMobile
            ? 'aspect-[4/5] max-w-xs sm:max-w-sm'
            : (currentPage === 0 || currentPage === maxPage)
              ? 'md:aspect-[4/5] md:max-w-[48%] mx-auto'
              : 'md:aspect-[8/5] md:max-w-full'
        }`}>
          
          {/* Internal spine line (for visual partition of pages on desktop) */}
          {!isMobile && currentPage > 0 && currentPage < maxPage && (
            <>
              {/* Central spine shadows and metallic crease */}
              <div 
                className="absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full bg-[var(--spine-color)] z-30 pointer-events-none transition-colors duration-500"
              ></div>
              <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[16px] h-full bg-gradient-to-r from-black/40 via-transparent to-black/40 z-30 pointer-events-none"></div>
            </>
          )}

          {/* Rendering Spreads & Pages with animations */}
          <div className="relative w-full h-full flex overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              
              {/* MOBILE PAGE RENDERING */}
              {isMobile && (
                <BookPage key={`m-${currentPage}`} isLeft={false} isMobile={true} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                  {currentPage === 0 && <CoverPage onOpen={() => navigateTo(1)} />}
                  {currentPage === 1 && <HeroPage onNavigate={navigateTo} onOpenResume={() => setIsResumeOpen(true)} resumeData={resumeData} />}
                  {currentPage === 2 && <AboutPage resumeData={resumeData} />}
                  {currentPage === 3 && <SkillsPage resumeData={resumeData} />}
                  {currentPage === 4 && <ProjectsPage resumeData={resumeData} />}
                  {currentPage === 5 && <EducationCertificationsPage resumeData={resumeData} />}
                  {currentPage === 6 && <LeadershipContactPage resumeData={resumeData} />}
                  {currentPage === 7 && <BackCoverPage onClose={() => navigateTo(0)} resumeData={resumeData} />}
                </BookPage>
              )}

              {/* DESKTOP PAGES RENDERING */}
              {!isMobile && (
                <div key={`d-${currentPage}`} className="w-full h-full flex">
                  {/* Closed Front Cover */}
                  {currentPage === 0 && (
                    <div className="w-full h-full">
                      <BookPage isLeft={false} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                        <CoverPage onOpen={() => navigateTo(1)} />
                      </BookPage>
                    </div>
                  )}

                  {/* Open spread: Hero (Left) & About (Right) */}
                  {currentPage === 1 && (
                    <>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={true} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <HeroPage onNavigate={navigateTo} onOpenResume={() => setIsResumeOpen(true)} resumeData={resumeData} />
                        </BookPage>
                      </div>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={false} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <AboutPage resumeData={resumeData} />
                        </BookPage>
                      </div>
                    </>
                  )}

                  {/* Open spread: Skills (Left) & Projects (Right) */}
                  {currentPage === 2 && (
                    <>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={true} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <SkillsPage resumeData={resumeData} />
                        </BookPage>
                      </div>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={false} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <ProjectsPage resumeData={resumeData} />
                        </BookPage>
                      </div>
                    </>
                  )}

                  {/* Open spread: Timeline/Certs (Left) & Leadership/Contact (Right) */}
                  {currentPage === 3 && (
                    <>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={true} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <EducationCertificationsPage resumeData={resumeData} />
                        </BookPage>
                      </div>
                      <div className="w-1/2 h-full relative">
                        <BookPage isLeft={false} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                          <LeadershipContactPage resumeData={resumeData} />
                        </BookPage>
                      </div>
                    </>
                  )}

                  {/* Closed Back Cover */}
                  {currentPage === 4 && (
                    <div className="w-full h-full">
                      <BookPage isLeft={true} isMobile={false} flipDirection={direction} onNext={handleNext} onPrev={handlePrev}>
                        <BackCoverPage onClose={() => navigateTo(0)} />
                      </BookPage>
                    </div>
                  )}
                </div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Footer controls & Mobile Bar */}
      <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-3 z-20">
        
        {/* Previous / Next Arrow Controls */}
        <div className="flex items-center justify-between w-full bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-full px-4 py-1.5 shadow-lg transition-all">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:pointer-events-none hover:scale-110 active:scale-90 transition-all"
            title="Previous Page"
          >
            <ChevronLeft className="w-5 h-5 text-[var(--color-accent)]" />
          </button>

          <span className="text-[10px] font-bold text-[var(--text-secondary)] uppercase tracking-widest font-outfit">
            {isMobile 
              ? `Page ${currentPage + 1} / ${totalMobilePages}` 
              : `Spread ${currentPage + 1} / ${totalDesktopSpreads}`
            }
          </span>

          <button
            onClick={handleNext}
            disabled={currentPage === maxPage}
            className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-30 disabled:pointer-events-none hover:scale-110 active:scale-90 transition-all"
            title="Next Page"
          >
            <ChevronRight className="w-5 h-5 text-[var(--color-accent)]" />
          </button>
        </div>

        {/* Mobile Navigation dock (Visible on screens < 768px) */}
        {isMobile && (
          <div className="flex justify-around items-center w-full bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-2xl py-2 px-3 shadow-lg gap-1">
            {bookmarks.slice(1, 6).map((bookmark, idx) => {
              const Icon = bookmark.icon;
              const isActive = currentPage === bookmark.mobileIndex;
              return (
                <button
                  key={idx}
                  onClick={() => navigateTo(bookmark.mobileIndex)}
                  className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all ${
                    isActive ? 'text-[var(--border-active)] bg-[var(--bg-page)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  title={bookmark.label}
                >
                  <Icon className="w-4 h-4" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. High-fidelity ATS Resume Print View Modal */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto print-resume-modal-overlay">
          <div className="bg-white text-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col justify-between print-resume-sheet">
            
            {/* Modal header options */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6 no-print">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                  ATS Resume Print / PDF Preview
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm hover:scale-105 active:scale-95 transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded-lg transition-all"
                  title="Close resume view"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Resume print sheet container */}
            <div className="space-y-6 text-slate-900 pr-1 select-text">
              {/* Header */}
              <div className="text-center space-y-1">
                <h1 className="text-2xl font-bold tracking-wide uppercase text-slate-900">{resumeData.hero.name}</h1>
                <p className="text-xs font-semibold text-slate-700">{resumeData.hero.title}</p>
                <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] text-slate-500 font-medium">
                  <span>📍 {resumeData.contact.location}</span>
                  <span>📞 {resumeData.contact.phone}</span>
                  <span>📧 {resumeData.contact.email}</span>
                  <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
                  <a href={resumeData.contact.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>
                </div>
              </div>

              {/* Profile Summary */}
              <div className="space-y-1.5">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Professional Summary</h2>
                <p className="text-[10px] text-slate-650 leading-relaxed">{resumeData.hero.introduction}</p>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Education</h2>
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="flex justify-between text-[10px]">
                    <div>
                      <span className="font-bold text-slate-800">{edu.degree}</span>
                      <p className="text-slate-500 font-medium">{edu.institution} | {edu.grade}</p>
                    </div>
                    <span className="font-semibold text-slate-600 font-outfit">{edu.period}</span>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div className="space-y-3">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Selected Projects</h2>
                {resumeData.projects.map((proj, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <div>
                        <span className="font-bold text-slate-800">{proj.title}</span>
                        <span className="text-[9px] text-slate-500 ml-2">({proj.tech.join(', ')})</span>
                      </div>
                      <a href={proj.github} target="_blank" rel="noreferrer" className="text-[9px] text-purple-600 underline">Codebase</a>
                    </div>
                    <ul className="list-disc pl-4 text-[9px] text-slate-650 space-y-0.5">
                      {proj.features.map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Skills Inventory */}
              <div className="space-y-1.5">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Skills Inventory</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[9px] text-slate-700">
                  <p><strong>Languages:</strong> {resumeData.skills.languages.map(s => `${s.name} (${s.level}%)`).join(', ')}</p>
                  <p><strong>Frontend Development:</strong> {resumeData.skills.frontend.map(s => `${s.name} (${s.level}%)`).join(', ')}</p>
                  <p><strong>Backend & Databases:</strong> {[...resumeData.skills.backend, ...resumeData.skills.database].map(s => `${s.name} (${s.level}%)`).join(', ')}</p>
                  <p><strong>DevOps & Cloud Tools:</strong> {[...resumeData.skills.devopsCloud, ...resumeData.skills.tools].map(s => `${s.name} (${s.level}%)`).join(', ')}</p>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-1.5">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Credentials & Certifications</h2>
                <div className="grid grid-cols-2 gap-3 text-[9px] text-slate-650">
                  <div>
                    <strong className="text-slate-700">Technical Certs:</strong>
                    <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                      {resumeData.certifications.technical.map((c, i) => (
                        <li key={i}>{c.name} &bull; {c.provider}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong className="text-slate-700">Professional Training:</strong>
                    <ul className="list-disc pl-4 space-y-0.5 mt-0.5">
                      {resumeData.certifications.professional.map((c, i) => (
                        <li key={i}>{c.name} &bull; {c.provider}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Leadership & Engagement */}
              <div className="space-y-1.5 pb-2">
                <h2 className="text-xs uppercase font-extrabold tracking-wider text-slate-900 border-b border-slate-300 pb-1">Leadership &amp; Roles</h2>
                {resumeData.leadership.map((lead, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="text-[10px] font-bold text-slate-700">{lead.role}</p>
                    <ul className="list-disc pl-4 text-[9px] text-slate-650 space-y-0.5">
                      {lead.description.map((desc, dIdx) => (
                        <li key={dIdx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal footer no-print */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end gap-2 no-print">
              <button
                onClick={() => setIsResumeOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-bold uppercase tracking-wider rounded-lg transition-all"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
