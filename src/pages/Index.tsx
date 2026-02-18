import { useState, useRef } from "react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryBar from "@/components/CategoryBar";
import MenuSection from "@/components/MenuSection";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import LocationPopup from "@/components/LocationPopup";
import { categories, menuItems } from "@/data/restaurant";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    const el = document.getElementById(`section-${cat}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <LocationPopup />
      <Header onCartOpen={() => setCartOpen(true)} />
      <HeroBanner />
      <CategoryBar activeCategory={activeCategory} onSelect={handleCategorySelect} />

      <main className="mx-auto max-w-7xl px-4">
        {categories.map((cat) => (
          <MenuSection
            key={cat}
            id={`section-${cat}`}
            title={cat}
            items={menuItems.filter((item) => item.category === cat)}
          />
        ))}
      </main>

      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
};

export default Index;
