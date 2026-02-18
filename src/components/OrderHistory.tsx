import { useState } from "react";
import { X, Clock, ChevronDown, ChevronUp, MapPin, Phone, User, FileText } from "lucide-react";
import { useOrderHistory, OrderRecord } from "@/hooks/useOrderHistory";
import { restaurantSettings } from "@/data/restaurant";

interface OrderHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

const OrderDetail = ({ order }: { order: OrderRecord }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-background">
      {/* Header - always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between p-4 text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">
              {new Date(order.date).toLocaleDateString("en-US", {
                day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
              })}
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-bold uppercase text-primary">
              {order.status}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-card-foreground">
              {order.items.length} item{order.items.length > 1 ? "s" : ""}
            </span>
            <span className="text-sm font-bold text-primary">
              {restaurantSettings.currency} {order.total.toFixed(0)}
            </span>
          </div>
          {order.outletName && (
            <p className="mt-0.5 text-[10px] text-muted-foreground">{order.outletName}</p>
          )}
        </div>
        <div className="ml-2 shrink-0">
          {expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
        </div>
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-3 space-y-3">
          {/* Customer info */}
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            {order.customerName && (
              <div className="flex items-center gap-1.5">
                <User className="h-3 w-3" />
                <span>{order.customerName}</span>
              </div>
            )}
            {order.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="h-3 w-3" />
                <span>{order.phone}</span>
              </div>
            )}
            {order.address && (
              <div className="col-span-2 flex items-start gap-1.5">
                <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                <span>{order.address}</span>
              </div>
            )}
            {order.instructions && (
              <div className="col-span-2 flex items-start gap-1.5">
                <FileText className="mt-0.5 h-3 w-3 shrink-0" />
                <span className="italic">{order.instructions}</span>
              </div>
            )}
          </div>

          {/* Items list */}
          <div className="space-y-1.5">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-primary/10 text-[10px] font-bold text-primary">
                    {item.quantity}x
                  </span>
                  <span className="text-card-foreground">{item.name}</span>
                  {item.size && (
                    <span className="rounded border border-border px-1.5 py-0 text-[9px] uppercase text-muted-foreground">
                      {item.size}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-card-foreground">
                  {restaurantSettings.currency} {item.price.toFixed(0)}
                </span>
              </div>
            ))}
          </div>

          {/* Price breakdown */}
          <div className="space-y-1 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{restaurantSettings.currency} {(order.subtotal ?? order.total).toFixed(0)}</span>
            </div>
            {order.tax != null && (
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{restaurantSettings.currency} {order.tax.toFixed(0)}</span>
              </div>
            )}
            {order.delivery != null && (
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{restaurantSettings.currency} {order.delivery.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold text-card-foreground pt-1 border-t border-border">
              <span>Total</span>
              <span className="text-primary">{restaurantSettings.currency} {order.total.toFixed(0)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const OrderHistory = ({ isOpen, onClose }: OrderHistoryProps) => {
  const { orders } = useOrderHistory();

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/30 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-card shadow-2xl animate-slide-in">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-bold text-card-foreground">Order History</h2>
            {orders.length > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                {orders.length}
              </span>
            )}
          </div>
          <button onClick={onClose} className="rounded-full p-1 hover:bg-muted">
            <X className="h-5 w-5 text-foreground" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {orders.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-muted-foreground">
              <Clock className="mb-4 h-16 w-16 opacity-30" />
              <p className="text-lg font-semibold">No orders yet</p>
              <p className="mt-1 text-sm">Your order history will appear here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => (
                <OrderDetail key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default OrderHistory;
