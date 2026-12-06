// Idiomas do site: português na raiz, inglês em /en/.
import * as pt from './data/profile';
import * as en from './data/profile-en';

export type Lang = 'pt' | 'en';

export const content = { pt, en } as const;

export const htmlLang = { pt: 'pt-BR', en: 'en' } as const;
export const ogLocale = { pt: 'pt_BR', en: 'en_US' } as const;

export const home = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const projectHref = (lang: Lang, id: string) =>
  lang === 'en' ? `/en/projects/${id}/` : `/projetos/${id}/`;

export const ui = {
  pt: {
    skip: 'Pular para o conteúdo',
    homeLabel: 'página inicial',
    navLabel: 'Principal',
    nav: [
      { id: 'sobre', label: 'Sobre' },
      { id: 'experiencia', label: 'Experiência' },
      { id: 'habilidades', label: 'Habilidades' },
      { id: 'projetos', label: 'Projetos' },
      { id: 'formacao', label: 'Formação' },
    ],
    contact: 'Contato',
    themeToggle: 'Alternar tema claro e escuro',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    langSwitch: 'Read in English',
    social: 'Redes sociais',
    heroTitle: ['Do chão de fábrica', 'ao dashboard.'],
    heroIam: 'Sou',
    seeProjects: 'Ver projetos',
    talk: 'Fale comigo',
    email: 'E-mail',
    photoOf: 'Foto de',
    about: 'Sobre',
    aboutTitle: 'Engenharia e software, no mesmo projeto.',
    experience: 'Experiência',
    experienceTitle: 'Onde tenho trabalhado',
    skills: 'Habilidades',
    skillsTitle: 'Ferramentas do dia a dia',
    skillsLead:
      'Da programação de CLPs ao deploy de APIs em Docker: as tecnologias que uso para levar dados da máquina até quem decide.',
    stackTitle: 'Tecnologias que uso no dia a dia',
    projects: 'Projetos',
    projectsTitle: 'Projetos em destaque',
    projectsLead: 'Uma seleção de trabalhos em IoT industrial, mecatrônica, sistemas embarcados e software.',
    viewProject: 'Ver projeto',
    technologies: 'Tecnologias',
    education: 'Formação',
    educationTitle: 'Formação acadêmica',
    contactTitle: 'Vamos conversar?',
    contactLead:
      'Aberto a conversas sobre projetos e oportunidades em automação industrial, IIoT e integração de sistemas.',
    copyEmail: 'Copiar e-mail',
    copied: 'Copiado!',
    allProjects: 'Todos os projetos',
    projectImages: 'Imagens do projeto',
    nextProject: 'Próximo projeto',
  },
  en: {
    skip: 'Skip to content',
    homeLabel: 'home page',
    navLabel: 'Main',
    nav: [
      { id: 'sobre', label: 'About' },
      { id: 'experiencia', label: 'Experience' },
      { id: 'habilidades', label: 'Skills' },
      { id: 'projetos', label: 'Projects' },
      { id: 'formacao', label: 'Education' },
    ],
    contact: 'Contact',
    themeToggle: 'Toggle light and dark theme',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    langSwitch: 'Ler em português',
    social: 'Social links',
    heroTitle: ['From the shop floor', 'to the dashboard.'],
    heroIam: "I'm",
    seeProjects: 'See projects',
    talk: 'Get in touch',
    email: 'Email',
    photoOf: 'Photo of',
    about: 'About',
    aboutTitle: 'Engineering and software, in the same project.',
    experience: 'Experience',
    experienceTitle: "Where I've been working",
    skills: 'Skills',
    skillsTitle: 'Everyday tools',
    skillsLead:
      'From PLC programming to deploying APIs with Docker: the technologies I use to take data from the machine to the people who make decisions.',
    stackTitle: 'Technologies I use every day',
    projects: 'Projects',
    projectsTitle: 'Featured projects',
    projectsLead: 'A selection of work in industrial IoT, mechatronics, embedded systems and software.',
    viewProject: 'View project',
    technologies: 'Technologies',
    education: 'Education',
    educationTitle: 'Academic background',
    contactTitle: "Let's talk?",
    contactLead: 'Open to conversations about projects and opportunities in industrial automation, IIoT and systems integration.',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    allProjects: 'All projects',
    projectImages: 'Project images',
    nextProject: 'Next project',
  },
} as const;
