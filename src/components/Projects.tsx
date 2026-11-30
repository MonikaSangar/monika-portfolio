"use client";

import { motion, type Variants } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected Projects"
            description="A selection of mobile applications built with React Native, from localized consumer apps to multi-role ecosystems."
          />
        </Reveal>

        <motion.ul
          className="row g-4 list-unstyled"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              className="col-12 col-md-6 col-xl-4"
              variants={cardVariants}
            >
              <ProjectCard project={project} index={index} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
