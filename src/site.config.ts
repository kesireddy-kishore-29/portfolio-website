// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change your profile.
//  Everything here shows up across the whole site.
// ─────────────────────────────────────────────────────────────

import portraitImage from './assets/portrait.png';

export const SITE = {
  name: 'Kesireddy Purna Chandra Kishore',
  shortName: 'Kishore Kesireddy',
  title: 'Kesireddy Purna Chandra Kishore — Agentic AI Automation Engineer',
  description:
    'Agentic AI Automation Engineer with 3.5+ years at Siemens. I design AI-driven automation systems using specialized agents, reusable skills, MCP integrations and structured validation.',
  role: 'Agentic AI Automation Engineer',
  location: 'Bengaluru, India',
  email: 'kesireddypurnachandrakishore@gmail.com',
  // Leave a link as '' to hide it.
  socials: {
    github: 'https://github.com/kesireddy-kishore-29',
    linkedin: 'https://www.linkedin.com/in/kesireddy-kishore-77b928205',
    x: '',
  },
};

// The menu: links each side of the wordmark, and the Contact button on the right.
// Contact jumps to the contact band at the bottom of every page.
export const NAV = {
  left: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Experience', href: '/experience' },
  ],
  right: [
    { label: 'Projects', href: '/projects' },
    { label: 'AI Workflows', href: '/workflows' },
  ],
  contact: { label: 'Contact', href: '#contact' },
};

// ─────────────── The big hero at the top of the home page ───────────────
export const HERO = {
  brand: 'Kishore',
  // The two giant lines across the hero (first in orange, second in ink): your professional identity
  display: { first: 'Agentic AI', last: 'Engineering' },
  // Your name, smaller, above the headline ("\n" breaks the line)
  name: 'Kesireddy\nPurna Chandra Kishore',
  // The main headline (it wraps on its own)
  headline: 'Building intelligent automation systems with AI agents.',
  // The line under the headline
  description:
    'I design multi-agent workflows using specialized agents, reusable skills, hooks, MCP integrations and structured validation.',
  // The highlighted button right under the description
  cta: { label: 'See AI workflows', href: '/workflows' },
  // The numbers in the hero's top-right corner (two fit; keep labels short)
  stats: [
    { value: '3.5+', label: 'Years of experience' },
    { value: '490+', label: 'Test cases validated through AI-assisted automation' },
  ],
  // Your cut-out photo: a transparent PNG cropped at the waist (converted to WebP when the site is built)
  portrait: {
    image: portraitImage,
    alt: 'Kesireddy Purna Chandra Kishore in a black blazer, smiling',
  },
  // The letter that types itself in the hero: the rules every agent works by
  letter: {
    eyebrow: 'Rules for my agents',
    greeting: 'Dear agent,',
    stamp: 'Approved',
    postmark: 'Review',
    seal: 'K',
    sealing: 'Reviewed',
    messages: [
      'Understand the context. Plan before execution.',
      'Follow engineering standards.',
      'Verify every change.',
      'Human approval where it matters.',
    ],
    counter: 'Rule',
  },
};

// The line under the hero on the home page
export const INTRO = {
  lead: 'My focus is transforming traditional automation workflows into intelligent, reliable and scalable engineering systems.',
};

// ─────────────── Professional experience (the Experience page) ───────────────
export const SIEMENS = {
  name: 'Siemens',
  org: 'Siemens Technology and Services',
  location: 'Bengaluru',
  roles: [
    {
      title: 'Software Developer / QA Automation Engineer',
      period: 'July 2023 – Present',
      type: 'Full-time',
    },
    {
      title: 'Technical Intern — QA Automation',
      period: 'January 2023 – June 2023',
      type: 'Internship',
    },
  ],
  focus: 'Software automation & AI-driven engineering',
  points: [
    'Worked on enterprise network management software automation.',
    'Developed and maintained automation coverage across multiple product modules.',
    'Worked with C#, .NET, Selenium WebDriver, NUnit and internal automation frameworks.',
    'Designed an AI-driven multi-agent automation harness using GitHub Copilot Custom Agents.',
    'Created specialized agents and reusable skills for test implementation, exploration, failure analysis and refactoring.',
    'Implemented controlled self-healing workflows with validation and escalation mechanisms.',
    'Automated build, deployment, test execution and reporting workflows.',
  ],
  // Numbers shown on the Experience page
  impact: [
    {
      value: '1,500+',
      label: 'UI test cases across 37 C# + Selenium test files, 100+ page files, and JSON and bean data',
    },
    { value: '128', label: 'defects raised over my tenure at Siemens' },
  ],
};

// ─────────────── The multi-agent harness (home page, AI Workflows, its architecture page) ───────────────
// Project-agnostic: the agents stay the same; the skills and config.json carry each project's rules.
export const HARNESS = {
  // Shown with the 490+ result wherever it appears
  applied: 'Applied in my professional work',
  orchestrator: {
    name: 'Orchestrator',
    job: 'Runs the session, delegates every step and writes the report. Never writes or reviews code.',
  },
  specialists: [
    { name: 'Explorer', job: 'Maps the live application or API, read-only.' },
    { name: 'Developer', job: 'Writes or fixes automation code, reusing what exists, and records every change.' },
    { name: 'Reviewer', job: 'Approves or rejects each change, on its own model. Cannot edit files.' },
    { name: 'Executor', job: 'Builds once, runs only the named tests once, and keeps the evidence.' },
    { name: 'Healer', job: 'Classifies a failure and proposes one minimal fix, for automation defects only.' },
  ],
  // Agents you can also call directly; both hand their work to the Reviewer
  standalone: [
    { name: 'Automation Engineer', job: 'Writes a test from a written input.' },
    { name: 'Refactoring agent', job: 'Refactors one class without changing behavior.' },
  ],
  // The 16 skills, loaded only when a step needs them
  skillGroups: [
    { name: 'Workflow', skills: ['Session management', 'Persistent learning', 'Independent review'] },
    { name: 'Execution and healing', skills: ['Build and run', 'Failure analysis and healing'] },
    {
      name: 'Writing automation code',
      skills: [
        'Framework conventions',
        'Helper catalog',
        'Navigation map',
        'Shared dialogs and messages',
        'Locator authoring',
        'Test data and i18n',
        'Test implementation rules',
        'Refactoring standards',
      ],
    },
    { name: 'The application', skills: ['Live app exploration', 'Application basics'] },
    { name: 'Feature areas', skills: ['One skill per feature area'] },
  ],
};

export const EDUCATION = {
  degree: 'B.Tech, Computer Science and Engineering',
  school: 'SRM Institute of Science and Technology, Chennai',
  period: '2019 — 2023',
  detail: '91.6%, with a 100% merit-based tuition scholarship.',
};

// Skills, grouped: the About page's own Skills section. `highlight` marks the agentic AI groups.
export const SKILLS = [
  {
    group: 'Agentic AI Engineering',
    highlight: true,
    items: [
      'Harness engineering',
      'Prompt engineering',
      'Context engineering',
      'Agent skills',
      'Hooks',
      'Guardrails',
      'Bounded self-healing',
      'Human-in-the-loop workflows',
    ],
  },
  {
    group: 'AI Tools',
    highlight: true,
    items: ['GitHub Copilot', 'Copilot Custom Agents', 'Claude Code', 'Claude AI', 'ChatGPT', 'OpenAI Codex', 'MCP'],
  },
  { group: 'UI Automation', items: ['Selenium WebDriver', 'Playwright', 'NUnit', 'TestNG', 'Page Object Model'] },
  {
    group: 'API Automation',
    items: ['REST Assured', 'Postman', 'REST API testing', 'JSON Schema validation', 'API contract testing'],
  },
  { group: 'Programming', items: ['C#', 'Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'PowerShell'] },
  {
    group: 'QA Methodologies',
    items: [
      'SDLC / STLC',
      'Functional',
      'Regression',
      'Sanity',
      'Integration',
      'End-to-end',
      'Stability',
      'Cross-browser',
      'Negative testing',
      'Defect lifecycle',
      'Root-cause analysis',
    ],
  },
  { group: 'Test Management & Collaboration', items: ['Azure DevOps / TFS', 'JIRA', 'Git', 'GitHub'] },
  {
    group: 'Infrastructure & Reporting',
    items: ['CI/CD', '.NET Framework', 'MSBuild', 'Maven', 'Node.js', 'pytest', 'ExtentReports', 'Allure'],
  },
  { group: 'Platforms & Virtualization', items: ['Windows 10/11', 'Unix/Linux', 'VMware', 'Hyper-V'] },
  {
    group: 'IDEs & Notebooks',
    items: ['Visual Studio Code', 'Visual Studio', 'Eclipse', 'Jupyter Notebook'],
  },
];

export const CERTIFICATIONS = [
  {
    name: 'ISTQB Certified Tester — Foundation Level',
    detail: 'December 2024',
    link: { label: 'View certificate', href: '/certificates/istqb-foundation.jpg' },
  },
  {
    name: 'GitHub Copilot Beginner to Pro — AI for Coding & Development',
    detail: 'Udemy course · September 2026',
    link: {
      label: 'View certificate',
      href: 'https://www.udemy.com/certificate/UC-8b619007-ca20-49d9-8686-25b18fe828cc/',
    },
  },
  { name: 'Siemens Point of Excellence Awards', detail: 'Q3 2024 · Q1 2025 · Q3 2026' },
  { name: 'Siemens Startup47', detail: 'Selected for the pitching round with an AI-monitored networking app concept' },
  {
    name: 'CNN-Based Diabetic Retinopathy Screening Using ResNet-18',
    detail: 'IEEE publication · IEEE Xplore',
    link: { label: 'View publication', href: 'https://ieeexplore.ieee.org/document/10090968' },
  },
];

// ─────────────── The note that opens on the home page ───────────────
// Opens on every visit to the home page (a refresh or coming back too), once the intro has played.
// It closes only when the visitor ticks the box and presses OK.
export const WELCOME = {
  eyebrow: 'A note from Kishore',
  title: 'Hey, thanks for visiting!',
  lead: "Recruiter, hiring manager, or just exploring my work? You're welcome here.",
  journeyLabel: 'My journey',
  journey: [
    {
      when: 'Where I started',
      title: 'Software Testing & QA',
      text: 'Manual testing, automation, API testing and enterprise test frameworks.',
    },
    {
      when: 'How it evolved',
      title: 'AI-driven Automation',
      text: 'Moving from writing and maintaining scripts to designing AI-driven workflows, specialized agents and automation systems.',
    },
    {
      when: "Where I'm heading",
      title: 'Agentic AI Engineering',
      text: 'Building multi-agent systems, integrating tools through MCP, and bringing AI into both manual and automated testing workflows—with engineering oversight and validation.',
    },
  ],
  body: 'Today, my focus is on how AI agents can understand requirements, explore applications, generate and execute tests, analyse failures and support the complete testing lifecycle.',
  quote:
    "For me, this isn't moving away from testing. It's evolving how testing gets done—with AI agents working alongside engineers.",
  roles: {
    label: "Roles I'm interested in",
    intro: "I'm open to opportunities across:",
    items: [
      'Automation Developer',
      'API Automation Engineer',
      'QA Engineer / SDET',
      'AI Automation Engineer',
      'AI-driven QA / SDET',
      'Agentic AI Engineer',
      'Test Automation Architect',
      'QA Engineer – AI & Agents',
    ],
    note: "I'm particularly interested in roles where I can combine my QA and automation background with agentic AI, multi-agent workflows, MCP integrations and AI-assisted engineering.",
  },
  thanks: 'Thanks for taking the time to be here.',
  signature: 'Kishore',
  confirm: "I've read the note",
  hint: 'Tick the box to continue',
  ok: 'OK',
};

// ─────────────── The resume (the home page hero's Download button) ───────────────
// Replace the PDF in public/resume/ to update it; `filename` is what the visitor's download is called.
export const RESUME = {
  label: 'Download resume',
  href: '/resume/Kesireddy-Purna-Chandra-Kishore-Resume.pdf',
  filename: 'Kesireddy-Purna-Chandra-Kishore-Resume.pdf',
};
