import { useEffect } from "react";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface AdminBaseModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function AdminBaseModal({
  open,
  title,
  onClose,
  children,
}: AdminBaseModalProps) {
  
  // Detalle Pro: Prevenir el scroll del body cuando el modal está abierto
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!open) return null;

  return (
    // Overlay oscuro con blur
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 sm:p-6 backdrop-blur-sm transition-opacity">
      
      {/* Contenedor del Modal */}
      <div 
        className="relative flex w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        
        {/* Cabecera (Sticky) */}
        <div className="flex-none flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-md z-10">
          <h3 id="modal-title" className="text-xl font-bold tracking-tight text-slate-900">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="group rounded-full bg-slate-50 p-2 text-slate-400 transition-all hover:bg-red-50 hover:text-red-500 active:scale-95"
            aria-label="Cerrar modal"
          >
            <X size={20} strokeWidth={2.5} className="transition-transform group-hover:rotate-90" />
          </button>
        </div>
        
        {/* Cuerpo del Modal (Scrollable) */}
        <div className="flex-1 overflow-y-auto bg-slate-50/30 p-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-200">
          {children}
        </div>
        
      </div>
    </div>
  );
}