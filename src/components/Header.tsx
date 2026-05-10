import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { SiteConfig } from "../types";

const links = [
  { to: "/", label: "Tours" },
  { to: "/agencia", label: "Travel Agency" },
  { to: "/experiencias", label: "Experiences" },
  { to: "/about", label: "About" },
  { to: "/checkout", label: "Checkout" },
];

export function Header({ config }: { config: SiteConfig | null }) {
  const { count } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          {config?.logo_url ? (
            <img
              src={config.logo_url}
              alt="Logo"
              className="h-9 w-9 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-600 text-sm font-bold text-white">
              3S
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-slate-900">
              Roatan 3S Tours Real State & Travel Agency
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm transition ${
                  isActive
                    ? "bg-cyan-700 text-white"
                    : "text-slate-700 hover:bg-cyan-100"
                }`
              }
            >
              {link.label}
              {link.to === "/checkout" && count > 0 ? (
                <span className="ml-2 rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">
                  {count}
                </span>
              ) : null}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="relative inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
          aria-label="Abrir menú"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={22} />
          {count > 0 ? (
            <span className="absolute -right-1 -top-1 rounded-full bg-orange-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              {count}
            </span>
          ) : null}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:hidden"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-slate-900/50"
              aria-label="Cerrar menú"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20, rotate: -1 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12, rotate: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              className="relative w-full max-w-sm rounded-3xl border border-cyan-100 bg-white p-4 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Menú</p>
                <button
                  type="button"
                  className="rounded-lg border border-slate-200 p-2 text-slate-700"
                  aria-label="Cerrar"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="space-y-2">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-cyan-700 text-white"
                          : "text-slate-700 hover:bg-cyan-100"
                      }`
                    }
                  >
                    <span>{link.label}</span>
                    {link.to === "/checkout" && count > 0 ? (
                      <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">
                        {count}
                      </span>
                    ) : null}
                  </NavLink>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
