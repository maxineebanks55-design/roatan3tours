import type { FormEvent } from "react";
import { 
  Type, MapPin, Clock, DollarSign, FileText, 
  UploadCloud, Layers, Tag, Image as ImageIcon, Loader2 
} from "lucide-react";
import type { AdditionalService, Experience, Tour } from "../../../types";
import { AdminBaseModal } from "./AdminBaseModal";

type EntityType = "tours" | "experiencias" | "servicios";

type TourFormState = Omit<Tour, "id">;
type ExperienceFormState = Omit<Experience, "id">;
type ServiceFormState = Omit<AdditionalService, "id">;

interface EntityModalProps {
  open: boolean;
  entityType: EntityType;
  title: string;
  onClose: () => void;
  tourForm: TourFormState;
  experienceForm: ExperienceFormState;
  serviceForm: ServiceFormState;
  onChangeTourForm: (updater: (prev: TourFormState) => TourFormState) => void;
  onChangeExperienceForm: (updater: (prev: ExperienceFormState) => ExperienceFormState) => void;
  onChangeServiceForm: (updater: (prev: ServiceFormState) => ServiceFormState) => void;
  onSubmitTour: (event: FormEvent<HTMLFormElement>) => Promise<void> | void;
  onSubmitExperience: (event: FormEvent<HTMLFormElement>) => Promise<void> | void;
  onSubmitService: (event: FormEvent<HTMLFormElement>) => Promise<void> | void;
  onUploadFile: (file: File, folder: string) => Promise<string>;
  uploading: boolean;
}

export function EntityModal({
  open,
  entityType,
  title,
  onClose,
  tourForm,
  experienceForm,
  serviceForm,
  onChangeTourForm,
  onChangeExperienceForm,
  onChangeServiceForm,
  onSubmitTour,
  onSubmitExperience,
  onSubmitService,
  onUploadFile,
  uploading,
}: EntityModalProps) {

  // Clases base para mantener consistencia UI
  const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20";
  const labelClass = "text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 block";
  const iconInputClass = `${inputClass} pl-10`;
  const iconWrapperClass = "absolute left-3 top-1/2 -translate-y-1/2 text-slate-400";
  const submitButtonClass = "flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 focus:ring-4 focus:ring-indigo-500/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100 disabled:hover:shadow-none";

  return (
    <AdminBaseModal open={open} title={title} onClose={onClose}>
      
      {/* -----------------------------
          FORMULARIO DE TOURS 
      ------------------------------ */}
      {entityType === "tours" && (
        <form onSubmit={onSubmitTour} className="space-y-5">
          <div>
            <label className={labelClass}>Título del Tour</label>
            <div className="relative">
              <Type size={16} className={iconWrapperClass} />
              <input
                className={iconInputClass}
                placeholder="Ej: Aventura en la Montaña"
                value={tourForm.title}
                onChange={(e) => onChangeTourForm((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Ubicación</label>
              <div className="relative">
                <MapPin size={16} className={iconWrapperClass} />
                <input
                  className={iconInputClass}
                  placeholder="Ej: Valle Central"
                  value={tourForm.location}
                  onChange={(e) => onChangeTourForm((prev) => ({ ...prev, location: e.target.value }))}
                  required
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Duración</label>
              <div className="relative">
                <Clock size={16} className={iconWrapperClass} />
                <input
                  className={iconInputClass}
                  placeholder="Ej: 4 horas"
                  value={tourForm.duration}
                  onChange={(e) => onChangeTourForm((prev) => ({ ...prev, duration: e.target.value }))}
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className={labelClass}>Precio Base</label>
            <div className="relative">
              <DollarSign size={16} className={iconWrapperClass} />
              <input
                type="number"
                min="0"
                step="0.01"
                className={iconInputClass}
                placeholder="0.00"
                value={tourForm.price}
                onChange={(e) => onChangeTourForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Descripción</label>
            <div className="relative">
              <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
              <textarea
                className={`${inputClass} min-h-[120px] pl-10 resize-y`}
                placeholder="Describe los detalles de la experiencia..."
                value={tourForm.description}
                onChange={(e) => onChangeTourForm((prev) => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Imagen Principal</label>
            <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <div className="h-28 w-40 shrink-0 overflow-hidden rounded-xl bg-slate-200 shadow-sm">
                {tourForm.image_url ? (
                  <img src={tourForm.image_url} alt="Vista previa" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400"><ImageIcon size={32} /></div>
                )}
              </div>
              <div className="flex w-full flex-col gap-3">
                <input
                  className={inputClass}
                  placeholder="URL de la imagen"
                  value={tourForm.image_url}
                  onChange={(e) => onChangeTourForm((prev) => ({ ...prev, image_url: e.target.value }))}
                  required
                />
                <label className="relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-100">
                  {uploading ? <Loader2 size={18} className="animate-spin" /> : <UploadCloud size={18} />}
                  <span>{uploading ? "Subiendo..." : "Subir archivo local"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    className="sr-only"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const uploaded = await onUploadFile(file, "tours");
                      if (uploaded) onChangeTourForm((prev) => ({ ...prev, image_url: uploaded }));
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <button disabled={uploading} className={submitButtonClass}>
            {uploading ? <Loader2 size={18} className="animate-spin" /> : null}
            {uploading ? "Guardando Tour..." : "Guardar Tour"}
          </button>
        </form>
      )}

      {/* -----------------------------
          FORMULARIO DE EXPERIENCIAS 
      ------------------------------ */}
      {entityType === "experiencias" && (
        <form onSubmit={onSubmitExperience} className="space-y-5">
          <div>
            <label className={labelClass}>Título de Experiencia</label>
            <div className="relative">
              <Type size={16} className={iconWrapperClass} />
              <input
                className={iconInputClass}
                placeholder="Ej: Retiro Espiritual"
                value={experienceForm.title}
                onChange={(e) => onChangeExperienceForm((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Categoría</label>
            <div className="relative">
              <Layers size={16} className={iconWrapperClass} />
              <input
                className={iconInputClass}
                placeholder="Ej: Bienestar, Extremo, Cultural..."
                value={experienceForm.category}
                onChange={(e) => onChangeExperienceForm((prev) => ({ ...prev, category: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Descripción</label>
            <div className="relative">
              <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
              <textarea
                className={`${inputClass} min-h-[120px] pl-10 resize-y`}
                placeholder="¿En qué consiste esta experiencia?"
                value={experienceForm.description}
                onChange={(e) => onChangeExperienceForm((prev) => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Imagen Principal</label>
            <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
              <div className="h-28 w-40 shrink-0 overflow-hidden rounded-xl bg-slate-200 shadow-sm">
                {experienceForm.image_url ? (
                  <img src={experienceForm.image_url} alt="Vista previa" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-400"><ImageIcon size={32} /></div>
                )}
              </div>
              <div className="flex w-full flex-col gap-3">
                <input
                  className={inputClass}
                  placeholder="URL de la imagen"
                  value={experienceForm.image_url}
                  onChange={(e) => onChangeExperienceForm((prev) => ({ ...prev, image_url: e.target.value }))}
                  required
                />
                <label className="relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-100">
                  {uploading ? <Loader2 size={18} className="animate-spin" /> : <UploadCloud size={18} />}
                  <span>{uploading ? "Subiendo..." : "Subir archivo local"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    disabled={uploading}
                    className="sr-only"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const uploaded = await onUploadFile(file, "experiencias");
                      if (uploaded) onChangeExperienceForm((prev) => ({ ...prev, image_url: uploaded }));
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <button disabled={uploading} className={submitButtonClass}>
            {uploading ? <Loader2 size={18} className="animate-spin" /> : null}
            {uploading ? "Guardando Experiencia..." : "Guardar Experiencia"}
          </button>
        </form>
      )}

      {/* -----------------------------
          FORMULARIO DE SERVICIOS 
      ------------------------------ */}
      {entityType === "servicios" && (
        <form onSubmit={onSubmitService} className="space-y-5">
          <div>
            <label className={labelClass}>Nombre del Servicio</label>
            <div className="relative">
              <Tag size={16} className={iconWrapperClass} />
              <input
                className={iconInputClass}
                placeholder="Ej: Transporte privado, Almuerzo extra..."
                value={serviceForm.name}
                onChange={(e) => onChangeServiceForm((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Costo Adicional</label>
            <div className="relative">
              <DollarSign size={16} className={iconWrapperClass} />
              <input
                type="number"
                min="0"
                step="0.01"
                className={iconInputClass}
                placeholder="0.00"
                value={serviceForm.price}
                onChange={(e) => onChangeServiceForm((prev) => ({ ...prev, price: Number(e.target.value) }))}
                required
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Descripción</label>
            <div className="relative">
              <FileText size={16} className="absolute left-3 top-3 text-slate-400" />
              <textarea
                className={`${inputClass} min-h-[120px] pl-10 resize-y`}
                placeholder="Explica qué incluye este servicio..."
                value={serviceForm.description}
                onChange={(e) => onChangeServiceForm((prev) => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>
          </div>

          <button disabled={uploading} className={submitButtonClass}>
            {uploading ? <Loader2 size={18} className="animate-spin" /> : null}
            {uploading ? "Guardando Servicio..." : "Guardar Servicio Adicional"}
          </button>
        </form>
      )}
      
    </AdminBaseModal>
  );
}