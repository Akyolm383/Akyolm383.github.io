import React from "react";

/**
 * Yeni sekmede açılan harici bağlantı.
 * Tek bir diyagonal ok (↗) içerir; çağıran bileşenler metne ayrıca ok eklememelidir.
 */
export default function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1 transition-colors duration-150 ${className}`}
    >
      <span className="min-w-0">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="size-3.5 shrink-0 opacity-65 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 11 11 5M6 5h5v5" />
      </svg>
      <span className="sr-only">(yeni sekmede açılır)</span>
    </a>
  );
}
