import { site } from "@/data/portfolio";
import ExternalLink from "@/components/ExternalLink";

export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-auto w-full max-w-[820px] px-5 pt-16 pb-10 sm:px-8 sm:pt-24">
      <div className="border-t border-line pt-12">
        <p className="text-sm text-subtle">
          Bir sorun, bir fikrin ya da bir teklifin mi var?
        </p>

        <a
          href={`mailto:${site.email}`}
          className="mt-3 inline-block font-serif text-4xl leading-[1.08] tracking-[-0.015em] text-fg transition-colors duration-150 hover:text-accent sm:text-5xl"
        >
          <span className="italic">Bana yaz</span>
        </a>

        <p className="mt-3">
          <a
            href={`mailto:${site.email}`}
            className="editorial-link font-mono text-sm text-muted"
          >
            {site.email}
          </a>
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.city}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <ExternalLink href={site.linkedin} className="hover:text-fg">
            LinkedIn
          </ExternalLink>

          {site.instagram && (
            <ExternalLink href={site.instagram} className="hover:text-fg">
              Instagram
            </ExternalLink>
          )}

          <a
            href={`mailto:${site.email}`}
            className="transition-colors duration-150 hover:text-fg"
          >
            E-posta
          </a>
        </div>
      </div>
    </footer>
  );
}
