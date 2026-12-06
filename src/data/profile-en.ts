// English site content. Mirrors profile.ts.
import { profile as pt, type Role } from './profile';

export const profile = {
  ...pt,
  role: 'Control & Automation Engineer & Full Stack Developer',
  focus: 'Industrial IoT · Industry 4.0 · Systems Integration',
  location: 'Blumenau, Brazil',
  intro:
    'I build firmware, web applications and APIs that connect industrial machines, collect real-time data and turn it into dashboards and information for decision-making.',
  about: [
    "I'm a Control and Automation Engineer from UFSC (Federal University of Santa Catarina) and an IT Technician from IFC. I work at the bridge between the shop floor and IT, integrating PLCs, HMIs and SCADA systems with modern applications and enterprise systems.",
    'As a Mid-level Developer II in the R&D team at Infra Automação Industrial, I build an IIoT/MES platform end to end: from embedded firmware and industrial data collection to Node.js APIs, dashboards and operator interfaces.',
    'My automation background gives me a view beyond code: I also design electrical projects in EPLAN and 3D models in SolidWorks, which helps me understand the whole process before writing the first line.',
  ],
} as const;

export const stats = [
  { value: '4+', label: 'years at Infra Automação' },
  { value: 'R&D', label: 'Industry 4.0' },
  { value: 'UFSC', label: 'Control & Automation Eng.' },
] as const;

export const experience: { company: string; location: string; roles: Role[] }[] = [
  {
    company: 'Infra Automação Industrial',
    location: 'Blumenau, Brazil',
    roles: [
      {
        title: 'Mid-level Developer II',
        type: 'R&D',
        period: 'May 2026 — present',
        description:
          'End-to-end development of an IIoT/MES industrial monitoring platform: ESP32 embedded firmware, Node.js APIs and services for production and efficiency metrics, automated alerts, shop-floor integrations and AI features. Engineering best practices with code review, automated tests, CI/CD and observability.',
      },
      {
        title: 'Mid-level Developer',
        type: 'R&D',
        period: 'Jul 2024 — Apr 2026',
        description:
          'IIoT/MES platform from machine firmware to dashboards: ESP32 data collection over MQTT, real-time processing and metrics such as OEE, web applications and operator interfaces (Node.js, React) and infrastructure with Docker and Linux. I also built a support system for machine safety (NR-12) projects in React/TypeScript.',
      },
      {
        title: 'Junior Developer',
        type: 'R&D',
        period: 'Oct 2023 — Jun 2024',
        description:
          'Web applications for Industry 4.0, connecting shop-floor hardware to web technologies: integration of PLCs and HMIs and dashboards for data analysis (JavaScript, HTML and CSS).',
      },
      {
        title: 'Project Assistant',
        type: 'Electrical design',
        period: 'Dec 2022 — Sep 2023',
        description: 'Electrical designs and control wiring diagrams in EPLAN for industrial automation panels.',
      },
      {
        title: 'Intern',
        type: 'Electrical design',
        period: 'Aug 2022 — Nov 2022',
        description: 'Support in creating and documenting industrial automation electrical projects.',
      },
    ],
  },
  {
    company: 'Federal University of Santa Catarina (UFSC)',
    location: 'Blumenau, Brazil',
    roles: [
      {
        title: 'Undergraduate Researcher',
        type: 'Research',
        period: 'Nov 2019 — Mar 2020',
        description: 'Concept development of a custom machine to automate the preparation of natural juices (Juice Machine).',
      },
    ],
  },
];

export const skillGroups = [
  {
    title: 'Development',
    description: 'Web applications, APIs and data',
    items: ['Node.js', 'JavaScript', 'React', 'SQL', 'Docker', 'Linux', 'TypeScript', 'GitHub Actions', 'C#', 'Python'],
  },
  {
    title: 'Industrial IoT',
    description: 'Shop-floor connectivity',
    items: ['OPC UA', 'MQTT', 'Modbus', 'SCADA', 'PLC', 'HMI', 'TIA Portal', 'ESP32 / ESP8266'],
  },
  {
    title: 'Engineering',
    description: 'Electrical and mechanical design',
    items: ['EPLAN', 'Control wiring', 'SolidWorks', 'Proteus', '3D design'],
  },
] as const;

export const education = [
  {
    school: 'UFSC — Federal University of Santa Catarina',
    course: "Bachelor's in Control and Automation Engineering",
    period: '2016 — 2022',
    note: '4,680 h',
  },
  {
    school: 'Faculdade Líbano',
    course: 'Graduate certificate in Industrial Automation',
    period: '2023 — 2024',
    note: '720 h',
  },
  {
    school: 'Faculdade Líbano',
    course: 'Graduate certificate in Industrial Production',
    period: '2023 — 2024',
    note: '720 h',
  },
  {
    school: 'IFC — Federal Institute of Santa Catarina',
    course: 'IT Technician (integrated high school)',
    period: '2012 — 2015',
    note: '3,600 h',
  },
] as const;
