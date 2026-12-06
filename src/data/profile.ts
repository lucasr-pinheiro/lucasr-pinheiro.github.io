// Conteúdo do site. Editar aqui atualiza todas as seções da página inicial.

export const profile = {
  name: 'Lucas Roberto Pinheiro',
  shortName: 'Lucas Pinheiro',
  role: 'Engenheiro de Controle e Automação & Desenvolvedor Full Stack',
  focus: 'IoT Industrial · Indústria 4.0 · Integração de Sistemas',
  location: 'Blumenau, SC',
  email: 'luckrpinheiro@gmail.com',
  intro:
    'Desenvolvo firmwares, aplicações web e APIs que conectam máquinas industriais, coletam dados em tempo real e os transformam em dashboards e informações para a tomada de decisão.',
  about: [
    'Sou Engenheiro de Controle e Automação formado pela UFSC e Técnico em Informática pelo IFC. Trabalho na ponte entre o chão de fábrica e a TI, integrando CLPs, IHMs e sistemas SCADA a aplicações modernas e sistemas corporativos.',
    'Como Programador Pleno II no P&D da Infra Automação Industrial, desenvolvo uma plataforma IIoT/MES de ponta a ponta: do firmware embarcado e da coleta de dados industriais até APIs em Node.js, dashboards e interfaces do operador.',
    'A formação em automação me dá uma visão que vai além do código: também elaboro projetos elétricos em EPLAN e modelagem 3D em SolidWorks, o que me ajuda a entender o processo inteiro antes de escrever a primeira linha.',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/lucas-roberto-pinheiro-86158a221/',
    github: 'https://github.com/lucasr-pinheiro',
    instagram: 'https://www.instagram.com/lucasr_pinheiro/',
  },
} as const;

export const stats = [
  { value: '4+', label: 'anos na Infra Automação' },
  { value: 'P&D', label: 'Indústria 4.0' },
  { value: 'UFSC', label: 'Eng. de Controle e Automação' },
] as const;

export type Role = { title: string; type: string; period: string; description: string };

export const experience: { company: string; location: string; roles: Role[] }[] = [
  {
    company: 'Infra Automação Industrial',
    location: 'Blumenau, SC',
    roles: [
      {
        title: 'Programador Pleno II',
        type: 'P&D',
        period: 'mai. 2026 — atual',
        description:
          'Desenvolvimento de ponta a ponta de uma plataforma IIoT/MES de monitoramento industrial: firmware embarcado em ESP32, APIs e serviços em Node.js para indicadores de produção e eficiência, alertas automáticos, integrações com o chão de fábrica e recursos de IA. Boas práticas de engenharia com revisão de código, testes automatizados, CI/CD e observabilidade.',
      },
      {
        title: 'Programador Pleno',
        type: 'P&D',
        period: 'jul. 2024 — abr. 2026',
        description:
          'Plataforma IIoT/MES do firmware na máquina aos dashboards: coleta de dados em ESP32 via MQTT, processamento em tempo real e cálculo de indicadores como OEE, aplicações web e interfaces do operador (Node.js, React) e infraestrutura com Docker e Linux. Também desenvolvi um sistema de apoio a projetos de segurança de máquinas (NR-12) em React/TypeScript.',
      },
      {
        title: 'Programador Júnior',
        type: 'P&D',
        period: 'out. 2023 — jun. 2024',
        description:
          'Desenvolvimento de aplicações web para a Indústria 4.0, conectando o hardware do chão de fábrica a tecnologias web: integração de CLPs e IHMs e dashboards para análise de dados (JavaScript, HTML e CSS).',
      },
      {
        title: 'Auxiliar de Projetos',
        type: 'Projetos elétricos',
        period: 'dez. 2022 — set. 2023',
        description:
          'Elaboração de projetos elétricos e diagramas de comandos elétricos em EPLAN para painéis de automação industrial.',
      },
      {
        title: 'Estagiário',
        type: 'Projetos elétricos',
        period: 'ago. 2022 — nov. 2022',
        description: 'Apoio na elaboração e documentação de projetos elétricos de automação industrial.',
      },
    ],
  },
  {
    company: 'Universidade Federal de Santa Catarina',
    location: 'Blumenau, SC',
    roles: [
      {
        title: 'Aluno Pesquisador',
        type: 'Iniciação científica',
        period: 'nov. 2019 — mar. 2020',
        description:
          'Desenvolvimento do conceito de uma máquina sob medida para automatizar o preparo de sucos naturais (Juice Machine).',
      },
    ],
  },
];

export const skillGroups = [
  {
    title: 'Desenvolvimento',
    description: 'Aplicações web, APIs e dados',
    items: ['Node.js', 'JavaScript', 'React', 'SQL', 'Docker', 'Linux', 'TypeScript', 'GitHub Actions', 'C#', 'Python'],
  },
  {
    title: 'IoT Industrial',
    description: 'Conectividade do chão de fábrica',
    items: ['OPC UA', 'MQTT', 'Modbus', 'SCADA', 'CLP', 'IHM', 'TIA Portal', 'ESP32 / ESP8266'],
  },
  {
    title: 'Engenharia',
    description: 'Projeto elétrico e mecânico',
    items: ['EPLAN', 'Comandos elétricos', 'SolidWorks', 'Proteus', 'Desenho 3D'],
  },
] as const;

export const education = [
  {
    school: 'UFSC — Universidade Federal de Santa Catarina',
    course: 'Bacharelado em Engenharia de Controle e Automação',
    period: '2016 — 2022',
    note: '4.680 h',
  },
  {
    school: 'Faculdade Líbano',
    course: 'Pós-graduação em Automação Industrial',
    period: '2023 — 2024',
    note: '720 h',
  },
  {
    school: 'Faculdade Líbano',
    course: 'Pós-graduação em Produção Industrial',
    period: '2023 — 2024',
    note: '720 h',
  },
  {
    school: 'IFC — Instituto Federal Catarinense',
    course: 'Técnico em Informática (integrado)',
    period: '2012 — 2015',
    note: '3.600 h',
  },
] as const;
