import React, { createContext, useContext, useState, ReactNode } from "react";

export interface SelectedOutlet {
  id: number;
  name: string;
  openTime: string;
  closeTime: string;
}

interface LocationContextType {
  selectedLocation: SelectedOutlet | null;
  setSelectedLocation: (loc: SelectedOutlet) => void;
  showLocationPopup: boolean;
  setShowLocationPopup: (show: boolean) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedLocation, setSelectedLocation] = useState<SelectedOutlet | null>(null);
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
