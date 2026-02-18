import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getImageUrl } from "@/services/api";

export interface WebSettings {
  headerLogo: string;
  headerName: string;
  footerName: string;
  footerContactNumber: string;
  footerEmail: string;
  footerLocations: { city: string; address: string }[];
  openingHours: Record<string, string>;
  deliveryTime: string;
}

const defaultSettings: WebSettings = {
  headerLogo: "",
  headerName: "My Website",
  footerName: "My Company",
  footerContactNumber: "",
  footerEmail: "",
  footerLocations: [],
  openingHours: {},
  deliveryTime: "30-45 mins",
};

const WebSettingsContext = createContext<{ settings: WebSettings; loading: boolean }>({
  settings: defaultSettings,
  loading: true,
});

export const useWebSettings = () => useContext(WebSettingsContext);

export const WebSettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<WebSettings>(defaultSettings);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/webSetting")
      .then((res) => res.json())
      .then((json) => {
        if (json.success && json.data) {
          const d = json.data;
          let locations: { city: string; address: string }[] = [];
          try {
            locations = typeof d.footerLocations === "string" ? JSON.parse(d.footerLocations) : d.footerLocations || [];
          } catch {}
          let hours: Record<string, string> = {};
          try {
            hours = typeof d.openingHours === "string" ? JSON.parse(d.openingHours) : d.openingHours || {};
          } catch {}
          setSettings({
            headerLogo: d.headerLogo ? getImageUrl(d.headerLogo) : "",
            headerName: d.headerName || defaultSettings.headerName,
            footerName: d.footerName || defaultSettings.footerName,
            footerContactNumber: d.footerContactNumber || "",
            footerEmail: d.footerEmail || "",
            footerLocations: locations,
            openingHours: hours,
            deliveryTime: d.deliveryTime || defaultSettings.deliveryTime,
          });
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <WebSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </WebSettingsContext.Provider>
  );
};
