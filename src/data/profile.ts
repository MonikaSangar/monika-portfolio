import type { HighlightItem, ProfileInfo, SocialLink } from "@/types";

export const profile: ProfileInfo = {
  name: "Monika Sangar",
  initials: "MS",
  role: "React Native Developer",
  experienceYears: "3+",
  headline: "Hi, I'm Monika Sangar.",
  description:
    "I build thoughtful, reliable mobile experiences with React Native. I enjoy turning product ideas and designs into polished applications across iOS and Android.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const aboutContent = {
  heading: "Building Apps People Love to Use.",
  description:
    "I'm a React Native developer with 3+ years of experience contributing to mobile applications and product experiences. My work spans feature development, API integration, state management, third-party SDK integration, and improving app quality.",
};

export const aboutHighlights: HighlightItem[] = [
  {
    title: "Cross-platform Development",
    description:
      "Shipping features across iOS and Android from a shared React Native codebase.",
    icon: "smartphone",
  },
  {
    title: "Product-minded Engineering",
    description:
      "Turning product ideas and designs into polished, dependable app experiences.",
    icon: "lightbulb",
  },
  {
    title: "Continuous Improvement",
    description:
      "Raising app quality through performance work, integration hygiene and reliable release workflows.",
    icon: "refresh",
  },
];

/*
 * GitHub is still a placeholder. Replace it with the real profile URL.
 */
export const socialLinks: SocialLink[] = [
  {
    label: "Email",
    href: "mailto:sangarmonika82@gmail.com",
    icon: "mail",
    display: "sangarmonika82@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/monika-sangar/",
    icon: "linkedin",
    display: "linkedin.com/in/monika-sangar",
  },
  {
    label: "GitHub",
    href: "https://github.com/your-username",
    icon: "github",
    display: "github.com/your-username",
  },
];
