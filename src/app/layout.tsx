import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/data/portfolio";
import { LanyardProvider } from "@/components/LanyardProvider";
import "./globals.css";

// latin-ext: ğ, ş, ı, İ, ö, ü, ç karakterleri için.
const geistSans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument-serif",
});

const description =
  "Ramazan Akyol, İstanbul Nişantaşı Üniversitesi Bankacılık ve Sigortacılık öğrencisi.";

const themeInitScript = `try{var v=localStorage.getItem("color-scheme");if(v==="light"||v==="dark"){document.documentElement.dataset.theme=v;var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=v;}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: site.url,
    siteName: site.name,
    title: site.name,
    description,
  },
  twitter: {
    card: "summary",
    title: site.name,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="color-scheme"
          content="light dark"
          suppressHydrationWarning
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh bg-bg font-sans text-fg antialiased">
        <LanyardProvider>
          <div className="flex min-h-dvh flex-col">{children}</div>
        </LanyardProvider>
      </body>
    </html>
  );
}
