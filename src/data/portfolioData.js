export const skillCategories = {
  Cybersecurity: [
    'Ethical Hacking',
    'Penetration Testing',
    'Vulnerability Assessment',
    'Network Security',
    'Cloud Security',
    'Threat Management',
    'Web Application Security',
  ],
  'SOC & Monitoring': [
    'Splunk',
    'SIEM',
    'SOAR',
    'Log Analysis',
    'Incident Response',
    'Threat Hunting',
    'Alert Triage',
    'Network Traffic Analysis',
  ],
  'Cloud & Infrastructure': [
    'AWS',
    'AWS IAM',
    'EC2',
    'S3',
    'VPC',
    'CloudWatch',
    'Cloud Architecture',
    'Security & Compliance',
    'Terraform',
  ],
  'Tools & Platforms': [
    'Burp Suite',
    'Nmap',
    'Wireshark',
    'Splunk',
    'Virtual Machine (VM)',
    'Linux',
    'Git',
  ],
  Languages: [
    'Python',
    'JavaScript',
    'TypeScript',
    'Bash',
    'SQL',
    'C',
  ],
  'Frameworks & Libraries': [
    'React',
    'Tailwind CSS',
    'Next.js',
    'Express.js',
    'Node.js',
    'Framer Motion',
  ],
};

export const fallbackProjects = [
  {
    title: 'HoneyTrace',
    tag: 'Honeypot & Threat Intelligence',
    text: 'AWS-hosted SSH honeypot that captures attack activity, enriches IP addresses with AbuseIPDB and GreyNoise, and visualizes threats in a live analyst dashboard.',
    link: 'https://github.com/TapasviMadhak/HoneyTrace',
    demo: 'https://honeytrace.tapasvimadhak.works',
    stack: 'TypeScript',
  },
  {
    title: 'BugForge-Hub',
    tag: 'Web Pentest Checklist',
    text: 'Browser-based web penetration testing checklist with categorized tasks, tool references, and progress saved locally between sessions.',
    link: 'https://github.com/TapasviMadhak/BugForge-Hub',
    demo: 'https://bugforge.tapasvimadhak.works/',
    stack: 'JavaScript',
  },
  {
    title: 'hiro',
    tag: 'AI Coding Assistant',
    text: 'Terminal AI coding assistant with multiple model providers, MCP integrations, code context tools, and commands for security testing workflows.',
    link: 'https://github.com/TapasviMadhak/hiro',
    stack: 'Python',
  },
  {
    title: 'DSA-Visualizer',
    tag: 'Algorithm Visualizer',
    text: 'Interactive visualizer for recursion and binary trees, with step-by-step execution, call stack tracing, traversal animation, and custom inputs.',
    link: 'https://github.com/TapasviMadhak/DSA-Visualizer',
    stack: 'JavaScript',
  },
  {
    title: 'tapasvi-madhak',
    tag: 'Cybersecurity Portfolio',
    text: 'Personal cybersecurity portfolio featuring skills, certifications, live GitHub projects, Medium articles, and contact information.',
    link: 'https://github.com/TapasviMadhak/tapasvi-madhak',
    stack: 'JavaScript',
  },
  {
    title: 'Skribbl.io_Clone',
    tag: 'Multiplayer Drawing Game',
    text: 'Real-time multiplayer drawing and guessing game with room-based play, chat, timed rounds, hints, and scoring.',
    link: 'https://github.com/TapasviMadhak/Skribbl.io_Clone',
    stack: 'JavaScript',
  },
];

export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services (AWS)', badge: 'CLF-C02', featured: true, link: 'https://www.credly.com/badges/c5912a3e-a8a5-4fb6-b8a8-962d5b4bb2c5/public_url' },
  { name: 'Certified SOC Analyst (CSA)', issuer: 'EC-Council', certNo: 'ECC0143782569', featured: true, link: null },
  { name: 'Certified Red Team Analyst', issuer: 'CyberWarFare Labs', link: 'https://labs.cyberwarfare.live/credential/achievement/69af2c4f22199ce903323117' },
  { name: 'Junior Cybersecurity Analyst Career Path', issuer: 'Cisco', link: 'https://www.credly.com/badges/4d550a54-9e66-45a9-a667-7eba1964c035/linked_in_profile' },
  { name: 'Ethical Hacker', issuer: 'Cisco', link: 'https://www.credly.com/badges/8450e451-6465-4cc2-b13c-ada59cd781a2/linked_in_profile' },
];

export const githubUsername = 'TapasviMadhak';
