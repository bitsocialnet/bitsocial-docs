import React, { useEffect, useMemo, useRef } from "react";
import Link from "@docusaurus/Link";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { usePagefindPaths } from "../../lib/pagefindPaths";
import { usePagefindUi } from "../../lib/usePagefindUi";
import styles from "./styles.module.css";

function SearchGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function navigateResults(event: KeyboardEvent, container: HTMLDivElement) {
  const target = event.target;
  if (!(target instanceof HTMLElement)) {
    return;
  }

  const input = container.querySelector("input");
  if (event.key === "Escape" && target !== input) {
    container.querySelector<HTMLButtonElement>(".pagefind-ui__search-clear")?.click();
    input?.focus();
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
    return;
  }

  const links = Array.from(container.querySelectorAll<HTMLElement>(".pagefind-ui__result-link"));
  if (links.length && (target === input || links.includes(target))) {
    event.preventDefault();
    const next = links.indexOf(target) + (event.key === "ArrowDown" ? 1 : -1);
    (links[next] ?? input)?.focus();
  }
}

export default function SearchBar() {
  const { bundlePath, scriptUrl, styleUrl } = usePagefindPaths();
  const searchPageHref = useBaseUrl("/search/");
  const containerRef = useRef<HTMLDivElement>(null);
  const pendingInputRef = useRef<HTMLInputElement>(null);
  const isBrowser = useIsBrowser();
  const shortcutLabel =
    isBrowser && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
      ? "⌘ K"
      : "Ctrl K";
  const uiOptions = useMemo(
    () => ({
      showImages: false,
      showSubResults: true,
      pageSize: 5,
      translations: {
        placeholder: translate({
          id: "docs.navbarSearch.placeholder",
          message: "Search docs",
          description: "Placeholder shown inside the navbar docs search input.",
        }),
        zero_results: translate({
          id: "docs.navbarSearch.zeroResults",
          message: "No matching docs yet.",
          description: "Message shown when the navbar docs search has no matches.",
        }),
        load_more: translate({
          id: "docs.navbarSearch.loadMore",
          message: "More results",
          description: "Button label to load more results in the navbar docs search drawer.",
        }),
      },
    }),
    [],
  );
  const status = usePagefindUi({
    bundlePath,
    scriptUrl,
    styleUrl,
    containerRef,
    pendingInputRef,
    uiOptions,
  });

  useEffect(() => {
    const container = containerRef.current;
    const handleMouseDown = (event: MouseEvent) => {
      // WebKit blurs the field before clicking a link, hiding the drawer under the pointer.
      if (event.target instanceof Element && event.target.closest("a, button")) {
        event.preventDefault();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing) {
        return;
      }
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isShortcut) {
        if (event.target instanceof Node && container?.contains(event.target)) {
          navigateResults(event, container);
        }
        return;
      }

      event.preventDefault();
      const input =
        document.querySelector<HTMLInputElement>("main .docs-search input") ??
        pendingInputRef.current ??
        container?.querySelector("input");
      if (input?.getClientRects().length) {
        input.focus();
        input.select();
      } else {
        window.location.assign(searchPageHref);
      }
    };

    container?.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      container?.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [searchPageHref]);

  return (
    <div>
      <div className={`docs-search ${styles.field}`}>
        <span className={styles.icon}>
          <SearchGlyph />
        </span>
        <div ref={containerRef} />
        {!isBrowser || status === "error" ? (
          <a className="docs-search__fallback" href={searchPageHref}>
            {uiOptions.translations.placeholder}
          </a>
        ) : status === "loading" ? (
          <input
            className="docs-search__fallback"
            ref={pendingInputRef}
            aria-busy="true"
            placeholder={uiOptions.translations.placeholder}
            aria-label={uiOptions.translations.placeholder}
          />
        ) : null}
        <kbd className={styles.shortcut}>{shortcutLabel}</kbd>
      </div>
      <Link
        to="/search/"
        className={styles.mobileLink}
        aria-label={translate({
          id: "docs.navbarSearch.mobileLinkAriaLabel",
          message: "Open docs search",
          description: "ARIA label for the compact mobile docs search trigger.",
        })}
      >
        <SearchGlyph />
      </Link>
    </div>
  );
}
