// No icon imports - just pure data

export const skills = {
  frontend: [
    { name: 'React.js', level: 85, color: '#61DAFB' },
    { name: 'JavaScript', level: 80, color: '#F7DF1E' },
    { name: 'HTML5', level: 85, color: '#E34F26' },
    { name: 'CSS3', level: 80, color: '#1572B6' },
    { name: 'Tailwind CSS', level: 75, color: '#06B6D4' },
  ],
  backend: [
    { name: 'Python', level: 85, color: '#3776AB' },
    { name: 'Java', level: 75, color: '#007396' },
    { name: 'FastAPI', level: 80, color: '#009688' },
    { name: 'REST APIs', level: 85, color: '#00ACC1' },
  ],
  tools: [
    { name: 'Git', level: 80, color: '#F05032' },
    { name: 'GitHub', level: 85, color: '#181717' },
    { name: 'Postman', level: 80, color: '#FF6C37' },
    { name: 'MySQL', level: 75, color: '#4479A1' },
  ],
  ai: [
    { name: 'Machine Learning', level: 75, color: '#FF6F00' },
    { name: 'OpenCV', level: 70, color: '#5C3EE8' },
    { name: 'YOLOv8', level: 75, color: '#00BCD4' },
    { name: 'NLP', level: 70, color: '#9C27B0' },
  ]
}

export const experiences = [
  {
    company: 'VDart Academy',
    role: 'Full Stack Development Intern',
   
    description: [
      'Built production-ready full-stack applications using React.js and FastAPI',
      'Implemented JWT authentication and WebSocket-based real-time features',
      'Collaborated with team on code reviews and agile development practices'
    ],
    tech: ['React.js', 'FastAPI', 'WebSockets', 'JWT']
  },
  {
    company: 'Infosys Springboard',
    role: 'AI/ML Intern',
    
    description: [
      'Completed certifications in Generative AI, NLP, and Prompt Engineering',
      'Developed AI-powered solutions for real-world business problems',
      'Applied GPT models for text generation and analysis tasks'
    ],
    tech: ['Python', 'GPT', 'NLP', 'Generative AI']
  }
]

export const projects = [
  {
    title: 'AI Cyber Threat Monitoring Platform',
    description: 'Real-time system log analysis platform detecting cyber threats including SQL injection, malware, and brute force attacks with 97.5% accuracy.',
    tech: ['FastAPI', 'React.js', 'Python', 'Machine Learning', 'WebSockets', 'JWT'],
    image: null,
    github: 'https://github.com/SharmilaSugumar/cyber-threat-platform',
    live: null,
    features: [
      'Hybrid ML model (SVM + Random Forest) achieving 97.5% accuracy',
      'Real-time WebSocket monitoring dashboard',
      'JWT authentication and role-based access'
    ]
  },
  {
    title: 'AI Intelligent Anomaly Detection System',
    description: 'Computer vision system using YOLOv8 for real-time anomaly detection with behavior-based classification and reduced false positives.',
    tech: ['Python', 'OpenCV', 'YOLOv8', 'FastAPI', 'React.js'],
    image: null,
    github: 'https://github.com/SharmilaSugumar/anomaly-detection',
    live: null,
    features: [
      'Real-time video processing with YOLOv8',
      'Behavior-based anomaly classification',
      'Interactive monitoring dashboard'
    ]
  }
]

export const achievements = [
  {
    title: 'HackQuest 2K26 Hackathon',
    description: 'Ranked 78 out of 336 participants in competitive programming event',
    icon: '🏆',
    date: '2026'
  },
  {
    title: 'Agentic & Generative AI Workshop',
    organization: 'NIT Trichy',
    description: 'Advanced workshop on AI agents and generative models',
    icon: '🤖',
    date: '2025'
  },
  {
    title: 'AI Tools Workshop',
    organization: 'IIT Madras',
    description: 'Hands-on workshop on modern AI tools and frameworks',
    icon: '⚡',
    date: '2024'
  }
]

export const certifications = [
  'Full Stack Development Internship — VDart Academy',
  'Data Structures in C — University of Michigan (Coursera)',
  'HTML — Great Learning',
  '5G/B5G Core Networks — SRM IST & National Formosa University',
  'Generative AI — Infosys',
  'NLP — Infosys',
  'GPT & Prompt Engineering — Infosys',
  'AI for Software Engineering — Infosys'
]

export const socialLinks = {
  github: 'https://github.com/SharmilaSugumar',
  leetcode: 'https://leetcode.com/SharmilaSugumar',
  hackerrank: 'https://www.hackerrank.com/sharmila05oct',
  email: 'sharmila05oct@gmail.com'
}