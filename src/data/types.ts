export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export type SkillCategory =
  | "all"
  | "frontend"
  | "mobile"
  | "backend"
  | "foundations";

export type SkillSort = "years" | "level" | "certified";

export interface SkillDefinition {
  readonly id: string;
  readonly name: string;
  readonly ptName?: string;
  readonly category: Exclude<SkillCategory, "all">;
  readonly years: number;
  readonly level: number;
  readonly certificate?: boolean;
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly companyType: string;
  readonly role: string;
  readonly period: string;
  readonly isCurrent?: boolean;
  readonly technologies: readonly string[];
  readonly items: readonly string[];
}

export interface DomainPillar {
  readonly id: string;
  readonly icon: "web" | "mobile" | "backend";
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: "website" | "android" | "releases";
}

export interface ProjectItem {
  readonly id: string;
  readonly name: string;
  readonly badge: string;
  readonly tagline: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly previewAvif: string;
  readonly previewWebp: string;
  readonly previewAlt: string;
  readonly links: readonly ProjectLink[];
}

export interface ContactChannel {
  readonly id: "github" | "linkedin" | "email" | "phone";
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external?: boolean;
  readonly copyable?: boolean;
}

export interface LocaleCopy {
  readonly lang: string;
  readonly position: string;
  readonly location: string;
  readonly locationShort: string;
  readonly headlineLead: string;
  readonly intro: string;
  readonly heroFacts: readonly { readonly label: string; readonly value: string }[];
  readonly navLabel: string;
  readonly nav: {
    readonly about: string;
    readonly experience: string;
    readonly skills: string;
    readonly projects: string;
    readonly contact: string;
  };
  readonly actions: {
    readonly resume: string;
    readonly resumeHover: string;
    readonly resumeOtherLocale: string;
    readonly resumeOtherHref: string;
    readonly contactCta: string;
    readonly skipToContent: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly copyValue: string;
    readonly copiedValue: string;
    readonly backToTop: string;
    readonly switchToLight: string;
    readonly switchToDark: string;
    readonly pauseMotion: string;
    readonly playMotion: string;
  };
  readonly about: {
    readonly index: string;
    readonly title: string;
    readonly subtitle: string;
    readonly paragraphs: readonly string[];
    readonly dossierTitle: string;
    readonly dossier: {
      readonly focusLabel: string;
      readonly focusValue: string;
      readonly locationLabel: string;
      readonly locationValue: string;
      readonly personalityLabel: string;
      readonly personalityValue: string;
      readonly personalityUrl: string;
      readonly languagesLabel: string;
      readonly portuguese: string;
      readonly english: string;
    };
    readonly pillars: readonly DomainPillar[];
  };
  readonly experience: {
    readonly index: string;
    readonly title: string;
    readonly intro: string;
    readonly currentBadge: string;
    readonly stackLabel: string;
    readonly items: readonly ExperienceItem[];
  };
  readonly skills: {
    readonly index: string;
    readonly title: string;
    readonly intro: string;
    readonly categories: Readonly<Record<SkillCategory, string>>;
    readonly sortLabel: string;
    readonly sorts: Readonly<Record<SkillSort, string>>;
    readonly years: string;
    readonly year: string;
    readonly level: string;
    readonly linkedInCertificate: string;
    readonly resultsSummary: string;
    readonly emptyState: string;
    readonly resetFilters: string;
    readonly languagesTitle: string;
    readonly portugueseLabel: string;
    readonly portugueseLevel: string;
    readonly englishLabel: string;
    readonly englishLevel: string;
    readonly certificateAction: string;
    readonly softSkillsTitle: string;
    readonly softSkills: readonly string[];
  };
  readonly projects: {
    readonly index: string;
    readonly title: string;
    readonly intro: string;
    readonly featuredLabel: string;
    readonly items: readonly ProjectItem[];
  };
  readonly contact: {
    readonly index: string;
    readonly title: string;
    readonly intro: string;
    readonly phoneLabel: string;
    readonly resumeCardTitle: string;
    readonly resumeCardDescription: string;
    readonly resumeFile: string;
  };
  readonly accessibility: {
    readonly portraitAlt: string;
    readonly stackLabel: string;
    readonly opensNewWindow: string;
    readonly pdfDocument: string;
    readonly languageSwitcher: string;
    readonly homeLink: string;
  };
  readonly footer: {
    readonly note: string;
  };
}
