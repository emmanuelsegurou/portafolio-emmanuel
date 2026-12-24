export type Locale = "es";

export type ProfileLensId =
  | "general"
  | "backend"
  | "fullstack"
  | "power-platform"
  | "qa";

export interface CvDocument {
  id: Exclude<ProfileLensId, "general">;
  label: string;
  shortLabel: string;
  filename: string;
  href: string;
  focusSummary: string;
}

export interface ProfileLensConfig {
  id: ProfileLensId;
  label: string;
  shortLabel: string;
  heroHeadline: string;
  heroSummary: string;
  ctaLabel: string;
  cvHref: string;
  cvFilename: string;
  workbenchTitle: string;
  workbenchFocus: string;
  featuredProjectId: string;
  defaultArchitectureId: string;
  achievementOrder: string[];
  projectOrder: string[];
  skillCategoryOrder: string[];
}

export interface EafitAchievement {
  id: string;
  title: string;
  metric: string;
  summary: string;
  details: string;
  lenses: ProfileLensId[];
}

export interface ArchitectureNode {
  id: string;
  code?: string;
  title: string;
  layer: string;
  protocol?: string;
  summary: string;
  engineeringDecision: string;
  safeguard: string;
  technologies: string[];
}

export interface ArchitectureDiagram {
  id: string;
  blueprintCode?: string;
  flowTag?: string;
  title: string;
  shortTitle: string;
  scopeNote: string;
  summary: string;
  outcome: string;
  nodes: ArchitectureNode[];
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "demo" | "repo";
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  period: string;
  category: string;
  isFreelance?: boolean;
  imageSrc: string;
  imageAlt: string;
  imageKindLabel: string;
  imagePosition?: "top" | "center";
  gallery?: ProjectGalleryItem[];
  cardSummary: string;
  highlightMetric: string;
  summary: string;
  context: string;
  contribution: string[];
  stack: string[];
  result: string;
  privacyOrAccessNote?: string;
  links: ProjectLink[];
  lenses: ProfileLensId[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  details: string;
  highlight?: boolean;
}

export interface PortfolioContent {
  locale: Locale;
  meta: {
    title: string;
    description: string;
  };
  identity: {
    fullName: string;
    brandName: string;
    location: string;
    email: string;
    photoSrc: string;
    photoAlt: string;
    linkedinUrl: string;
    linkedinDisplay: string;
    githubUrl: string;
    githubDisplay: string;
  };
  nav: {
    experience: string;
    architecture: string;
    projects: string;
    skills: string;
    education: string;
    contact: string;
    commandTrigger: string;
  };
  lenses: ProfileLensConfig[];
  cvDocuments: CvDocument[];
  experience: {
    heading: string;
    intro: string;
    eafit: {
      organization: string;
      role: string;
      area: string;
      period: string;
      location: string;
      ndaNote: string;
      achievements: EafitAchievement[];
    };
    freelance: {
      title: string;
      period: string;
      summary: string;
    };
  };
  architecture: {
    heading: string;
    intro: string;
    nodeInstruction: string;
    decisionLabel: string;
    safeguardLabel: string;
    techLabel: string;
    diagrams: ArchitectureDiagram[];
  };
  projects: {
    heading: string;
    intro: string;
    openCaseStudyLabel: string;
    freelanceGroupHeading: string;
    drawerLabels: {
      context: string;
      contribution: string;
      stack: string;
      result: string;
      links: string;
      noExternalLink: string;
      close: string;
    };
    items: ProjectItem[];
  };
  skills: {
    heading: string;
    intro: string;
    categories: SkillCategory[];
  };
  education: {
    heading: string;
    intro: string;
    degree: EducationItem;
    complementaryHeading: string;
    complementary: EducationItem[];
    languagesHeading: string;
    languages: {
      spanishLabel: string;
      spanishLevel: string;
      englishLabel: string;
      englishLevel: string;
      englishDetail: string;
    };
  };
  contact: {
    heading: string;
    intro: string;
    copyEmailLabel: string;
    copiedEmailLabel: string;
    copyFailedLabel: string;
    cvMatrixHeading: string;
    cvMatrixIntro: string;
    downloadLabel: string;
    footerNote: string;
  };
  commandPalette: {
    placeholder: string;
    emptyState: string;
    closeHint: string;
    groups: {
      lenses: string;
      sections: string;
      projects: string;
      cvs: string;
      actions: string;
    };
  };
}
