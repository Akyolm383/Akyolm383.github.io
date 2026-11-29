import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/portfolio";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Section from "@/components/Section";
import ExternalLink from "@/components/ExternalLink";

export const metadata: Metadata = {
  title: "Hobi",
  description:
    "Ramazan Akyol, FiveM script geliştirme, rol yapma sistemleri ve Ducks Community.",
};

export default function Hobby() {
  const { hobby } = site;
  const { community } = hobby;

  return (
    <>
      <SiteHeader current="hobby" />

      <main className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
        {/* Başlık */}
        <section className="pt-12 pb-10 sm:pt-20 sm:pb-12">
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
            FiveM ve{" "}
            <span className="font-serif font-normal italic text-accent">
              {community.name}
            </span>
          </h1>

          <p className="mt-5 max-w-[60ch] text-pretty text-base leading-[1.65] text-muted">
            {hobby.lead}
          </p>
        </section>

        {/* Motto Vitrini (İnce yatay çizgili editoryal alıntı) */}
        <figure className="border-t border-line py-9 sm:py-12">
          <blockquote className="max-w-[26ch] text-balance font-serif text-3xl leading-[1.12] text-fg sm:text-5xl">
            “{community.motto.plain}{" "}
            <span className="italic text-accent">{community.motto.accent}</span>”
          </blockquote>

          <p className="mt-5 max-w-[60ch] text-pretty text-[15px] leading-[1.65] text-muted">
            {community.summary}
          </p>

          <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-line/70 text-sm">
            <span className="text-muted">{community.role}</span>

            <ExternalLink
              href={community.url}
              className="editorial-link font-medium text-fg"
            >
              {community.urlLabel}
            </ExternalLink>
          </figcaption>
        </figure>

        {/* Çalışma Alanlarım */}
        <Section label="Çalışma alanlarım">
          <div className="space-y-4">
            <p className="max-w-[58ch] text-pretty">{community.workSummary}</p>

            <ul className="flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-fg">
              {community.roles.map((role, idx) => (
                <li key={role} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-line-strong">
                      /
                    </span>
                  )}
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Kullandığım Araçlar */}
        <Section label="Araçlar">
          <ul className="flex flex-wrap gap-2 font-mono text-xs text-fg">
            {hobby.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-md border border-line bg-surface px-2.5 py-1"
              >
                {tool}
              </li>
            ))}
          </ul>
        </Section>

        {/* Ana sayfaya dönüş */}
        <div className="border-t border-line pt-8">
          <Link
            href="/"
            className="editorial-link inline-flex min-h-11 items-center text-sm text-muted"
          >
            Hakkımda sayfasına dön
          </Link>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
