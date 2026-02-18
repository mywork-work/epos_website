import React, { createContext, useContext, useState, ReactNode } from "react";
import { Location } from "@/data/restaurant";

interface LocationContextType {
  selectedLocation: Location | null;
  setSelectedLocation: (loc: Location) => void;
  showLocationPopup: boolean;
  setShowLocationPopup: (show: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showLocationPopup, setShowLocationPopup] = useState(true);

  return (
    <LocationContext.Provider value={{ selectedLocation, setSelectedLocation, showLocationPopup, setShowLocationPopup }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
};
