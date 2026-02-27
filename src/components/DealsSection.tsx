import { Heart } from "lucide-react";
import { ApiDeal, getImageUrl } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/hooks/useFavorites";
import { restaurantSettings } from "@/data/restaurant";
import { useState, useRef, useEffect } from "react";

interface DealsSectionProps {
  deals: ApiDeal[];
}

const DealsSection = ({ deals }: DealsSectionProps) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [addedDeals, setAddedDeals] = useState<Set<string>>(new Set());
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  if (!deals || deals.length === 0) return null;
  const activeDeals = deals.filter((d) => d.status);
  if (activeDeals.length === 0) return null;

  const handleAddDeal = (deal: ApiDeal) => {
    const key = `deal-${deal.id}`;
    setAddedDeals((prev) => new Set(prev).add(key));
    setTimeout(() => setAddedDeals((prev) => { const n = new Set(prev); n.delete(key); return n; }), 500);

    addToCart({
      id: key,
      name: deal.name,
      price: parseFloat(deal.price),
      image: getImageUrl(deal.image),
      category: "Deals",
      itemid: String(deal.id),
      sectionId: deal.items?.[0]?.menuId || 0,
      variationId: deal.items?.[0]?.menuItems?.[0]?.menuItemVariationId || 0,
      sectionName: "deals",
      variation: deal.items?.[0]?.menuItems?.[0]?.size || "",
      isdeal: true,
      flavor: [],
    });
  };

  const getDealDescription = (deal: ApiDeal) => {
    if (!deal.items || !Array.isArray(deal.items)) return deal.description;
    const parts: string[] = [];
    deal.items.forEach((menu) => {
      if (!menu.menuItems || !Array.isArray(menu.menuItems)) return;
      menu.menuItems.forEach((mi) => {
        const name = mi.menuItem?.name || "Item";
        const label = mi.size ? `${name} (${mi.size})` : name;
        if (!parts.includes(label)) parts.push(label);
      });
    });
    return parts.length > 0 ? parts.join(" + ") : deal.description;
  };

  const getTotalValue = (deal: ApiDeal) => {
    if (!deal.items || !Array.isArray(deal.items)) return 0;
    return deal.items.reduce((sum, menu) => {
      if (!menu.menuItems || !Array.isArray(menu.menuItems)) return sum;
      return sum + menu.menuItems.reduce((s, mi) => s + (mi.price ? parseFloat(mi.price) : 0), 0);
    }, 0);
  };

  return (
    <section id="section-deals" ref={sectionRef} className={`py-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">Hot Deals</h2>

      {/* Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl">
        <div className="relative flex items-center justify-between bg-gradient-to-r from-accent via-accent/90 to-accent/70 px-6 py-6 sm:px-10 sm:py-8">
          <div className="absolute -left-6 top-0 h-28 w-28 rounded-full bg-secondary/30 float-animation" />
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-secondary/40 float-animation" style={{ animationDelay: "1.5s" }} />
          <div className="absolute bottom-0 right-20 h-16 w-16 rounded-full bg-primary/20 float-animation" style={{ animationDelay: "0.8s" }} />

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary sm:text-sm">Best Value</p>
            <h3 className="font-display text-3xl text-accent-foreground sm:text-5xl shimmer-text">
              HOT DEALS
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground/80 sm:text-sm">
              Save big on combos & bundles
            </p>
          </div>

          <div className="relative z-10 hidden sm:flex items-end gap-2">
            {activeDeals.slice(0, 2).map((deal, i) => {
              const imgUrl = getImageUrl(deal.image);
              return imgUrl ? (
                <img
                  key={deal.id}
                  src={imgUrl}
                  alt={deal.name}
                  className="h-24 w-24 rounded-xl object-cover shadow-lg ring-2 ring-secondary/50 lg:h-32 lg:w-32 float-animation"
                  style={{ animationDelay: `${i * 0.5}s` }}
                />
              ) : null;
            })}
          </div>
        </div>

        <div className="h-2" style={{
          background: "repeating-conic-gradient(hsl(145 63% 32%) 0% 25%, hsl(45 100% 51%) 0% 50%) 0 0 / 16px 16px"
        }} />
      </div>

      {/* Deal Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 stagger-children">
        {activeDeals.map((deal) => {
          const imgUrl = getImageUrl(deal.image);
          const desc = getDealDescription(deal);
          const totalValue = getTotalValue(deal);
          const savings = totalValue - parseFloat(deal.price);
          const dealKey = `deal-${deal.id}`;
          const justAdded = addedDeals.has(dealKey);

          return (
            <div
              key={deal.id}
              className={`flex overflow-hidden rounded-xl border border-border bg-card shadow-sm card-hover ${isVisible ? "reveal-up" : "opacity-0"}`}
            >
              <div className="relative h-40 w-32 shrink-0 overflow-hidden sm:w-36">
                {imgUrl ? (
                  <img src={imgUrl} alt={deal.name} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-3xl">🎉</div>
                )}
                {savings > 0 && (
                  <div className="absolute left-0 top-2 discount-badge rounded-r-full px-2 py-0.5 text-[10px] font-bold">
                    {Math.round((savings / totalValue) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="text-sm font-bold text-card-foreground">{deal.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-[10px] text-muted-foreground">{desc}</p>
                </div>

                <div>
                  <div className="mb-2 flex items-baseline gap-2">
                    <span className="price-tag rounded px-2 py-0.5 text-xs font-bold">
                      {restaurantSettings.currency} {parseFloat(deal.price).toFixed(0)}
                    </span>
                    {savings > 0 && (
                      <span className="text-[10px] text-muted-foreground line-through">
                        {restaurantSettings.currency} {totalValue.toFixed(0)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAddDeal(deal)}
                      className={`add-to-cart-btn rounded px-3 py-1.5 text-xs transition-all hover:brightness-95 ${justAdded ? "add-pulse" : ""}`}
                    >
                      {justAdded ? "✓ Added!" : "Add To Cart"}
                    </button>
                    <button
                      onClick={() => toggleFavorite(deal.id)}
                      className={`transition-all duration-300 ${isFavorite(deal.id) ? "text-primary scale-110" : "text-muted-foreground hover:text-primary hover:scale-110"}`}
                    >
                      <Heart className={`h-5 w-5 transition-all duration-300 ${isFavorite(deal.id) ? "fill-primary" : ""}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default DealsSection;
