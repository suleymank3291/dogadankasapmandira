import TaslakSayfa from "@/components/TaslakSayfa";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Menü — Doğadan Kasap Mandıra" };
export default function MenuSayfasi() {
  return (<><TaslakSayfa baslik="Menü" /><Footer /></>);
}
