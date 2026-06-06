// ============================================================
// MÜŞTEREK — menü verisi
// Alerjen / diyet ikonları ve "Şefin Önerisi" rozeti dahil
// ============================================================

// Diyet & alerjen etiketleri
export type Tag = 'vejetaryen' | 'vegan' | 'glutensiz' | 'aci' | 'deniz' | 'findik' | 'sut';

export const TAG_META: Record<Tag, { label: string; icon: string; title: string }> = {
  vejetaryen: { label: 'Vejetaryen', icon: '🌿', title: 'Vejetaryen' },
  vegan: { label: 'Vegan', icon: '🌱', title: 'Vegan' },
  glutensiz: { label: 'Glutensiz', icon: 'GF', title: 'Gluten içermez' },
  aci: { label: 'Acı', icon: '🌶', title: 'Acılı' },
  deniz: { label: 'Deniz ürünü', icon: '🐟', title: 'Deniz ürünü içerir' },
  findik: { label: 'Sert kabuklu', icon: '🥜', title: 'Sert kabuklu yemiş içerir' },
  sut: { label: 'Süt ürünü', icon: '🥛', title: 'Süt ürünü içerir' },
};

export type Dish = {
  name: string;
  desc: string;
  price: number; // TL
  tags: Tag[];
  chef?: boolean; // Şefin önerisi
  image?: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  kicker: string;
  note?: string;
  dishes: Dish[];
};

export const SEASON = 'Yaz Mevsimi · 2026';

export const MENU: MenuCategory[] = [
  {
    id: 'baslangic',
    title: 'Başlangıçlar',
    kicker: 'Mezeler & İlk Tabaklar',
    note: 'Paylaşmak için tasarlandı',
    dishes: [
      {
        name: 'Közlenmiş Patlıcan & Tahin',
        desc: 'Odun ateşinde közlenmiş patlıcan, ev yapımı tahin, nar ekşisi, susam kıtırı.',
        price: 240,
        tags: ['vegan', 'glutensiz'],
        chef: true,
        image: '/images/dish-1.jpg',
      },
      {
        name: 'Çiğ Köfte Tartar',
        desc: 'Antep usulü baharatlı bulgur, taze nane, marul yaprağında, limon kabuğu.',
        price: 220,
        tags: ['vegan', 'aci'],
        image: '/images/dish-2.jpg',
      },
      {
        name: 'Levrek Carpaccio',
        desc: 'İnce dilimlenmiş Ege levreği, zeytinyağı, kişniş, pul biber, deniz tuzu.',
        price: 320,
        tags: ['deniz', 'glutensiz'],
        image: '/images/dish-3.jpg',
      },
      {
        name: 'Fava & Otlu Peynir',
        desc: 'Girit favası, dereotu yağı, fırınlanmış otlu peynir, ızgara ekmek.',
        price: 190,
        tags: ['vejetaryen', 'sut'],
      },
    ],
  },
  {
    id: 'ara',
    title: 'Ara Sıcaklar',
    kicker: 'Sıcak Mezeler',
    dishes: [
      {
        name: 'Mantı Raviyoli',
        desc: 'El açması hamur, dana kıyma, yoğurt köpüğü, tereyağında sumak & nane.',
        price: 280,
        tags: ['sut'],
        chef: true,
      },
      {
        name: 'Kabak Çiçeği Dolması',
        desc: 'Mevsim kabak çiçeği, peynirli iç, hafif kızartma, limonlu beurre blanc.',
        price: 260,
        tags: ['vejetaryen', 'sut', 'glutensiz'],
      },
      {
        name: 'Ahtapot Izgara',
        desc: 'Yavaş pişmiş Bodrum ahtapotu, közde patates, kapari, zeytin tozu.',
        price: 420,
        tags: ['deniz', 'glutensiz'],
      },
    ],
  },
  {
    id: 'ana',
    title: 'Ana Tabaklar',
    kicker: 'Şefin İmza Tabakları',
    note: 'Her tabak tek porsiyon olarak servis edilir',
    dishes: [
      {
        name: 'Fırın Kuzu İncik',
        desc: '12 saat düşük ısıda pişmiş kuzu incik, köz patlıcan püresi, kuzu jus, taze kekik.',
        price: 540,
        tags: ['glutensiz'],
        chef: true,
        image: '/images/dish-4.jpg',
      },
      {
        name: 'Çupra & Enginar',
        desc: 'Pul pul çupra fileto, zeytinyağlı enginar, rezene, safranlı balık suyu.',
        price: 480,
        tags: ['deniz', 'glutensiz'],
        image: '/images/dish-5.jpg',
      },
      {
        name: 'Dana Bonfile · Köz',
        desc: 'Mangalda dana bonfile, kemik iliği, fırın soğan, kırmızı şarap reduksiyonu.',
        price: 620,
        tags: ['sut'],
        chef: true,
      },
      {
        name: 'Kestaneli Mantar Risotto',
        desc: 'Yerli kanlıca mantarı, kestane, parmesan, tereyağı, taze maydanoz yağı.',
        price: 360,
        tags: ['vejetaryen', 'sut', 'findik'],
      },
    ],
  },
  {
    id: 'tatli',
    title: 'Tatlılar',
    kicker: 'Şefin Sonu',
    dishes: [
      {
        name: 'Künefe & Maraş Dondurması',
        desc: 'Tel kadayıf, antep peyniri, kaymaklı Maraş dondurması, fıstık tozu.',
        price: 210,
        tags: ['vejetaryen', 'sut', 'findik'],
        chef: true,
        image: '/images/dish-6.jpg',
      },
      {
        name: 'İncir Tatlısı',
        desc: 'Şarapta pişmiş kuru incir, ceviz, tarçınlı kaymak, pekmez sosu.',
        price: 180,
        tags: ['vejetaryen', 'sut', 'findik'],
      },
      {
        name: 'Kara Çikolata & Tuz',
        desc: '%70 kara çikolata kreması, deniz tuzu, zeytinyağı, kakao kıtırı.',
        price: 195,
        tags: ['vejetaryen', 'glutensiz', 'sut'],
      },
    ],
  },
];

// Ana sayfada öne çıkan tabaklar (yatay scroll galeri)
export type Featured = { name: string; tr: string; image: string; tags: Tag[]; chef?: boolean; price: number };

export const FEATURED: Featured[] = [
  { name: 'Közlenmiş Patlıcan & Tahin', tr: 'Başlangıç', image: '/images/dish-1.jpg', tags: ['vegan', 'glutensiz'], chef: true, price: 240 },
  { name: 'Çiğ Köfte Tartar', tr: 'Başlangıç', image: '/images/dish-2.jpg', tags: ['vegan', 'aci'], price: 220 },
  { name: 'Levrek Carpaccio', tr: 'Deniz', image: '/images/dish-3.jpg', tags: ['deniz', 'glutensiz'], price: 320 },
  { name: 'Fırın Kuzu İncik', tr: 'Ana Tabak', image: '/images/dish-4.jpg', tags: ['glutensiz'], chef: true, price: 540 },
  { name: 'Çupra & Enginar', tr: 'Ana Tabak', image: '/images/dish-5.jpg', tags: ['deniz', 'glutensiz'], price: 480 },
  { name: 'Künefe & Maraş', tr: 'Tatlı', image: '/images/dish-6.jpg', tags: ['vejetaryen', 'sut'], chef: true, price: 210 },
];

export function priceFmt(tl: number): string {
  return new Intl.NumberFormat('tr-TR').format(tl) + ' ₺';
}
