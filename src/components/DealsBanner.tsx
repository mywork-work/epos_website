import { Flame, ChevronRight } from "lucide-react";
import { ApiDeal, getImageUrl } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { restaurantSettings } from "@/data/restaurant";

interface DealsBannerProps {
  deals: ApiDeal[];
}

const DealsBanner = ({ deals }: DealsBannerProps) => {
  const { addToCart } = useCart();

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
    });
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-primary via-primary/90 to-primary/80">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-secondary" />
        <div className="absolute -bottom-10 -right-10 h-60 w-60 rounded-full bg-secondary" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-4">
        {/* Header */}
        <div className="mb-3 flex items-center gap-2">
          <Flame className="h-5 w-5 text-secondary" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary-foreground">
            Today's Hot Deals
          </h3>
        </div>

        {/* Scrollable deals */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {activeDeals.map((deal) => {
            const imgUrl = getImageUrl(deal.image);
            return (
              <div
                key={deal.id}
                className="flex min-w-[280px] shrink-0 items-center gap-3 rounded-xl bg-card/95 p-3 shadow-lg backdrop-blur-sm transition-transform hover:scale-[1.02]"
              >
                {/* Deal image */}
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                  {imgUrl ? (
                    <img src={imgUrl} alt={deal.name} className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted text-2xl">🎉</div>
                  )}
                </div>

                {/* Deal info */}
                <div className="flex-1 min-w-0">
                  <h4 className="truncate text-sm font-bold text-card-foreground">{deal.name}</h4>
                  <p className="truncate text-[10px] text-muted-foreground">{deal.description}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-sm font-bold text-primary">
                      {restaurantSettings.currency}{parseFloat(deal.price).toFixed(0)}
                    </span>
                  </div>
                </div>

                {/* Add button */}
                <button
                  onClick={() => handleAddDeal(deal)}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow transition hover:brightness-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DealsBanner;
