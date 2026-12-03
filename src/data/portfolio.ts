import { copyEn } from "./copy-en";
import { copyPt } from "./copy-pt";
import { sharedProfile } from "./shared";
import { locales, type ContactChannel, type Locale } from "./types";

export { locales };
export type {
  ContactChannel,
  DomainPillar,
  ExperienceItem,
  Locale,
  LocaleCopy,
  SkillCategory,
  SkillDefinition,
  SkillSort,
} from "./types";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const copyByLocale = {
  pt: copyPt,
  en: copyEn,
} as const;

export function getPortfolio(locale: Locale) {
  const copy = copyByLocale[locale];
  const channels: readonly ContactChannel[] = [
    {
      id: "email",
      label: "Email",
      value: sharedProfile.contacts.email.label,
      href: sharedProfile.contacts.email.href,
      copyable: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: sharedProfile.contacts.linkedin.label,
      href: sharedProfile.contacts.linkedin.href,
      external: true,
    },
    {
      id: "github",
      label: "GitHub",
      value: sharedProfile.contacts.github.label,
      href: sharedProfile.contacts.github.href,
      external: true,
    },
    {
      id: "phone",
      label: copy.contact.phoneLabel,
      value: sharedProfile.contacts.phone.label,
      href: sharedProfile.contacts.phone.href,
      copyable: true,
    },
  ];

  return {
    ...sharedProfile,
    ...copy,
    locale,
    channels,
  };
}

export type Portfolio = ReturnType<typeof getPortfolio>;
