import { X, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { restaurantSettings } from "@/data/restaurant";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

const CartDrawer = ({ isOpen, onClose, onCheckout }: CartDrawerProps) => {
  const { items, updateQuantity, totalPrice } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-foreground" />
            <h2 className="text-lg font-bold text-card-foreground">Your Cart</h2>
          </div>
          <button onClick={onClose} className="rounded-full p-1 transition hover:bg-muted">
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <ShoppingCart className="mb-4 h-16 w-16" />
              <p className="text-lg font-semibold">Your cart is empty</p>
              <p className="text-sm">Add items to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((ci) => (
                <div key={String(ci.item.id)} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  {ci.item.image ? (
                    <img src={ci.item.image} alt={ci.item.name} className="h-16 w-16 rounded-lg object-cover" />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted text-2xl">🍽️</div>
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-card-foreground">{ci.item.name}</p>
                    <p className="text-sm font-bold text-accent">
                      {restaurantSettings.currency} {(ci.item.price * ci.quantity).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded bg-secondary text-secondary-foreground"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-card-foreground">{ci.quantity}</span>
                    <button
                      onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded bg-secondary text-secondary-foreground"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold text-card-foreground">Total</span>
              <span className="text-xl font-bold text-accent">
                {restaurantSettings.currency} {totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => { onClose(); onCheckout(); }}
              className="add-to-cart-btn w-full rounded-lg py-3 text-center text-sm transition hover:brightness-95"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
