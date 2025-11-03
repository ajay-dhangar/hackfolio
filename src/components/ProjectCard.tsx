import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  status: string;
  tech: string[];
  link?: string;
  github?: string;
}

export function ProjectCard({ title, description, status, tech, link, github }: ProjectCardProps) {
  const [isGlitching, setIsGlitching] = useState(false);

  const handleMouseEnter = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 200);
  };

  return (
    <div
      className="relative group"
      onMouseEnter={handleMouseEnter}
    >
      <div
        className={`bg-black/80 border-2 border-green-500/50 p-6 transition-all duration-300 hover:border-green-500 hover:shadow-[0_0_20px_rgba(0,255,0,0.3)] ${
          isGlitching ? 'animate-pulse border-red-500' : ''
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-green-500 font-mono text-lg font-bold">{title}</h3>
          <span className="text-xs font-mono text-cyan-400 border border-cyan-400/50 px-2 py-1">
            {status}
          </span>
        </div>

        <p className="text-gray-300 font-mono text-sm mb-4 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((t, i) => (
            <span
              key={i}
              className="text-xs font-mono text-green-500 border border-green-500/30 px-2 py-1"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-cyan-400 hover:text-green-500 transition-colors font-mono text-sm"
            >
              <ExternalLink size={16} />
              <span>VIEW</span>
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-cyan-400 hover:text-green-500 transition-colors font-mono text-sm"
            >
              <Github size={16} />
              <span>CODE</span>
            </a>
          )}
        </div>
      </div>

      {isGlitching && (
        <div className="absolute inset-0 bg-red-500/10 pointer-events-none animate-pulse" />
      )}
    </div>
  );
}
