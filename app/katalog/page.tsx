"use client";

import { useState, useRef, useCallback, useLayoutEffect, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/config";

/* ═══════════════════════════════════════════════
   VERİ
═══════════════════════════════════════════════ */
type Urun     = { isim: string; fiyat: string };
type AltGrup  = { baslik: string; gorselSol: boolean; urunler: Urun[]; gorsel: string };
type Kategori = { slug: string; isim: string; altGruplar: AltGrup[] };

const KATEGORILER: Kategori[] = [
  {
    slug: "dana",
    isim: "Dana Eti",
    altGruplar: [
      {
        baslik: "Premium Kesimleri",
        gorselSol: true,
        gorsel: "/images/katalog/dana-premium.jpg",
        urunler: [
          { isim: "Dana Antrikot (1 kg)",     fiyat: "–" },
          { isim: "Dana Bonfile (1 kg)",       fiyat: "–" },
          { isim: "Dana Lokum / Küşleme (1 kg)", fiyat: "–" },
          { isim: "Dana Kontrfile (1 kg)",     fiyat: "–" },
          { isim: "Tomahawk Steak (adet)",     fiyat: "–" },
          { isim: "Dana T-Bone (1 kg)",        fiyat: "–" },
        ],
      },
      {
        baslik: "Mangallık & Izgara",
        gorselSol: false,
        gorsel: "/images/katalog/dana-mangal.jpg",
        urunler: [
          { isim: "Baharat Kaplamalı Antrikot (1 kg)", fiyat: "–" },
          { isim: "Kekikli Dilimli Antrikot (1 kg)",   fiyat: "–" },
          { isim: "Dana Biftek (1 kg)",                fiyat: "–" },
          { isim: "Dana Şiş (1 kg)",                   fiyat: "–" },
          { isim: "Dana Külbastı (1 kg)",               fiyat: "–" },
        ],
      },
      {
        baslik: "Günlük Ev Yemeklik",
        gorselSol: true,
        gorsel: "/images/katalog/dana-yemeklik.jpg",
        urunler: [
          { isim: "Dana Kıyma (1 kg)",      fiyat: "–" },
          { isim: "Dana Kuşbaşı (1 kg)",    fiyat: "–" },
          { isim: "Dana Sote (1 kg)",       fiyat: "–" },
          { isim: "Dana Haşlamalık (1 kg)", fiyat: "–" },
          { isim: "Dana Kemikli (1 kg)",    fiyat: "–" },
        ],
      },
      {
        baslik: "Köfte & Hazır Ürünler",
        gorselSol: false,
        gorsel: "/images/katalog/dana-kofte.jpg",
        urunler: [
          { isim: "Kasap Köftesi (1 kg)", fiyat: "–" },
          { isim: "İnegöl Köfte (1 kg)", fiyat: "–" },
          { isim: "Adana Köfte (1 kg)",  fiyat: "–" },
        ],
      },
    ],
  },
  {
    slug: "kuzu",
    isim: "Kuzu Eti",
    altGruplar: [
      {
        baslik: "Özel Kesimleri",
        gorselSol: true,
        gorsel: "/images/katalog/kuzu-ozel.jpg",
        urunler: [
          { isim: "Kuzu Pirzola (1 kg)",        fiyat: "–" },
          { isim: "Kuzu Bonfile / Küşleme (1 kg)", fiyat: "–" },
          { isim: "Kuzu Lokum (1 kg)",           fiyat: "–" },
          { isim: "Kuzu Külbastı (1 kg)",        fiyat: "–" },
        ],
      },
      {
        baslik: "Sarma Şiş & Mangallık",
        gorselSol: false,
        gorsel: "/images/katalog/kuzu-mangal.jpg",
        urunler: [
          { isim: "Kuzu Sarma Şiş (adet)",  fiyat: "–" },
          { isim: "Kuzu Lokum Sarma (adet)", fiyat: "–" },
          { isim: "Kuzu Beyti Sarma (adet)", fiyat: "–" },
          { isim: "Kuzu Çöp Şiş (adet)",    fiyat: "–" },
          { isim: "Kuzu Kıyma (1 kg)",       fiyat: "–" },
        ],
      },
    ],
  },
  {
    slug: "beyaz",
    isim: "Beyaz Et",
    altGruplar: [
      {
        baslik: "Tavuk Kesimleri",
        gorselSol: true,
        gorsel: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?q=80&w=800",
        urunler: [
          { isim: "Tavuk Göğsü (1 kg)",  fiyat: "–" },
          { isim: "Tavuk Pirzola (1 kg)", fiyat: "–" },
          { isim: "Tavuk Kanat (1 kg)",   fiyat: "–" },
          { isim: "Kelebek Tavuk (1 kg)", fiyat: "–" },
        ],
      },
      {
        baslik: "Marine & Fırınlık",
        gorselSol: false,
        gorsel: "https://images.unsplash.com/photo-1606728035253-49e8a23146de?q=80&w=800",
        urunler: [
          { isim: "Marine Tavuk Şiş (1 kg)", fiyat: "–" },
          { isim: "Köri Marine (1 kg)",      fiyat: "–" },
          { isim: "Fırınlık Piliç (1 kg)",   fiyat: "–" },
          { isim: "Barbekü Kanat (1 kg)",    fiyat: "–" },
        ],
      },
    ],
  },
  {
    slug: "sarkuteri",
    isim: "Şarküteri",
    altGruplar: [
      {
        baslik: "Kuru Et & Füme Ürünler",
        gorselSol: true,
        gorsel: "/images/katalog/sarkuteri-kurmet.jpg",
        urunler: [
          { isim: "Atıştırmalık Et Çubukları", fiyat: "–" },
          { isim: "Kuru Et",                   fiyat: "–" },
          { isim: "Kafkas Usulü Kuru Et",       fiyat: "–" },
          { isim: "Füme Kontrafile",            fiyat: "–" },
          { isim: "Füme Dana Cotto",            fiyat: "–" },
          { isim: "Karabiberli Roastbeef",      fiyat: "–" },
        ],
      },
      {
        baslik: "Pastırma, Sucuk & Kavurma",
        gorselSol: false,
        gorsel: "/images/katalog/sarkuteri-pastirma.jpg",
        urunler: [
          { isim: "Dilimli Pastırma",        fiyat: "–" },
          { isim: "Çemenli Blok Pastırma",   fiyat: "–" },
          { isim: "Kasap Sucuğu",            fiyat: "–" },
          { isim: "Dana Kavurma",            fiyat: "–" },
          { isim: "Küçük Baş Kavurma",       fiyat: "–" },
        ],
      },
      {
        baslik: "Sakatat Çeşitleri",
        gorselSol: true,
        gorsel: "/images/katalog/sarkuteri-sakatat.jpg",
        urunler: [
          { isim: "Pöç / Sığır Kuyruğu", fiyat: "–" },
          { isim: "Kuzu Kelle",           fiyat: "–" },
          { isim: "Dil",                  fiyat: "–" },
          { isim: "İşkembe",              fiyat: "–" },
          { isim: "Yürek",                fiyat: "–" },
          { isim: "İlikli Kemik",         fiyat: "–" },
          { isim: "Paça",                 fiyat: "–" },
        ],
      },
    ],
  },
  {
    slug: "mandira",
    isim: "Mandıra",
    altGruplar: [
      {
        baslik: "Peynir Çeşitleri",
        gorselSol: true,
        gorsel: "/images/katalog/mandira-peynir.jpg",
        urunler: [
          { isim: "Mezre Tulum Peyniri",   fiyat: "–" },
          { isim: "Kars Göbek Kaşarı",     fiyat: "–" },
          { isim: "Atalay Beyaz Peynir",   fiyat: "–" },
          { isim: "Mihaliç Mezre Peyniri", fiyat: "–" },
          { isim: "Çörek Otlu Peynir",     fiyat: "–" },
          { isim: "Baharatlı Peynir",      fiyat: "–" },
          { isim: "Eski Kaşar",            fiyat: "–" },
        ],
      },
      {
        baslik: "Süt, Yoğurt & Kaymak",
        gorselSol: false,
        gorsel: "/images/katalog/mandira-yogurt.jpg",
        urunler: [
          { isim: "Koyun Yoğurdu",      fiyat: "–" },
          { isim: "Manda Yoğurdu",      fiyat: "–" },
          { isim: "Jersey Süt (3 L)",   fiyat: "–" },
          { isim: "Arı Sütü",           fiyat: "–" },
        ],
      },
      {
        baslik: "Reçel & Tatlılar",
        gorselSol: true,
        gorsel: "/images/katalog/mandira-recel.jpg",
        urunler: [
          { isim: "Süt Reçeli",           fiyat: "–" },
          { isim: "Vişne Reçeli",         fiyat: "–" },
          { isim: "Kayısı Reçeli",        fiyat: "–" },
          { isim: "Çilek Reçeli",         fiyat: "–" },
          { isim: "Sade Tahin Helvası",   fiyat: "–" },
          { isim: "Kakaolu Tahin Helvası", fiyat: "–" },
          { isim: "Aşure",                fiyat: "–" },
        ],
      },
    ],
  },
  {
    slug: "diger",
    isim: "Diğer",
    altGruplar: [
      {
        baslik: "Bal & Pekmez",
        gorselSol: true,
        gorsel: "/images/katalog/diger-bal.jpg",
        urunler: [
          { isim: "Doğacan Doğal Petekli Çiçek Balı", fiyat: "–" },
          { isim: "Doğacan Petek Bal",                 fiyat: "–" },
          { isim: "Kehribal Bitlis Süzme Bal",         fiyat: "–" },
          { isim: "Keçiboynuzu / Harnup Pekmezi",      fiyat: "–" },
          { isim: "Andız Pekmezi",                     fiyat: "–" },
          { isim: "Kızılcık Pekmezi",                  fiyat: "–" },
          { isim: "Karadut Özü",                       fiyat: "–" },
        ],
      },
      {
        baslik: "Baharat & Çeşni",
        gorselSol: false,
        gorsel: "/images/katalog/diger-baharat.jpg",
        urunler: [
          { isim: "Hayfene Hava, Su, Ateş, Toprak",  fiyat: "–" },
          { isim: "Makarna & Pizza Baharatı",          fiyat: "–" },
          { isim: "Et Çeşnisi",                       fiyat: "–" },
          { isim: "Tavuk Çeşnisi",                    fiyat: "–" },
          { isim: "Pul Biber",                        fiyat: "–" },
          { isim: "Himalaya Tuzu / Deniz Tuzu",       fiyat: "–" },
          { isim: "Tane Karabiber",                   fiyat: "–" },
        ],
      },
      {
        baslik: "Doğal Yağlar & Özler",
        gorselSol: true,
        gorsel: "/images/katalog/diger-yaglar.jpg",
        urunler: [
          { isim: "Sarı Kantaron Yağı",        fiyat: "–" },
          { isim: "Katkısız Çörekotu Yağı",   fiyat: "–" },
          { isim: "Organik Nar Ekşisi",        fiyat: "–" },
          { isim: "Kozalak Şurubu",            fiyat: "–" },
          { isim: "Organik Üzüm Sirkesi",      fiyat: "–" },
          { isim: "Katkısız Enginar Sirkesi",  fiyat: "–" },
          { isim: "Alıç Sirkesi",              fiyat: "–" },
        ],
      },
      {
        baslik: "Fındık Ezmesi & Tahin",
        gorselSol: false,
        gorsel: "/images/katalog/diger-findik.jpg",
        urunler: [
          { isim: "Atomella Antep Fıstık Ezmesi",    fiyat: "–" },
          { isim: "Tadibu Kakaolu Fındık Ezmesi",    fiyat: "–" },
          { isim: "Tadibu Parçacıklı Fındık Ezmesi", fiyat: "–" },
          { isim: "Pinduk Kavrulmuş İç Fındık",      fiyat: "–" },
          { isim: "Tahin",                            fiyat: "–" },
        ],
      },
      {
        baslik: "Organik Bakliyat & Tahıl",
        gorselSol: true,
        gorsel: "/images/katalog/diger-bakliyat.jpg",
        urunler: [
          { isim: "Nohut",           fiyat: "–" },
          { isim: "Kuru Fasulye",    fiyat: "–" },
          { isim: "Yeşil Mercimek",  fiyat: "–" },
          { isim: "Kırmızı Mercimek", fiyat: "–" },
          { isim: "Sarı Mercimek",   fiyat: "–" },
          { isim: "Köftelik Bulgur", fiyat: "–" },
          { isim: "Pilavlık Bulgur", fiyat: "–" },
          { isim: "Patlak Mısır",    fiyat: "–" },
        ],
      },
      {
        baslik: "Meyve Suları & Şerbetler",
        gorselSol: false,
        gorsel: "/images/katalog/diger-meyvesuyu.jpg",
        urunler: [
          { isim: "BenOrganic Portakal Suyu",       fiyat: "–" },
          { isim: "BenOrganic Elma Suyu",            fiyat: "–" },
          { isim: "BenOrganic Kırmızı Meyve Mix",   fiyat: "–" },
          { isim: "BenOrganic Yeşil Sebze",          fiyat: "–" },
          { isim: "Rifat Minare Demirhindi Şerbeti", fiyat: "–" },
          { isim: "Sultan Şerbeti",                  fiyat: "–" },
          { isim: "Şıra",                            fiyat: "–" },
        ],
      },
      {
        baslik: "Zeytin & Turşu",
        gorselSol: true,
        gorsel: "/images/katalog/diger-zeytin.jpg",
        urunler: [
          { isim: "Ören Sofralık Kırma Yeşil Zeytin", fiyat: "–" },
          { isim: "Tokat Salamura Asma Yaprağı",       fiyat: "–" },
        ],
      },
    ],
  },
];

/* ═══════════════════════════════════════════════
   YARDIMCI BİLEŞENLER
═══════════════════════════════════════════════ */
function ResimKutusu() {
  return (
    <div
      className="w-full h-full flex items-center justify-center rounded-2xl"
      style={{
        border: "2px dashed rgba(189,35,51,0.25)",
        backgroundColor: "rgba(189,35,51,0.04)",
      }}
    >
      <div className="flex flex-col items-center gap-2 select-none pointer-events-none">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <path d="M21 15V19C21 20.1 20.1 21 19 21H5C3.9 21 3 20.1 3 19V15" stroke="#BD2333" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round"/>
          <path d="M17 8L12 3L7 8" stroke="#BD2333" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 3V15" stroke="#BD2333" strokeWidth="1.5" strokeOpacity="0.4" strokeLinecap="round"/>
        </svg>
        <span className="text-[11px] font-bold tracking-widest uppercase" style={{ color: "rgba(189,35,51,0.35)" }}>
          Fotoğraf
        </span>
      </div>
    </div>
  );
}

function UrunSatiri({ isim, fiyat }: Urun) {
  return (
    <div className="flex items-end py-[18px] border-b border-neutral-200">
      <span
        className="shrink-0 italic font-semibold text-neutral-800 text-base md:text-lg leading-tight pb-[3px]"
        style={{ fontFamily: "var(--font-cormorant, Georgia, serif)", letterSpacing: "0.01em" }}
      >
        {isim}
      </span>
      {/* Noktalı lider — satır tabanında */}
      <span
        className="flex-1 mx-4 md:mx-6"
        style={{
          display: "inline-block",
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.52) 1.5px, transparent 1.5px)",
          backgroundSize: "7px 7px",
          backgroundRepeat: "repeat-x",
          backgroundPosition: "left bottom 4px",
          height: "1.1em",
          minWidth: 0,
        }}
      />
      <span
        className="shrink-0 font-bold text-base md:text-lg tabular-nums text-neutral-900 pb-[3px]"
        style={{ fontFamily: "var(--font-cormorant, Georgia, serif)", letterSpacing: "0.02em" }}
      >
        {fiyat}
      </span>
    </div>
  );
}

function AltGrupBlok({ grup }: { grup: AltGrup }) {
  const resimSol = grup.gorselSol;

  return (
    <div className="mb-20 md:mb-28">
      {/* Alt başlık */}
      <div className="flex items-center gap-4 mb-8">
        <span
          className="inline-block w-5 h-px shrink-0"
          style={{ backgroundColor: "#BD2333" }}
        />
        <h3
          className="text-xl md:text-2xl font-semibold italic text-primary leading-none"
          style={{ fontFamily: "var(--font-cormorant, Georgia, serif)", letterSpacing: "0.01em" }}
        >
          {grup.baslik}
        </h3>
        <div className="flex-1 h-px" style={{ backgroundColor: "rgba(189,35,51,0.15)" }} />
      </div>

      {/* Resim + Ürünler yan yana — resim ürün listesiyle aynı yükseklikte uzar */}
      <div
        className={`flex flex-col md:flex-row items-stretch gap-8 md:gap-12 lg:gap-16 ${
          !resimSol ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Resim kutusu */}
        <div className="shrink-0 w-full md:w-[300px] rounded-2xl overflow-hidden self-stretch min-h-[260px] relative">
          <Image
            src={grup.gorsel}
            alt={grup.baslik}
            fill
            className="object-cover"
          />
        </div>

        {/* Ürün listesi */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          {grup.urunler.map((u) => (
            <UrunSatiri key={u.isim} {...u} />
          ))}
        </div>
      </div>
    </div>
  );
}

const N = KATEGORILER.length; // 4

/* ═══════════════════════════════════════════════
   PANEL İÇERİĞİ (ayrı bileşen — şerit'te 4x render)
═══════════════════════════════════════════════ */
function KategoriPanel({ kat }: { kat: (typeof KATEGORILER)[0] }) {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <div className="mb-12 md:mb-16">
        <p
          className="text-[10px] font-black tracking-[0.25em] uppercase mb-3"
          style={{ color: "rgba(189,35,51,0.5)" }}
        >
          Katalog
        </p>
        <h2
          className="text-5xl md:text-7xl font-black leading-none text-neutral-900"
          style={{ fontFamily: "var(--font-cormorant, Georgia, serif)", letterSpacing: "-0.02em" }}
        >
          {kat.isim}
        </h2>
        <div className="mt-4 h-[2px] w-24" style={{ backgroundColor: "#BD2333" }} />
      </div>
      {kat.altGruplar.map((grup) => (
        <AltGrupBlok key={grup.baslik} grup={grup} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ANA SAYFA
═══════════════════════════════════════════════ */
export default function KatalogSayfasi() {
  const [aktifIdx, setAktifIdx] = useState(0);
  const aktifIdxRef   = useRef(0);
  const stripRef      = useRef<HTMLDivElement>(null);
  const containerRef  = useRef<HTMLDivElement>(null);
  const panelRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const tweenRef      = useRef<gsap.core.Tween | null>(null);
  const progressObj   = useRef({ v: 0 });

  /* İlk yüklemede container yüksekliğini ayarla */
  useLayoutEffect(() => {
    const panel = panelRefs.current[0];
    if (containerRef.current && panel) {
      containerRef.current.style.height = `${panel.scrollHeight}px`;
    }
  }, []);

  /* Aktif panel değişince container yüksekliği güncelle */
  useEffect(() => {
    const panel = panelRefs.current[aktifIdx];
    if (containerRef.current && panel) {
      containerRef.current.style.height = `${panel.scrollHeight}px`;
    }
  }, [aktifIdx]);

  const goToKat = useCallback((slug: string) => {
    const tgtIdx = KATEGORILER.findIndex((k) => k.slug === slug);
    if (tgtIdx === aktifIdxRef.current) return;

    tweenRef.current?.kill();
    aktifIdxRef.current = tgtIdx;
    setAktifIdx(tgtIdx);

    const dist = Math.abs(tgtIdx - progressObj.current.v);
    /* Mesafeye göre hız: 1 adım 0.55 s, her ek adım +0.12 s (sabit hız hissi) */
    const dur  = 0.55 + dist * 0.12;

    tweenRef.current = gsap.to(progressObj.current, {
      v: tgtIdx,
      duration: dur,
      ease: "power3.inOut",
      onUpdate() {
        if (stripRef.current) {
          gsap.set(stripRef.current, {
            x: `-${progressObj.current.v * (100 / N)}%`,
          });
        }
      },
      onComplete() {
        /* Animasyon bitince yüksekliği güncelle */
        const panel = panelRefs.current[tgtIdx];
        if (containerRef.current && panel) {
          containerRef.current.style.height = `${panel.scrollHeight}px`;
        }
      },
    });
  }, []);

  return (
    <main className="pt-[140px] md:pt-[240px]" style={{ backgroundColor: "#F5F0E8" }}>

      {/* ── KATEGORİ NAVİGASYONU ─────────────────────── */}
      <div
        className="sticky top-16 z-40"
        style={{ backgroundColor: "#F5F0E8", borderBottom: "1px solid rgba(0,0,0,0.06)" }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-center gap-10 md:gap-16 py-5">
            {KATEGORILER.map((k, i) => {
              const aktif = i === aktifIdx;
              return (
                <button
                  key={k.slug}
                  onClick={() => goToKat(k.slug)}
                  className="relative pb-2"
                  style={{
                    fontFamily: "var(--font-cormorant, Georgia, serif)",
                    fontSize: "clamp(1rem, 2vw, 1.2rem)",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: aktif ? "#BD2333" : "rgba(0,0,0,0.4)",
                    fontStyle: "italic",
                    transition: "color 0.3s",
                  }}
                >
                  {k.isim}
                  <span
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-primary origin-left"
                    style={{
                      transform: aktif ? "scaleX(1)" : "scaleX(0)",
                      transition: "transform 0.35s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── GSAP ŞERİT ALANI ─────────────────────────── */}
      {/*
        overflow: hidden → şeridin dışı kliplenir
        height: JS ile aktif panelin scrollHeight'ına eşitlenir
        Böylece sayfa dikey scroll'u tam çalışır, yatay taşma gizlenir
      */}
      <div ref={containerRef} style={{ overflow: "hidden", position: "relative" }}>
        <div
          ref={stripRef}
          style={{ display: "flex", width: `${N * 100}%`, alignItems: "flex-start" }}
        >
          {KATEGORILER.map((kat, i) => (
            <div
              key={kat.slug}
              ref={(el) => { panelRefs.current[i] = el; }}
              style={{ width: `${100 / N}%`, flexShrink: 0 }}
            >
              <KategoriPanel kat={kat} />
            </div>
          ))}
        </div>
      </div>

      {/* ── SİPARİŞ VER KUTUSU ───────────────────────── */}
      <div style={{ backgroundColor: "#BD2333" }} className="py-20 md:py-28 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p
            className="text-[10px] font-black tracking-[0.3em] uppercase mb-5"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            Doğadan Kasap Mandıra
          </p>
          <h2
            className="text-4xl md:text-6xl font-black text-white leading-none mb-4"
            style={{ fontFamily: "var(--font-cormorant, Georgia, serif)", letterSpacing: "-0.02em" }}
          >
            Taze Ürünleri Kapınıza
            <em className="block not-italic" style={{ color: "rgba(0,0,0,0.25)" }}>Getirelim</em>
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto">
            WhatsApp üzerinden sipariş verin, taze et ve mandıra ürünleriniz en kısa sürede
            kapınıza gelsin.
          </p>
          <a
            href={SITE.ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white text-primary font-black text-sm tracking-widest uppercase rounded-full shadow-2xl hover:bg-neutral-100 transition-colors duration-300"
            style={{ fontFamily: "var(--font-josefin, sans-serif)" }}
          >
            {SITE.ctaMetin}
          </a>
        </div>
      </div>

      {/* ── FOOTER ───────────────────────────────────── */}
      <Footer />

    </main>
  );
}
