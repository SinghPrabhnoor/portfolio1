import { Award } from 'lucide-react';

export default function EducationCertificationsPage({ resumeData }) {
  const { education, certifications } = resumeData;

  return (
    <div className="h-full flex flex-col justify-between p-6 md:p-10 relative bg-[var(--bg-page)]/95 text-[var(--text-primary)] rounded-lg transition-colors duration-500">
      {/* Inset left-page binding shadow */}
      <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-black/15 to-transparent pointer-events-none rounded-r-lg z-25"></div>

      {/* Page header */}
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">Timeline</span>
        <div className="flex items-center gap-1.5 text-xs text-[var(--color-accent)]">
          <Award className="w-4 h-4 text-[var(--color-highlight)]" />
          <span className="font-semibold font-outfit">Credentials</span>
        </div>
      </div>

      {/* Main Body */}
      <div className="my-auto space-y-4 py-2">
        {/* Education Timeline */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-[var(--color-accent)] uppercase tracking-wider">
            Education
          </h3>
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="p-3 bg-[var(--bg-page-secondary)] border border-[var(--border-color)] rounded-xl space-y-1 relative"
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-[var(--text-primary)]">{edu.degree}</span>
                <span className="text-[10px] text-[var(--color-accent)] font-bold font-outfit">{edu.period}</span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] font-semibold">{edu.institution}</p>
              <div className="flex items-center gap-1 text-[10px] text-[var(--text-secondary)] font-semibold pt-1">
                <span className="bg-[var(--bg-page)] border border-[var(--border-color)] px-2 py-0.5 rounded text-[var(--color-highlight)] font-bold">
                  {edu.grade}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Block */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
            Certifications
          </h3>
          <div className="grid grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
            {/* Technical */}
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-[var(--color-accent)] font-extrabold block mb-1">
                Technical
              </span>
              {certifications.technical.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-[var(--bg-page-secondary)]/80 border border-[var(--border-color)] rounded-lg hover:border-[var(--border-active)] transition-colors"
                >
                  <p className="text-[10px] font-bold text-[var(--text-primary)] leading-tight">
                    {cert.name}
                  </p>
                  <p className="text-[8px] text-[var(--text-secondary)] font-semibold mt-0.5">
                    {cert.provider}
                  </p>
                </div>
              ))}
            </div>

            {/* Professional */}
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-[var(--color-accent)] font-extrabold block mb-1">
                Professional
              </span>
              {certifications.professional.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-[var(--bg-page-secondary)]/80 border border-[var(--border-color)] rounded-lg hover:border-[var(--border-active)] transition-colors"
                >
                  <p className="text-[10px] font-bold text-[var(--text-primary)] leading-tight">
                    {cert.name}
                  </p>
                  <p className="text-[8px] text-[var(--text-secondary)] font-semibold mt-0.5">
                    {cert.provider}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Page number */}
      <div className="absolute bottom-2 left-6 text-[10px] text-[var(--text-secondary)] font-medium">
        Page 5
      </div>
    </div>
  );
}
