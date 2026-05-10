import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { CartFloatButton } from "../components/CartFloatButton";
import { Header } from "../components/Header";
import { SocialFloatButtons } from "../components/SocialFloatButtons";
import { getConfig } from "../lib/cms";
import type { SiteConfig } from "../types";

export function MainLayout() {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const location = useLocation();
  const isFullWidth =
    location.pathname === "/" || location.pathname === "/agencia";

  useEffect(() => {
    getConfig().then(setConfig);
  }, []);

  useEffect(() => {
    const head = document.head;
    if (!head) return;

    let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');

    if (!config?.logo_url?.trim()) {
      if (favicon) {
        favicon.remove();
      }
      return;
    }

    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      head.appendChild(favicon);
    }

    favicon.href = config.logo_url;
  }, [config?.logo_url]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-sky-50 to-orange-50 text-slate-900">
      <Header config={config} />
      <main
        className={
          isFullWidth ? "w-full" : "mx-auto max-w-6xl px-4 py-6 sm:px-6"
        }
      >
        <Outlet />
      </main>
      <CartFloatButton />
      <SocialFloatButtons />
    </div>
  );
}
