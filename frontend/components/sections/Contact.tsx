'use client';

import { useState, useEffect } from 'react';
import { MapPin, Mail, Send, CheckCircle, XCircle } from 'lucide-react';
import { profile } from '@/lib/profile';
import { GithubIcon, LinkedinIcon } from '@/components/ui/SocialIcons';

type SubmitStatus = 'idle' | 'success' | 'email' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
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

    const section = document.getElementById('contact');
    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  const openEmailFallback = () => {
    const subject = encodeURIComponent(formData.subject || 'Project inquiry');
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitStatus('email');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const apiUrl =
      process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === 'development' ? 'http://localhost:8001' : '');

    if (!apiUrl) {
      openEmailFallback();
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      openEmailFallback();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gray-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Let&apos;s build something{' '}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-cyan-400 dark:to-blue-500 bg-clip-text text-transparent">
                intelligent
              </span>
              .
            </h2>
            <p className="text-gray-600 dark:text-slate-400 text-lg mb-8">
              Have a project in mind? Let&apos;s discuss how we can work together to bring your ideas to life.
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 rounded-2xl p-4 flex items-center gap-4 group cursor-pointer transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 hover:border-cyan-400 dark:hover:border-cyan-500/30 active:border-cyan-400 dark:active:border-cyan-500/30 hover:shadow-lg active:shadow-lg hover:shadow-cyan-500/10 active:shadow-cyan-500/10">
                <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-500/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-active:scale-110 group-hover:rotate-360 group-active:rotate-360">
                  <Mail size={20} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-slate-500 mb-1">Email</div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-gray-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 transition-colors duration-200"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 rounded-2xl p-4 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 active:-translate-y-1 hover:border-cyan-400 dark:hover:border-cyan-500/30 active:border-cyan-400 dark:active:border-cyan-500/30 hover:shadow-lg active:shadow-lg hover:shadow-cyan-500/10 active:shadow-cyan-500/10">
                <div className="w-10 h-10 rounded-lg bg-cyan-100 dark:bg-cyan-500/10 flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:scale-110 active:scale-110 hover:-translate-y-1 active:-translate-y-1">
                  <MapPin size={20} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-slate-500 mb-1">Location</div>
                  <div className="text-gray-900 dark:text-white">{profile.location}</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 rounded-lg text-gray-900 dark:text-white hover:border-cyan-400 dark:hover:border-cyan-500/50 active:border-cyan-400 dark:active:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 transition-all duration-300 hover:scale-105 active:scale-105"
              >
                <GithubIcon width={20} height={20} />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 rounded-lg text-gray-900 dark:text-white hover:border-cyan-400 dark:hover:border-cyan-500/50 active:border-cyan-400 dark:active:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400 active:text-cyan-600 dark:active:text-cyan-400 transition-all duration-300 hover:scale-105 active:scale-105"
              >
                <LinkedinIcon width={20} height={20} />
                LinkedIn
              </a>
            </div>
          </div>

          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800/50 rounded-2xl p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="w-full">
                    <input
                      name="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700/50 rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                    />
                  </div>
                  <div className="w-full">
                    <input
                      name="email"
                      type="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700/50 rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                    />
                  </div>
                </div>
                <input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700/50 rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
                />
                <textarea
                  name="message"
                  placeholder="Your message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-950 border border-gray-300 dark:border-slate-700/50 rounded-lg text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300 resize-none"
                />

                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 text-green-500 dark:text-green-400 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                    <CheckCircle size={16} />
                    Message sent successfully!
                  </div>
                )}
                {submitStatus === 'email' && (
                  <div className="flex items-center gap-2 text-green-500 dark:text-green-400 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                    <CheckCircle size={16} />
                    Opening your email app with the message ready to send.
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 text-red-500 dark:text-red-400 text-sm animate-in fade-in slide-in-from-top-2 duration-300">
                    <XCircle size={16} />
                    Failed to send message. Please email me directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 active:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/30"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin">
                        <Send size={18} />
                      </div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
