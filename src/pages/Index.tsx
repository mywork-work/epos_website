import { useState, useEffect, useMemo } from "react";
import { Loader2 } from "lucide-react";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import CategoryBar from "@/components/CategoryBar";
import MenuSection from "@/components/MenuSection";
import DealsSection from "@/components/DealsSection";
import DealsBanner from "@/components/DealsBanner";
import CartDrawer from "@/components/CartDrawer";
import CheckoutDrawer from "@/components/CheckoutDrawer";
import OrderHistory from "@/components/OrderHistory";
import Footer from "@/components/Footer";
import LocationPopup from "@/components/LocationPopup";
import AuthPopup from "@/components/AuthPopup";
import { useLocation } from "@/context/LocationContext";
import { fetchMenuItemsAndDeals, fetchOutlets, ApiMenuItem, ApiDeal } from "@/services/api";

const Index = () => {
  const { selectedLocation } = useLocation();
  const [menuItems, setMenuItems] = useState<ApiMenuItem[]>([]);
  const [deals, setDeals] = useState<ApiDeal[]>([]);
  const [allDeals, setAllDeals] = useState<ApiDeal[]>([]);
  const [loading, setLoading] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Fetch deals from all outlets on mount for the banner
  useEffect(() => {
    fetchOutlets()
      .then(async (outlets) => {
        const allDealsArr: ApiDeal[] = [];
        for (const outlet of outlets) {
          try {
            const { deals } = await fetchMenuItemsAndDeals(outlet.id);
            deals.forEach((d) => {
              if (!allDealsArr.find((ad) => ad.id === d.id)) {
                allDealsArr.push(d);
              }
            });
          } catch {}
        }
        setAllDeals(allDealsArr);
      })
      .catch(() => {});
  }, []);

  // Fetch menu items + deals for selected outlet
  useEffect(() => {
    if (!selectedLocation) return;
    setLoading(true);
    fetchMenuItemsAndDeals(selectedLocation.id)
      .then(({ menuItems, deals }) => {
        setMenuItems(menuItems);
        setDeals(deals);
      })
      .catch(() => {
        setMenuItems([]);
        setDeals([]);
      })
      .finally(() => setLoading(false));
  }, [selectedLocation]);

  const categories = useMemo(() => {
    return [...new Set(menuItems.map((item) => item.Menu.name))];
  }, [menuItems]);

  const displayDeals = deals.length > 0 ? deals : allDeals;

  const allCategories = useMemo(() => {
    return displayDeals.length > 0 ? ["Deals", ...categories] : categories;
  }, [displayDeals, categories]);

  const [activeCategory, setActiveCategory] = useState("");

  useEffect(() => {
    if (allCategories.length > 0 && !allCategories.includes(activeCategory)) {
      setActiveCategory(allCategories[0]);
    }
  }, [allCategories]);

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
      <Header
        onCartOpen={() => setCartOpen(true)}
        onOrderHistory={() => setHistoryOpen(true)}
        hasDeals={displayDeals.length > 0}
      />
      <HeroBanner />

      {/* Deals Banner - always shown if deals exist */}
      {displayDeals.length > 0 && <DealsBanner deals={displayDeals} />}

      {selectedLocation && allCategories.length > 0 && (
        <CategoryBar categories={allCategories} activeCategory={activeCategory} onSelect={handleCategorySelect} />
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
          <>
            <DealsSection deals={displayDeals} />
            {categories.map((cat) => (
              <MenuSection
                key={cat}
                id={`section-${cat}`}
                title={cat}
                items={menuItems.filter((item) => item.Menu.name === cat)}
              />
            ))}
          </>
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
