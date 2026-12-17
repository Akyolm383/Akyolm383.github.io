import Link from "next/link";
import { site } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";

type Page = "home" | "projects" | "hobby";

const links: { href: string; label: string; page: Page }[] = [
  { href: "/", label: "Hakkımda", page: "home" },
  { href: "/projeler/", label: "Projeler", page: "projects" },
  { href: "/hobi/", label: "Hobi", page: "hobby" },
];

export default function SiteHeader({ current }: { current: Page }) {
  return (
    <header className="mx-auto flex w-full max-w-[820px] items-center justify-between gap-2 px-4 pt-5 pb-2 sm:px-8 sm:pt-10">
      <Link
        href="/"
        className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-medium tracking-[-0.015em] text-fg transition-colors duration-150 hover:text-accent sm:text-[15px]"
      >
        {site.name}
      </Link>

      <div className="flex items-center gap-0.5 sm:gap-2">
        <nav
          aria-label="Ana menü"
          className="flex items-center gap-0.5 text-[13px] sm:gap-2 sm:text-sm"
        >
          {links.map((item) => {
            const active = item.page === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="nav-link inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-muted transition-colors duration-150 hover:text-fg sm:px-3"
              >
                {item.label}
              </Link>
            );
          })}

          <a
            href={`mailto:${site.email}`}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-lg px-2 text-muted transition-colors duration-150 hover:text-fg sm:inline-flex sm:px-3"
          >
            İletişim
          </a>
        </nav>

        <span
          aria-hidden="true"
          className="mx-0.5 hidden h-4 w-px bg-line sm:block"
        />

        <ThemeToggle />
      </div>
    </header>
  );
}
