import { skillCategories } from "@/data/skills";
import { iconMap } from "@/lib/icons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title="Technical Skills"
            description="The tools and technologies I use to build, integrate and ship mobile applications."
          />
        </Reveal>

        <div className="row g-4">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.icon];
            return (
              <div key={category.id} className="col-12 col-md-6 col-lg-4">
                <Reveal delay={(index % 3) * 0.1}>
                  <article className="skill-card">
                    <div className="skill-card-header">
                      <span className="icon-badge" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <h3>{category.title}</h3>
                    </div>
                    <ul className="tag-list" aria-label={`${category.title} skills`}>
                      {category.skills.map((skill) => (
                        <li key={skill} className="tag">
                          {skill}
                        </li>
                      ))}
                    </ul>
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
