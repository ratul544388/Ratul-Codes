import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import TechText from "./TechText";
import { whatsapp } from "./projects";

const sections = [
  { id: "home", name: "Home" },
  { id: "about", name: "About" },
  { id: "projects", name: "Projects" },
  { id: "skills", name: "Skills" },
  { id: "schedule", name: "Schedule" },
  { id: "contact", name: "Contact" },
];

function Brand() {
  return (
    <a className="brand block w-fit" href="/#home" aria-label="Ratul Codes, home">
      <span className="brand-mark" aria-hidden="true" />
    </a>
  );
}

export function Header({ archive }: { archive: boolean }) {
  const [active, setActive] = useState(!archive ? "home" : "projects");
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const anchors = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    function updateHeader() {
      header.current?.classList.toggle("is-scrolled", window.scrollY > 16);
      if (archive) {
        setActive("projects");
        return;
      }
      let current = "home";
      for (const anchor of anchors) {
        if (anchor && anchor.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = anchor.id;
        }
      }
      setActive(current);
    }
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => {
      window.removeEventListener("scroll", updateHeader);
      window.removeEventListener("resize", updateHeader);
    };
  }, [archive]);

  useEffect(() => {
    if (!expanded) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    };
    function onOutsideClick(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setExpanded(false);
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", onOutsideClick);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", onOutsideClick);
    };
  }, [expanded]);

  return (
    <header className={"site-header fixed left-0 top-0 z-10 w-full" + (expanded ? " menu-open" : "")} ref={header}>
      <svg width="0" height="0" className="logo-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter id="logo-cutout" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .2126 .7152 .0722 0 0" />
            <feComponentTransfer><feFuncA type="linear" slope="1.16" intercept="-.12" /></feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div className="wrap masthead grid items-center" onClick={event => {
        if ((event.target as Element).closest("a")) setExpanded(false);
      }}>
        <Brand />
        <button ref={toggle} type="button" className="menu-toggle" onClick={() => setExpanded(!expanded)}
          aria-label={expanded ? "Close menu" : "Open menu"} aria-expanded={expanded} aria-controls="main-nav">
          {expanded ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" className="primary-nav" aria-label="Main">
          {sections.slice(0,4).map(({ id, name }) => (
            <a key={id} href={"/#" + id} aria-current={active === id ? "location" : undefined}>
              {name}
            </a>
          ))}
        </nav>
        <a href="/#schedule" className="button header-contact" aria-current={active === "schedule" ? "location" : undefined}>
          Schedule Call
        </a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="wrap [container-type:inline-size]">
        <div className="footer-top flex items-center justify-between">
          <Brand />
          <nav aria-label="Footer">
            {sections.map(({ id, name }) => <a key={id} href={"/#" + id}>{name}</a>)}
          </nav>
        </div>
        <TechText />
        <div className="footer-bottom flex items-center justify-between">
          <small>© {new Date().getFullYear()} Ratul Codes</small>
          <a href="#top">Back to Top</a>
        </div>
      </div>
    </footer>
  );
}

export function WhatsApp() {
  return (
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp fixed z-[8] grid place-items-center rounded-full"
      aria-label="Chat with Ratul on WhatsApp (opens in a new tab)">
      <img src="/images/whatsapp.svg" alt="" width="30" height="30" />
    </a>
  );
}
