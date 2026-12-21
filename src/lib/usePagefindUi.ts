import { useEffect, useState, type RefObject } from "react";

interface PagefindUi {
  triggerSearch(term: string): void;
  destroy(): void;
}

type PagefindConstructor = new (options: Record<string, unknown>) => PagefindUi;

declare global {
  interface Window {
    PagefindUI?: PagefindConstructor;
  }
}

type PagefindStatus = "loading" | "ready" | "error";
// Pagefind is generated after the static build. Docusaurus dev serves HTML at these URLs.
const isDevServer = process.env.NODE_ENV === "development";
const scriptLoads = new Map<string, Promise<PagefindConstructor>>();

// Share a single request between the navbar and search page. A missing bundle can
// also return a fallback document, so check for the constructor before mounting.
function loadPagefindScript(scriptUrl: string): Promise<PagefindConstructor> {
  if (window.PagefindUI) {
    return Promise.resolve(window.PagefindUI);
  }
  let load = scriptLoads.get(scriptUrl);
  if (!load) {
    load = new Promise<PagefindConstructor>((resolve, reject) => {
      const script = document.createElement("script");
      const fail = () => {
        script.remove();
        reject(new Error(`Could not load ${scriptUrl}`));
      };
      script.src = scriptUrl;
      script.async = true;
      script.onload = () =>
        typeof window.PagefindUI === "function" ? resolve(window.PagefindUI) : fail();
      script.onerror = fail;
      document.body.appendChild(script);
    });
    load.catch(() => scriptLoads.delete(scriptUrl));
    scriptLoads.set(scriptUrl, load);
  }
  return load;
}

interface UsePagefindUiOptions {
  bundlePath: string;
  scriptUrl: string;
  styleUrl: string;
  containerRef: RefObject<HTMLDivElement | null>;
  pendingInputRef: RefObject<HTMLInputElement | null>;
  uiOptions: Record<string, unknown>;
}

export function usePagefindUi({
  bundlePath,
  scriptUrl,
  styleUrl,
  containerRef,
  pendingInputRef,
  uiOptions,
}: UsePagefindUiOptions) {
  const [status, setStatus] = useState<PagefindStatus>(isDevServer ? "error" : "loading");

  useEffect(() => {
    const container = containerRef.current;
    if (isDevServer || !container) {
      return;
    }

    let cancelled = false;
    let ui: PagefindUi | undefined;
    if (!document.querySelector(`link[href="${styleUrl}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = styleUrl;
      document.head.appendChild(link);
    }

    const mountSearch = (PagefindUI: PagefindConstructor) => {
      if (cancelled) {
        return;
      }

      const pending = pendingInputRef.current;
      ui = new PagefindUI({
        element: container,
        bundlePath,
        resetStyles: false,
        debounceTimeoutMs: 100,
        ...uiOptions,
      });
      // Preserve a query started in the server-rendered field on a slow connection.
      if (pending?.value) {
        ui.triggerSearch(pending.value);
      }
      if (pending && document.activeElement === pending) {
        container.querySelector("input")?.focus({ preventScroll: true });
      }
      setStatus("ready");
    };

    void loadPagefindScript(scriptUrl)
      .then(mountSearch)
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
        }
      });
    return () => {
      cancelled = true;
      if (ui && container.querySelector("input")?.value) {
        // Pagefind 1.4 clears its debounce on the next input update. Destroying
        // the index first leaves the pending lookup polling for it indefinitely.
        container.querySelector<HTMLButtonElement>(".pagefind-ui__search-clear")?.click();
        queueMicrotask(() => ui?.destroy());
      } else {
        ui?.destroy();
      }
    };
  }, [bundlePath, containerRef, pendingInputRef, scriptUrl, styleUrl, uiOptions]);

  return status;
}
