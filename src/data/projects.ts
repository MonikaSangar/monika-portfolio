import type { Project } from "@/types";

/*
 * Central project data. Edit names, descriptions, tags and screenshots here.
 * Add an image file under /public and set `screenshot` to show it on a card.
 * Projects without details yet use a neutral placeholder description.
 */
export const projects: Project[] = [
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
    link: "https://apps.apple.com/us/app/watti-order/id6758707597",
  },
  {
    id: "khedmah",
    name: "Khedmah",
    description: "A food delivery mobile application.",
    highlights: [],
    tags: ["Food Delivery", "Mobile App"],
    link: "https://apps.apple.com/in/iphone/search?term=khedmah",
  },
];
