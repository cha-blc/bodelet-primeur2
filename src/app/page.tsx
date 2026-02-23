import Head from "next/head";
import Hero from "@/components/ui/Hero";
import ProductSection from "@/components/ui/ProductSection";
import Features from "@/components/ui/Features";
import TeamSection from "@/components/sections/TeamSection";

export default function HomePage() {
  return (
    <>
     <Head>
        <title>BODELET Primeur – Fruits et Légumes frais</title>
        <meta name="description" content="BODELET Primeur sélectionne les meilleurs fruits et légumes frais pour les particuliers et professionnels. Click & Collect disponible."/>
        <meta name="robots" content="index, follow"/>
        <link rel="canonical" href="https://www.votresite.com/"/>
        <meta property="og:title" content="BODELET Primeur"/>
        <meta property="og:description" content="Produits frais pour particuliers et professionnels"/>
        <meta property="og:type" content="website"/>
      </Head>
      <Hero />
      <Features />
      <ProductSection />
      <TeamSection/>
    </>
  );
}