import { Info, Image as ImageIcon, Hash } from "lucide-react";
import type { AdditionalService, Experience, Tour } from "../../../types";
import { AdminBaseModal } from "./AdminBaseModal";

interface DetailsModalProps {
  open: boolean;
  onClose: () => void;
  item: Tour | Experience | AdditionalService | null;
  resolveImageUrl: (item: Tour | Experience | AdditionalService) => string;
}

// Helpers para limpiar la interfaz
const formatKey = (key: string) => {
  return key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

const renderValue = (value: unknown) => {
  if (typeof value === "boolean") {
    return (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
          value
            ? "bg-emerald-100 text-emerald-700"
            : "bg-slate-100 text-slate-500"
        }`}
      >
        {value ? "Sí" : "No"}
      </span>
    );
  }
  if (typeof value === "object" && value !== null) {
    // Para arrays u objetos anidados
    return (
      <pre className="max-h-32 overflow-auto rounded-lg bg-slate-100 p-2 text-[10px] text-slate-600 scrollbar-thin">
        {JSON.stringify(value, null, 2)}
      </pre>
    );
  }
  if (value === "" || value === null || value === undefined) {
    return <span className="text-slate-400 italic">No especificado</span>;
  }
  return <span className="text-sm font-semibold text-slate-900">{String(value)}</span>;
};

export function DetailsModal({
  open,
  onClose,
  item,
  resolveImageUrl,
}: DetailsModalProps) {
  if (!item) return null;

  const imageUrl = resolveImageUrl(item);
  
  // Ocultamos el campo de imagen en la lista de texto ya que lo mostramos visualmente
  const filteredEntries = Object.entries(item).filter(
    ([key]) => !key.includes("image_url") && key !== "id"
  );

  return (
    <AdminBaseModal open={open} title="Detalles del Registro" onClose={onClose}>
      <div className="mx-auto flex max-w-3xl flex-col gap-6">
        
        {/* Encabezado con ID */}
        <div className="flex items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-indigo-800">
          <Info size={18} className="shrink-0" />
          <span className="text-sm">
            Viendo detalles completos del registro
          </span>
          {'id' in item && (
            <span className="ml-auto flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-mono font-bold tracking-tight text-indigo-400 shadow-sm">
              <Hash size={12} />
              {String(item.id).substring(0, 8)}...
            </span>
          )}
        </div>

        {/* Imagen Hero */}
        <div className="relative w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm border border-slate-200">
          <div className="aspect-[21/9] w-full">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Vista previa del detalle"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-slate-400">
                <ImageIcon size={48} className="mb-2 opacity-50" />
                <span className="text-sm font-medium">Sin imagen asociada</span>
              </div>
            )}
          </div>
        </div>

        {/* Cuadrícula de Datos */}
        <div className="rounded-2xl border border-slate-200 bg-white p-1">
          <dl className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {filteredEntries.map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col justify-center rounded-xl p-4 transition-colors hover:bg-slate-50"
              >
                <dt className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  {formatKey(key)}
                </dt>
                <dd className="break-words">
                  {renderValue(value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </AdminBaseModal>
  );
}