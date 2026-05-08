import { 
  Plus, Eye, Edit2, Trash2, 
  Sparkles, Image as ImageIcon, Layers 
} from "lucide-react";
import type { Experience } from "../../../types";

interface ExperiencesSectionProps {
  experiences: Experience[];
  onCreate: () => void;
  onView: (item: Experience) => void;
  onEdit: (item: Experience) => void;
  onDelete: (id: string) => Promise<void> | void;
}

export function ExperiencesSection({
  experiences,
  onCreate,
  onView,
  onEdit,
  onDelete,
}: ExperiencesSectionProps) {
  return (
    <div className="space-y-6 p-1">
      {/* Header de la Sección */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Experiencias</h2>
          <p className="text-sm text-slate-500">Agrupa tus actividades por categorías temáticas únicas.</p>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <Plus size={18} />
          Nueva Experiencia
        </button>
      </div>

      {/* Grid de Experiencias */}
      {experiences.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 hover:border-indigo-200"
            >
              {/* Imagen y Categoría */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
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
                
                {/* Badge de Categoría */}
                <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm backdrop-blur-sm">
                  <Layers size={14} />
                  {item.category}
                </div>
              </div>

              {/* Contenido */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-lg font-bold leading-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {item.title}
                </h3>

                {/* Separador flexible */}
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
            <Sparkles size={40} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Sin experiencias</h3>
          <p className="mt-2 text-sm text-slate-500 max-w-sm">
            Crea colecciones y agrupa tus servicios creando tu primera experiencia temática.
          </p>
          <button
            type="button"
            onClick={onCreate}
            className="mt-6 flex items-center gap-2 rounded-xl bg-white border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 hover:shadow-sm active:scale-95"
          >
            <Plus size={18} />
            Crear experiencia
          </button>
        </div>
      )}
    </div>
  );
}