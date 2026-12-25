/**
 * Core identity, bio, availability, contact details, coding profiles, and replaceable avatar slot.
 * All information is strictly preserved from the original repository (index.html + README.md).
 */
export const profile = {
  brand: 'Prudhvi',
  name: 'Prudhvi Raju Mareedu',
  fullName: 'Mareedu Prudhvi Raju',
  roleHeadline: 'Software Developer | AI/ML Enthusiast | Full Stack Developer',
  roleSegments: ['Software Developer', 'AI/ML Enthusiast', 'Full Stack Developer'],
  availability: {
    active: true,
    label: 'Available for opportunities',
  },
  heroSummary:
    'I am a 2026 B.Tech graduate in Information Technology, passionate about building practical software systems, full-stack applications, and intelligent solutions using Artificial Intelligence and Machine Learning.',
  about: {
    title: 'Get to know me better',
    paragraphs: [
      'I am a B.Tech graduate in Information Technology with a strong interest in software development, artificial intelligence, machine learning and cloud technologies.',
      'I enjoy developing practical applications using modern technologies and continuously improving my programming, problem-solving and development skills.',
      'My goal is to contribute to innovative software solutions while growing as a professional developer.',
    ],
    objective:
      'To begin my career as a software professional where I can apply my programming, full-stack development and AI/ML knowledge to real-world problems while continuously learning new technologies and contributing to innovative software solutions.',
    details: [
      { label: 'Name', value: 'Mareedu Prudhvi Raju', icon: 'user' },
      { label: 'Email', value: 'prudhvimareedu89@gmail.com', icon: 'mail', href: 'mailto:prudhvimareedu89@gmail.com' },
      { label: 'Location', value: 'Vijayawada, Andhra Pradesh, India', icon: 'map-pin' },
    ],
  },
  // Factual highlight cards preserved directly from original portfolio
  highlights: [
    { value: '8.52', label: 'CGPA', sublabel: 'B.Tech IT' },
    { value: '2026', label: 'Graduate', sublabel: 'PVPSIT' },
    { value: 'MERN', label: 'Internship', sublabel: 'APSCHE' },
    { value: 'AI/ML', label: 'Interest', sublabel: 'Deep RL & CV' },
  ],
  email: 'prudhvimareedu89@gmail.com',
  location: 'Vijayawada, Andhra Pradesh, India',
  portfolioUrl: 'https://prudhvimareedu.github.io/portfolio/',
  // Replace `src` with 'images/profile/profile-photo.webp' once you drop your real portrait in public/images/profile/
  avatar: {
    src: 'images/profile/avatar-placeholder.svg',
    fallbackSrc: 'images/profile/avatar-placeholder.svg',
    alt: 'Temporary developer avatar placeholder for Mareedu Prudhvi Raju',
    isPlaceholder: true,
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@prudhvimareedu',
      url: 'https://github.com/prudhvimareedu',
      icon: 'github',
      category: 'code',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'prudhvi-mareedu',
      url: 'https://www.linkedin.com/in/prudhvi-mareedu-a79173314/',
      icon: 'linkedin',
      category: 'social',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'M_Prudhvi_',
      url: 'https://leetcode.com/u/M_Prudhvi_/',
      icon: 'leetcode',
      category: 'competitive',
    },
    {
      id: 'codechef',
      label: 'CodeChef',
      handle: 'prudhvi1266',
      url: 'https://www.codechef.com/users/prudhvi1266',
      icon: 'codechef',
      category: 'competitive',
    },
    {
      id: 'smartinterviews',
      label: 'Smart Interviews',
      handle: '22501a1266',
      url: 'https://smartinterviews.in/profile/22501a1266',
      icon: 'smartinterviews',
      category: 'competitive',
    },
  ],
  interests: [
    'Software Development',
    'Full Stack Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Deep Reinforcement Learning',
    'Computer Vision',
    'Cloud Computing',
    'REST API Development',
    'Database Management',
    'Problem Solving',
  ],
};
