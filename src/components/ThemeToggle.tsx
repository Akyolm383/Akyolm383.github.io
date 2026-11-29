"use client";

import { useEffect } from "react";

const STORAGE_KEY = "color-scheme";

function getStoredScheme(): "light" | "dark" | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function applyScheme(scheme: "light" | "dark" | null) {
  const metas = document.querySelectorAll<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  const content = scheme ?? "light dark";
  metas.forEach((meta, index) => {
    if (index === 0) {
      meta.content = content;
    } else {
      meta.remove();
    }
  });

  if (scheme) {
    document.documentElement.dataset.theme = scheme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

/**
 * İki durumlu tema geçiş kontrolü (modern-web-guidance: dark-mode-toggle).
 * Sistem tercihini varsayılan bırakır; hedef sistemle eşleştiğinde depolanan
 * geçersiz kılmayı silerek tekrar sistem tercihine döner.
 */
export default function ThemeToggle() {
  useEffect(() => {
    // İlk yüklemede varsa çiftlenmiş meta etiketini sadeleştir
    const stored = getStoredScheme();
    applyScheme(stored);

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        applyScheme(getStoredScheme());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = () => {
    const systemScheme = getSystemScheme();
    const datasetTheme = document.documentElement.dataset.theme;
    const currentRendered: "light" | "dark" =
      datasetTheme === "light" || datasetTheme === "dark"
        ? datasetTheme
        : getStoredScheme() ?? systemScheme;

    const target: "light" | "dark" =
      currentRendered === "dark" ? "light" : "dark";

    if (target !== systemScheme) {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Depolama engelliyse yine de sayfa içi uygula
      }
      applyScheme(target);
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Depolama engelliyse yoksay
      }
      applyScheme(null);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-transparent text-subtle transition-colors duration-150 hover:border-line hover:bg-surface hover:text-fg active:bg-surface-hover"
    >
      {/* Açık tema aktifken görünür -> Koyu temaya geç */}
      <span className="theme-branch-dark items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
        <span className="sr-only">Koyu temaya geç</span>
      </span>

      {/* Koyu tema aktifken görünür -> Açık temaya geç */}
      <span className="theme-branch-light items-center justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-[18px]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
        <span className="sr-only">Açık temaya geç</span>
      </span>
    </button>
  );
}
