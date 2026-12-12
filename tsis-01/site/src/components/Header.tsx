"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/dictionaries";
import LanguageSwitch from "./LanguageSwitch";

type Props = {
  lang: Locale;
  nav: Dictionary["nav"];
  ui: Dictionary["ui"];
};

const SECTIONS = ["about", "education", "experience", "tools", "contact"] as const;

export default function Header({ lang, nav, ui }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={ui.menu}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bar" />
        </button>

        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label={ui.navLabel}>
          <ul>
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}>
                  {nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitch current={lang} label={ui.langLabel} />
      </div>
    </header>
  );
}
