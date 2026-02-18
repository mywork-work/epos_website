import { ShoppingCart, MapPin, User } from "lucide-react";
import { restaurantSettings } from "@/data/restaurant";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";

interface HeaderProps {
  onCartOpen: () => void;
}

const Header = ({ onCartOpen }: HeaderProps) => {
  const { totalItems } = useCart();
  const { selectedLocation, setShowLocationPopup } = useLocation();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <span className="text-lg font-bold text-primary-foreground">🍕</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-card-foreground font-display">
              {restaurantSettings.name}
            </h1>
            <p className="text-[10px] text-muted-foreground">{restaurantSettings.tagline}</p>
          </div>
        </div>

        {/* Deliver to */}
        <button
          onClick={() => setShowLocationPopup(true)}
          className="hidden items-center gap-2 md:flex"
        >
          <MapPin className="h-5 w-5 text-foreground" />
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">Deliver to ▾</p>
            <p className="text-xs text-muted-foreground">
              {selectedLocation
                ? `${selectedLocation.area}, ${selectedLocation.city} • ETA ${selectedLocation.eta}`
                : "Select location"}
            </p>
          </div>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onCartOpen}
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <ShoppingCart className="h-5 w-5 text-foreground" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                {totalItems}
              </span>
            )}
          </button>
          <button className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted sm:block">
            Sign In / Register
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
