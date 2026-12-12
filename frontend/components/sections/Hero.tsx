'use client';

import { useState, useEffect, type MouseEvent } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { profile } from '@/lib/profile';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';
import CVButton from '@/components/ui/CVButton';

function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
  event.preventDefault();
  scrollToSection(sectionId);
}

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentSkillIndex((prev) => (prev + 1) % profile.roles.length);
        setIsTyping(true);
      }, 300);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 pb-16 relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors">
      <div className="absolute inset-0 opacity-30 dark:opacity-40 bg-[radial-gradient(circle_at_30%_50%,rgba(168,85,247,0.15),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(6,182,212,0.15),transparent_50%)]"></div>

      <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-80 md:h-80 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 md:w-[28rem] md:h-[28rem] bg-cyan-500/10 dark:bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-emerald-500/8 dark:bg-emerald-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="absolute top-1/4 left-[15%] text-5xl md:text-6xl lg:text-7xl font-mono text-purple-400/20 dark:text-purple-400/30 hidden md:block animate-bounce" style={{ animationDuration: '6s' }}>
        &lt;&gt;
      </div>
      <div className="absolute top-1/3 right-[12%] text-6xl md:text-7xl lg:text-8xl font-mono text-cyan-400/20 dark:text-cyan-400/30 hidden md:block animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}>
        &#123;&#125;
      </div>
      <div className="absolute bottom-1/3 left-[10%] text-4xl md:text-5xl lg:text-6xl font-mono text-emerald-400/20 dark:text-emerald-400/30 hidden md:block animate-bounce" style={{ animationDuration: '7s', animationDelay: '0.5s' }}>
        &lt;/&gt;
      </div>
      <div className="absolute bottom-1/4 right-[18%] text-5xl md:text-6xl lg:text-7xl font-mono text-purple-400/15 dark:text-purple-400/25 hidden md:block animate-bounce" style={{ animationDuration: '19s', animationDelay: '1.5s' }}>
        &#123; &#125;
      </div>

      <div className="max-w-7xl mx-auto w-full justify-center items-center gap-8 flex flex-col lg:flex-row">
        <div className="items-center">
          <div className={`text-center lg:text-left order-2 lg:order-1 px-2 sm:px-0 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-800/70 backdrop-blur-sm border border-emerald-500/50 rounded-full mb-6 lg:mb-8 relative shadow-lg shadow-emerald-500/20">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-xs sm:text-sm text-gray-700 dark:text-slate-300 tracking-wide font-medium uppercase">
                {profile.availability}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-4 lg:mb-6">
              Hello, I&apos;m {profile.firstName}
            </h1>
            <div className="text-xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-4xl font-extrabold leading-tight mb-4 lg:mb-6">
              <span className={`block bg-gradient-to-r from-purple-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent drop-shadow-2xl transition-all duration-300 ${isTyping ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
                {profile.roles[currentSkillIndex]}
              </span>
            </div>
            <p className="text-gray-700 dark:text-slate-300 text-lg sm:text-xl md:text-2xl lg:text-2xl leading-relaxed mb-12 max-w-2xl">
              I build full-stack web applications, AI agents, chatbots, and automations that help businesses move faster.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 mb-8 lg:mb-10">
              <a
                href="#work"
                onClick={(event) => handleSectionClick(event, 'work')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 text-white rounded-full font-medium shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 active:shadow-purple-500/50 transition-all duration-300 hover:scale-105 active:scale-105"
              >
                View featured projects
                <ArrowRight size={18} />
              </a>
              <CVButton
                label="Download CV"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-emerald-500/50 hover:border-emerald-400 active:border-emerald-400 hover:bg-emerald-500/10 active:bg-emerald-500/10 text-gray-900 dark:text-white rounded-full font-medium backdrop-blur-sm bg-gray-100/50 dark:bg-slate-900/50 transition-all duration-300 hover:scale-105 active:scale-105 disabled:opacity-60 disabled:cursor-wait"
              />
              <a
                href="#contact"
                onClick={(event) => handleSectionClick(event, 'contact')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 border border-cyan-500/50 hover:border-cyan-400 active:border-cyan-400 hover:bg-cyan-500/10 active:bg-cyan-500/10 text-gray-900 dark:text-white rounded-full font-medium backdrop-blur-sm bg-gray-100/50 dark:bg-slate-900/50 transition-all duration-300 hover:scale-105 active:scale-105"
              >
                <Sparkles size={18} />
                Hire me
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-100 dark:bg-slate-800/70 border border-gray-300 dark:border-slate-600/70 flex items-center justify-center text-gray-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 active:text-emerald-500 dark:active:text-emerald-400 hover:border-emerald-400/70 active:border-emerald-400/70 hover:bg-gray-200 dark:hover:bg-slate-800 active:bg-gray-200 dark:active:bg-slate-800 transition-all duration-300 backdrop-blur-sm hover:scale-110 active:scale-110 hover:shadow-lg active:shadow-lg hover:shadow-emerald-500/20 active:shadow-emerald-500/20"
                aria-label="GitHub"
              >
                <GithubIcon width={22} height={22} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-gray-100 dark:bg-slate-800/70 border border-gray-300 dark:border-slate-600/70 flex items-center justify-center text-gray-600 dark:text-slate-300 hover:text-cyan-500 dark:hover:text-cyan-400 active:text-cyan-500 dark:active:text-cyan-400 hover:border-cyan-400/70 active:border-cyan-400/70 hover:bg-gray-200 dark:hover:bg-slate-800 active:bg-gray-200 dark:active:bg-slate-800 transition-all duration-300 backdrop-blur-sm hover:scale-110 active:scale-110 hover:shadow-lg active:shadow-lg hover:shadow-cyan-500/20 active:shadow-cyan-500/20"
                aria-label="LinkedIn"
              >
                <LinkedinIcon width={22} height={22} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
