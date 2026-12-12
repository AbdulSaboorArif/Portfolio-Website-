'use client';

import { useState, useEffect } from 'react';
import { MapPin, Mail } from 'lucide-react';
import { profile } from '@/lib/profile';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const footer = document.querySelector('footer');
    if (footer) {
      observer.observe(footer);
    }

    return () => {
      if (footer) {
        observer.unobserve(footer);
      }
    };
  }, []);

  return (
    <footer className="border-t border-gray-200 dark:border-slate-800/50 bg-white dark:bg-slate-950 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-500 flex items-center justify-center text-lg font-bold flex-shrink-0 transition-all duration-600 hover:rotate-360 active:rotate-360 hover:scale-110 active:scale-110 text-white">
              AS
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white font-bold mb-1">{profile.name}</h3>
              <p className="text-gray-600 dark:text-slate-400 text-sm">
                Building intelligent systems with code and AI
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400 text-sm transition-transform duration-200 hover:translate-x-1 active:translate-x-1">
              <MapPin size={16} className="text-cyan-600 dark:text-cyan-400" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400 text-sm transition-transform duration-200 hover:translate-x-1 active:translate-x-1">
              <Mail size={16} className="text-cyan-600 dark:text-cyan-400" />
              <a href={`mailto:${profile.email}`} className="hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 transition-colors duration-200">
                {profile.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4 md:justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 flex items-center justify-center text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 hover:border-cyan-400 dark:hover:border-cyan-500/50 active:border-cyan-400 dark:active:border-cyan-500/50 transition-all duration-300 hover:scale-110 active:scale-110 hover:rotate-6 active:rotate-6 hover:shadow-lg active:shadow-lg hover:shadow-cyan-500/20 active:shadow-cyan-500/20"
              aria-label="GitHub"
            >
              <GithubIcon width={18} height={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 flex items-center justify-center text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 hover:border-cyan-400 dark:hover:border-cyan-500/50 active:border-cyan-400 dark:active:border-cyan-500/50 transition-all duration-300 hover:scale-110 active:scale-110 hover:-rotate-6 active:-rotate-6 hover:shadow-lg active:shadow-lg hover:shadow-cyan-500/20 active:shadow-cyan-500/20"
              aria-label="LinkedIn"
            >
              <LinkedinIcon width={18} height={18} />
            </a>
          </div>
        </div>

        <div className={`text-center text-gray-500 dark:text-slate-500 text-sm pt-8 border-t border-gray-200 dark:border-slate-800/50 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          © 2026 {profile.name}. Crafted with intent in Karachi.
        </div>
      </div>
    </footer>
  );
}
