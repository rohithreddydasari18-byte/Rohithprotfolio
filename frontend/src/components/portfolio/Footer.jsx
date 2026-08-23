import { Linkedin, Github, Instagram } from "lucide-react";
import { profile } from "@/data";

export const Footer = () => (
  <footer
    data-testid="site-footer"
    className="border-t border-border/60 py-10"
  >
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
      <div className="text-center sm:text-left">
        <div className="font-display text-base font-semibold tracking-tight">
          {profile.name}
        </div>
        <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          © {new Date().getFullYear()} — London, UK
        </div>
      </div>
      <div className="flex items-center gap-5">
        <a
          data-testid="footer-social-linkedin"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
        >
          <Linkedin size={17} />
        </a>
        <a
          data-testid="footer-social-github"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
        >
          <Github size={17} />
        </a>
        <a
          data-testid="footer-social-instagram"
          href={profile.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
        >
          <Instagram size={17} />
        </a>
      </div>
    </div>
  </footer>
);
