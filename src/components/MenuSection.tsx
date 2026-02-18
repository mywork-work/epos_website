import { Heart } from "lucide-react";
import { ApiMenuItem, getImageUrl } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/hooks/useFavorites";
import { restaurantSettings } from "@/data/restaurant";
import { useState } from "react";

interface MenuSectionProps {
  title: string;
  items: ApiMenuItem[];
  id: string;
}

const getPrice = (item: ApiMenuItem) => {
  if (item.basePrice) return parseFloat(item.basePrice);
  const priced = item.MenuItemVariations.filter((v) => v.price);
  if (priced.length > 0) return parseFloat(priced[0].price!);
  return 0;
};

const getSizes = (item: ApiMenuItem) => {
  return item.MenuItemVariations.filter((v) => v.size && v.price);
};

const MenuSection = ({ title, items, id }: MenuSectionProps) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  if (items.length === 0) return null;

  const handleAddToCart = (item: ApiMenuItem) => {
    const sizes = getSizes(item);
    const selectedSize = selectedSizes[item.id];

    if (sizes.length > 0 && selectedSize) {
      const variation = sizes.find((v) => v.size === selectedSize);
      if (variation) {
        addToCart({
          id: `${item.id}-${selectedSize}`,
          name: `${item.name} (${selectedSize})`,
          price: parseFloat(variation.price!),
          image: getImageUrl(item.image),
          category: item.Menu.name,
          selectedSize,
        });
      }
    } else {
      addToCart({
        id: item.id,
        name: item.name,
        price: getPrice(item),
        image: getImageUrl(item.image),
        category: item.Menu.name,
      });
    }
  };

  return (
    <section id={id} className="py-8">
      <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const sizes = getSizes(item);
          const price = getPrice(item);
          const imgUrl = getImageUrl(item.image);

          return (
            <div
              key={item.id}
              className="flex overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Image */}
              <div className="relative h-40 w-40 shrink-0 overflow-hidden sm:h-44 sm:w-44">
                {imgUrl ? (
                  <img src={imgUrl} alt={item.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-3xl">🍽️</div>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="font-bold text-card-foreground">{item.name}</h3>
                  <p className="mt-0.5 text-[10px] uppercase text-muted-foreground">{item.Menu.name}</p>
                </div>

                {/* Size selector */}
                {sizes.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {sizes.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedSizes((prev) => ({ ...prev, [item.id]: v.size! }))}
                        className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase transition-colors ${
                          selectedSizes[item.id] === v.size
                            ? "bg-primary text-primary-foreground"
                            : "border border-border text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {v.size} - {restaurantSettings.currency}{parseFloat(v.price!).toFixed(0)}
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  {sizes.length === 0 && (
                    <div className="mb-2">
                      <span className="price-tag rounded px-2 py-0.5 text-sm font-bold">
                        {restaurantSettings.currency} {price.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={sizes.length > 0 && !selectedSizes[item.id]}
                      className="add-to-cart-btn rounded px-3 py-1.5 text-xs transition hover:brightness-95 disabled:opacity-40"
                    >
                      Add To Cart
                    </button>
                    <button
                      onClick={() => toggleFavorite(item.id)}
                      className={`transition-colors ${isFavorite(item.id) ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
                    >
                      <Heart className={`h-5 w-5 ${isFavorite(item.id) ? "fill-primary" : ""}`} />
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

export default MenuSection;
