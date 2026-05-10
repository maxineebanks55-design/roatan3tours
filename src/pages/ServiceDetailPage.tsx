import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { listServices } from "../lib/cms";
import { useCart } from "../context/CartContext";
import type { AdditionalService } from "../types";

export function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [services, setServices] = useState<AdditionalService[]>([]);
  const { addItem } = useCart();

  useEffect(() => {
    listServices().then(setServices);
  }, []);

  const service = useMemo(
    () => services.find((item) => item.id === id),
    [services, id],
  );

  if (!id || !service) {
    return (
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.3 }}
        className="rounded-3xl border border-slate-200 bg-white p-6"
      >
        <h1 className="text-2xl font-bold text-slate-900">
          Servicio no encontrado
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          El servicio que buscas no existe o fue eliminado.
        </p>
        <Link
          to="/checkout"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Volver a checkout
        </Link>
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 rounded-3xl border border-orange-100 bg-white p-6 shadow-sm"
    >
      <Link
        to="/checkout"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Volver a checkout
      </Link>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
          Servicio adicional
        </p>
        <h1 className="text-3xl font-bold text-slate-900">{service.name}</h1>
        <p className="max-w-2xl text-slate-600">{service.description}</p>
      </div>

      <div className="rounded-2xl bg-cyan-50 p-4">
        <p className="text-sm text-slate-600">Precio unitario</p>
        <p className="text-3xl font-black text-cyan-800">
          ${service.price.toFixed(2)}
        </p>
      </div>

      <button
        type="button"
        onClick={() =>
          addItem({
            id: service.id,
            title: service.name,
            price: service.price,
            kind: "service",
          })
        }
        className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600"
      >
        <ShoppingCart size={16} />
        Agregar al carrito
      </button>
    </motion.section>
  );
}
