"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { LANG_STORAGE_KEY, localeCodes, localeNames, locales, type Locale } from "@/i18n/config";
import GlobeIcon from "./GlobeIcon";

const SCROLL_KEY = "lang-switch-scroll";

/**
 * Globe + language code button (as in the design) that opens a list of languages.
 * Choosing one opens the same page in that language; the visitor stays where they
 * were: the #section hash is kept and the scroll position is restored.
 */
export default function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Remember the language, and restore the scroll position saved just before a switch.
  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, current);
      const saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved !== null) {
        sessionStorage.removeItem(SCROLL_KEY);
        window.scrollTo(0, Number(saved));
      }
    } catch {
      /* storage blocked (private mode): the switch still works, it just forgets */
    }
  }, [current]);

  // Close on a click outside or on Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: globalThis.MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function choose(event: MouseEvent<HTMLAnchorElement>, code: Locale) {
    event.currentTarget.href = `/${code}/${window.location.hash}`;
    try {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="lang" ref={root}>
      <button
        type="button"
        className="lang-button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        aria-label={`${label}: ${localeNames[current]}`}
        onClick={() => setOpen((v) => !v)}
      >
        <GlobeIcon />
        <span>{localeCodes[current]}</span>
        <img className="chevron" src="/img/chevron.svg" width={13.038} height={8.21382} alt="" aria-hidden="true" />
      </button>
      <ul id="lang-menu" className={open ? "lang-menu is-open" : "lang-menu"} aria-label={label}>
        {locales.map((code) => (
          <li key={code}>
            <a
              href={`/${code}/`}
              lang={code}
              hrefLang={code}
              aria-current={code === current ? "true" : undefined}
              onClick={(e) => choose(e, code)}
            >
              <span className="lang-code">{localeCodes[code]}</span> {localeNames[code]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
