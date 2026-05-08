import { NavLink } from "react-router-dom";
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

  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-white/60 backdrop-blur-xl">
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
      </div>
    </header>
  );
}
