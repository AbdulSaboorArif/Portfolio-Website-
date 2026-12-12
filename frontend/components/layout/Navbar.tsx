'use client';

import { useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '@/lib/profile';
import CVButton from '@/components/ui/CVButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, 'home')}
            aria-label={`${profile.firstName} home`}
            className="flex items-center gap-2 group transition-transform duration-200 hover:scale-105"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
              AS
            </div>
            <span className="hidden sm:block text-gray-900 dark:text-white font-bold text-lg transition-colors duration-300">
              {profile.firstName}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {profile.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => handleNavClick(event, link.id)}
                className="px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-cyan-400 transition-colors duration-200 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CVButton
              label="Download CV"
              className="hidden md:flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full font-medium text-sm shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 active:shadow-purple-500/40 transition-all duration-300 hover:scale-105 active:scale-105 disabled:opacity-60 disabled:cursor-wait"
            />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 transition-colors duration-200"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 dark:border-slate-800">
            {profile.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => handleNavClick(event, link.id)}
                className="block w-full text-left px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <CVButton
              label="Download CV"
              className="mt-2 flex w-full items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-105 disabled:opacity-60 disabled:cursor-wait"
            />
          </div>
        )}
      </div>
    </nav>
  );
}
