import { useMemo } from "react";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Section from "../components/Section";
import Footer from "../components/Footer";
import PRODUCTS from "../data/products.json";

export default function Home(){
  const router = useRouter();
  const q = (router.query.q || "").toString().trim().toLowerCase();

  const featured = PRODUCTS.filter(p => p.featured);
  const kurtis = PRODUCTS.filter(p => p.category === "Kurtis");
  const jeans = PRODUCTS.filter(p => p.category === "Jeans");
  const tops = PRODUCTS.filter(p => p.category === "Tops");

  const filtered = useMemo(() => {
    if (!q) return featured;
    return PRODUCTS.filter(p =>
      (p.title + " " + p.description).toLowerCase().includes(q)
    );
  }, [q]);

  return (
    <>
      <Navbar />
      <Hero />
      <Section id="featured" title={q ? `Results for “${q}”` : "Featured"} items={filtered.slice(0,5)} />
      <Section id="kurtis" title="Kurtis (Women)" items={kurtis.slice(0,4)} />
      <Section id="jeans" title="Jeans" items={jeans.slice(0,4)} />
      <Section id="tops" title="Tops" items={tops.slice(0,4)} />
      <Footer />
    </>
  );
}
