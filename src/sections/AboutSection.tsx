import { Shield, Code2, Database, Zap } from 'lucide-react';

export function AboutSection() {
  const competencies = [
    { icon: Code2, text: 'Front-End Infiltration: React, TypeScript, Next.js' },
    { icon: Database, text: 'Back-End Operations: Node.js, Python, PostgreSQL' },
    { icon: Shield, text: 'Security Protocols: Authentication, Authorization, Encryption' },
    { icon: Zap, text: 'Performance Optimization: Code Splitting, Caching, CDN' }
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-green-500 mb-2">
            // USER_PROFILE_ENCRYPTED
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-cyan-400" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-black/80 border border-green-500/50 p-6 md:p-8">
            <div className="mb-6">
              <span className="text-green-500 font-mono text-sm">[DECRYPTING_BIO]</span>
            </div>
            <p className="font-mono text-gray-300 text-sm md:text-base leading-relaxed mb-4">
              Passionate full-stack developer with expertise in building robust web applications
              and exploring cybersecurity concepts. Experienced in architecting scalable systems
              and implementing security best practices.
            </p>
            <p className="font-mono text-gray-300 text-sm md:text-base leading-relaxed mb-4">
              I transform complex requirements into elegant, performant solutions. Dedicated to
              continuous learning and contributing to open-source projects.
            </p>
            <p className="font-mono text-cyan-400 text-sm">
              STATUS: <span className="text-green-500">AVAILABLE_FOR_CONTRACTS</span>
            </p>
          </div>

          <div className="bg-black/80 border border-cyan-400/50 p-6 md:p-8">
            <div className="mb-6">
              <span className="text-cyan-400 font-mono text-sm">[CORE_COMPETENCIES]</span>
            </div>
            <div className="space-y-4">
              {competencies.map((comp, i) => {
                const Icon = comp.icon;
                return (
                  <div key={i} className="flex items-start gap-3 group hover:translate-x-2 transition-transform">
                    <Icon className="text-green-500 mt-1 flex-shrink-0" size={20} />
                    <span className="font-mono text-gray-300 text-sm group-hover:text-cyan-400 transition-colors">
                      {comp.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
