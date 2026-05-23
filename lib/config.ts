// site/lib/config.ts
import type { MusteriGorseli } from "./types";

export const SITE = {
  marka: "Doğadan Kasap Mandıra",
  sehir: "Etimesgut / Ankara",
  adres: "Bağlıca Mahallesi, Bağlıca Blv. No:26 A, Etimesgut / Ankara",
  saat: "10:00 – 20:30",
  telefon: "0530 918 34 89",
  telefon2: "0530 918 34 90",
  whatsapp: "https://wa.me/905309183489",
  ctaLink: "https://wa.me/905309183489",
  ctaMetin: "Sipariş Ver",
  googleMapsLink: "https://maps.app.goo.gl/FPFYvenotEAy7ypd9",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3061.01702599441!2d32.65608677618211!3d39.89625108715282!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33903502ccd31%3A0xce4323ae342a6038!2zRG_En2FkYW4ga2FzYXAgbWFuZMSxcmEgxZ9hcmvDvHRlcmk!5e0!3m2!1str!2str!4v1779544737907!5m2!1str!2str",
  instagram: "https://www.instagram.com/dogadankasap",
} as const;

export const HERO = {
  baslik: "Doğadan Gelen Lezzet",
  altMetin: "Günlük taze et, özenli kesim, güvenilir hizmet.",
  buton: "Kataloğu Gör",
} as const;

export const KARSILAMA = {
  baslik: "Kasapta Ustalık, Sofranda Lezzet",
  metin:
    "Tazelik bir tesadüf değil, bir ustalık işidir. Yılların tecrübesini özenli kesim tekniklerimizle birleştirerek sofranıza en doğal eti ulaştırıyoruz.",
} as const;

export const MUSTERI_YORUMLARI = [
  {
    isim: "Ahmet K.",
    sure: "2 ay önce",
    yorum: "Bağlıca'nın en kaliteli kasabı. Etler her zaman taze, çalışanlar güler yüzlü ve işinin ehli. Mandıra bölümündeki peynir çeşitleri de harika — özellikle köy peyniri favorim oldu.",
    puan: 5,
  },
  {
    isim: "Selin T.",
    sure: "3 ay önce",
    yorum: "Paket servisi çok hızlı ve güvenilir. Mangallık et için özel istek yaptım, tam istediğim gibi hazırladılar. Kuzu koçbaşı spesiyallerini mutlaka deneyin, çok lezzetli.",
    puan: 5,
  },
  {
    isim: "Mehmet A.",
    sure: "1 ay önce",
    yorum: "Uzun süredir müşterileriyim. Tereyağı ve peynirlerini aldım bugüne kadar, kalitesi hiç düşmedi. Doğadan deyince güven akla geliyor artık.",
    puan: 5,
  },
  {
    isim: "Fatma Y.",
    sure: "5 ay önce",
    yorum: "Şarküteri bölümü gerçekten zengin; pastırma, sucuk, kuru et çeşitleri mükemmel. Zeytin çeşitleri de çok taze. Etimesgut'ta böyle bir yer bulduğuma sevindim.",
    puan: 5,
  },
  {
    isim: "Emre B.",
    sure: "6 ay önce",
    yorum: "Kasap köftesi çok lezzetli, özel baharatları fark yaratıyor. Personel çok ilgili, ne istediğinizi anlatınca tam istediğiniz gibi hazırlıyorlar. Kesinlikle tavsiye ederim.",
    puan: 5,
  },
  {
    isim: "Gülsen Ö.",
    sure: "4 ay önce",
    yorum: "Hem kasap hem mandıra bir arada olduğu için alışveriş çok pratik. Tek seferde et, peynir, tereyağı ve zeytin alabiliyorsunuz. Ürünlerin hepsi taze ve kaliteli.",
    puan: 5,
  },
  {
    isim: "Okan D.",
    sure: "7 ay önce",
    yorum: "Liflerine göre ayrılmış, özenle hazırlanmış etler. Profesyonel kesim gerçekten fark yaratıyor. Balıkesir'den getirdikleri süt kuzusu ürünleri ayrı bir tat.",
    puan: 5,
  },
  {
    isim: "Ayşe M.",
    sure: "3 ay önce",
    yorum: "WhatsApp üzerinden sipariş verdim, çok hızlı geldi. Paket servisi düzenli ve güvenilir. Yöresel ürünleri de çok beğendim, bir daha kesinlikle alacağım.",
    puan: 5,
  },
];

export const NAV_LINKS = [
  { label: "Anasayfa", href: "/" },
  { label: "Katalog", href: "/katalog" },
  { label: "Et Rehberi", href: "/et-rehberi" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "İletişim", href: "/iletisim" },
];
