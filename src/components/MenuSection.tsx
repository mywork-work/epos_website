import { Heart } from "lucide-react";
import { MenuItem, restaurantSettings } from "@/data/restaurant";
import { useCart } from "@/context/CartContext";

interface MenuSectionProps {
  title: string;
  items: MenuItem[];
  id: string;
}

const MenuSection = ({ title, items, id }: MenuSectionProps) => {
  const { addToCart } = useCart();

  if (items.length === 0) return null;

  return (
    <section id={id} className="py-8">
      <h2 className="mb-6 text-2xl font-bold text-foreground sm:text-3xl">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
          >
            {/* Image */}
            <div className="relative h-40 w-40 shrink-0 overflow-hidden sm:h-44 sm:w-44">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              {item.discount && (
                <span className="discount-badge absolute left-2 top-2 rounded px-2 py-0.5 text-xs font-bold">
                  {item.discount}% OFF
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col justify-between p-3">
              <div>
                <h3 className="font-bold text-card-foreground">{item.name}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{item.description}</p>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="price-tag rounded px-2 py-0.5 text-sm font-bold">
                    {restaurantSettings.currency} {item.price.toFixed(2)}
                  </span>
                  {item.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {item.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => addToCart(item)}
                    className="add-to-cart-btn rounded px-3 py-1.5 text-xs transition hover:brightness-95"
                  >
                    Add To Cart
                  </button>
                  <button className="text-muted-foreground transition-colors hover:text-primary">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
