import type { Project } from "@/types";

/*
 * Central project data. Edit names, descriptions, tags and screenshots here.
 * Add an image file under /public and set `screenshot` to show it on a card.
 * Projects without details yet use a neutral placeholder description.
 */
export const projects: Project[] = [
  {
    id: "cricket-guru",
    name: "Cricket Guru",
    description:
      "A React Native / Expo application with English and Arabic localization, RTL support, Firebase push notifications, and authentication with navigation.",
    highlights: [
      "English and Arabic localization",
      "RTL layout support",
      "Firebase push notifications",
      "Authentication and navigation",
    ],
    tags: ["React Native", "Expo", "Localization", "RTL", "Firebase"],
  },
  {
    id: "vale-apps",
    name: "Vale Apps",
    description:
      "A multi-role application ecosystem made up of three connected apps, one for each role.",
    highlights: ["User App", "Driver App", "Manager App"],
    tags: ["React Native", "Multi-role", "Mobile Ecosystem"],
  },
  {
    id: "staybuzz",
    name: "StayBuzz",
    description: "Mobile application project. Project details coming soon.",
    highlights: [],
    tags: ["React Native"],
  },
  {
    id: "munasaba",
    name: "Munasaba",
    description: "Mobile application project. Project details coming soon.",
    highlights: [],
    tags: ["React Native"],
  },
  {
    id: "crowd-donation",
    name: "Crowd Donation",
    description: "Mobile application project. Project details coming soon.",
    highlights: [],
    tags: ["React Native"],
  },
  {
    id: "watti-order",
    name: "Watti Order",
    description: "Mobile application project. Project details coming soon.",
    highlights: [],
    tags: ["React Native"],
  },
];
