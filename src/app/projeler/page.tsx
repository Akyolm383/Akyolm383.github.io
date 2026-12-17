import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ProjectList from "@/components/ProjectList";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Ramazan Akyol'un geliştirdiği web uygulamaları, tarayıcı uzantısı ve masaüstü araçları.",
};

export default function Projects() {
  return (
    <>
      <SiteHeader current="projects" />

      <main className="mx-auto w-full max-w-[820px] px-5 sm:px-8">
        <section className="pt-12 pb-8 sm:pt-20 sm:pb-10">
          <h1 className="text-balance text-4xl font-semibold tracking-[-0.035em] text-fg sm:text-5xl">
            <span className="font-serif font-normal italic text-accent">
              Projeler
            </span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-pretty text-base leading-[1.65] text-muted">
            Üzerinde çalıştığım ve yayına aldığım işler. Private olanların
            kodunu ve görsellerini paylaşmıyorum, yalnızca ne olduklarını
            anlatıyorum.
          </p>
        </section>

        <ProjectList />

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
