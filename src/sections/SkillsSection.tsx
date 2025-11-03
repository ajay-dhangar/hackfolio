import { SkillModule } from '../components/SkillModule';

export function SkillsSection() {
  const skills = [
    { name: 'React.js', version: '18.2.0', load: 95 },
    { name: 'TypeScript', version: '5.0.0', load: 90 },
    { name: 'Node.js', version: '20.0.0', load: 88 },
    { name: 'Next.js', version: '14.0.0', load: 92 },
    { name: 'PostgreSQL', version: '15.0.0', load: 85 },
    { name: 'Python', version: '3.11.0', load: 82 },
    { name: 'Docker', version: '24.0.0', load: 87 },
    { name: 'AWS', version: 'Latest', load: 80 },
    { name: 'GraphQL', version: '16.0.0', load: 83 },
    { name: 'TailwindCSS', version: '3.4.0', load: 93 },
    { name: 'Git', version: '2.40.0', load: 94 },
    { name: 'WebSocket', version: 'Latest', load: 86 }
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-green-500 mb-2">
            // INVENTORY_SYSTEM
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-cyan-400" />
          <p className="mt-4 font-mono text-gray-400 text-sm">
            [LOADED_MODULES_AND_PROTOCOLS]
          </p>
        </div>

        <div className="bg-black/60 border-2 border-green-500/30 p-6 md:p-8 mb-8">
          <div className="font-mono text-sm space-y-1 text-gray-300">
            <div><span className="text-green-500">root@portfolio:~$</span> system.listModules()</div>
            <div className="text-cyan-400">{'>'} Loading installed modules...</div>
            <div className="text-cyan-400">{'>'} Total modules: {skills.length}</div>
            <div className="text-green-500">{'>'} All systems operational.</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <SkillModule key={i} {...skill} />
          ))}
        </div>

        <div className="mt-8 bg-black/80 border border-cyan-400/30 p-6">
          <div className="font-mono text-sm text-gray-300">
            <span className="text-cyan-400">[SYSTEM_INFO]</span> Additional capabilities include:
            REST API Design, CI/CD Pipelines, Agile Methodologies, Test-Driven Development,
            Responsive Design, Performance Optimization, Security Best Practices.
          </div>
        </div>
      </div>
    </section>
  );
}
