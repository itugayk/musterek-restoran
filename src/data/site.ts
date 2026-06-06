// ============================================================
// MÜŞTEREK — site geneli sabitler
// ============================================================

export const SITE = {
  name: 'Müşterek',
  tagline: 'Modern Anadolu Mutfağı',
  city: 'Karaköy · İstanbul',
  founded: 2014,
  phone: '+90 212 252 00 14',
  phoneHref: 'tel:+902122520014',
  email: 'rezervasyon@musterek.com',
  address: 'Kemankeş Caddesi No. 41, Karaköy, Beyoğlu / İstanbul',
  mapsUrl: 'https://maps.google.com/?q=Karak%C3%B6y%20%C4%B0stanbul',
  instagram: 'https://instagram.com',
  domain: 'restoran.demo.dijifa.com',
};

export const HOURS = [
  { day: 'Pazartesi', value: 'Kapalı', closed: true },
  { day: 'Salı – Perşembe', value: '18:00 – 24:00' },
  { day: 'Cuma – Cumartesi', value: '18:00 – 01:00' },
  { day: 'Pazar', value: '13:00 – 23:00' },
];

export type NavItem = { label: string; href: string };

export const NAV: NavItem[] = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Menü', href: '/menu' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Rezervasyon', href: '/rezervasyon' },
  { label: 'İletişim', href: '/iletisim' },
];
