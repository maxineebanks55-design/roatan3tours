import { 
  Plus, Eye, Edit2, Trash2, MapPin, 
  Clock, Compass, Image as ImageIcon 
} from "lucide-react";
import type { Tour } from "../../../types";

interface ToursSectionProps {
  tours: Tour[];
  onCreate: () => void;
  onView: (item: Tour) => void;
  onEdit: (item: Tour) => void;
  onDelete: (id: string) => Promise<void> | void;
}

export function ToursSection({
  tours,
  onCreate,
  onView,
  onEdit,
  onDelete,
}: ToursSectionProps) {
  return (
    <div className="space-y-6 p-1">
      {/* Header de la Sección */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Catálogo de Tours</h2>
          <p className="text-sm text-slate-500">Administra las experiencias, excursiones y destinos que ofreces.</p>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <Plus size={18} />
          Nuevo Tour
        </button>
      </div>

      {/* Grid de Tours */}
      {tours.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tours.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 hover:border-indigo-200"
            >
              {/* Imagen y Precio */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-slate-300">
                    <ImageIcon size={40} />
                  </div>
                )}
                
                {/* Badge de Precio */}
                <div className="absolute right-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-black text-slate-900 shadow-sm backdrop-blur-sm">
                  ${item.price}
                </div>
              </div>

              {/* Contenido */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-1 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>
                
                <div className="mt-3 space-y-2 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-slate-400 shrink-0" />
                    <span className="line-clamp-1">{item.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-slate-400 shrink-0" />
                    <span>{item.duration}</span>
                  </div>
                </div>

                {/* Separador flexible para empujar acciones al fondo */}
                <div className="flex-1" />

                {/* Acciones */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onView(item)}
                    className="flex items-center gap-1.5 rounded-lg text-sm font-semibold text-slate-500 transition-colors hover:text-indigo-600"
                  >
                    <Eye size={16} />
                    <span>Detalles</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-50 hover:text-amber-600"
                      title="Editar"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-50 hover:text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 py-24 text-center bg-slate-50/50">
          <div className="mb-4 rounded-full bg-indigo-50 p-4 text-indigo-400">
            <Compass size={40} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Aún no tienes tours</h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm">
            Empieza a armar tu catálogo agregando tu primer destino o excursión para que tus clientes puedan reservar.
          </p>
          <button
            type="button"
            onClick={onCreate}
            className="mt-6 flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 hover:shadow-sm active:scale-95"
          >
            <Plus size={18} />
            Crear mi primer tour
          </button>
        </div>
      )}
    </div>
  );
}