import { CheckCircle2, Clock } from "lucide-react";
import { experience } from "@/data/experience";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section section-alt" aria-labelledby="experience-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Experience"
            description="Hands-on experience delivering React Native features and release-ready mobile applications."
          />
        </Reveal>

        <ol className="timeline">
          {experience.map((entry) => (
            <li key={`${entry.role}-${entry.period}`} className="timeline-item">
              <Reveal>
                <article className="timeline-card">
                  <div className="timeline-meta">
                    <div>
                      <h3 className="timeline-role">{entry.role}</h3>
                      <p className="timeline-company">
                        {entry.company} · {entry.location}
                      </p>
                    </div>
                    <span className="timeline-period">
                      <Clock size={14} aria-hidden="true" />
                      {entry.period}
                    </span>
                  </div>
                  <p className="timeline-summary">{entry.summary}</p>
                  <ul className="timeline-highlights" aria-label="Key responsibilities">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight}>
                        <CheckCircle2 size={18} aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
