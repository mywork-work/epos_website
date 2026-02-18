import { X, Clock } from "lucide-react";
import { useOrderHistory } from "@/hooks/useOrderHistory";
import { restaurantSettings } from "@/data/restaurant";

interface OrderHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderHistory = ({ isOpen, onClose }: OrderHistoryProps) => {
  const { orders } = useOrderHistory();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-foreground" />
            <h2 className="text-lg font-bold text-card-foreground">Order History</h2>
          </div>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-muted">
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {orders.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <Clock className="mb-4 h-16 w-16" />
              <p className="text-lg font-semibold">No orders yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="rounded-lg border border-border p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString()}</span>
                    <span className="rounded bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground">{order.status}</span>
                  </div>
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm text-card-foreground">
                      <span>{item.quantity}x {item.name}</span>
                      <span>{restaurantSettings.currency} {item.price.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="mt-2 border-t border-border pt-2 text-right font-bold text-card-foreground">
                    Total: {restaurantSettings.currency} {order.total.toFixed(2)}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{order.address}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OrderHistory;
