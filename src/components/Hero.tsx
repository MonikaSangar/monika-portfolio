"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowRight, Clock, Code2, Smartphone, Mail } from "lucide-react";
import CodeCard from "@/components/CodeCard";
import { profile } from "@/data/profile";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  { label: "3+ Years Experience", icon: Clock },
  { label: "iOS & Android", icon: Smartphone },
  { label: "TypeScript", icon: Code2 },
];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <motion.div variants={container} initial="hidden" animate="show">
              <motion.h1 id="hero-heading" className="hero-title" variants={item}>
                Hi, I&apos;m <span className="gradient-text">{profile.name}</span>.
              </motion.h1>

              <motion.p className="hero-subtitle" variants={item}>
                {profile.role}
              </motion.p>

              <motion.p className="hero-description" variants={item}>
                I build thoughtful, reliable mobile experiences with React
                Native. I enjoy turning product ideas and designs into polished
                applications across iOS and Android.
              </motion.p>

              <motion.div className="hero-actions" variants={item}>
                <motion.a
                  href="#projects"
                  className="btn-premium btn-premium-primary"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore My Work
                  <ArrowRight size={18} aria-hidden="true" />
                </motion.a>
                <motion.a
                  href="#contact"
                  className="btn-premium btn-premium-ghost"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mail size={18} aria-hidden="true" />
                  Get In Touch
                </motion.a>
              </motion.div>

              <motion.ul className="hero-stats" variants={item} aria-label="Highlights">
                {stats.map(({ label, icon: Icon }) => (
                  <li key={label} className="stat-chip">
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </motion.ul>
            </motion.div>
          </div>

          <div className="col-lg-6">
            <motion.div variants={cardVariant} initial="hidden" animate="show">
              <CodeCard />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
