import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
import { ContactDialog } from "./ContactDialog";

export function UniqueFooter() {
  const creative = useLocation().pathname.replace(/\/$/, "") === "/creative";
  return (
    <div className="portfolio" id="contact" tabIndex={-1}>
      <footer className={creative ? "creative-footer" : undefined}>
        <div className="wrap">
          <div className="row">
            <h2>{creative ? "Have a video brief or paid trial?" : "Have a role or project in mind?"}</h2>
            <ContactDialog topic={creative ? "Video production" : undefined}>
              <button className="btn blue">
                Let’s talk <ArrowRight aria-hidden="true" />
              </button>
            </ContactDialog>
          </div>
          <a className="email" href={"mailto:" + CONTACT_EMAIL}>
            {CONTACT_EMAIL} <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="row">
            <div className="linkrow">
              <a href={GITHUB_URL} target="_blank" rel="noopener">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              {creative ? <Link to="/">Engineering</Link> : <Link to="/creative">Creative work</Link>}
              <Link to="/about">About</Link>
              <Link to="/certifications">Certifications</Link>
              <Link to="/#notes">Notes</Link>
              <Link to="/contact">Contact form</Link>
            </div>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
