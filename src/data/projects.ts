/**
 * Proje listesi. Yeni proje eklemek için diziye tek bir obje eklemek yeterli.
 * Kural: private projelerde link ve ekran görüntüsü yok; yalnızca açıklama.
 */

export type ProjectStatus = "live" | "development" | "open" | "private";

export interface Project {
  slug: string;
  name: string;
  summary: string;
  tags: string[];
  /** Kartın ana durumu. */
  status: ProjectStatus;
  /** Public repo adresi. Private projelerde boş bırakılır. */
  repoUrl?: string;
  /** Deploy edilmiş canlı adres. */
  liveUrl?: string;
  liveLabel?: string;
  /** Ana sayfadaki seçili listede görünür. */
  featured?: boolean;
  /** Private repo mu? (etiket için) */
  isPrivate?: boolean;
}

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Yayında",
  development: "Geliştiriliyor",
  open: "Açık kaynak",
  private: "Private",
};

export const projects: Project[] = [
  {
    slug: "project-x",
    name: "İsimsiz Proje",
    summary:
      "Tarayıcıda çalışan F-16C Block 50 uçuş ve muharebe simülatörü. Blender'da modellenen 3D kokpit, gerçek ölçekli çöl vadisi, yakıt sistemi, sesli ikazlar ve kule telsizi içeriyor.",
    tags: ["React", "TypeScript", "Three.js", "Blender"],
    status: "development",
    isPrivate: true,
    liveUrl: "https://ramazanakyol.me/project-x/",
    liveLabel: "ramazanakyol.me/project-x",
    featured: true,
  },
  {
    slug: "preview",
    name: "Link Önizleme Stüdyosu",
    summary:
      "Metinden sosyal medya paylaşım kartı (OG görseli) üreten araç. Discord, WhatsApp, X, Instagram ve Telegram önizlemelerini tek ekranda gösterir.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    status: "live",
    repoUrl: "https://github.com/Akyolm383/preview",
    liveUrl: "https://preview.ramazanakyol.me/",
    liveLabel: "preview.ramazanakyol.me",
    featured: true,
  },
  {
    slug: "genel-muhasebe",
    name: "Genel Muhasebe Öğrenme Platformu",
    summary:
      "Genel Muhasebe dersi için interaktif çalışma uygulaması. Yevmiye, büyük defter, mizan ve bilanço adımlarını soru çözdürerek öğretir.",
    tags: ["React", "TypeScript", "Vite"],
    status: "live",
    repoUrl: "https://github.com/Akyolm383/GenelMuhasebe",
    liveUrl: "https://muhasebe.ramazanakyol.me",
    liveLabel: "muhasebe.ramazanakyol.me",
    featured: true,
  },
  {
    slug: "x-reels-mode",
    name: "X Reels Mode",
    summary:
      "x.com zaman tünelini klavyeyle gezilen, tek gönderiye odaklanan bir Reels görünümüne çeviren Chrome uzantısı. Veri toplamaz, harici sunucuya istek atmaz.",
    tags: ["Chrome Extension", "TypeScript", "Vite"],
    status: "open",
    repoUrl: "https://github.com/Akyolm383/x-reels-mode",
    featured: true,
  },
  {
    slug: "haydar",
    name: "Haydar",
    summary:
      "Türkçe sesli komutlarla çalışan masaüstü asistanı. Google Speech ile komutu dinler, RapidFuzz ile eşleştirir, PyQt6 ile Dynamic Island tarzı bir arayüzde gösterir.",
    tags: ["Python", "PyQt6", "Google Speech"],
    status: "open",
    repoUrl: "https://github.com/Akyolm383/haydar",
  },
  {
    slug: "duckscom-hud",
    name: "DucksCom HUD",
    summary:
      "Ducks Community FiveM sunucusu için yazılmış oyuncu arayüzü. Can, nefes ve araç bilgilerini oyun içinde gösterir.",
    tags: ["Svelte", "Vite", "Tailwind", "FiveM"],
    status: "private",
    isPrivate: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
