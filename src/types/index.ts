/** Icon keys resolved to Lucide components in `src/lib/icons.ts`. */
export type IconName =
  | "smartphone"
  | "lightbulb"
  | "refresh"
  | "code"
  | "layers"
  | "server"
  | "sparkles"
  | "wrench"
  | "mail"
  | "linkedin"
  | "github"
  | "clock";

export interface Project {
  id: string;
  name: string;
  description: string;
  /** Short bullet points shown on the card. Only add facts you can confirm. */
  highlights: string[];
  /** Technology / category tags. */
  tags: string[];
  /** Optional public link, e.g. the App Store page. */
  link?: string;
  /** Optional path under /public, e.g. "/projects/cricket-guru.png". */
  screenshot?: string;
  screenshotAlt?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: IconName;
  skills: string[];
}

export interface HighlightItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
  /** Visible value shown in the contact section, e.g. an email address. */
  display: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  initials: string;
  role: string;
  experienceYears: string;
  headline: string;
  description: string;
  siteUrl: string;
}
