// Runtime config – loaded once from /config.json so the same build
// can be reused across restaurants by simply editing the JSON file.

export interface AppConfig {
  API_BASE: string;          // e.g. "http://72.60.28.176:3004"
  WEB_SETTINGS_BASE: string; // e.g. "http://72.60.28.176:5000"
}

const DEFAULT_CONFIG: AppConfig = {
  API_BASE: "",
  WEB_SETTINGS_BASE: "",
};

let _config: AppConfig = { ...DEFAULT_CONFIG };
let _loaded = false;

export const loadConfig = async (): Promise<AppConfig> => {
  if (_loaded) return _config;

  try {
    // In dev mode, Vite proxy handles /api/* and /uploads/* so keep bases empty
    if (import.meta.env.DEV) {
      _config = { API_BASE: "", WEB_SETTINGS_BASE: "" };
      _loaded = true;
      return _config;
    }

    const res = await fetch("/config.json");
    if (!res.ok) throw new Error(`config.json status ${res.status}`);
    const json = await res.json();
    _config = {
      API_BASE: (json.API_BASE || "").replace(/\/+$/, ""),
      WEB_SETTINGS_BASE: (json.WEB_SETTINGS_BASE || "").replace(/\/+$/, ""),
    };
    console.log("[Config] Loaded runtime config:", _config);
  } catch (err) {
    console.warn("[Config] Could not load config.json, using defaults:", err);
  }

  _loaded = true;
  return _config;
};

export const getConfig = (): AppConfig => _config;
