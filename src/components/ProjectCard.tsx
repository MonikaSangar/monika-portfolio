import Image from "next/image";
import { ExternalLink, ImageIcon } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="project-card">
      <div className="project-screenshot">
        {project.screenshot ? (
          <Image
            src={project.screenshot}
            alt={project.screenshotAlt ?? `${project.name} screenshot`}
            fill
            sizes="(min-width: 1200px) 380px, (min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <div className="project-placeholder" role="img" aria-label={`${project.name} screenshot placeholder`}>
            <ImageIcon size={28} aria-hidden="true" />
            <span>Screenshot coming soon</span>
          </div>
        )}
      </div>

      <div className="project-body">
        <span className="project-index">{number}</span>
        <h3 className="project-title">{project.name}</h3>
        <p className="project-description">{project.description}</p>

        {project.highlights.length > 0 ? (
          <ul className="project-highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}

        <ul className="tag-list project-tags" aria-label={`${project.name} technologies`}>
          {project.tags.map((tag) => (
            <li key={tag} className="tag tag-accent">
              {tag}
            </li>
          ))}
        </ul>

        {project.link ? (
          <a
            href={project.link}
            className="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            View on App Store
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
