/*
  All site content lives here. Components only read from this file, so you can
  update projects, skills and experience without touching JSX.

  Markers:
    // REWRITTEN: wording changed from the old index.html. The original is kept next to it.
    // TODO:      placeholder or unverified info. Replace before you share the site.
    // ADDED:     new content that was not in the old site (taken from GitHub / npm).
*/

import photo from '../assets/norman.webp'

export const profile = {
  name: 'Norman Aranez',
  firstName: 'Norman',
  lastName: 'Aranez',
  handle: 'normanaranez',
  // Original header line: "Full-Stack Developer | TypeScript, Node.js, Go, Python | Database-First Design"
  role: 'Full-Stack Developer',
  stack: ['TypeScript', 'Node.js', 'Go', 'Python'],
  approach: 'Database-First Design',
  // REWRITTEN: new tagline built from your About text.
  tagline: 'I design the database first, then build the APIs and React frontends on top of it, so apps stay fast and easy to change as they grow.',
  location: 'Davao, Philippines', // TODO: confirm. Guessed from your LinkedIn roles.
  city: 'Davao', // TODO: confirm. Guessed from your LinkedIn roles; used in the footer ("Built with ☕ in …")
  timezone: 'Asia/Manila', // TODO: IANA timezone for the footer clock
  availability: 'Open to freelance and full-time work', // TODO: confirm
  email: 'araneznorman12@gmail.com',
  resume: '/resume.pdf', // TODO: drop resume.pdf into /public, or set this to null to hide the link
  photo,
  photoAlt: 'Norman Aranez smiling, wearing glasses and a black polo shirt',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/normanaranez', icon: 'github' },
  { label: 'npm', href: 'https://www.npmjs.com/~normanaranez', icon: 'npm' }, // ADDED
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/norman-a-71766b137/', icon: 'linkedin' },
  { label: 'Buy me a coffee', href: 'https://buymeacoffee.com/normanaranez', icon: 'coffee' }, // ADDED: from the GridWise README
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  // ADDED: the hero "types" this query, then shows your name as its result.
  query: "SELECT name, role FROM developers WHERE handle = 'normanaranez';",
  resultMeta: '1 row in set (0.4 ms)',
  ctaPrimary: 'View work',
  ctaSecondary: 'Contact me',
}

export const about = {
  heading: 'About me', // Original heading. TODO: optional: a more personal headline
  // Original: "I build clean, scalable, production-ready web applications with a database-first approach,
  // ensuring systems are robust, efficient, and aligned with real business needs. My focus is on
  // performance, maintainability, and real business impact."
  // REWRITTEN: split into a short story with more personality.
  story: [
    'I build clean, scalable, production-ready web applications, and I start every one with the database.',
    'Before I write an endpoint or a component, I model the data: tables, constraints, indexes, and the functions, procedures, triggers and views that keep it correct. When the data is right, the API is simpler, the frontend has less to work around, and the app holds up under real business use.',
    'What I care about most is performance, code the next developer can maintain, and work that has a measurable effect on the business. Lately that has meant GridWise, an open-source data grid for React, Vue, Svelte and Angular that renders 10,000 live rows at 60 fps.',
  ],
  // Original "What I Do Best" list, kept word for word.
  whatIDoBest: [
    'Build high-performance backend APIs powered by well-structured databases',
    'Develop modern React frontends integrated with database-first backends',
    'Design scalable systems that are easy to maintain and extend',
    'Optimize databases with advanced SQL features for efficiency and reliability',
    'Write clean, readable, maintainable code',
  ],
  // ADDED: counted up when the section scrolls into view.
  stats: [
    { value: 11, suffix: '', label: 'years building software' }, // Since Nov 2015 (first role on LinkedIn)
    { value: 24, suffix: '', label: 'public repositories' }, // ADDED: from GitHub, December 2026
    { value: 4, suffix: '', label: 'npm packages published' }, // @gridwise/react, vue, svelte, angular
    { value: 12000, suffix: '', label: 'cell updates a second in the GridWise demo' }, // From the GridWise README
  ],
}

// Original "Core Skills" cards, split into individual rows so the skills table can filter them.
// `projects` links a skill to project ids below (shown as "Used in").
export const skillCategories = ['Database', 'Backend', 'Frontend', 'API & Architecture']

export const skills = [
  // Database
  { name: 'PostgreSQL', category: 'Database', projects: ['go-multi-tenancy', 'recipe-api'] },
  { name: 'MySQL', category: 'Database', projects: ['discord-clone', 'vagpress'] },
  { name: 'Database-first development', category: 'Database', projects: ['go-multi-tenancy'] },
  { name: 'Functions, stored procedures, triggers, views', category: 'Database', projects: [] },
  { name: 'Query optimization & indexing', category: 'Database', projects: [] },
  { name: 'Microsoft SQL Server (MSSQL)', category: 'Database', projects: [] }, // ADDED: RedView
  { name: 'Prisma', category: 'Database', projects: ['discord-clone'] }, // ADDED: from the discord-clone repo
  // Backend
  { name: 'Node.js', category: 'Backend', projects: ['nestjs-production', 'discord-clone'] },
  { name: 'Express', category: 'Backend', projects: [] },
  { name: 'Hono', category: 'Backend', projects: [] },
  { name: 'NestJS', category: 'Backend', projects: ['nestjs-production'] },
  { name: 'Go', category: 'Backend', projects: ['go-multi-tenancy'] },
  { name: 'Python', category: 'Backend', projects: ['recipe-api'] },
  { name: 'Laravel', category: 'Backend', projects: [] }, // ADDED: from LinkedIn
  { name: 'ASP.NET Core', category: 'Backend', projects: [] }, // ADDED: RedView
  { name: 'Java', category: 'Backend', projects: [] }, // ADDED: from LinkedIn
  { name: 'Django REST Framework', category: 'Backend', projects: ['recipe-api'] }, // ADDED: TODO confirm recipe-app-api uses DRF
  // Frontend
  { name: 'React', category: 'Frontend', projects: ['gridwise', 'discord-clone'] },
  { name: 'TypeScript', category: 'Frontend', projects: ['gridwise', 'nestjs-production', 'discord-clone'] },
  { name: 'Vue', category: 'Frontend', projects: ['gridwise'] }, // ADDED: HP Outsourcing, @gridwise/vue
  { name: 'Svelte', category: 'Frontend', projects: ['gridwise'] }, // ADDED: @gridwise/svelte
  { name: 'Angular', category: 'Frontend', projects: ['gridwise'] }, // ADDED: @gridwise/angular
  { name: 'Material UI', category: 'Frontend', projects: [] }, // ADDED: RedView
  { name: 'Next.js', category: 'Frontend', projects: ['discord-clone'] }, // ADDED
  { name: 'Tailwind CSS', category: 'Frontend', projects: ['gridwise', 'discord-clone'] }, // ADDED
  { name: 'TanStack Table & Virtual', category: 'Frontend', projects: ['gridwise'] }, // ADDED
  { name: 'Ionic', category: 'Frontend', projects: [] }, // ADDED: from LinkedIn
  { name: 'WordPress', category: 'Frontend', projects: ['vagpress'] }, // ADDED: from LinkedIn
  // API & Architecture
  { name: 'RESTful API design & integration', category: 'API & Architecture', projects: ['nestjs-production', 'recipe-api'] },
  { name: 'GraphQL', category: 'API & Architecture', projects: [] }, // ADDED: RedView
  { name: 'Modular, scalable, upgrade-safe codebases', category: 'API & Architecture', projects: ['gridwise'] },
  { name: 'Clean architecture & microservices', category: 'API & Architecture', projects: ['go-multi-tenancy'] },
  { name: 'Error handling, validation, logging', category: 'API & Architecture', projects: ['nestjs-production'] },
  { name: 'Docker', category: 'API & Architecture', projects: ['recipe-api'] }, // ADDED: from recipe-app-api and postgresql-docker
]

// Original "Why Clients Hire Me", kept word for word.
export const whyHireMe = [
  { title: 'Database-first mindset', body: 'Data drives the system.' },
  { title: 'Straight to the point', body: 'Solving problems without overengineering.' },
  { title: 'Clean code', body: 'Easy to maintain, test, and scale.' },
  { title: 'Reliable communication', body: 'Clear updates and realistic timelines.' },
]

// ADDED: everything about GridWise comes from the package READMEs on npm
// (@gridwise/react 4.15, @gridwise/vue 2.15, @gridwise/svelte 1.8, @gridwise/angular 1.9).
const gwBadges = (pkg, repo) => [
  { src: `https://img.shields.io/npm/v/${pkg}`, alt: 'npm version' },
  { src: `https://img.shields.io/npm/dw/${pkg}`, alt: 'npm weekly downloads' },
  { src: `https://img.shields.io/npm/l/${pkg}`, alt: 'License: MIT' },
  { src: `https://img.shields.io/github/stars/normanaranez/${repo}`, alt: 'GitHub stars' },
]
const gwLinks = (pkg, repo) => ({
  npm: `https://www.npmjs.com/package/${pkg}`,
  github: `https://github.com/normanaranez/${repo}`,
  docs: `https://normanaranez.github.io/${repo}/`,
})

export const featuredProject = {
  id: 'gridwise',
  name: 'GridWise',
  type: 'Published packages',
  summary:
    'An AG Grid-style data grid for React, Vue, Svelte and Angular, built on TanStack Table, TanStack Virtual and Tailwind CSS. Each package ships a batteries-included <DataGrid> with the same column API and a precompiled stylesheet, so apps don’t need Tailwind.',
  problem:
    'The grid features teams actually need, like row grouping, tree data, set filters, Excel export and cell range selection, sit behind paid tiers in AG Grid and MUI X.',
  features: [
    'Row and column virtualization: 10,000 live rows at 60 fps',
    'Sorting, set/date/number filters, grouping, tree data and master-detail',
    'Cell editing, range selection, clipboard, CSV and Excel export',
    'Columns that size to fit the grid, plus theme tokens with light/dark mode and presets for Material, Ant Design, shadcn/ui and more',
  ],
  tech: ['React', 'Vue', 'Svelte', 'Angular', 'TypeScript', 'TanStack Table', 'TanStack Virtual', 'Tailwind CSS'],

  // One entry per framework. The tabs on the featured card switch between them.
  // Snippets are adapted from each README's "Quick start", with fitColumns turned on.
  packages: [
    {
      framework: 'React',
      packageName: '@gridwise/react',
      install: 'npm install @gridwise/react',
      file: 'PeopleGrid.jsx',
      language: 'jsx',
      links: gwLinks('@gridwise/react', 'react-gridwise'),
      badges: gwBadges('@gridwise/react', 'react-gridwise'),
      snippet: `import { DataGrid } from '@gridwise/react';
import '@gridwise/react/styles.css';

const columns = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'age', header: 'Age', meta: { dataType: 'number' } },
  { accessorKey: 'department', header: 'Department',
    meta: { filterType: 'set' } },
];

export function PeopleGrid({ people }) {
  return (
    <DataGrid
      columns={columns}
      data={people}
      getRowId={(row) => row.id}
      height={420}
      fitColumns
      selectionMode="multiple"
      checkboxSelection
    />
  );
}`,
    },
    {
      framework: 'Vue',
      packageName: '@gridwise/vue',
      install: 'npm install @gridwise/vue',
      file: 'PeopleGrid.vue',
      language: 'markup',
      links: gwLinks('@gridwise/vue', 'vue-gridwise'),
      badges: gwBadges('@gridwise/vue', 'vue-gridwise'),
      snippet: `<script setup>
import { DataGrid } from '@gridwise/vue';
import '@gridwise/vue/styles.css';

defineProps({ people: Array });

const columns = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'age', header: 'Age', meta: { dataType: 'number' } },
  { accessorKey: 'department', header: 'Department',
    meta: { filterType: 'set' } },
];
</script>

<template>
  <DataGrid
    :columns="columns"
    :data="people"
    :get-row-id="(row) => row.id"
    :height="420"
    fit-columns
    selection-mode="multiple"
    checkbox-selection
  />
</template>`,
    },
    {
      framework: 'Svelte',
      packageName: '@gridwise/svelte',
      install: 'npm install @gridwise/svelte',
      file: 'PeopleGrid.svelte',
      language: 'markup',
      links: gwLinks('@gridwise/svelte', 'svelte-gridwise'),
      badges: gwBadges('@gridwise/svelte', 'svelte-gridwise'),
      snippet: `<script>
  import { DataGrid } from '@gridwise/svelte';
  import '@gridwise/svelte/styles.css';

  let { people } = $props();

  const columns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'age', header: 'Age', meta: { dataType: 'number' } },
    { accessorKey: 'department', header: 'Department',
      meta: { filterType: 'set' } },
  ];
</script>

<DataGrid
  {columns}
  data={people}
  getRowId={(row) => row.id}
  height={420}
  fitColumns
  selectionMode="multiple"
  checkboxSelection
/>`,
    },
    {
      framework: 'Angular',
      packageName: '@gridwise/angular',
      install: 'ng add @gridwise/angular',
      file: 'people-grid.ts',
      language: 'typescript',
      links: gwLinks('@gridwise/angular', 'angular-gridwise'),
      badges: gwBadges('@gridwise/angular', 'angular-gridwise'),
      snippet: `import { Component, input } from '@angular/core';
import { DataGrid, type GridColumnDef } from '@gridwise/angular';

interface Person { id: string; name: string; age: number; department: string; }

@Component({
  selector: 'app-people-grid',
  imports: [DataGrid],
  template: \`
    <gw-data-grid
      [columns]="columns"
      [data]="people()"
      [getRowId]="getRowId"
      [height]="420"
      [fitColumns]="true"
      selectionMode="multiple"
      [checkboxSelection]="true"
    />
  \`,
})
export class PeopleGrid {
  readonly people = input.required<Person[]>();
  protected readonly columns: GridColumnDef<Person>[] = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'age', header: 'Age', meta: { dataType: 'number' } },
    { accessorKey: 'department', header: 'Department',
      meta: { filterType: 'set' } },
  ];
  protected readonly getRowId = (row: Person) => row.id;
}`,
    },
  ],
}

export const projectCategories = ['All', 'Backend', 'Full-stack', 'DevOps']

// "More projects": empty for now, so the block is hidden on the site.
// TODO: add your projects here. Each one needs:
//   { id, title, category (one of projectCategories), year, blurb, tech: [],
//     problem, solution, result, repo, live, image }
// `id` is what skills[].projects points to, so skills link to the case study automatically.
//
// Draft entries written from your public GitHub repos. Uncomment, edit, or delete:
//
//   {
//     id: 'go-multi-tenancy',
//     title: 'Go multi-tenancy setup',
//     category: 'Backend',
//     year: 2026,
//     blurb: 'A starting point for SaaS backends in Go where every customer gets isolated data.',
//     tech: ['Go', 'PostgreSQL'],
//     problem: 'SaaS apps need each tenant’s data kept apart without running a separate deployment per customer.', // TODO: confirm
//     solution: 'A Go service that resolves the tenant on every request and scopes all database access to it, with the tenant model designed in the schema first.', // TODO: confirm (schema-per-tenant or tenant_id column?)
//     result: 'A reusable base for new multi-tenant services. TODO: add a concrete outcome, such as tenants supported or setup time saved.',
//     repo: 'https://github.com/normanaranez/go-multi-tenancy-setup',
//     live: null,
//     image: null,
//   },
//   {
//     id: 'nestjs-production',
//     title: 'NestJS production blueprint',
//     category: 'Backend',
//     year: 2025,
//     // Original repo description: "nestjs production excercise that include all possible feature you need when building production ready nestjs"
//     // REWRITTEN:
//     blurb: 'A NestJS project with the features a production API needs, wired up and ready to copy.',
//     tech: ['NestJS', 'TypeScript', 'Node.js'],
//     problem: 'Starter templates stop at “hello world”. Real APIs also need config, validation, error handling and logging from day one.',
//     solution: 'One NestJS codebase that puts each production concern in its own module, following the error-handling, validation and logging practices I use with clients.', // TODO: list the actual modules
//     result: 'TODO: describe where you reused it, for example “the base for N client APIs”.',
//     repo: 'https://github.com/normanaranez/nestjs-production-excercise',
//     live: null,
//     image: null,
//   },
//   {
//     id: 'discord-clone',
//     title: 'Discord clone',
//     category: 'Full-stack',
//     year: 2023,
//     // Original repo description: "nextjs, typescript, tailwindcss, shadcn, prisma, mysql"
//     blurb: 'Real-time chat with servers, channels and members, built on Next.js and a relational schema.',
//     tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Prisma', 'MySQL'],
//     problem: 'Chat apps get messy when servers, channels, roles and messages aren’t modelled carefully.', // TODO: confirm
//     solution: 'Designed the server → channel → member → message schema in Prisma and MySQL first, then built the Next.js UI on top.', // TODO: confirm
//     result: 'TODO: add a demo link or a short clip, and what you learned.',
//     repo: 'https://github.com/normanaranez/discord-clone',
//     live: null,
//     image: null,
//   },
//   {
//     id: 'recipe-api',
//     title: 'Recipe app API',
//     category: 'Backend',
//     year: 2025,
//     blurb: 'A containerised Python REST API for recipes, developed and dependency-managed entirely in Docker.',
//     tech: ['Python', 'Django', 'Docker', 'PostgreSQL'], // TODO: confirm Django and PostgreSQL
//     problem: 'Python projects drift between machines when dependencies are installed locally.',
//     solution: 'Every command, including pip installs and requirements freezes, runs through docker compose, so the API behaves the same everywhere.',
//     result: 'TODO: add endpoints covered, tests, or deployment details.',
//     repo: 'https://github.com/normanaranez/recipe-app-api',
//     live: null,
//     image: null,
//   },
//   {
//     id: 'vagpress',
//     title: 'VagPress',
//     category: 'DevOps',
//     year: 2023,
//     // Original repo description: "VagPress is a template for running WordPress on a VM using Vagrant and VirtualBox.
//     // It simplifies setup, provides a consistent environment, and is ideal for collaborating."
//     blurb: 'A Vagrant template that runs WordPress in a VirtualBox VM with one command.',
//     tech: ['Vagrant', 'VirtualBox', 'Shell', 'MySQL', 'WordPress'],
//     problem: 'Setting up WordPress locally differs on every machine, which slows teams down.',
//     solution: '`vagrant up` provisions a VM with WordPress and MySQL from a bootstrap script; memory, IP and database name are all configurable.',
//     result: 'A consistent environment that teammates can share. TODO: add who used it.',
//     repo: 'https://github.com/normanaranez/vagpress',
//     live: null,
//     image: null,
//   },

export const projects = []

// From your LinkedIn (linkedin.com/in/norman-a-71766b137), December 2026.
// Descriptions marked REWRITTEN keep the LinkedIn original in a comment above them.
// `todo: true` shows a small "placeholder" tag on the site until you edit the entry.
export const experience = [
  {
    period: 'Sep 2017 – Present',
    role: 'Software Engineer',
    org: 'RedView – Legal Software Extensions',
    type: 'Full-time',
    location: 'North Sydney, NSW', // TODO: add "(remote)" if you work remotely
    // LinkedIn has no description for this role.
    body: 'Build extensions for RedView’s legal software: React and TypeScript frontends with Material UI, GraphQL and Node.js services, and ASP.NET Core APIs on Microsoft SQL Server.', // TODO: add a concrete result
    tags: ['React', 'TypeScript', 'Material UI', 'GraphQL', 'Node.js', 'ASP.NET Core', 'MSSQL'],
    todo: false,
  },
  {
    period: 'Nov 2016 – Sep 2017',
    role: 'Intermediate Full-stack Web Developer',
    org: 'HP Outsourcing Inc (ideahub)',
    type: 'Full-time',
    location: 'Davao City',
    // Original: "Outsourcing Company who develop Website, Application either design or bugs fixes, It also adopt
    // different language for development such as wordpress, magento, different platform mobile application."
    // REWRITTEN:
    body: 'Designed, built and fixed client websites and apps at an outsourcing company, across Laravel, WordPress, Magento and cross-platform mobile.',
    tags: ['SQL', 'Laravel', 'Vue', 'Node.js', 'WordPress', 'Magento'],
    todo: false,
  },
  {
    period: 'May 2016 – Nov 2016',
    role: 'Junior Web Developer',
    org: 'Coders for Hire',
    type: 'Full-time', // TODO: confirm
    location: 'Matina, Davao City',
    // Original: "An outsourcing Company who develop website, mobile application that helps the business with
    // their transaction and information about them."
    // REWRITTEN:
    body: 'Developed websites and mobile apps that let client businesses manage their transactions and customer information.',
    tags: ['Ionic', 'WordPress'], // TODO: LinkedIn lists 2 more skills
    todo: false,
  },
  {
    period: 'Nov 2015 – Jan 2016',
    role: 'Programmer',
    org: 'Davao del Norte State College',
    type: 'Contract', // TODO: confirm
    location: 'New Visayas, Panabo City',
    // Original: "A Desktop Application that helps student finding their grades and some information about them
    // with and integration of Biometric. It uses Java Programming language as his backend."
    // REWRITTEN:
    body: 'Built a desktop app where students look up their grades and records, with biometric integration, a Java backend and SQL stored procedures.',
    tags: ['Java', 'SQL', 'Stored Procedures'], // TODO: LinkedIn lists 2 more skills
    todo: false,
  },
]

// From your LinkedIn.
export const education = [
  {
    period: '2011 – 2015',
    school: 'Davao del Norte State College, Panabo',
    degree: 'Bachelor’s degree, Information Technology',
    // Original: "Graduated with a skills in programming and web development."
    // REWRITTEN:
    body: 'Graduated with skills in programming and web development.',
  },
]

// Your old site had no testimonials, so this stays empty and the section is hidden.
// TODO: add real quotes only. Example shape:
// { quote: '…', name: 'Jane Doe', title: 'CTO, Acme' }
export const testimonials = []

export const contact = {
  heading: 'Let’s build together', // Original CTA text: "Let's Build Together"
  // REWRITTEN: a short intro for the contact section.
  intro: 'Tell me what you’re building and where the data lives. I usually reply within a day.', // TODO: confirm reply time
  formspreeId: import.meta.env.VITE_FORMSPREE_ID, // Set in .env (see .env.example)
}

export const footer = {
  copyright: `© ${new Date().getFullYear()} Norman Aranez. All rights reserved.`,
}
