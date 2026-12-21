// Entry point for the Vite build. The dashboards themselves live in the repo root.
// Pick one with the URL hash:  #/          -> shield-os.jsx (default)
//                              #/extended  -> "shield-os (1).jsx" (adds the Privacy Score tab)
//                              #/dashboard -> privacy-dashboard.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import ShieldOS from "../shield-os.jsx";
import ShieldOSExtended from "../shield-os (1).jsx";
import PrivacyDashboard from "../privacy-dashboard.jsx";

const VIEWS = { "": ShieldOS, extended: ShieldOSExtended, dashboard: PrivacyDashboard };

function App() {
  const read = () => window.location.hash.replace(/^#\/?/, "");
  const [view, setView] = React.useState(read);
  React.useEffect(() => {
    const onHash = () => setView(read());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const View = VIEWS[view] || ShieldOS;
  return <View />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
