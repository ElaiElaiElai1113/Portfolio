import { creativeResume } from "@/lib/creative";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, MoreHorizontal, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { KeyboardShortcutsModal } from "@/components/KeyboardShortcutsModal";
import { GITHUB_URL } from "@/lib/site";

import { ContactDialog } from "./ContactDialog";
import { useWorkAnchor } from "@/hooks/useWorkAnchor";

interface NavItem {
  name: string;
  href: string;
  key: string;
}

const navigation: NavItem[] = [
  { name: "Home", href: "/", key: "h" },
  { name: "About", href: "/about", key: "a" },
  { name: "Projects", href: "/projects", key: "p" },
  { name: "Automation", href: "/automation", key: "u" },
  { name: "Experience", href: "/experience", key: "e" },
  { name: "Certifications", href: "/certifications", key: "r" },
  { name: "Contact", href: "/contact", key: "c" },
];

export function UniqueNavigation() {
  const work = useWorkAnchor();
  const { theme, setTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const directory = useRef<HTMLDivElement>(null);
  const dark =
    theme === "dark" ||
    (theme === "system" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  const toggleTheme = () => setTheme(dark ? "light" : "dark");
  const help = () => {
    setOpen(false);
    trigger.current?.focus();
    setShowShortcuts(true);
  };

  useEffect(() => {
    if (!open) return;
    const dismiss = (e: Event) => {
      if (e.target instanceof Node && !directory.current?.contains(e.target))
        setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    const breakpoint = window.matchMedia("(max-width: 1000px)");
    const firstLink = breakpoint.matches ? ".mobile-sections a" : "#pages > a";
    directory.current?.querySelector<HTMLAnchorElement>(firstLink)?.focus();
    const close = () => setOpen(false);
    breakpoint.addEventListener("change", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      breakpoint.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useKeyboardShortcuts(
    showShortcuts
      ? []
      : [
          ...navigation.map(({ href, name, key }) => ({
            key,
            description: name,
            action: () => {
              setOpen(false);
              navigate(href);
            },
          })),
          { key: "b", action: toggleTheme, description: "Toggle theme" },
          { key: "?", action: help, description: "Show shortcuts" },
        ],
  );

  const [active, setActive] = useState("");
  useEffect(() => {
    if (location.pathname !== "/") {
      setActive("");
      return;
    }
    const update = () => {
      const bottom =
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2;
      const visible = [
        "selected-work",
        "stories",
        "experience",
        "services",
        "notes",
      ].filter((id) => {
        const el = document.getElementById(id);
        return (
          el && (el.getBoundingClientRect().top <= innerHeight / 3 || bottom)
        );
      });
      setActive(visible[visible.length - 1] ?? "");
    };
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [location.pathname, location.hash, work]);

  const creative = location.pathname.replace(/\/$/, "") === "/creative";
  const sections = creative ? (
    <>
      <Link to="/creative#videos">Videos</Link>
      <Link to="/creative#process">Process</Link>
      <a href={creativeResume} target="_blank" rel="noreferrer">
        Résumé <ArrowUpRight aria-hidden />
      </a>
      <Link to="/">Engineering <ArrowUpRight aria-hidden /></Link>
    </>
  ) : (
    <>
      <Link
        to={work}
        aria-current={active === "selected-work" ? "location" : undefined}
      >
        Work
      </Link>
      <Link
        to="/#stories"
        aria-current={active === "stories" ? "location" : undefined}
      >
        Demos
      </Link>
      <Link
        to="/#experience"
        aria-current={active === "experience" ? "location" : undefined}
      >
        Experience
      </Link>
      <Link
        to="/#services"
        aria-current={active === "services" ? "location" : undefined}
      >
        Services
      </Link>
      <a
        href="/elijah-de-los-santos-resume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        Résumé <ArrowUpRight aria-hidden />
      </a>
      <a href={GITHUB_URL} target="_blank" rel="noopener">
        GitHub <ArrowUpRight aria-hidden="true" />
      </a>
    </>
  );

  return (
    <>
      <div className="portfolio mast">
        <header className="wrap bar">
          <Link
            to="/"
            className="brand"
            aria-label="Elijah De Los Santos, home"
          >
            eds<span>.</span>
          </Link>
          <nav aria-label="Main" className="navlinks">
            {sections}
          </nav>
          <div className="controls">
            <button
              id="theme"
              aria-label="Dark theme"
              title={dark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={dark}
              onClick={toggleTheme}
            >
              {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
            <ContactDialog topic={creative ? "Video production" : undefined}>
              <button className="btn contrast">
                Let’s talk <ArrowUpRight aria-hidden="true" />
              </button>
            </ContactDialog>
            <div className="directory" ref={directory}>
              <button
                ref={trigger}
                aria-controls="pages"
                id="menu"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open ? <X aria-hidden /> : (
                  <>
                    <Menu className="phone-menu" aria-hidden />
                    <MoreHorizontal className="desktop-menu" aria-hidden />
                  </>
                )}
              </button>
              <nav
                aria-label="More pages"
                id="pages"
                hidden={!open}
                onClick={() => setOpen(false)}
              >
                <div className="mobile-sections">
                  {sections}
                  {!creative && (
                    <>
                      <Link to="/creative">Creative work</Link>
                      <Link to="/#proof">Code &amp; tests</Link>
                      <Link to="/projects">All projects</Link>
                      <Link to="/about">About</Link>
                      <Link to="/contact">Contact</Link>
                    </>
                  )}
                </div>
                {navigation.map(({ name, href }) => (
                  <Link
                    key={href}
                    to={href}
                    aria-current={
                      location.pathname === href ? "page" : undefined
                    }
                  >
                    {name === "Experience" ? "Full experience" : name}
                  </Link>
                ))}
                <Link to="/creative" aria-current={creative ? "page" : undefined}>Creative work</Link>
                <Link to="/#proof">Code &amp; tests</Link>
                <button onClick={help}>Keyboard shortcuts</button>
              </nav>
            </div>
          </div>
        </header>
      </div>
      <KeyboardShortcutsModal
        open={showShortcuts}
        onOpenChange={setShowShortcuts}
      />
    </>
  );
}
