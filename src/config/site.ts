export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface EducationItem {
  credential: string;
  program: string;
  institution: string;
  date: string;
  details: string[];
}

export interface CertificationItem {
  name: string;
  status: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const SITE = {
  name: 'Patrick (PJ) Greenan II',
  handle: '~/pj-greenan',
  title: 'Patrick (PJ) Greenan II — IT Support & Aspiring Cybersecurity Professional',
  description:
    'IT portfolio of Patrick (PJ) Greenan II, an A.A.S. Information Technology (Cybersecurity) graduate in Buffalo, NY targeting Help Desk and New York State IT roles.',
  location: 'Buffalo, NY',
  statusLabel: 'Open to Buffalo / NYS IT Roles',
  headline: 'Dependable IT support today, building toward defensive cybersecurity.',
  tagline: '// IT HELP DESK → CYBERSECURITY',
  bio: 'Detail-oriented, entry-level Information Technology professional in Buffalo, NY with an A.A.S. in Information Technology (Cybersecurity specialization, 3.7 GPA) from Erie Community College. Strong foundation in Windows support, Microsoft 365, Active Directory, hardware/software troubleshooting, and networking—combining years of front-line customer service with hands-on IT lab experience.',

  avatarPath: '/images/pj-greenan.jpg',
  resumePdfPath: '/resume.pdf',
  resumeFileName: 'Patrick-Greenan-II-Resume.pdf',

  quickFacts: [
    { label: 'Location', value: 'Buffalo, NY' },
    { label: 'Education', value: 'A.A.S. IT · 3.7 GPA' },
    { label: 'Target Role', value: 'Help Desk / NYS IT' },
    { label: 'Career Track', value: 'Cybersecurity' },
    { label: 'Availability', value: 'Immediate', highlight: true },
  ],

  links: {
    email: 'mailto:pjg4740@hotmail.com',
    emailDisplay: 'pjg4740@hotmail.com',
    linkedin: 'https://www.linkedin.com/in/patrick-greenan-ii-761668246/',
    github: 'https://github.com/Pgreenan14',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'lab-01',
    title: 'Service Desk Simulation & Ticket Management',
    category: 'IT Service Desk',
    summary:
      'Handled realistic end-to-end support tickets on Service Desk Simulator using simulated Remote Desktop, Active Directory, a server room, voicemail, and company chat—including Finance new-hire onboarding with file share access and post-outage Legal department network recovery.',
    tags: ['Service Desk', 'Active Directory', 'Remote Desktop', 'Documentation'],
    linkUrl: '/blog/service-desk-simulator-walkthrough',
    linkLabel: 'Read writeup →',
  },
  {
    id: 'lab-02',
    title: 'User Account Administration',
    category: 'Identity & Access',
    summary:
      'Worked with Microsoft Active Directory, Windows local accounts, and Microsoft 365 to practice account provisioning, departmental file share permissions, user account management, and password-related support procedures.',
    tags: ['Active Directory', 'Microsoft 365', 'Windows Accounts'],
  },
  {
    id: 'lab-03',
    title: 'Network Troubleshooting & Analysis',
    category: 'Networking',
    summary:
      'Used Windows command-line utilities (ipconfig, ping, nslookup) to inspect IP configurations and diagnose connectivity issues, alongside Wireshark for traffic analysis and Cisco Packet Tracer for network configuration labs.',
    tags: ['ipconfig / ping / nslookup', 'Wireshark', 'Cisco Packet Tracer'],
  },
  {
    id: 'lab-04',
    title: 'Windows Desktop & Hardware Support',
    category: 'Endpoint Support',
    summary:
      'Diagnosed common desktop issues including slow system performance, startup errors, device driver faults, printer malfunctions, and network drops, while completing hands-on OS installations and hardware replacements.',
    tags: ['Windows 10/11', 'Hardware Repair', 'Printers & Drivers'],
  },
  {
    id: 'lab-05',
    title: 'Software Installation & Configuration',
    category: 'Systems Setup',
    summary:
      'Installed and configured Windows 11, Microsoft Office, and Adobe Creative Suite in lab environments—practicing clean application setup, updates, and troubleshooting software errors.',
    tags: ['Windows 11', 'Microsoft Office', 'Adobe Suite'],
  },
  {
    id: 'lab-06',
    title: 'Cybersecurity & System Protection',
    category: 'Endpoint Security',
    summary:
      'Configured Windows Defender and Windows Firewall in lab environments to practice endpoint protection, firewall rules, and foundational system hardening procedures.',
    tags: ['Windows Defender', 'Windows Firewall', 'Endpoint Security'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    credential: 'Associate of Applied Science (A.A.S.)',
    program: 'Information Technology — Specialization in Cybersecurity',
    institution: 'Erie Community College',
    date: 'May 2026',
    details: ['3.7 GPA', 'Coursework in IT support, networking, systems administration, and cybersecurity fundamentals'],
  },
  {
    credential: 'Certificate',
    program: 'Casino Gaming Machine Repair Technology',
    institution: 'Erie Community College',
    date: 'May 2016',
    details: ['Hands-on electronics, hardware diagnostics, component-level troubleshooting, and maintenance'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'CompTIA A+', status: 'Expected 2027' },
  { name: 'CompTIA Network+', status: 'Expected 2027' },
  { name: 'CompTIA Security+', status: 'Expected 2027' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Cleaner',
    organization: 'University at Buffalo (SUNY)',
    location: 'Buffalo, NY',
    period: 'Apr 2024 — Present',
    highlights: [
      'Provide customer service and front-line support to university staff and students by responding to service requests, addressing concerns, and resolving day-to-day operational issues across academic and administrative buildings.',
      'Support technology-enabled learning environments by maintaining clean, safe, organized, and fully stocked spaces to ensure uninterrupted daily operations.',
      'Demonstrate strong problem-solving, communication, and time management skills while prioritizing urgent requests and coordinating responses to specialized facility needs.',
      'Consistently follow established policies, protocols, and procedures while collaborating with university personnel to maintain operational efficiency.',
    ],
  },
  {
    role: 'Cleaner',
    organization: 'Janitronics',
    location: 'Buffalo, NY',
    period: 'Feb 2021 — Apr 2024',
    highlights: [
      'Delivered responsive customer service and operational support across commercial office environments.',
      'Demonstrated problem-solving skills by addressing service-related concerns and coordinating assistance when needed.',
      'Maintained professional relationships with staff through clear communication, reliability, and dependable follow-through.',
      'Consistently followed workplace procedures and safety protocols while maintaining high attention to detail and operational standards.',
    ],
  },
  {
    role: 'Meat Department Associate',
    organization: 'Tops Friendly Markets',
    location: 'Buffalo, NY',
    period: 'Aug 2016 — Feb 2021',
    highlights: [
      'Provided front-line customer support by answering product and service-related questions in a fast-paced retail environment.',
      'Prioritized daily responsibilities while maintaining efficiency, accuracy, and attention to detail.',
      'Demonstrated reliability, adaptability, teamwork, and professionalism while supporting daily department operations.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Hardware & Operating Systems',
    items: [
      'PC & Mac Desktops/Laptops',
      'Network Laser Printers',
      'Wireless & Mobile Devices',
      'Windows 7 / 10 / 11',
    ],
  },
  {
    label: 'Software & Remote Support',
    items: [
      'Active Directory',
      'Microsoft 365',
      'Microsoft Office Suite',
      'Adobe Creative Suite',
      'Microsoft Teams',
      'TeamViewer',
      'Zoom',
    ],
  },
  {
    label: 'Networking & Diagnostics',
    items: [
      'ipconfig / ping / nslookup',
      'Wireshark',
      'Cisco Packet Tracer',
      'CAT 5 Cabling & Termination',
      'Switches & Routers (Foundational)',
      'Wireless Access Points',
    ],
  },
];
