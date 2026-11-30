import {
  Clock,
  Code2,
  Layers,
  Lightbulb,
  Mail,
  RefreshCw,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import type { IconName } from "@/types";

/** Any icon component that accepts a numeric or string `size`. */
export type IconComponent = LucideIcon | typeof GithubIcon;

export const iconMap: Record<IconName, IconComponent> = {
  smartphone: Smartphone,
  lightbulb: Lightbulb,
  refresh: RefreshCw,
  code: Code2,
  layers: Layers,
  server: Server,
  sparkles: Sparkles,
  wrench: Wrench,
  mail: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
  clock: Clock,
};
