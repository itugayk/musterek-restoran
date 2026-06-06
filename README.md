# Müşterek — Modern Anadolu Mutfağı

Karaköy’de üst segment bir **fine dining** restoran için sinematik, koyu-zarif bir
demo web sitesi. Dijifa dijital ajans portfolyosu için premium showcase olarak hazırlandı.

**Canlı demo hedefi:** `restoran.demo.dijifa.com`

---

## ✦ Öne çıkanlar

- **Sinematik hero** — yavaş zoom (slow-zoom) + maskeli marka adı reveal + scroll parallax
- **Lenis smooth scroll** + **GSAP ScrollTrigger** ile sahnelenmiş animasyonlar
- **Yatay scroll galeri** (GSAP pin + scrub) — öne çıkan imza tabaklar
- **Çok adımlı rezervasyon formu** — kişi → tarih → saat → bilgiler (GSAP geçişli, validasyonlu, Pazartesi kapalı kuralı)
- **Masonry galeri + lightbox** (klavye ile gezinme, ESC ile kapatma)
- **Menü** — kategorize, fiyatlı, **diyet/alerjen ikonları** ve **“Şefin Önerisi”** rozeti
- **QR menü mock’u** (deterministik SVG)
- **Sayı sayaçları** (kuruluş yılı vb.), scroll-trigger fade/slide-up reveal’ler
- **Instagram feed taklidi**, konum (harita) + çalışma saatleri
- Tamamen **erişilebilir** ve **`prefers-reduced-motion`** dostu
- **Kendi kendine yeten**: tüm görseller ve yazı tipleri yerel olarak paketlenir (harici CDN bağımlılığı yok)

## ✦ Teknoloji

| Katman        | Araç |
|---------------|------|
| Framework     | [Astro](https://astro.build) 5 (statik çıktı) |
| Stil          | [Tailwind CSS](https://tailwindcss.com) 3 |
| Animasyon     | [GSAP](https://gsap.com) 3 + ScrollTrigger |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering) |
| Tipografi     | Cormorant Garamond (başlık) + Inter (gövde) — `@fontsource` ile paketli |
| Sunum         | Nginx (Docker, çok aşamalı build) |

## ✦ Tasarım dili

| Token            | Değer     |
|------------------|-----------|
| Antrasit (zemin) | `#1a1a1a` |
| Krem (metin)     | `#f5f1e8` |
| Bakır (aksan)    | `#b08d57` |

Renkler `tailwind.config.mjs` içinde `ink`, `cream`, `copper` olarak tanımlıdır.

---

## ✦ Başlangıç

```bash
npm install        # bağımlılıkları kur
npm run dev        # geliştirme sunucusu  -> http://localhost:4321
npm run build      # statik üretim derlemesi -> ./dist
npm run preview    # üretim derlemesini önizle
```

> Node 18+ önerilir (Node 22 / 24 ile test edildi).

## ✦ Proje yapısı

```
src/
├─ layouts/BaseLayout.astro      # head, SEO, fontlar, motion bootstrap
├─ components/
│  ├─ Header / Footer            # navigasyon, mobil tam ekran menü
│  ├─ Hero                       # full-screen sinematik hero
│  ├─ ChefPhilosophy             # split layout + parallax + sayaçlar
│  ├─ FeaturedDishes             # GSAP yatay scroll galeri
│  ├─ MenuPreview / MenuList     # kategorize menü + alerjen ikonları
│  ├─ Gallery                    # masonry + lightbox
│  ├─ ReservationForm            # çok adımlı form (GSAP)
│  ├─ ReservationCTA             # ana sayfa rezervasyon bölümü
│  ├─ LocationInstagram          # harita + saatler + IG feed
│  ├─ QRMenu / DishTags / ChefBadge / PageHero / SectionHeading
├─ pages/                        # index, menu, hakkimizda, galeri, rezervasyon, iletisim, 404
├─ data/                         # site.ts (sabitler), menu.ts (menü), gallery.ts (galeri)
├─ scripts/animations.ts         # GSAP + Lenis hareket sistemi
└─ styles/global.css             # tasarım sistemi + utility’ler
public/images/                   # tüm fotoğraflar (yerel, self-contained)
```

## ✦ İçeriği düzenleme

- **Menü & fiyatlar:** `src/data/menu.ts` (kategoriler, tabaklar, etiketler, “Şefin Önerisi”).
- **Restoran bilgileri:** `src/data/site.ts` (ad, adres, telefon, saatler, navigasyon).
- **Galeri görselleri:** `src/data/gallery.ts`.
- **Renk / tipografi:** `tailwind.config.mjs`.
- **Fotoğraflar:** `public/images/` içindeki dosyaları aynı adlarla değiştirmek yeterli.

> **Not:** Rezervasyon ve iletişim formları **demo amaçlıdır** — yalnızca istemci tarafı
> validasyon yapar, sunucuya veri göndermez. Üretimde bir backend / form servisine bağlanmalıdır.

---

## ✦ Docker ile dağıtım

Çok aşamalı `Dockerfile` Astro çıktısını derler ve hafif **nginx** ile sunar.

```bash
# imajı derle
docker build -t musterek-restoran:latest .

# çalıştır -> http://localhost:8080
docker run --rm -p 8080:80 musterek-restoran:latest
```

veya Docker Compose ile (Traefik etiketleri `restoran.demo.dijifa.com` için hazır):

```bash
docker compose up -d --build
```

### Canlı ortam (restoran.demo.dijifa.com)

Site, `5.10.220.78` üzerinde **Coolify v4 + Traefik v3.6** proxy'sine ek bir container
olarak yayında. Bu kuruluma özel compose dosyası: [`deploy.coolify.yml`](deploy.coolify.yml)
(Traefik label'ları Coolify düzeniyle birebir; Let's Encrypt sertifikası otomatik).

Güncelleme:

```bash
cd /opt/musterek-restoran && git pull \
  && docker build -t musterek-restoran:latest . \
  && docker compose -f deploy.coolify.yml up -d --force-recreate
```

`nginx.conf` şunları içerir:

- `/_astro/` hash’li varlıklar için 1 yıllık `immutable` önbellek
- Görsel/font için 30 günlük önbellek, HTML için `no-cache`
- Gzip sıkıştırma, güvenlik başlıkları (X-Frame-Options, nosniff, Referrer-Policy …)
- Astro “directory” yönlendirmesi (`/menu` → `/menu/index.html`)
- Bilinmeyen yollar için özel **404** sayfası

---

## ✦ Görseller

Demo görselleri [Unsplash](https://unsplash.com) üzerinden alınmış, projeye yerel olarak
indirilmiştir (showcase amaçlı). Gerçek bir lansmanda restoranın kendi profesyonel
fotoğraflarıyla değiştirilmesi önerilir.

---

© 2026 Müşterek (demo) · Tasarım & geliştirme: **Dijifa**
