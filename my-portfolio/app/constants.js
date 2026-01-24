import { Code2, Cpu, Smartphone, Globe } from 'lucide-react';

export const education = [
  {
    degree: "Bachelor of Software Engineering",
    duration: "Sep 2019 — July 2023",
    institution: "University of the Punjab",
    majors: "Majors: Data Structures & Algorithms, Software Engineering, Operating Systems, Data Science.",
    grade: "GPA: 3.49/4.00"
  },
  {
    degree: "HSSC (Pre-Engineering)",
    duration: "Sep 2016 — Aug 2018",
    institution: "Lahore College for Women University",
    majors: "Majors: Mathematics, Physics, Chemistry.",
    grade: "Grade: A"
  }
];

export const tabs = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },  
];

export const experience = [
  {
    title: "Software Engineer",
    duration: "Aug 2025 — Present",
    company: "Motive",
    description: "Building Fleet Dashboard and Help Center with Angular. Integrating AI Chatbots (Ada, Sierra) and configuring Statsig experiments."
  },
  {
    title: "Software Engineer",
    duration: "Oct 2023 — Aug 2025",
    company: "Dubizzle Labs",
    description: "Built CRM and E-commerce platforms with React, Redux. Delivered 15+ sprints across OLX, Bayut, and Dubizzle tenants."
  },
  {
    title: "Game Development Fellow",
    duration: "June 2021 — Aug 2021",
    company: "Mindstorm Studios",
    description: "Completed a 3-month fellowship in game development. Delivered Mafia Run, a hyper-casual Unity 3D game, continuously improving game design, UI, and experience."
  }
];

export const skills = [
  "Python", "JavaScript", "TypeScript", "C#", "React", "Angular", "Next.js", 
  "Node.js", "Flutter", "FastAPI", "n8n", "LLMs", "NLP", "Generative AI", "NumPy", "Pandas"
];

export const projects = [
  {
    name: "Code Reviewer (Comaa)",
    description: "AI-powered code review tool using Next.js and n8n. Analyzes code in any language, detects issues, provides recommendations, and generates improved code.",
    tech: "JavaScript",
    link: "https://github.com/Fatima-Shahid11/code-reviewer"
  },
  {
    name: "Comics Builder",
    description: "AI-powered comic script generator using Groq API and LLaMA. Generate comic scripts based on any text prompt with customizable page lengths.",
    tech: "JavaScript",
    link: "https://github.com/Fatima-Shahid11/comics-builder"
  },
  {
    name: "Mafia Run",
    description: "Unity 3D hyper casual game developed and delivered during a 3-month fellowship, continuously improving game design, mechanics, and experience.",
    tech: "C#",
    link: "https://github.com/Fatima-Shahid11/mafia-run"
  },
  {
    name: "Womanista",
    description: "Flutter-based mobile application designed to empower women by providing tools for safety, health, awareness, and accessibility.",
    tech: "Dart",
    link: "https://github.com/Fatima-Shahid11/womanista"
  },
  {
    name: "NLP Sentiment Analysis",
    description: "Practice project exploring natural language processing techniques including text classification, sentiment analysis, and language models.",
    tech: "Python",
    link: "https://github.com/Fatima-Shahid11/NLP_Sentiment_Analysis"
  },
  {
    name: "Potato Leaf Health Detection",
    description: "Practice project using CNN and TensorFlow to classify potato leaf conditions from images, supporting early detection for crop management.",
    tech: "Python",
    link: "https://github.com/Fatima-Shahid11/farm_vegetables_health_detection"
  }
];

export const specialties = [
  {
    title: "Software Development",
    description: "Building end-to-end web applications with React, Angular, Next.js, and FastAPI.",
    icon: Code2
  },
  {
    title: "Generative AI",
    description: "Developing AI-powered applications using LLMs, Groq API, and modern generative AI frameworks.",
    icon: Cpu
  },
  {
    title: "Mobile Development",
    description: "Creating cross-platform mobile applications using Flutter and Dart.",
    icon: Smartphone
  },
  {
    title: "Backend & APIs",
    description: "Building robust backends with FastAPI, RESTful APIs, and database integrations.",
    icon: Globe
  }
];