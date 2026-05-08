import { Plus, Eye, Edit2, Trash2, Tag, Box } from "lucide-react";
import type { AdditionalService } from "../../../types";

interface ServicesSectionProps {
  services: AdditionalService[];
  onCreate: () => void;
  onView: (item: AdditionalService) => void;
  onEdit: (item: AdditionalService) => void;
  onDelete: (id: string) => Promise<void> | void;
}

export function ServicesSection({
  services,
  onCreate,
  onView,
  onEdit,
  onDelete,
}: ServicesSectionProps) {
  return (
    <div className="space-y-6 p-1">
      {/* Header de la Sección */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Servicios Adicionales</h2>
          <p className="text-sm text-slate-500">Gestiona los extras y complementos de tus experiencias.</p>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <Plus size={18} />
          Nuevo Servicio
        </button>
      </div>

      {/* Grid de Servicios */}
      {services.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-200 hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <Box size={20} />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    <Tag size={12} />
                    ${item.price}
                  </span>
                </div>

                <h3 className="mt-4 font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>

              {/* Acciones */}
              <div className="mt-6 flex items-center justify-end gap-2 border-t border-slate-50 pt-4">
                <button
                  onClick={() => onView(item)}
                  className="p-2 text-slate-400 transition-colors hover:text-indigo-600"
                  title="Ver detalles"
                >
                  <Eye size={18} />
                </button>
                <button
                  onClick={() => onEdit(item)}
                  className="p-2 text-slate-400 transition-colors hover:text-amber-600"
                  title="Editar"
                >
                  <Edit2 size={18} />
                </button>
                <div className="mx-1 h-4 w-px bg-slate-200" />
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-2 text-slate-400 transition-colors hover:text-red-600"
                  title="Eliminar"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 py-20 text-center">
          <div className="mb-4 rounded-full bg-slate-50 p-4 text-slate-400">
            <Box size={40} />
          </div>
          <h3 className="text-lg font-medium text-slate-900">No hay servicios</h3>
          <p className="mt-1 text-slate-500">Comienza creando tu primer servicio adicional para tus tours.</p>
        </div>
      )}
    </div>
  );
}