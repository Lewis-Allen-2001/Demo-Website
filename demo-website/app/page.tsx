import About from "@/components/About";
import Access from "@/components/Access";
import Book from "@/components/Book";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Menu from "@/components/Menu";
import Visit from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Menu />
        <Book />
        <Access />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
