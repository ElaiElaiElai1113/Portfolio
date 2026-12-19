import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/site";
export function UniqueFooter() {
  return (
    <div className="portfolio" id="contact" tabIndex={-1}>
      <footer className="wrap">
        <h2>Have a role or project in mind?</h2>
        <a className="text-action" href={"mailto:" + CONTACT_EMAIL}>
          {CONTACT_EMAIL} <ArrowUpRight aria-hidden="true" />
        </a>
        <div className="row">
          <div>
            <a href={GITHUB_URL}>
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={LINKEDIN_URL}>
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <Link to="/contact">Contact form</Link>
          </div>
          <a href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
