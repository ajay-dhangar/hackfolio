import { useState } from 'react';
import { Send, Mail, Github, Linkedin, Twitter} from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const socials = [
    { icon: Mail, label: 'ajaydhangar49@gmail.com', href: 'mailto:ajaydhangar49@gmail.com' },
    { icon: Github, label: 'github.com/ajay-dhangar', href: 'https://github.com/ajay-dhangar' },
    { icon: Linkedin, label: 'linkedin.com/in/ajay-dhangar', href: 'https://www.linkedin.com/in/ajay-dhangar/' },
    { icon: Twitter, label: '@CodesWithAjay', href: 'https://twitter.com/CodesWithAjay' }
  ];

  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl w-full">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-green-500 mb-2">
            // ESTABLISH_SECURE_CHANNEL
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-cyan-400" />
          <p className="mt-4 font-mono text-gray-400 text-sm">
            [INITIATING_ENCRYPTED_CONNECTION]
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-black/80 border border-green-500/50 p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-mono text-green-500 text-sm mb-2">
                  {'>'} NAME_INPUT
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border-2 border-green-500/30 px-4 py-3 font-mono text-gray-300 focus:border-green-500 focus:outline-none transition-colors"
                  placeholder="Enter identification..."
                />
              </div>

              <div>
                <label className="block font-mono text-green-500 text-sm mb-2">
                  {'>'} EMAIL_ADDRESS
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-black border-2 border-green-500/30 px-4 py-3 font-mono text-gray-300 focus:border-green-500 focus:outline-none transition-colors"
                  placeholder="Enter contact protocol..."
                />
              </div>

              <div>
                <label className="block font-mono text-green-500 text-sm mb-2">
                  {'>'} MESSAGE_DATA
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-black border-2 border-green-500/30 px-4 py-3 font-mono text-gray-300 focus:border-green-500 focus:outline-none transition-colors resize-none"
                  placeholder="Enter encrypted message..."
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full bg-green-500 text-black px-6 py-4 font-mono font-bold hover:bg-cyan-400 transition-all hover:shadow-[0_0_20px_rgba(0,255,0,0.5)] border-2 border-green-500 hover:border-cyan-400 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={20} />
                {status === 'idle' && 'SEND_ENCRYPTED_DATA'}
                {status === 'sending' && 'TRANSMITTING...'}
                {status === 'sent' && 'TRANSMISSION_COMPLETE'}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-black/80 border border-cyan-400/50 p-6 md:p-8">
              <div className="mb-6">
                <span className="text-cyan-400 font-mono text-sm">[CONTACT_PROTOCOLS]</span>
              </div>
              <div className="space-y-4">
                {socials.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group hover:translate-x-2 transition-transform"
                    >
                      <Icon className="text-green-500" size={20} />
                      <span className="font-mono text-gray-300 text-sm group-hover:text-cyan-400 transition-colors">
                        {social.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="bg-black/80 border border-cyan-400/30 p-6">
              <div className="font-mono text-sm text-gray-300">
                <span className="text-cyan-400">[SYSTEM_INFO]</span> Additional expertise:
                REST API Design, Microservices Architecture, CI/CD Pipelines, Test-Driven Development,
                Responsive Design, Performance Optimization, Security Protocols, Web Standards.
              </div>
            </div>

            <div className="bg-black/80 border border-cyan-400/30 p-6">
              <div className="font-mono text-sm text-gray-300">
                <span className="text-cyan-400">[GitHub_Stars]</span> This isn't just about personal recognition—it's about getting our community's work (especially the <span className="text-green-500">Algo</span> and <span className="text-green-500">CodeHafrborHub</span>) recognized globally. The GitHub Stars Program looks for developers who actively inspire, educate, and influence. Let's start making waves together, one star at a time. Follow me <a href='https://github.com/ajay-dhangar' target='blank'><span className="text-green-500">@ajay-dhangar</span></a>!
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
