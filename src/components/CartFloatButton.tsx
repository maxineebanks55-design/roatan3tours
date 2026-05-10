import { Link, useLocation } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export function CartFloatButton() {
  const { count } = useCart();
  const location = useLocation();

  if (count <= 0 || location.pathname === "/checkout") {
    return null;
  }

  return (
    <Link
      to="/checkout"
      className="fixed bottom-4 left-4 z-50 inline-flex items-center gap-2 rounded-full bg-cyan-700 px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:bg-cyan-800"
      aria-label="Ir al checkout"
    >
      <ShoppingCart size={18} />
      <span>Carrito</span>
      <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">
        {count}
      </span>
    </Link>
  );
}
