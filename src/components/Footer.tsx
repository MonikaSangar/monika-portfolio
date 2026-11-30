import { profile, socialLinks } from "@/data/profile";
import { iconMap } from "@/lib/icons";
import CopyrightYear from "@/components/CopyrightYear";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-role">{profile.role}</p>
        </div>

        <ul className="footer-social" aria-label="Social links">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon];
            const isExternal = link.icon !== "mail";
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="social-icon"
                  aria-label={link.label}
                  title={link.label}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>

        <p className="footer-copy">
          &copy; <CopyrightYear /> {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
