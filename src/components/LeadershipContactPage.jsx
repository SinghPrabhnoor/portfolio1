import { useState } from 'react';
import { Send, Users, Mail, Trophy, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './CustomIcons';

export default function LeadershipContactPage({ resumeData }) {
  const { leadership, contact } = resumeData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Custom toast notification state
  const [toast, setToast] = useState({ message: '', type: '' });

  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: '', type: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      triggerToast("Please fill out all fields!", "error");
      return;
    }
    setLoading(true);
    // Simulate sending email
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      triggerToast("Message sent successfully!", "success");
    }, 1200);
  };

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset right-page binding shadow */}
      <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-black/15 to-transparent pointer-events-none rounded-l-lg z-25"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">Contact &amp; Lead</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--color-accent)]">
          <Users className="w-4 h-4 text-[var(--color-highlight)]" />
          <span className="font-semibold font-outfit">Engagement</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="my-auto space-y-4 py-2">
        {/* Leadership Box */}
        <div className="p-3 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-xl space-y-1">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--color-accent)]" />
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-accent)] font-bold">
              Leadership: {leadership[0].role}
            </span>
          </div>
          <ul className="list-none space-y-0.5 pl-1">
            {leadership[0].description.map((item, idx) => (
              <li key={idx} className="text-[10px] text-[var(--text-secondary)] flex items-start gap-1 leading-snug">
                <span className="text-[var(--color-accent)] font-bold">&#8226;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Form or Success Screen */}
        <div className="relative p-3.5 bg-[var(--bg-page-secondary)]/60 border border-[var(--border-color)] rounded-xl">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-4 space-y-2 text-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 animate-bounce" />
              <h4 className="text-xs font-bold text-[var(--text-primary)]">Message Sent Successfully!</h4>
              <p className="text-[9px] text-[var(--text-secondary)] max-w-[200px]">
                Thank you for reaching out. Prabhnoor will contact you soon.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-[9px] px-2.5 py-1 bg-[var(--bg-page)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-active)] rounded mt-1 transition-all"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-[var(--text-secondary)] font-bold block">
                Send a Message
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Name"
                  className="bg-[var(--bg-page)] border border-[var(--border-color)] text-[10px] rounded-lg p-1.5 focus:outline-none focus:border-[var(--border-active)] text-[var(--text-primary)] w-full transition-all"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  className="bg-[var(--bg-page)] border border-[var(--border-color)] text-[10px] rounded-lg p-1.5 focus:outline-none focus:border-[var(--border-active)] text-[var(--text-primary)] w-full transition-all"
                />
              </div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
                rows="2"
                className="bg-[var(--bg-page)] border border-[var(--border-color)] text-[10px] rounded-lg p-1.5 focus:outline-none focus:border-[var(--border-active)] text-[var(--text-primary)] w-full resize-none transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 bg-[var(--color-accent)] hover:opacity-95 disabled:opacity-55 text-white rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all shadow-sm hover:scale-[1.01] active:scale-[0.98]"
              >
                <Send className="w-3 h-3" />
                <span>{loading ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Contact Links & Handles */}
        <div className="grid grid-cols-2 gap-1.5 text-[10px] text-[var(--text-secondary)] pt-1 no-print">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] hover:border-[var(--border-active)] rounded-md hover:text-[var(--text-primary)] transition-all"
            title="Email Me"
          >
            <Mail className="w-3.5 h-3.5 text-purple-550 flex-shrink-0" />
            <span className="truncate">Email</span>
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] hover:border-[var(--border-active)] rounded-md hover:text-[var(--text-primary)] transition-all"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            <span className="truncate">LinkedIn</span>
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] hover:border-[var(--border-active)] rounded-md hover:text-[var(--text-primary)] transition-all"
            title="GitHub Profile"
          >
            <GithubIcon className="w-3.5 h-3.5 text-[var(--text-primary)] flex-shrink-0" />
            <span className="truncate">GitHub</span>
          </a>
          <a
            href={contact.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 p-1.5 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] hover:border-[var(--border-active)] rounded-md hover:text-[var(--text-primary)] transition-all"
            title="LeetCode Profile"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
            <span className="truncate">LeetCode</span>
          </a>
        </div>
      </div>

      {/* Custom Toast Alerts Display */}
      <AnimatePresence>
        {toast.message && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className={`absolute bottom-18 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg text-[10px] font-bold tracking-wide uppercase text-white shadow-lg z-50 border ${
              toast.type === 'error' 
                ? 'bg-rose-500/90 border-rose-400/30' 
                : 'bg-emerald-500/90 border-emerald-400/30'
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page number */}
      <div className="absolute bottom-2 right-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 6
      </div>
    </div>
  );
}
