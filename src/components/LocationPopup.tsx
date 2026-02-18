import { MapPin, Search, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "@/context/LocationContext";
import { fetchOutlets, ApiOutlet } from "@/services/api";

const LocationPopup = () => {
  const { showLocationPopup, setShowLocationPopup, setSelectedLocation } = useLocation();
  const [search, setSearch] = useState("");
  const [outlets, setOutlets] = useState<ApiOutlet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (showLocationPopup) {
      fetchOutlets()
        .then(setOutlets)
        .catch(() => setOutlets([]))
        .finally(() => setLoading(false));
    }
  }, [showLocationPopup]);

  if (!showLocationPopup) return null;

  const filtered = outlets.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (outlet: ApiOutlet) => {
    setSelectedLocation({
      id: outlet.id,
      name: outlet.name,
      openTime: outlet.openTime,
      closeTime: outlet.closeTime,
    });
    setShowLocationPopup(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 backdrop-blur-sm">
      <div className="mx-4 w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <MapPin className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-card-foreground">Select Your Branch</h2>
            <p className="text-sm text-muted-foreground">Choose a nearby restaurant for delivery</p>
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search branch..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="max-h-64 space-y-2 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-4 text-center text-sm text-muted-foreground">No branches found</p>
          ) : (
            filtered.map((outlet) => (
              <button
                key={outlet.id}
                onClick={() => handleSelect(outlet)}
                className="flex w-full items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-secondary/30"
              >
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <div className="text-left">
                  <p className="font-semibold text-card-foreground">{outlet.name}</p>
                  <p className="text-xs text-muted-foreground">
                    Open: {outlet.openTime} - {outlet.closeTime}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
