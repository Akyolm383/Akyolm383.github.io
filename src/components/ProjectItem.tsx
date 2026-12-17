import type { Project } from "@/data/projects";
import { statusLabels } from "@/data/projects";
import ExternalLink from "@/components/ExternalLink";

export function projectMeta(project: Project): string[] {
  const meta = [statusLabels[project.status]];
  if (project.isPrivate && project.status !== "private") meta.push("Private");
  return meta;
}

/** Tek proje satırı: kutu yok, ince çizgiyle ayrılır. */
export default function ProjectItem({ project }: { project: Project }) {
  const meta = projectMeta(project);

  return (
    <article className="space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-medium tracking-[-0.015em] text-fg">
          {project.name}
        </h3>
        <span
          className={`font-mono text-xs ${
            project.status === "live" ? "text-accent" : "text-subtle"
          }`}
        >
          {meta.join(" · ")}
        </span>
      </div>

      <p className="max-w-[58ch] text-pretty">{project.summary}</p>

      <ul className="flex flex-wrap gap-x-2 gap-y-1.5 text-xs text-subtle">
        {project.tags.map((tag, idx) => (
          <li key={tag} className="inline-flex items-center gap-2">
            {idx > 0 && (
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
            )}
            <span className="text-fg/80">{tag}</span>
          </li>
        ))}
      </ul>

      {(project.liveUrl || project.repoUrl) && (
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 pt-1 text-sm">
          {project.liveUrl && (
            <ExternalLink
              href={project.liveUrl}
              className="editorial-link min-h-11 font-medium text-fg"
            >
              {project.liveLabel ?? "Canlı demo"}
            </ExternalLink>
          )}
          {project.repoUrl && (
            <ExternalLink
              href={project.repoUrl}
              className="editorial-link min-h-11 text-muted"
            >
              GitHub
            </ExternalLink>
          )}
        </div>
      )}
    </article>
  );
}
