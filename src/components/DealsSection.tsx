import { Flame, ShoppingCart } from "lucide-react";
import { ApiDeal, getImageUrl } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { restaurantSettings } from "@/data/restaurant";

interface DealsSectionProps {
  deals: ApiDeal[];
}

const DealsSection = ({ deals }: DealsSectionProps) => {
  const { addToCart } = useCart();

  if (deals.length === 0) return null;

  const handleAddDeal = (deal: ApiDeal) => {
    addToCart({
      id: `deal-${deal.id}`,
      name: deal.name,
      price: parseFloat(deal.price),
      image: getImageUrl(deal.image),
      category: "Deals",
    });
  };

  // Collect all included item names for display
  const getDealItemNames = (deal: ApiDeal) => {
    const names: string[] = [];
    if (!deal.items || !Array.isArray(deal.items)) return names;
    deal.items.forEach((menu) => {
      if (!menu.menuItems || !Array.isArray(menu.menuItems)) return;
      menu.menuItems.forEach((mi) => {
        const itemName = mi.menuItem?.name || "Item";
        const label = mi.size ? `${itemName} (${mi.size})` : itemName;
        if (!names.includes(label)) names.push(label);
      });
    });
    return names;
  };

  const getTotalValue = (deal: ApiDeal) => {
    if (!deal.items || !Array.isArray(deal.items)) return 0;
    return deal.items.reduce(
      (sum, menu) => {
        if (!menu.menuItems || !Array.isArray(menu.menuItems)) return sum;
        return sum + menu.menuItems.reduce((s, mi) => s + (mi.price ? parseFloat(mi.price) : 0), 0);
      },
      0
    );
  };

  return (
    <section id="section-deals" className="py-8">
      {/* Section header */}
      <div className="mb-6 flex items-center gap-2">
        <Flame className="h-7 w-7 text-primary" />
        <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Hot Deals</h2>
      </div>

      {/* Deals grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {deals.filter((d) => d.status).map((deal) => {
          const imgUrl = getImageUrl(deal.image);
          const itemNames = getDealItemNames(deal);
          const totalValue = getTotalValue(deal);
          const savings = totalValue - parseFloat(deal.price);

          return (
            <div
              key={deal.id}
              className="group relative overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-md transition-all hover:shadow-xl hover:border-primary/40"
            >
              {/* Badge */}
              {savings > 0 && (
                <div className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-lg">
                  Save {restaurantSettings.currency}{savings.toFixed(0)}
                </div>
              )}

              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden">
                {imgUrl ? (
                  <img
                    src={imgUrl}
                    alt={deal.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-5xl">🎉</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <h3 className="text-lg font-bold text-white drop-shadow-lg">{deal.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="mb-2 text-xs text-muted-foreground">{deal.description}</p>

                {/* Included items */}
                <div className="mb-3 flex flex-wrap gap-1">
                  {itemNames.slice(0, 4).map((name, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                    >
                      {name}
                    </span>
                  ))}
                  {itemNames.length > 4 && (
                    <span className="rounded-full border border-border bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                      +{itemNames.length - 4} more
                    </span>
                  )}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-primary">
                      {restaurantSettings.currency}{parseFloat(deal.price).toFixed(0)}
                    </span>
                    {savings > 0 && (
                      <span className="text-xs text-muted-foreground line-through">
                        {restaurantSettings.currency}{totalValue.toFixed(0)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleAddDeal(deal)}
                    className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow transition hover:brightness-90"
                  >
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Add Deal
                  </button>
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
