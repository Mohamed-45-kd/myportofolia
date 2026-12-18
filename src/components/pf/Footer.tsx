import { profile, projects } from "@/content/portfolio";
import { sections } from "./nav";
import { BackToTop } from "./Interactive";

export function Footer() {
  return (
    <footer className="pf-footer">
      <div className="pf-wrap">
        <div className="pf-footer-grid">
          <div>
            <a href="/#home" className="pf-logo">
              <span className="pf-logo-mark">MWJ</span>
              <span>{profile.name}</span>
            </a>
            <p style={{ marginTop: 14, lineHeight: 1.7, maxWidth: 360 }}>
              Software developer, AI builder and teacher from Somaliland. My mission is to digitalize our country.
            </p>
          </div>
          <div>
            <h4>Navigate</h4>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`/#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Selected work</h4>
            <ul>
              {projects.slice(0, 5).map((p) => (
                <li key={p.slug}>
                  <a href={p.live ?? p.github ?? "/#projects"} target={p.live || p.github ? "_blank" : undefined} rel="noopener noreferrer">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
              <li><a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {profile.whatsappDisplay}</a></li>
              <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="pf-footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. {profile.location}.</span>
          <a href="/#home">Back to top ↑</a>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
