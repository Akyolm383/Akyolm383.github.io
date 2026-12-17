# Progress — ramazanakyol.me (akyolm383.github.io)

## Son Güncelleme
- **Tarih:** 2026-11-29
- **Durum:** Ana site rework tamamlandı, statik üretim (`next build`) ve canlı tarayıcı doğrulaması (1440px Masaüstü & 375px Mobil, Açık/Koyu tema) sıfır hata ile geçti.

## Seçilen Estetik Yön & Temel Tasarım Kararları (`DESIGN.md`)
- **Arketip:** Editoryal & Modern Finans (kutu içinde kutu koyu bento yerine sıcak kağıt/antrasit zemin, ince yatay çizgiler ve tipografi ağırlıklı akış).
- **Tema Sistemi:** İşletim sistemi tercihini takip eden (`color-scheme: light dark`) ve üst bardaki iki durumlu geçiş butonuyla anlık değiştirebilen FOUC'suz Açık (`#FAF8F4`) / Koyu (`#111110`) tema; tek rafine vurgu rengi **Derin Orman Yeşili** (`#1B5E43` açık / `#4EA882` koyu).
- **Tipografi:** `Instrument Serif` (italik vurgular ve alıntı), `Geist` (gövde ve arayüz), `Geist Mono` (`tabular-nums` süreler ve kısa etiketler) — tümü `latin-ext` Türkçe karakter destekli.
- **Canlı Veri Mimarisi:** `LanyardProvider` ile tüm uygulamada **tek paylaşımlı** Lanyard REST + WebSocket bağlantısı; Discord ve Spotify canlı durumu tek bütünleşik `LivePresenceStrip` şeridinde (`onError` kırık görsel yedekleriyle).
- **Temizlik (`unslop-ui`):** Neon glow hover'lar, `01/02` dekoratif numaralar, sabit `animate-pulse` noktalar, sahte telemetri metinleri (`320 kbps HQ`, `0 Hz`), çift `↗` okları, çelişkili Ducks Community durum rozetleri ve kaldırılan eski bileşenler (`IstanbulCard`, `LocalTime`, `IdentityCard`, `F8Console`, `Spotlight`, `SocialConnectCard` vb.) tamamen temizlendi.

## Tamamlanan Sayfalar & Bileşenler
- [x] `DESIGN.md` — Proje tasarım sistemi tek doğruluk kaynağı
- [x] `/` (`src/app/page.tsx`) — Editoryal Hero, birleşik `LivePresenceStrip` (Discord + Spotify), Eğitim, Yetenekler, Hobi bölümleri
- [x] `/hobi/` (`src/app/hobi/page.tsx`) — FiveM & Ducks Community editoryal sayfası, motto vitrini, çalışma alanları ve araçlar
- [x] `SiteHeader.tsx` & `ThemeToggle.tsx` — Tek satır mobil uyumlu üst bar, `aria-current="page"` + alt çizgi göstergesi, FOUC'suz tema geçişi
- [x] `LanyardProvider.tsx` & `LivePresenceStrip.tsx` — Tek paylaşımlı Lanyard bağlantısı, kırık görsel yedeği, GPU `scaleX` ilerleme çizgisi
- [x] `SiteFooter.tsx`, `Section.tsx`, `ExternalLink.tsx`, `icon.svg`
- [x] `/projeler/` (`src/app/projeler/page.tsx`) — Filtreli (Hepsi / Yayında / Açık kaynak / Private) proje listesi; `ProjectList.tsx` (client), `ProjectItem.tsx` (hairline satır, kutu/ekran görüntüsü yok)
- [x] Ana sayfa `Projeler` bölümü — `featured` işaretli 4 proje + "Tüm projeler" linki
- [x] `src/data/projects.ts` — Tek veri kaynağı; yeni proje = diziye bir obje. Private projelerde link ve görsel yok. Küçük FiveM scriptleri bilinçli olarak listeye alınmadı.
- [x] `SiteHeader.tsx` — `Projeler` linki eklendi; 375px'te `İletişim` gizlendi (taşmayı önlemek için, e-posta footer'da)

## Doğrulama Özeti
- `npx tsc --noEmit` ve `npm run build` (`output: 'export'` -> `out/`): **0 hata**
- Tarayıcı doğrulaması (`1440×900` Açık/Koyu ve `375×812` Mobil): **0 konsol hatası**, sıfır yatay taşma, anlık tema boyama ve yenilemede kalıcılık doğrulandı.

## Sıradaki Adımlar
- Değişiklikleri gözden geçirip GitHub Pages dağıtımı için `git commit` & `git push` almak.
- İleride doğrulanmış CV (`cvUrl`), GitHub profili (`github`) veya yeni projeler eklenecekse yalnızca `src/data/portfolio.ts` üzerinden besleyip yeni sayfa/bölüm genişletmek.
