import type { ReactNode } from "react";
import { Save, RotateCcw, LayoutTemplate } from "lucide-react";
import { AdminBaseModal } from "./AdminBaseModal";

interface HomeEditorModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  editorContent: ReactNode;
  onSave: () => void;
  onRestore: () => void;
  savingDisabled: boolean;
}

export function HomeEditorModal({
  open,
  title,
  onClose,
  editorContent,
  onSave,
  onRestore,
  savingDisabled,
}: HomeEditorModalProps) {
  return (
    <AdminBaseModal open={open} title={title} onClose={onClose}>
      <div className="flex flex-col gap-6">
        
        {/* Banner de Contexto */}
        <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 text-indigo-900">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
            <LayoutTemplate size={14} />
          </div>
          <div>
            <h4 className="text-sm font-bold">Modo Edición</h4>
            <p className="mt-1 text-xs text-indigo-700/80">
              Estás modificando la estructura de tu página de inicio. Asegúrate de revisar la vista previa antes de guardar.
            </p>
          </div>
        </div>

        {/* Contenedor del Editor Inyectado */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          {editorContent}
        </div>

        {/* Barra de Acciones */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onRestore}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-95 sm:w-auto shadow-sm"
          >
            <RotateCcw size={16} className="text-slate-400" />
            Restaurar Original
          </button>
          
          <button
            type="button"
            onClick={onSave}
            disabled={savingDisabled}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 focus:ring-4 focus:ring-indigo-500/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:shadow-none sm:w-auto"
          >
            <Save size={18} />
            {savingDisabled ? "Guardando..." : "Guardar Sección"}
          </button>
        </div>
        
      </div>
    </AdminBaseModal>
  );
}