import { useState } from 'react';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function Navigation({ activeSection, onNavigate }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const sections = [
    { id: 'home', label: '/home/root' },
    { id: 'about', label: '/home/profile' },
    { id: 'projects', label: '/home/exploits' },
    { id: 'skills', label: '/home/inventory' },
    { id: 'contact', label: '/home/connect' }
  ];

  const handleNavigate = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMenuOpen(false); 
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/90 border-b border-green-500/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Terminal Prompt (Always Visible) */}
          <div className="flex items-center gap-2">
            <span className="text-green-500 font-mono text-sm">root@portfolio:~$</span>
          </div>

          {/* Desktop Navigation Links (Visible on medium screens and up) */}
          <div className="hidden md:flex gap-4 md:gap-6">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => handleNavigate(section.id)}
                className={`font-mono text-xs md:text-sm transition-all hover:text-green-500 hover:scale-105 ${
                  activeSection === section.id
                    ? 'text-green-500 border-b border-green-500'
                    : 'text-cyan-400'
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Icon (Visible only on screens smaller than medium) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-green-500 hover:text-cyan-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown (Conditionally Rendered) */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-screen border-t border-green-500/30' : 'max-h-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-start">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => handleNavigate(section.id)}
              className={`block w-full text-left py-2 px-3 font-mono text-sm transition-colors ${
                activeSection === section.id
                  ? 'bg-green-500/10 text-green-500'
                  : 'text-cyan-400 hover:bg-black hover:text-green-500'
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}