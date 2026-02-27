import { useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "@/context/LocationContext";
import { placeOrder } from "@/services/api";
import { useOrderHistory } from "@/hooks/useOrderHistory";
import { restaurantSettings } from "@/data/restaurant";
import { toast } from "sonner";

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutDrawer = ({ isOpen, onClose }: CheckoutDrawerProps) => {
  const { items, totalPrice, clearCart } = useCart();
  const { token, setShowAuthPopup } = useAuth();
  const { selectedLocation } = useLocation();
  const { addOrder } = useOrderHistory();
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);

  // All hooks above — conditional render below
  if (!isOpen) return null;

  const tax = Math.round(totalPrice * 0.05);
  const delivery = 50;
  const total = totalPrice + tax + delivery;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setShowAuthPopup(true);
      return;
    }
    setLoading(true);
    try {
      await placeOrder(token, {
        customerName: name,
        address,
        phone,
        instructions,
        items: items.map((ci) => ({
          itemid: ci.item.itemid || String(ci.item.id),
          sectionId: ci.item.sectionId || 0,
          variationId: ci.item.variationId || 0,
          title: ci.item.name,
          sectionName: ci.item.sectionName || ci.item.category || "",
          variation: ci.item.variation || ci.item.selectedSize || "",
          price: ci.item.price.toFixed(2),
          quantity: ci.quantity,
          flavor: ci.item.flavor || [],
          isdeal: ci.item.isdeal || false,
          subTotal: (ci.item.price * ci.quantity).toFixed(2),
          deliveryCharge: delivery.toFixed(2),
        })),
        outletId: selectedLocation ? selectedLocation.id : 1,
        deliveryCharge: delivery,
        tax,
        subTotal: totalPrice,
        total,
      });

      addOrder({
        id: Date.now().toString(),
        date: new Date().toISOString(),
        items: items.map((ci) => ({
          name: ci.item.name,
          quantity: ci.quantity,
          price: ci.item.price * ci.quantity,
          size: ci.item.selectedSize,
        })),
        total,
        subtotal: totalPrice,
        tax,
        delivery,
        address,
        phone,
        customerName: name,
        instructions,
        status: "Placed",
        outletName: selectedLocation?.name || "",
      });

      clearCart();
      toast.success("Order placed successfully!");
      onClose();
    } catch {
      toast.error("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <h2 className="text-lg font-bold text-card-foreground">Checkout</h2>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-muted">
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto p-4">
          <div className="space-y-3">
            <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-lg border border-border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            <input placeholder="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full rounded-lg border border-border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            <input placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full rounded-lg border border-border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            <textarea placeholder="Special Instructions (optional)" value={instructions} onChange={(e) => setInstructions(e.target.value)} className="w-full rounded-lg border border-border bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary" rows={2} />
          </div>

          <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm text-card-foreground">
            <div className="flex justify-between"><span>Subtotal</span><span>{restaurantSettings.currency} {totalPrice.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax (5%)</span><span>{restaurantSettings.currency} {tax.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{restaurantSettings.currency} {delivery.toFixed(2)}</span></div>
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span className="text-accent">{restaurantSettings.currency} {total.toFixed(2)}</span></div>
          </div>

          <button type="submit" disabled={loading} className="add-to-cart-btn mt-6 w-full rounded-lg py-3 text-sm transition hover:brightness-95 disabled:opacity-50">
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      </div>
    </>
  );
};

export default CheckoutDrawer;
