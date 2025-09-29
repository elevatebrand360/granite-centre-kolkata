import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import About from "../components/About";
import ProductCategories from "../components/ProductCategories";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* HEADER SECTION */}
      <Header />

      {/* HERO SECTION */}
      <Hero />

      {/* FEATURED PRODUCTS SECTION */}
      <FeaturedProducts />

      {/* ABOUT SECTION */}
      <About />

      {/* PRODUCT CATEGORIES SECTION */}
      <ProductCategories />

      {/* GALLERY SECTION */}
      <Gallery />

      {/* CONTACT SECTION */}
      <Contact />

      {/* FOOTER SECTION */}
      <Footer />
    </div>
  );
}