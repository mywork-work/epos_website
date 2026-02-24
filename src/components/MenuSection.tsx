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

// Rotate banner colors per section
const bannerThemes = [
  { bg: "from-primary via-primary/90 to-primary/70", accent: "text-secondary", text: "text-primary-foreground" },
  { bg: "from-accent via-accent/90 to-accent/70", accent: "text-secondary", text: "text-accent-foreground" },
  { bg: "from-secondary via-secondary/90 to-secondary/70", accent: "text-primary", text: "text-secondary-foreground" },
];

const MenuSection = ({ title, items, id }: MenuSectionProps) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});

  if (items.length === 0) return null;

  // Pick a theme based on title hash
  const themeIndex = title.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % bannerThemes.length;
  const theme = bannerThemes[themeIndex];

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
          itemid: String(item.id),
          sectionId: item.menuId,
          variationId: variation.id,
          sectionName: item.Menu.name,
          variation: selectedSize,
          isdeal: false,
          flavor: [],
        });
      }
    } else {
      const firstVariation = item.MenuItemVariations[0];
      addToCart({
        id: item.id,
        name: item.name,
        price: getPrice(item),
        image: getImageUrl(item.image),
        category: item.Menu.name,
        itemid: String(item.id),
        sectionId: item.menuId,
        variationId: firstVariation?.id || 0,
        sectionName: item.Menu.name,
        variation: firstVariation?.size || "",
        isdeal: false,
        flavor: [],
      });
    }
  };

  // Get first item with an image for the banner
  const bannerItem = items.find((i) => getImageUrl(i.image));
  const bannerImg = bannerItem ? getImageUrl(bannerItem.image) : "";

  return (
    <section id={id} className="py-6">
      {/* Section Title */}
      <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">{title}</h2>

      {/* Category Banner */}
      <div className="relative mb-6 overflow-hidden rounded-2xl">
        <div className={`relative flex items-center justify-between bg-gradient-to-r ${theme.bg} px-6 py-6 sm:px-10 sm:py-8`}>
          {/* Decorative shapes */}
          <div className="absolute -left-6 top-0 h-28 w-28 rounded-full bg-secondary/20" />
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-secondary/30" />

          <div className="relative z-10">
            <p className={`text-xs font-bold uppercase tracking-widest ${theme.accent} sm:text-sm`}>Our Best</p>
            <h3 className={`font-display text-3xl ${theme.text} sm:text-5xl`}>
              {title}
            </h3>
            <p className={`mt-1 text-xs font-semibold uppercase tracking-wider ${theme.text} opacity-80 sm:text-sm`}>
              Handcrafted with love
            </p>
          </div>

          {/* Category image */}
          {bannerImg && (
            <div className="relative z-10 hidden sm:block">
              <img
                src={bannerImg}
                alt={title}
                className="h-28 w-28 rounded-xl object-cover shadow-xl ring-2 ring-secondary/40 lg:h-36 lg:w-36"
              />
            </div>
          )}
        </div>

        {/* Checkered strip */}
        <div className="h-2" style={{
          background: "repeating-conic-gradient(hsl(145 63% 32%) 0% 25%, hsl(45 100% 51%) 0% 50%) 0 0 / 16px 16px"
        }} />
      </div>

      {/* Menu Item Cards */}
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
              <div className="relative h-40 w-32 shrink-0 overflow-hidden sm:w-36">
                {imgUrl ? (
                  <img src={imgUrl} alt={item.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted text-3xl">🍽️</div>
                )}
                {sizes.length > 0 && (
                  <div className="absolute left-0 top-2 discount-badge rounded-r-full px-2 py-0.5 text-[10px] font-bold">
                    {sizes.length} sizes
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col justify-between p-3">
                <div>
                  <h3 className="text-sm font-bold text-card-foreground">{item.name}</h3>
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
                  {/* Price */}
                  {sizes.length === 0 && (
                    <div className="mb-2">
                      <span className="price-tag rounded px-2 py-0.5 text-xs font-bold">
                        {restaurantSettings.currency} {price.toFixed(0)}
                      </span>
                    </div>
                  )}

                  {/* Actions */}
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
