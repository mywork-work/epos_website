import { createContext, useContext, useEffect, useState, ReactNode } from "react";

const isDev = import.meta.env.DEV;
const IMAGE_BASE = isDev ? "" : "http://72.60.28.176:5000";
const WEB_SETTINGS_URL = isDev ? "/api/webSetting" : "http://72.60.28.176:5000/api/webSetting";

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
    console.log("[WebSettings] Fetching from", WEB_SETTINGS_URL);
    fetch(WEB_SETTINGS_URL)
      .then((res) => {
        console.log("[WebSettings] Response status:", res.status);
        return res.json();
      })
      .then((json) => {
        console.log("[WebSettings] Raw API response:", JSON.stringify(json));
        if (json.success && json.data) {
          const d = json.data;
          console.log("[WebSettings] Data received:", JSON.stringify(d));
          let locations: { city: string; address: string }[] = [];
          try {
            locations = typeof d.footerLocations === "string" ? JSON.parse(d.footerLocations) : d.footerLocations || [];
          } catch (e) {
            console.error("[WebSettings] Error parsing footerLocations:", e);
          }
          let hours: Record<string, string> = {};
          try {
            hours = typeof d.openingHours === "string" ? JSON.parse(d.openingHours) : d.openingHours || {};
          } catch (e) {
            console.error("[WebSettings] Error parsing openingHours:", e);
          }
          const logoUrl = d.headerLogo ? `${IMAGE_BASE}${d.headerLogo}` : "";
          const name = d.headerName || defaultSettings.headerName;
          console.log("[WebSettings] Logo URL:", logoUrl, "| Name:", name);

          document.title = name;
          if (logoUrl) {
            let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
            if (!link) {
              link = document.createElement("link");
              link.rel = "icon";
              document.head.appendChild(link);
            }
            link.href = logoUrl;
          }

          setSettings({
            headerLogo: logoUrl,
            headerName: name,
            footerName: d.footerName || defaultSettings.footerName,
            footerContactNumber: d.footerContactNumber || "",
            footerEmail: d.footerEmail || "",
            footerLocations: locations,
            openingHours: hours,
            deliveryTime: d.deliveryTime || defaultSettings.deliveryTime,
          });
          console.log("[WebSettings] Settings updated successfully");
        } else {
          console.warn("[WebSettings] API response missing success or data:", json);
        }
      })
      .catch((err) => {
        console.error("[WebSettings] Fetch failed:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <WebSettingsContext.Provider value={{ settings, loading }}>
      {children}
    </WebSettingsContext.Provider>
  );
};
