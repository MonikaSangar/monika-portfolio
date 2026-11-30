import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "mobile",
    title: "Mobile Development",
    icon: "smartphone",
    skills: ["React Native", "React Native CLI", "Expo"],
  },
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    skills: ["JavaScript", "TypeScript"],
  },
  {
    id: "state",
    title: "State Management",
    icon: "layers",
    skills: ["Redux Toolkit", "TanStack Query"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    icon: "server",
    skills: ["Axios", "REST APIs", "Firebase"],
  },
  {
    id: "ui",
    title: "UI & Animations",
    icon: "sparkles",
    skills: ["React Native Reanimated", "React Native SVG", "React Navigation"],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "wrench",
    skills: ["Git", "GitHub", "Xcode", "Android Studio", "CocoaPods"],
  },
];
