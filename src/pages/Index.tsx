import { useState, useEffect, useMemo } from "react";
import { Loader2 } from "lucide-react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryBar from "@/components/CategoryBar";
import MenuSection from "@/components/MenuSection";
import CartDrawer from "@/components/CartDrawer";
import CheckoutDrawer from "@/components/CheckoutDrawer";
import OrderHistory from "@/components/OrderHistory";
import Footer from "@/components/Footer";
import LocationPopup from "@/components/LocationPopup";
import AuthPopup from "@/components/AuthPopup";
import { useLocation } from "@/context/LocationContext";
import { fetchMenuItems, fetchMenus, ApiMenuItem } from "@/services/api";

const Index = () => {
  const { selectedLocation } = useLocation();
  const [menuItems, setMenuItems] = useState<ApiMenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Fetch menu items when outlet is selected
  useEffect(() => {
    if (!selectedLocation) return;
    setLoading(true);
    fetchMenuItems(selectedLocation.id)
      .then(setMenuItems)
      .catch(() => setMenuItems([]))
      .finally(() => setLoading(false));
  }, [selectedLocation]);

  // Derive categories from menu items
  const categories = useMemo(() => {
    const cats = [...new Set(menuItems.map((item) => item.Menu.name))];
    return cats;
  }, [menuItems]);

  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (categories.length > 0 && !categories.includes(activeCategory)) {
      setActiveCategory(categories[0]);
    }
  }, [categories]);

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
      <AuthPopup />
      <Header onCartOpen={() => setCartOpen(true)} onOrderHistory={() => setHistoryOpen(true)} />
      <HeroBanner />

      {selectedLocation && categories.length > 0 && (
        <CategoryBar categories={categories} activeCategory={activeCategory} onSelect={handleCategorySelect} />
      )}

      <main className="mx-auto max-w-7xl px-4">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : !selectedLocation ? (
          <div className="py-20 text-center text-muted-foreground">
            <p className="text-lg font-semibold">Please select a branch to view the menu</p>
          </div>
        ) : (
          categories.map((cat) => (
            <MenuSection
              key={cat}
              id={`section-${cat}`}
              title={cat}
              items={menuItems.filter((item) => item.Menu.name === cat)}
            />
          ))
        )}
      </main>

      <Footer />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => setCheckoutOpen(true)} />
      <CheckoutDrawer isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      <OrderHistory isOpen={historyOpen} onClose={() => setHistoryOpen(false)} />
    </div>
  );
};

export default Index;
