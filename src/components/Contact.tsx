import { ArrowRight } from "lucide-react";
import { socialLinks } from "@/data/profile";
import { iconMap } from "@/lib/icons";
import Reveal from "@/components/Reveal";

export default function Contact() {
  const emailLink = socialLinks.find((link) => link.icon === "mail");

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <span className="eyebrow">Contact</span>
            <h2 id="contact-heading" className="section-title">
              Have a Project in Mind?
            </h2>
            <p className="section-lead">
              Share a product idea, a design or an existing app, and let&apos;s
              talk about how React Native can help bring it to iOS and Android.
            </p>

            <ul className="contact-links">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <li key={link.label}>
                    <a href={link.href} className="contact-link" target={link.icon === "mail" ? undefined : "_blank"} rel={link.icon === "mail" ? undefined : "noopener noreferrer"}>
                      <span className="contact-link-label">
                        <Icon size={16} aria-hidden="true" />
                        {link.label}
                      </span>
                      <span className="contact-link-value">{link.display}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {emailLink ? (
              <div className="contact-cta">
                <a href={emailLink.href} className="btn-premium btn-premium-primary">
                  Contact Me
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
