export interface Project {
  id: string;
  title: string;
  category: 'web' | 'roblox';
  tags: string[];
  description: string;
  longDescription: string;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  robloxUrl?: string;
  features?: string[];
}

export interface SkillGroup {
  category: string;
  iconName: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactInfo {
  type: string;
  label: string;
  value: string;
  link: string;
  icon: string;
}

export const HERO_DATA = {
  name: "AREN.dev",
  author: "Arga Miftachul Alifta",
  avatar: "/images/aren.jpg",
  bio: "Hey there! I'm a Roblox Developer & Web Developer passionate about creating engaging games and sleek web applications.\n\nI love building with Luau Scripting & Roblox Studio map design, alongside crafting responsive, clean, and high-performance web experiences.",
  role: "Roblox Dev & Web Dev",
  focus: "Roblox Studio & Web Apps",
  location: "Available Remotely"
};

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: "Roblox Development",
    iconName: "Gamepad2",
    skills: ["Roblox Studio", "Luau Scripting", "Map Building", "Lighting & Atmosphere", "Custom UI", "Game Mechanics", "Optimization"]
  },
  {
    category: "Web Development",
    iconName: "Code2",
    skills: ["HTML & CSS", "JavaScript", "React", "TypeScript", "Vite", "PHP / Laravel", "Node.js", "Tailwind CSS"]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "modern-web-app",
    title: "Modern Web Application",
    category: "web",
    tags: ["React", "Node.js", "TypeScript", "Tailwind"],
    description: "A full stack web application featuring secure user authentication, real-time data processing, and a responsive interface.",
    longDescription: "Built with modern architecture including React 18, TypeScript, and a scalable API backend. Designed for lightning-fast responsiveness, real-time state management, dark mode accessibility, and seamless UI/UX workflows.",
    image: "/images/web_preview.jpg",
    demoUrl: "https://vercel.com/aren-dev",
    githubUrl: "https://github.com/Graxx-ix",
    features: [
      "JWT Authentication & Role-based Access",
      "Real-time Dashboard Analytics",
      "Optimized State Management with React Context / Query",
      "Glassmorphism UI Component Library"
    ]
  },
  {
    id: "dynamic-landing-page",
    title: "Dynamic Web Application UI",
    category: "web",
    tags: ["HTML/CSS", "JS", "Vite", "Animation"],
    description: "A high-performance, visually stunning web interface optimized for conversion and seamless user experience across devices.",
    longDescription: "A sleek, conversion-oriented web app designed for modern tech products. Features fluid micro-animations, fast lazy-loading assets, interactive components, and full accessibility compliance.",
    image: "/images/app.png",
    demoUrl: "https://vercel.com/aren-dev",
    githubUrl: "https://github.com/Graxx-ix",
    features: [
      "60 FPS Smooth Scroll Animations",
      "Interactive 3D Hover Cards",
      "SEO Meta & OpenGraph Integration",
      "Contact Form Integration with Instant Validation"
    ]
  },
  {
    id: "the-port-roblox",
    title: "The Port - Roblox Game",
    category: "roblox",
    tags: ["Lua", "Roblox Studio", "DataStoreService", "Custom UI"],
    description: "A comprehensive Roblox game featuring custom combat systems, expansive port map design, and persistent player data.",
    longDescription: "Engineered high-performance Luau scripts powering modular inventory systems, procedural enemy AI, custom leaderstats, quest trackers, and developer product monetization loops with zero memory leaks.",
    image: "/images/devroblox1.png",
    robloxUrl: "https://www.roblox.com/share?code=cdcb2ede73a1f044bc19dfefdd182eeb&type=ExperienceDetails&stamp=1788505315965",
    features: [
      "Custom DataStore & Serialization System",
      "Optimized Client-Server Replication Protocol",
      "Custom Animated UI & Particle VFX",
      "Gamepass & In-Game Monetization Economy"
    ]
  },
  {
    id: "sky-garden-club-roblox",
    title: "Sky Garden Club - Roblox Environment",
    category: "roblox",
    tags: ["Roblox Studio", "Lua Scripting", "3D Building", "VFX"],
    description: "Advanced environment design and mechanics scripting for Sky Garden Club inside Roblox Studio.",
    longDescription: "Custom 3D environment architecture paired with Lua game scripts. Features dynamic lighting, custom camera systems, character animation triggers, and highly optimized level design.",
    image: "/images/devroblox2.png",
    robloxUrl: "https://www.roblox.com/share?code=189c4fa2e878794bbcc4a0911f94728d&type=ExperienceDetails&stamp=1788505347468",
    features: [
      "Advanced Lighting & Atmosphere Setup",
      "Custom Rigging & Character Mechanics",
      "Interactive Object & NPC Scripting",
      "Performance-tuned Level Assets"
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Junior Full-Stack Developer",
    period: "2024 – Present",
    description: "Developed various web applications and studio sites for clients using React, Laravel, and modern web technologies.",
    tags: ["React", "Laravel", "TypeScript", "Node.js"]
  },
  {
    role: "Roblox Game Scripter & Builder",
    period: "2025 – Present",
    description: "Architected complex game systems, built immersive environments, and generated steady revenue through successful game monetization strategies.",
    tags: ["Advanced Scripting", "Map Building", "UI Integration", "Monetization"]
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "roblox-scripting",
    title: "Roblox Scripting",
    description: "Interactive system programming in Lua.",
    icon: "Code"
  },
  {
    id: "map-building",
    title: "Map Building",
    description: "Immersive 3D environments for the metaverse.",
    icon: "Box"
  },
  {
    id: "animation-maker",
    title: "Animation Maker",
    description: "Rigged character and object animations.",
    icon: "Zap"
  },
  {
    id: "web-dev",
    title: "Web Dev",
    description: "Static and Dynamic websites.",
    icon: "Globe"
  }
];

export const CONTACT_DATA: ContactInfo[] = [
  {
    type: "WHATSAPP",
    label: "WhatsApp",
    value: "081238876144",
    link: "https://wa.me/6281238876144",
    icon: "Phone"
  },
  {
    type: "EMAIL",
    label: "Email",
    value: "argaalifta1@gmail.com",
    link: "mailto:argaalifta1@gmail.com",
    icon: "Mail"
  },
  {
    type: "VERCEL",
    label: "Vercel",
    value: "aren-dev",
    link: "https://vercel.com/aren-dev",
    icon: "Globe"
  },
  {
    type: "GITHUB",
    label: "GitHub",
    value: "@Graxx-ix",
    link: "https://github.com/Graxx-ix",
    icon: "Github"
  }
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  projectNote: string;
  date: string;
  proofImage: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "kaizen-testi",
    name: "Kaizen武士",
    role: "Roblox Game Client / Partner",
    content: "jer gg, gw smlm cari inspirasi di game lain, keren bgt",
    projectNote: "Lighting Optimization & Game Loading Speed Performance",
    date: "July 23, 2026",
    proofImage: "/images/testimoni_kaizen.png"
  }
];
