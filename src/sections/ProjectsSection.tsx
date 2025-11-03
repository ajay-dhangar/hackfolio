import { ProjectCard } from '../components/ProjectCard';

export function ProjectsSection() {
  const projects = [
    {
      title: 'WebAssembly Compiler',
      description: 'A custom WebAssembly compiler with optimization passes for performance-critical code execution.',
      status: '[ACTIVE_SCAN]',
      tech: ['Rust', 'WASM', 'TypeScript', 'Optimization'],
      link: 'https://ajay-dhangar.github.io/',
      github: 'https://github.com/ajay-dhangar'
    },
    {
      title: 'Real-time Analytics Dashboard',
      description: 'Live analytics platform with real-time data processing and interactive visualizations.',
      status: '[COMPLETE_HACK]',
      tech: ['React', 'Node.js', 'PostgreSQL', 'D3.js'],
      link: 'https://ajay-dhangar.github.io/',
      github: 'https://github.com/ajay-dhangar'
    },
    {
      title: 'Security Audit Tool',
      description: 'Automated security vulnerability scanner for web applications with detailed reporting.',
      status: '[ACTIVE_SCAN]',
      tech: ['Python', 'Flask', 'SQLite', 'OWASP'],
      link: 'https://ajay-dhangar.github.io/',
      github: 'https://github.com/ajay-dhangar'
    },
    {
      title: 'API Gateway with Auth',
      description: 'Scalable API gateway with JWT authentication, rate limiting, and request validation.',
      status: '[COMPLETE_HACK]',
      tech: ['Node.js', 'Express', 'Redis', 'JWT'],
      link: 'https://ajay-dhangar.github.io/',
      github: 'https://github.com/ajay-dhangar'
    },
    {
      title: 'DevOps Orchestration',
      description: 'Infrastructure as Code solution with automated deployment pipelines and container management.',
      status: '[ACTIVE_SCAN]',
      tech: ['Kubernetes', 'Docker', 'Terraform', 'GitHub Actions'],
      link: 'https://ajay-dhangar.github.io/',
      github: 'https://github.com/ajay-dhangar'
    }
  ];

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-green-500 mb-2">
            // EXPLOIT_DATABASE
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-cyan-400" />
          <p className="mt-4 font-mono text-gray-400 text-sm">
            [DISPLAYING_RECENT_OPERATIONS]
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
