import { MapPin, Search } from "lucide-react";
import { useState } from "react";
import { locations } from "@/data/restaurant";
import { useLocation } from "@/context/LocationContext";

const LocationPopup = () => {
  const { showLocationPopup, setShowLocationPopup, setSelectedLocation } = useLocation();
  const [search, setSearch] = useState("");

  if (!showLocationPopup) return null;

  const filtered = locations.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.area.toLowerCase().includes(search.toLowerCase()) ||
      l.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (loc: typeof locations[0]) => {
    setSelectedLocation(loc);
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
            <h2 className="text-xl font-bold text-card-foreground">Select Your Location</h2>
            <p className="text-sm text-muted-foreground">Choose a nearby restaurant for delivery</p>
          </div>
        </div>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search area or branch..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-background py-3 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="max-h-64 space-y-2 overflow-y-auto">
          {filtered.map((loc) => (
            <button
              key={loc.id}
              onClick={() => handleSelect(loc)}
              className="flex w-full items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:bg-secondary/30"
            >
              <MapPin className="h-5 w-5 shrink-0 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-card-foreground">{loc.name}</p>
                <p className="text-xs text-muted-foreground">
                  {loc.area}, {loc.city} • ETA {loc.eta}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LocationPopup;
