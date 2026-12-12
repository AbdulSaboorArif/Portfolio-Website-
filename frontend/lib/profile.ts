export type ServiceIcon = 'Code' | 'Bot' | 'Workflow' | 'Database';

export interface Service {
  icon: ServiceIcon;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  status?: 'private' | 'in-development';
  featured?: boolean;
}

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  side: 'left' | 'right';
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const profile = {
  name: 'Abdul Saboor Arif',
  firstName: 'Abdul Saboor',
  title: 'Full Stack Developer & AI Automation Engineer',
  availability: 'Available for new projects',
  location: 'Karachi, Sindh, Pakistan',
  email: 'abdulsaboorarif73@gmail.com',
  github: 'https://github.com/AbdulSaboorArif',
  linkedin: 'https://www.linkedin.com/in/abdulsaboor-arif/',
  portfolio: 'https://portfolio-website-weld-beta.vercel.app',

  summary:
    'Full Stack Developer and AI Automation Engineer who builds web applications, AI agents, chatbots, voice assistants, and workflow automations. Skilled in Next.js, React, TypeScript, Python, FastAPI, MySQL, OpenAI, Claude, MCP, Linux, AWS, and n8n. Focused on clean architecture, responsive interfaces, and automation that reduces manual work.',

  roles: [
    'Full Stack Developer',
    'AI Automation Engineer',
    'AI Agent Developer',
    'AI Chatbot Developer',
    'Voice AI Builder',
    'n8n Automation Specialist',
  ],

  about: {
    education: 'Computer Science Student at SMIU',
    bio: "I'm Abdul Saboor Arif, a Computer Science student at Sindh Madressatul Islam University (SMIU) and a Full Stack Developer & AI Automation Engineer. I build production-ready web applications with Next.js, React, TypeScript, Python, and FastAPI, and I design AI agents, chatbots, voice assistants, and n8n automations that solve real business problems.",
    expertise: [
      'Building responsive full-stack applications with Next.js, React, TypeScript, and Tailwind CSS',
      'Developing AI agents, chatbots, and RAG applications using OpenAI and Claude',
      'Building voice AI assistants and n8n workflow automations for business operations',
      'Designing backend services and REST APIs with Python, FastAPI, and MySQL',
    ],
    closing:
      'My focus is simple: ship reliable software that looks professional, works across devices, and saves people time through automation.',
  },

  services: [
    {
      icon: 'Code',
      title: 'Full Stack Development',
      description:
        'End-to-end web applications with Next.js, React, TypeScript, Tailwind CSS, and Python backends.',
    },
    {
      icon: 'Bot',
      title: 'AI Agents & Chatbots',
      description:
        'AI agents, RAG chatbots, and assistants that answer questions, automate tasks, and support real workflows.',
    },
    {
      icon: 'Workflow',
      title: 'Voice AI & Automation',
      description:
        'Voice AI assistants and n8n workflows that connect APIs, databases, and business tools.',
    },
    {
      icon: 'Database',
      title: 'Backend & API Integration',
      description:
        'FastAPI services, REST APIs, MySQL data models, and integrations with third-party platforms.',
    },
  ] satisfies Service[],

  skillCategories: [
    {
      title: 'Frontend',
      skills: ['Next.js', 'React', 'TypeScript'],
    },
    {
      title: 'Backend & Data',
      skills: ['Python', 'FastAPI', 'MySQL', 'REST APIs'],
    },
    {
      title: 'AI & Agents',
      skills: ['OpenAI', 'Claude', 'RAG', 'AI Agents', 'AI Chatbots', 'MCP'],
    },
    {
      title: 'Automation & Tools',
      skills: ['n8n', 'Docker', 'Linux', 'AWS', 'GitHub', 'Google Sheets', 'Airtable'],
    },
  ] satisfies SkillCategory[],

  skillsProficiency: [
    { name: 'Next.js', percentage: 95 },
    { name: 'React', percentage: 92 },
    { name: 'TypeScript', percentage: 88 },
    { name: 'Python', percentage: 90 },
    { name: 'FastAPI', percentage: 85 },
    { name: 'MySQL', percentage: 82 },
    { name: 'OpenAI Agents', percentage: 88 },
    { name: 'Docker', percentage: 80 },
    { name: 'n8n', percentage: 85 },
    { name: 'Linux', percentage: 85 },
    { name: 'AWS', percentage: 80 },
    { name: 'MCP', percentage: 82 },
  ],

  techMarquee: [
    'Next.js',
    'React',
    'TypeScript',
    'Python',
    'FastAPI',
    'MySQL',
    'OpenAI',
    'n8n',
    'Docker',
    'Linux',
    'AWS',
    'MCP',
    'GitHub',
    'REST APIs',
    'Google Sheets',
    'Airtable',
  ],

  projects: [
    {
      id: 'real-estate-voice',
      title: 'Real Estate AI Voice Receptionist',
      category: 'VOICE AI / AUTOMATION',
      description:
        'AI voice receptionist for real estate agencies that answers customer calls, understands property requirements, searches available listings, shares property details, collects caller names and phone numbers as leads in Google Sheets, and handles property visit requests — 24/7. Includes custom search_property and save_lead tools.',
      tags: ['Vapi', 'n8n', 'Groq', 'ElevenLabs', 'Google Sheets', 'Webhooks', 'Postman'],
      featured: true,
    },
    {
      id: 'doctor-ai',
      title: 'Doctor AI Assistant - Voice Appointment Booking',
      category: 'VOICE AI / MCP',
      description:
        'Voice-based AI assistant for clinics that talks with patients in natural speech, converts voice to text, understands requests, checks scheduling information, and books, updates, or cancels appointments through Google Calendar using MCP.',
      tags: ['Python', 'Gradio', 'Deepgram', 'Next.js', 'MCP', 'Google Calendar'],
      featured: true,
    },
    {
      id: 'real-estate-website',
      title: 'Real Estate Platform with AI Chatbot',
      category: 'FULL-STACK + AI',
      description:
        'Complete real estate platform with an intelligent chatbot for property recommendations and customer inquiries, built with a Next.js frontend, FastAPI backend, and MySQL database.',
      tags: ['Next.js', 'FastAPI', 'RAG', 'MySQL', 'AI Chatbot'],
      live: 'https://real-estate-website-snowy-eight.vercel.app/',
      featured: true,
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Website',
      category: 'FULL-STACK',
      description:
        'Full-stack e-commerce website with product browsing, cart, checkout, and a responsive storefront built with Next.js and TypeScript.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'E-commerce'],
      github: 'https://github.com/AbdulSaboorArif/Final-Project-Ecommerce-Website',
      live: 'https://final-project-ecommerce-website.vercel.app',
      featured: true,
    },
    {
      id: 'islamic-rag-chatbot',
      title: 'Islamic RAG Chatbot',
      category: 'RAG / AI',
      description:
        'Document-based Islamic chatbot that retrieves relevant knowledge from a source, feeds it to the AI model, and returns contextual answers. Built for customer support, website assistants, and document-based question answering.',
      tags: ['Python', 'OpenAI API', 'Claude API', 'RAG', 'REST APIs'],
    },
    {
      id: 'real-estate-chatbot',
      title: 'Real Estate AI Chatbot',
      category: 'AI CHATBOT',
      description:
        'Real-estate-focused conversational chatbot that helps property customers explore listings and get answers through an AI chat interface.',
      tags: ['Python', 'OpenAI / Claude', 'APIs', 'RAG', 'AI Chatbot'],
      github: 'https://github.com/AbdulSaboorArif/Real-Estate-Chatbot',
    },
  ] as Project[],

  experience: [
    {
      id: 'freelance',
      title: 'Freelance Full Stack Developer & AI Automation Engineer',
      subtitle: 'Freelance · Remote',
      period: '2023 – Present',
      description:
        'Building full-stack web applications, AI agents, chatbots, voice assistants, and n8n automations. Working across Next.js, React, TypeScript, Python, FastAPI, MySQL, OpenAI, Claude, Docker, and REST APIs.',
      side: 'right',
    },
    {
      id: 'education',
      title: 'Bachelor of Science in Computer Science',
      subtitle: 'Sindh Madressatul Islam University (SMIU)',
      period: '2022 – Present',
      description:
        'Studying computer science fundamentals while building production projects in full-stack development and applied AI.',
      side: 'left',
    },
  ] satisfies TimelineItem[],

  learning:
    'Currently expanding skills in AWS cloud deployment, Linux server administration, and MCP-based integrations.',

  cv: {
    fileName: 'Abdul-Saboor-CV.pdf',
    summary:
      'Full Stack Developer and AI Automation Engineer who builds web applications, AI agents, voice assistants, and workflow automations. Skilled in Next.js, React, TypeScript, Python, FastAPI, MySQL, OpenAI, Claude, MCP, Linux, AWS, and n8n. Works on clean architecture, responsive interfaces, and automation that reduces manual work.',
    experienceBullets: [
      'Built full-stack web applications with Next.js, React, TypeScript, Python, FastAPI, and MySQL, including an e-commerce storefront and a real estate platform with an AI chatbot.',
      'Developed AI voice agents and chatbots with OpenAI, Claude, Vapi, Deepgram, Groq, and ElevenLabs, including a real estate receptionist and a clinic appointment assistant.',
      'Automated business workflows with n8n, Google Sheets, Airtable, REST APIs, webhooks, and MCP integrations to reduce manual data entry and response time.',
      'Deployed and maintained applications on Vercel, Linux, and AWS with responsive, SEO-friendly interfaces and documented API integrations.',
    ],
    projectIds: [
      'real-estate-voice',
      'doctor-ai',
      'real-estate-website',
      'ecommerce',
      'islamic-rag-chatbot',
      'real-estate-chatbot',
    ],
  },

  seo: {
    title: 'Abdul Saboor Arif | Full Stack Developer & AI Automation Engineer',
    description:
      'Full Stack Developer and AI Automation Engineer building web applications, AI agents, chatbots, voice assistants, and n8n automations with Next.js, Python, FastAPI, and modern AI tools.',
    keywords: [
      'Full Stack Developer',
      'AI Automation Engineer',
      'AI Agents',
      'AI Chatbots',
      'Voice AI',
      'n8n Automation',
      'RAG Applications',
      'Next.js',
      'React',
      'TypeScript',
      'Python',
      'FastAPI',
      'MySQL',
      'OpenAI',
      'Claude',
      'Docker',
      'REST APIs',
    ],
    ogDescription: 'Full Stack Developer & AI Automation Engineer',
  },

  navLinks: [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Services', id: 'services' },
    { name: 'Featured Projects', id: 'work' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' },
  ],
};

export type Profile = typeof profile;
