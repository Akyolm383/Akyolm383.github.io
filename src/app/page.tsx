import Link from "next/link";
import { site } from "@/data/portfolio";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Section from "@/components/Section";
import ExternalLink from "@/components/ExternalLink";
import LivePresenceStrip from "@/components/LivePresenceStrip";
import ProjectItem from "@/components/ProjectItem";
import { featuredProjects } from "@/data/projects";

export default function Home() {
  const { home, hobby } = site;
  const { education } = home;

  return (
    <>
      <SiteHeader current="home" />

      <main className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
        {/* Editoryal Giriş */}
        <section className="pt-12 pb-10 sm:pt-20 sm:pb-12">
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {site.name}
          </h1>

          <p className="mt-3 text-balance font-serif text-2xl leading-[1.15] text-fg/90 sm:text-4xl">
            {home.tagline.plain}{" "}
            <span className="italic text-accent">{home.tagline.accent}</span>
          </p>

          <p className="mt-6 max-w-[60ch] text-pretty text-base leading-[1.65] text-muted">
            {home.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 font-medium text-accent-fg transition-colors duration-150 hover:bg-accent-hover active:translate-y-px"
            >
              E-posta gönder
            </a>

            <ExternalLink
              href={site.linkedin}
              className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 font-medium text-fg hover:border-line-strong hover:bg-surface active:bg-surface-hover"
            >
              LinkedIn
            </ExternalLink>

            {site.instagram && (
              <ExternalLink
                href={site.instagram}
                className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 font-medium text-fg hover:border-line-strong hover:bg-surface active:bg-surface-hover"
              >
                Instagram
              </ExternalLink>
            )}

            {site.cvUrl && (
              <ExternalLink
                href={site.cvUrl}
                className="editorial-link inline-flex min-h-11 items-center px-2 text-sm text-muted"
              >
                Özgeçmiş (PDF)
              </ExternalLink>
            )}
          </div>
        </section>

        {/* Birleşik Canlı Durum Şeridi (Discord & Spotify) */}
        <div className="pb-10 sm:pb-12">
          <LivePresenceStrip />
        </div>

        {/* Eğitim */}
        <Section label="Eğitim">
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <h3 className="text-lg font-medium tracking-[-0.015em] text-fg">
                  {education.program}
                </h3>
                <p className="mt-0.5 text-sm text-muted">{education.school}</p>
              </div>

              <span className="font-mono text-xs text-subtle tabular-nums">
                {education.year}. Sınıf · {site.city}
              </span>
            </div>

            <p className="max-w-[58ch] text-pretty">{education.summary}</p>

            <ul className="flex flex-wrap gap-x-2 gap-y-1.5 pt-1 text-xs text-subtle">
              {education.highlights.map((item, idx) => (
                <li key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-line-strong">
                      /
                    </span>
                  )}
                  <span className="text-fg/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Yetenekler */}
        <Section label="Yetenekler">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-6">
            {home.skills.map((group) => (
              <div key={group.title} className="space-y-2.5">
                <h3 className="text-xs font-medium text-fg">{group.title}</h3>
                <ul className="space-y-1.5 text-sm text-muted">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Seçili Projeler */}
        <Section label="Projeler">
          <div className="space-y-9">
            {featuredProjects.map((project) => (
              <ProjectItem key={project.slug} project={project} />
            ))}

            <Link
              href="/projeler/"
              className="editorial-link inline-flex min-h-11 items-center text-sm font-medium"
            >
              Tüm projeler
            </Link>
          </div>
        </Section>

        {/* Hobi */}
        <Section label="Hobi">
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-medium tracking-[-0.015em] text-fg">
                {hobby.community.name}
              </h3>
              <span className="font-mono text-xs text-subtle">
                FiveM · Lua
              </span>
            </div>

            <p className="max-w-[58ch] text-pretty">{home.hobbyTeaser}</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm">
              <Link href="/hobi/" className="editorial-link font-medium">
                Ducks Community detayları
              </Link>

              <ExternalLink
                href={hobby.community.url}
                className="editorial-link text-muted"
              >
                {hobby.community.urlLabel}
              </ExternalLink>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
