import { translate } from "@docusaurus/Translate";
import { useMemo, useRef } from "react";
import { usePagefindPaths } from "../lib/pagefindPaths";
import { usePagefindUi } from "../lib/usePagefindUi";
import styles from "./PagefindSearch.module.css";

export default function PagefindSearch({ description }: { description: string }) {
  const pendingInputRef = useRef<HTMLInputElement>(null);
  const { bundlePath, scriptUrl, styleUrl } = usePagefindPaths();
  const containerRef = useRef<HTMLDivElement>(null);
  const uiOptions = useMemo(
    () => ({
      showImages: false,
      showSubResults: true,
      translations: {
        placeholder: translate({
          id: "docs.pagefindSearch.placeholder",
          message: "Search Bitsocial docs",
          description: "Placeholder inside the full-page Pagefind docs search input.",
        }),
        zero_results: translate({
          id: "docs.pagefindSearch.zeroResults",
          message: "No matching docs yet.",
          description: "Message shown when the full-page Pagefind docs search has no matches.",
        }),
        load_more: translate({
          id: "docs.pagefindSearch.loadMore",
          message: "Load more",
          description: "Button label to load more Pagefind search results on the full search page.",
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

  return (
    <div className={styles.searchPage}>
      <p>{description}</p>
      <div className={`docs-search ${styles.surface}`}>
        <div ref={containerRef} />
        {status === "loading" ? (
          <input
            className="docs-search__fallback"
            ref={pendingInputRef}
            placeholder={uiOptions.translations.placeholder}
            aria-label={uiOptions.translations.placeholder}
            aria-busy="true"
          />
        ) : null}
        {status === "error" ? (
          <p role="status">
            {translate({
              id: "docs.pagefindSearch.error",
              message:
                "Search is unavailable in this dev session until the static docs build completes.",
              description:
                "Status shown on the full-page search screen when Pagefind assets are unavailable in a dev session.",
            })}
          </p>
        ) : null}
      </div>
    </div>
  );
}
