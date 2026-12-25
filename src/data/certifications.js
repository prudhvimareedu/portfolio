/**
 * Verified certificates migrated from IMAGES/ to public/certificates/ with URL-safe filenames.
 * Dates, issuers, and Smart Coder rank were read directly from the certificate images.
 */
export const certifications = [
  {
    id: 'cisco-cybersecurity',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    issuerDetail: 'Cisco Networking Academy',
    issuedDate: '08 Oct 2023',
    category: 'Cybersecurity',
    image: 'certificates/cisco-cybersecurity.jpg',
    alt: 'Introduction to Cybersecurity certificate from Cisco Networking Academy',
  },
  {
    id: 'infosys-cpp',
    title: 'Programming Using C++',
    issuer: 'Infosys Springboard',
    issuerDetail: 'Infosys Limited',
    issuedDate: '19 Feb 2024',
    category: 'Programming',
    image: 'certificates/infosys-cpp.png',
    alt: 'Programming Using C++ certificate from Infosys Springboard',
  },
  {
    id: 'infosys-java',
    title: 'Java Programming Fundamentals',
    issuer: 'Infosys Springboard',
    issuerDetail: 'Infosys Limited',
    issuedDate: '09 May 2025',
    category: 'Programming',
    image: 'certificates/infosys-java.png',
    alt: 'Java Programming Fundamentals certificate from Infosys Springboard',
  },
  {
    id: 'infosys-python-intro',
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    issuerDetail: 'Infosys Limited',
    issuedDate: '15 Jul 2024',
    category: 'Programming',
    image: 'certificates/infosys-python-intro.png',
    alt: 'Introduction to Python certificate from Infosys Springboard',
  },
  {
    id: 'infosys-python-basics',
    title: 'Basics of Python',
    issuer: 'Infosys Springboard',
    issuerDetail: 'Infosys Limited',
    issuedDate: '17 Jul 2024',
    category: 'Programming',
    image: 'certificates/infosys-python-basics.png',
    alt: 'Basics of Python certificate from Infosys Springboard',
  },
  {
    id: 'smart-interviews-smart-coder',
    title: 'Smart Coder',
    issuer: 'Smart Interviews',
    issuerDetail: 'Bronze Certified • Global Rank 21885 / 45713',
    issuedDate: '2024',
    category: 'DSA & Problem Solving',
    image: 'certificates/smart-interviews-smart-coder.png',
    alt: 'Smart Coder Bronze certificate from Smart Interviews',
  },
];

export const certificateIssuers = ['All', ...new Set(certifications.map((cert) => cert.issuer))];
