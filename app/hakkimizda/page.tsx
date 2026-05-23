"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Footer from "@/components/Footer";

export default function Hakkimizda() {
  return (
    <>
      <main
        className="min-h-screen flex flex-col items-center pt-[120px] md:pt-[160px] overflow-hidden"
        style={{ backgroundColor: "#F5F0E8" }}
      >
        {/* Bölüm 1: Sol Resim Sağ Yazı */}
        <section className="w-full max-w-[1800px] px-4 md:px-8 mb-32">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-[38%] relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white flex-shrink-0"
            >
              <Image
                src="/images/hakkimizda-1.jpg"
                alt="Doğadan Kasap Mandıra"
                fill
                className="object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 flex flex-col"
            >
              <h2 className="font-serif text-primary text-sm font-black uppercase tracking-[0.3em] mb-6">Hikayemiz</h2>
              <h1 className="font-serif text-5xl md:text-7xl font-bold mb-10 leading-[1.1] tracking-tight">
                Doğallığın ve{" "}
                <span className="text-primary italic">Ustalığın</span>{" "}
                Buluştuğu Adres
              </h1>
              <div className="space-y-6 text-neutral-700 text-lg md:text-xl leading-relaxed font-light">
                <p>
                  Etimesgut Bağlıca'da kurduğumuz{" "}
                  <strong className="text-primary font-bold italic">Doğadan Kasap Mandıra</strong>, yılların
                  birikimini özenli kesim teknikleriyle bir araya getiriyor. Tazelik bizim için bir tesadüf
                  değil, bir ustalık işidir — her sabah bu inançla tezgahı açıyoruz.
                </p>
                <p>
                  Kasap bölümümüzde{" "}
                  <span className="text-primary font-semibold underline decoration-2 underline-offset-4">
                    günlük taze, özenle seçilmiş
                  </span>{" "}
                  etler sunuyoruz. Balıkesir'den getirdiğimiz süt kuzudan hazırladığımız koçbaşı
                  spesiyalimiz başta olmak üzere her ürün, güvenle tüketebileceğiniz kalitede sofranıza
                  ulaşıyor.
                </p>
                <p>
                  Mandıra bölümümüzde ise peynir çeşitleri, doğal tereyağları, zeytin çeşitleri, pastırma,
                  sucuk, kuru et ve daha pek çok yöresel ürün sizleri bekliyor. Doğallık, kalite anlayışı ve
                  gerçek lezzet — hepsi bir arada, tek adreste.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bölüm 2: Full Width Resim (Orta) */}
        <section className="w-full h-[60vh] md:h-[80vh] relative mb-32 group overflow-hidden">
          <Image
            src="/images/hero.jpg"
            alt="Doğadan Kasap Mandıra Mağaza"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="border-2 border-white/50 p-10 backdrop-blur-sm">
              <p className="text-white font-serif text-4xl md:text-6xl font-bold tracking-[0.2em] uppercase">Ustalık & Doğallık</p>
            </div>
          </div>
        </section>

        {/* Bölüm 3: Sağ Resim Sol Yazı */}
        <section className="w-full max-w-[1800px] px-4 md:px-8 mb-32">
          <div className="flex flex-col-reverse lg:flex-row items-center gap-16 md:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 flex flex-col"
            >
              <h2 className="font-serif text-primary text-sm font-black uppercase tracking-[0.3em] mb-6">Kalite Anlayışımız</h2>
              <h1 className="font-serif text-5xl md:text-7xl font-bold mb-10 leading-[1.1] tracking-tight">
                Güvenin{" "}
                <span className="text-primary italic">Tek Adresi</span>
              </h1>
              <div className="space-y-6 text-neutral-700 text-lg md:text-xl leading-relaxed font-light">
                <p>
                  Kasaplık sadece bir meslek değil, nesiller boyu aktarılan bir disiplin ve estetik anlayışıdır.
                  Her parça eti liflerine göre ayırırken, en doğru kesim tekniğini uygulamayı{" "}
                  <span className="italic text-primary font-semibold">kalite sözümüzün</span> bir gereği olarak
                  görüyoruz.
                </p>
                <p>
                  Paket servisimizle Etimesgut ve çevresine hızla ulaştırıyoruz. WhatsApp üzerinden sipariş
                  verebilir, aynı gün teslim alabilirsiniz. Doğallık ve güven ararken çok uzağa gitmenize gerek
                  yok —{" "}
                  <span className="text-primary font-bold italic underline decoration-primary/30">
                    Doğadan her zaman burada
                  </span>
                  .
                </p>
                <p>
                  Yılların ustalığı, doğru kesim teknikleri ve güven bir araya geliyor. Her parça; lezzetiyle,
                  tazeliğiyle ve kalitesiyle sofranıza değer katmak için hazırlanıyor.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-[38%] relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white flex-shrink-0"
            >
              <Image
                src="/images/hakkimizda-2.jpg"
                alt="Doğadan Kasap Mandıra Ürünleri"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
