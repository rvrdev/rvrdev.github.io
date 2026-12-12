/*
 * EDIT THIS FILE: every section of the portfolio is rendered from `profile`.
 */
import type { StackName } from './stack'

export interface Project {
  title: string
  year: string
  role: string
  /** Where it was made, shown on the archive page. */
  madeAt: string
  stack: string[]
  summary: string
  highlights: string[]
  links: { label: string; href: string }[]
  /** System outline, top to bottom: drawn as the project's figure. */
  layers: { label: string; parts: string[] }[]
  /** Optional screenshot in public/, shown instead of the system diagram. 16:10 works best. */
  image?: string
}

/** A smaller or older project, listed only on the archive page. */
export interface ArchiveItem {
  title: string
  year: string
  /** Where it was made: a company, a client, or "Personal". */
  madeAt: string
  stack: string[]
  link?: { label: string; href: string }
}

export interface Job {
  id: string
  when: string
  title: string
  org: string
  /** City and country, shown under the title. */
  location?: string
  /** Optional link to the company or team. */
  href?: string
  summary: string
  /** Optional results worth calling out, shown as bullets. */
  highlights?: string[]
  stack: string[]
}

export interface ContactItem {
  label: string
  href: string
}

export interface School {
  degree: string
  school: string
  location: string
  /** Year graduated, or a range such as "2020 – 2024". */
  when: string
}

export interface Profile {
  name: string
  role: string
  tagline: string
  location: string
  timeZone: string
  availability: string
  /** Optional: path or URL to your résumé PDF (put the file in /public). Leave empty to hide the link. */
  resumeUrl?: string
  bio: string[]
  /** Tech shown as one row of icons in About. Each name needs an icon in stack.ts. */
  skills: StackName[]
  projects: Project[]
  experience: Job[]
  education: School[]
  /** Extra projects for the archive page. Featured `projects` are added to the archive automatically. */
  archive: ArchiveItem[]
  contact: { line: string; items: ContactItem[] }
}

export const profile: Profile = {
  name: 'Rayan Reynaldo',
  role: 'Full-stack developer',
  tagline:
    'I build useful web and mobile applications.',
  location: 'Philippines',
  timeZone: 'Asia/Manila',
  availability: 'Open to freelance and full-time roles',
  bio: [
    "I'm a developer who builds websites and mobile apps. I like clean, simple code, and I want my apps to be fast, even on cheap phones and slow internet.",
    'I use Laravel and React for websites, Flutter and React Native for mobile apps, and MySQL or PostgreSQL for databases. I write tests to make sure things work, and I keep my code easy to read so it is easy to fix and update later.',
  ],
  skills: [
    'PHP', 'TypeScript', 'JavaScript', 'Dart', 'Python', 'Go', 'HTML', 'CSS',
    'Laravel', 'FastAPI', 'Express.js', 'React / React Native', 'Inertia.js', 'Next.js', 'Flutter', 'Tailwind CSS', 'Bootstrap',
    'MySQL', 'PostgreSQL', 'Redis', 'Docker', 'Nginx', 'Linux', 'Git', 'VS Code',
  ],
  projects: [
    {
      title: 'Bzync cloud',
      year: '2026',
      role: 'Founder & developer',
      madeAt: 'Bzync',
      stack: ['NextSQL', 'QEMU/KVM', 'S3', 'REST API', 'Paymongo Payment API'],
      summary:
        'A cloud platform for developers and small businesses: virtual servers, object storage, domain registration and business email, managed from one workspace.',
      highlights: [
        'KVM virtual servers with NVMe storage, IPv4 and IPv6, snapshots and scheduled backups',
        'Domain registration with DNS management, plus business email with SPF, DKIM and DMARC set up',
        'S3-compatible object storage',
        'REST API with scoped tokens and signed webhooks; two-factor sign-in required',
      ],
      links: [{ label: 'Live site', href: 'https://bzync.cloud' }],
      image: `${import.meta.env.BASE_URL}projects/bzync-cloud.webp`,
      layers: [
        { label: 'Users', parts: ['Developers', 'Small businesses'] },
        { label: 'Client', parts: ['Web console'] },
        { label: 'Server', parts: ['REST API', 'Webhooks'] },
        { label: 'Data', parts: ['VPS', 'Storage', 'Domains', 'Mail'] },
      ],
    },
    {
      title: 'NextSQL',
      year: '2026',
      role: 'Creator',
      madeAt: 'Bzync',
      stack: ['Go', 'Raft', 'HNSW', 'Node.js', 'Bun', 'PHP', 'Python', 'Ruby'],
      summary:
        'An encrypted-by-default database engine that handles SQL, JSON, vectors, full-text search and geo data in one place.',
      highlights: [
        'One storage engine and query optimizer across all data types',
        'AES-256-GCM encryption at rest and TLS 1.3 in transit',
        'Hybrid queries mixing filters, full-text and vector search',
        'Official drivers for Go, Node.js, Bun, PHP, Python and Ruby',
      ],
      links: [
        { label: 'Site', href: 'https://nextsql.bzync.com' },
        { label: 'Source', href: 'https://github.com/bzync/nextsql' },
      ],
      image: `${import.meta.env.BASE_URL}projects/nextsql.webp`,
      layers: [
        { label: 'Clients', parts: ['Go', 'Node', 'PHP', 'Python'] },
        { label: 'Server', parts: ['nextsqld', 'Optimizer'] },
        { label: 'Storage', parts: ['WAL', 'MVCC', 'Indexes'] },
      ],
    },
  ],
  experience: [
    {
      id: 'maryhill',
      when: '2024 – now',
      title: 'Programmer',
      org: 'Maryhill College, Inc.',
      location: 'Lucena City, Philippines',
      summary: 'Build and maintain multiple school systems used by 3,000+ students and 150+ employees.',
      highlights: [
        'Maintain existing modules and add new custom ones to the school systems, released through a staging-to-production CI/CD pipeline',
        'Redesigned the school website, moving it from WordPress to Next.js and SQLite',
        'Cut a process that took about 5 minutes down to 0.5–1 second',
        'Migrated the systems from a GoDaddy cPanel VPS (AlmaLinux) to a Bzync cloud VPS (Ubuntu), set up and secured from scratch',
        "Merging the school's 4 separate systems into one unified system (in progress)",
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'MariaDB', 'Next.js', 'SQLite', 'Ubuntu'],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Information Technology',
      school: 'Colegio de Santo Cristo de Burgos',
      location: 'Sariaya, Quezon, Philippines',
      when: '2024',
    },
    {
      degree: 'Senior High School, ICT major in Programming',
      school: 'AMA Computer College',
      location: 'Lucena City, Philippines',
      when: '2019',
    },
  ],
  archive: [],
  contact: {
    line: 'Have a project, a role or a question? Email is the fastest way to reach me. I reply within two working days.',
    items: [
      { label: 'Email', href: 'mailto:rayanreynaldo@bzync.com' },
      { label: 'Github', href: 'https://github.com/rvrdev' },
      { label: 'Facebook', href: 'https://www.facebook.com/codewithrayan' },
    ],
  },
}
