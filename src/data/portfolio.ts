/**
 * Sitedeki tüm doğrulanmış metinler ve bağlantılar buradan gelir.
 * Kural: yalnızca doğrulanmış bilgi. Emin olunmayan alan boş bırakılır ve
 * arayüzde gizlenir; tahminle doldurulmaz.
 */

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface SiteData {
  name: string;
  url: string;
  email: string;
  linkedin: string;
  instagram?: string;
  city: string;
  /** Discord User ID (Lanyard API için) */
  discordId?: string;
  /** Gerçek bir CV yayınlanınca doldur; boşken CV linki görünmez. */
  cvUrl?: string;
  /** GitHub şimdilik bilinçli olarak gösterilmiyor. */
  github?: string;

  home: {
    tagline: { plain: string; accent: string };
    intro: string;
    education: {
      school: string;
      schoolShort: string;
      program: string;
      year: number;
      summary: string;
      highlights: string[];
    };
    skills: SkillGroup[];
    hobbyTeaser: string;
  };

  hobby: {
    lead: string;
    community: {
      name: string;
      motto: { plain: string; accent: string };
      url: string;
      urlLabel: string;
      summary: string;
      role: string;
      roles: string[];
      workSummary: string;
    };
    tools: string[];
  };
}

export const site: SiteData = {
  name: "Ramazan Akyol",
  url: "https://ramazanakyol.me",
  email: "ramazanakyol161@gmail.com",
  linkedin: "https://www.linkedin.com/in/ramazan-akyol-6b58a3302",
  instagram: "https://instagram.com/akyolm383",
  city: "İstanbul",
  discordId: "466247070395924493",
  cvUrl: undefined,
  github: undefined,

  home: {
    tagline: { plain: "Finansı okuyorum,", accent: "kodu yazıyorum." },
    intro:
      "İstanbul Nişantaşı Üniversitesi’nde Bankacılık ve Sigortacılık birinci sınıf öğrencisiyim. Okul dışında FiveM üzerinde Lua ile script yazıyor ve bir roleplay topluluğunun yönetiminde yer alıyorum.",
    education: {
      school: "İstanbul Nişantaşı Üniversitesi",
      schoolShort: "Nişantaşı Üniversitesi",
      program: "Bankacılık ve Sigortacılık",
      year: 1,
      summary:
        "Bankacılık ve sigortacılık temelleri, finansal okuryazarlık, piyasa mekanizmaları ve risk analitiği üzerine eğitim alıyorum.",
      highlights: [
        "Temel Bankacılık",
        "Sigorta Esasları",
        "Finansal Piyasalar",
        "MS Excel (Modelleme)",
        "Risk Analitiği",
        "Finansal Matematik",
      ],
    },
    skills: [
      {
        title: "Finans & ofis",
        items: ["MS Excel (Modelleme)", "Word", "PowerPoint", "Finansal Analiz"],
      },
      {
        title: "Kod & web (Hobi)",
        items: ["Lua", "FiveM scripting", "QBCore", "HTML", "CSS", "JavaScript", "Git"],
      },
      {
        title: "Topluluk",
        items: ["Sunucu yönetimi", "Topluluk operasyonu", "Ekip çalışması"],
      },
    ],
    hobbyTeaser:
      "Arkadaşlarımla birlikte geliştirdiğimiz Ducks Community adlı FiveM roleplay sunucusunda geliştirici ekibi ve 10 kişilik komite ile birlikte hem script yazıyorum hem de yönetimdeyim.",
  },

  hobby: {
    lead: "Okul dışındaki vaktimin çoğu FiveM’de geçiyor. Lua ile script yazıyor, bir roleplay sunucusunun yönetiminde yer alıyorum.",
    community: {
      name: "Ducks Community",
      motto: { plain: "Los Santos’ta rol yapılmaz.", accent: "Yaşanır." },
      url: "https://duckscommunity.com/",
      urlLabel: "duckscommunity.com",
      summary:
        "Los Santos’ta geçen, whitelist ile çalışan bir hard roleplay sunucusu. Kalıcı karakterler ve sonuçları olan kararlar üzerine kurulu. Geliştirici ekibi ve 10 kişilik komite ile sunucunun scriptlerini, yönetimini ve topluluk operasyonunu birlikte yürütüyoruz.",
      role: "Geliştirici ekibi ve 10 kişilik komite; ortaya çıkan iş hepimizin.",
      roles: ["Script geliştirme", "Yönetim", "Komite & Operasyon"],
      workSummary:
        "Oyun içi mekanikler, ekonomi dengeleri ve sunucu tarafı optimizasyonları için Lua scriptleri geliştiriyor ve topluluğun yönetim süreçlerinde aktif görev alıyorum.",
    },
    tools: ["Lua", "FiveM", "QBCore", "HTML", "CSS", "JavaScript", "Git"],
  },
};
