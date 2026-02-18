import { ShoppingCart, MapPin, User, Clock, LogOut, Flame } from "lucide-react";
import { useWebSettings } from "@/context/WebSettingsContext";
import { useCart } from "@/context/CartContext";
import { useLocation } from "@/context/LocationContext";
import { useAuth } from "@/context/AuthContext";

interface HeaderProps {
  onCartOpen: () => void;
  onOrderHistory: () => void;
  hasDeals?: boolean;
}

const Header = ({ onCartOpen, onOrderHistory, hasDeals }: HeaderProps) => {
  const { totalItems } = useCart();
  const { selectedLocation, setShowLocationPopup } = useLocation();
  const { user, setShowAuthPopup, logout } = useAuth();
  const { settings } = useWebSettings();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {settings.headerLogo ? (
            <img
              src={settings.headerLogo}
              alt={settings.headerName}
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <span className="text-lg font-bold text-primary-foreground">🍕</span>
            </div>
          )}
          <div>
            <h1 className="text-lg font-bold leading-tight text-card-foreground font-display">
              {settings.headerName}
            </h1>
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
                ? `${selectedLocation.name} • ${selectedLocation.openTime}-${selectedLocation.closeTime}`
                : "Select branch"}
            </p>
          </div>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {hasDeals && (
            <button
              onClick={() => {
                const el = document.getElementById("section-deals");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition-colors hover:bg-primary/20"
              title="View Deals"
            >
              <Flame className="h-4 w-4" />
              <span className="hidden sm:inline">Deals</span>
            </button>
          )}
          <button
            onClick={onOrderHistory}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-muted"
            title="Order History"
          >
            <Clock className="h-5 w-5 text-foreground" />
          </button>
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
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="text-xs text-muted-foreground">{user.email}</span>
              <button onClick={logout} className="rounded-full p-2 hover:bg-muted" title="Logout">
                <LogOut className="h-4 w-4 text-foreground" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAuthPopup(true)}
              className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold transition-colors hover:bg-muted sm:block"
            >
              Sign In / Register
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
