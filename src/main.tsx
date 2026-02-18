import { createRoot } from "react-dom/client";
import { loadConfig } from "./config";
import App from "./App.tsx";
import "./index.css";

// Load runtime config (public/config.json) before rendering
loadConfig().then(() => {
  createRoot(document.getElementById("root")!).render(<App />);
});
