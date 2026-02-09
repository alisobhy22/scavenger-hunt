import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Products from "@/components/sections/Products";
import Team from "@/components/sections/Team";
import Terminal from "@/components/sections/Terminal";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Team />
        <Terminal />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
