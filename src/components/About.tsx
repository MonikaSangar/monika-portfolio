import { aboutContent, aboutHighlights } from "@/data/profile";
import { iconMap } from "@/lib/icons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="About" title={aboutContent.heading} />
          <p className="about-lead">{aboutContent.description}</p>
        </Reveal>

        <div className="row g-4 mt-2">
          {aboutHighlights.map((highlight, index) => {
            const Icon = iconMap[highlight.icon];
            return (
              <div key={highlight.title} className="col-12 col-md-6 col-lg-4">
                <Reveal delay={index * 0.1}>
                  <article className="glass-card">
                    <span className="icon-badge" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <h3>{highlight.title}</h3>
                    <p>{highlight.description}</p>
                  </article>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
