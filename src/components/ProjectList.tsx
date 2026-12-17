"use client";

import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import ProjectItem from "@/components/ProjectItem";

type FilterKey = "all" | "live" | "open" | "private";

const filters: { key: FilterKey; label: string; test: (p: Project) => boolean }[] = [
  { key: "all", label: "Hepsi", test: () => true },
  { key: "live", label: "Yayında", test: (p) => Boolean(p.liveUrl) },
  { key: "open", label: "Açık kaynak", test: (p) => Boolean(p.repoUrl) },
  { key: "private", label: "Private", test: (p) => Boolean(p.isPrivate) },
];

export default function ProjectList() {
  const [active, setActive] = useState<FilterKey>("all");
  const current = filters.find((f) => f.key === active) ?? filters[0];
  const visible = projects.filter(current.test);

  return (
    <div>
      <div
        role="group"
        aria-label="Proje filtresi"
        className="flex flex-wrap gap-x-1 gap-y-1 pb-6"
      >
        {filters.map((f) => {
          const count = projects.filter(f.test).length;
          const isActive = f.key === active;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(f.key)}
              className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:bg-surface-hover ${
                isActive
                  ? "bg-surface font-medium text-fg"
                  : "text-muted hover:bg-surface hover:text-fg"
              }`}
            >
              {f.label}
              <span className="font-mono text-xs tabular-nums text-subtle">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visible.length} proje gösteriliyor
      </p>

      {visible.length === 0 ? (
        <p className="border-t border-line py-9 text-sm text-muted">
          Bu filtreye uyan proje yok.
        </p>
      ) : (
        <ul>
          {visible.map((project) => (
            <li
              key={project.slug}
              className="border-t border-line py-8 text-[15px] leading-[1.65] text-muted"
            >
              <ProjectItem project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
