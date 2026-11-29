import React from "react";

/**
 * Editoryal sayfa bölümü: masaüstünde solda yalın başlık, sağda içerik;
 * mobilde alt alta. Kutu veya dekoratif numara olmadan ince yatay çizgiyle ayrılır.
 */
export default function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-line py-9 sm:grid-cols-[11rem_1fr] sm:gap-10 sm:py-11">
      <h2 className="text-sm font-medium text-subtle">{label}</h2>
      <div className="min-w-0 text-[15px] leading-[1.65] text-muted">
        {children}
      </div>
    </section>
  );
}
