import type { ReactNode } from "react";
import { Eye, Edit3 } from "lucide-react";
import { AdminBaseModal } from "./AdminBaseModal";

interface HomePreviewModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  previewContent: ReactNode;
  onEditSection: () => void;
}

export function HomePreviewModal({
  open,
  title,
  onClose,
  previewContent,
  onEditSection,
}: HomePreviewModalProps) {
  return (
    <AdminBaseModal open={open} title={title} onClose={onClose}>
      <div className="flex flex-col gap-6">
        
        {/* Banner de Contexto (Modo Vista Previa) */}
        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-800">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-600">
            <Eye size={14} />
          </div>
          <div>
            <h4 className="text-sm font-bold">Modo de Visualización</h4>
            <p className="mt-1 text-xs text-slate-500">
              Revisa cómo se ve esta sección actualmente. Si encuentras algún texto, imagen o estructura que desees cambiar, haz clic en editar.
            </p>
          </div>
        </div>

        {/* Lienzo de la Vista Previa */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-inner">
          <div className="bg-white m-1 rounded-xl border border-slate-100 p-4 sm:p-6 shadow-sm overflow-x-auto">
            {previewContent}
          </div>
        </div>

        {/* Barra de Acciones */}
        <div className="flex flex-col sm:flex-row items-center justify-end pt-2">
          <button
            type="button"
            onClick={onEditSection}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 focus:ring-4 focus:ring-indigo-500/20 active:scale-95 sm:w-auto"
          >
            <Edit3 size={18} />
            Editar esta sección
          </button>
        </div>

      </div>
    </AdminBaseModal>
  );
}