import { Heart } from "lucide-react";
import { ApiDeal, getImageUrl } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/hooks/useFavorites";
import { restaurantSettings } from "@/data/restaurant";

interface DealsSectionProps {
  deals: ApiDeal[];
}

const DealsSection = ({ deals }: DealsSectionProps) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  if (!deals || deals.length === 0) return null;

  const activeDeals = deals.filter((d) => d.status);
  if (activeDeals.length === 0) return null;

  const handleAddDeal = (deal: ApiDeal) => {
    addToCart({
      id: `deal-${deal.id}`,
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
    <section id="section-deals" className="py-6">
      {/* Section Title */}
      <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">Hot Deals</h2>

      {/* Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl">
        <div className="relative flex items-center justify-between bg-gradient-to-r from-accent via-accent/90 to-accent/70 px-6 py-6 sm:px-10 sm:py-8">
          {/* Decorative shapes */}
          <div className="absolute -left-6 top-0 h-28 w-28 rounded-full bg-secondary/30" />
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-secondary/40" />
          <div className="absolute bottom-0 right-20 h-16 w-16 rounded-full bg-primary/20" />

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary sm:text-sm">Best Value</p>
            <h3 className="font-display text-3xl text-accent-foreground sm:text-5xl">
              HOT DEALS
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground/80 sm:text-sm">
              Save big on combos & bundles
            </p>
          </div>

          {/* Deal images collage */}
          <div className="relative z-10 hidden sm:flex items-end gap-2">
            {activeDeals.slice(0, 2).map((deal) => {
              const imgUrl = getImageUrl(deal.image);
              return imgUrl ? (
                <img
                  key={deal.id}
                  src={imgUrl}
                  alt={deal.name}
                  className="h-24 w-24 rounded-xl object-cover shadow-lg ring-2 ring-secondary/50 lg:h-32 lg:w-32"
                />
              ) : null;
            })}
          </div>
        </div>

        {/* Checkered pattern strip */}
        <div className="h-2 bg-repeating-pattern" style={{
          background: "repeating-conic-gradient(hsl(145 63% 32%) 0% 25%, hsl(45 100% 51%) 0% 50%) 0 0 / 16px 16px"
        }} />
      </div>

      {/* Deal Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeDeals.map((deal) => {
          const imgUrl = getImageUrl(deal.image);
          const desc = getDealDescription(deal);
          const totalValue = getTotalValue(deal);
          const savings = totalValue - parseFloat(deal.price);
          const dealKey = `deal-${deal.id}`;

          return (
            <div
              key={deal.id}
              className="flex overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Image */}
              <div className="relative h-40 w-32 shrink-0 overflow-hidden sm:w-36">
                {imgUrl ? (
                  <img src={imgUrl} alt={deal.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-3xl">🎉</div>
                )}
                {savings > 0 && (
                  <div className="absolute left-0 top-2 discount-badge rounded-r-full px-2 py-0.5 text-[10px] font-bold">
                    {Math.round((savings / totalValue) * 100)}% OFF
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="text-sm font-bold text-card-foreground">{deal.name}</h3>
                  <p className="mt-0.5 line-clamp-2 text-[10px] text-muted-foreground">{desc}</p>
                </div>

                <div>
                  {/* Price */}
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

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAddDeal(deal)}
                      className="add-to-cart-btn rounded px-3 py-1.5 text-xs transition hover:brightness-95"
                    >
                      Add To Cart
                    </button>
                    <button
                      onClick={() => toggleFavorite(deal.id)}
                      className={`transition-colors ${isFavorite(deal.id) ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                    >
                      <Heart className={`h-5 w-5 ${isFavorite(deal.id) ? "fill-primary" : ""}`} />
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
