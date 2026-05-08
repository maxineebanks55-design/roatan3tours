import { useState, type FormEvent } from "react";
import { Info, Save } from "lucide-react";
import type { AboutContent } from "../../../types";
import { AdminBaseModal } from "../modals/AdminBaseModal";

interface AboutSectionProps {
  about: AboutContent;
  onSave: (patch: Partial<Omit<AboutContent, "id">>) => Promise<void>;
}

export function AboutSection({ about, onSave }: AboutSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<AboutContent, "id">>(() => {
    const { id: _id, ...rest } = about;
    return rest;
  });
  const [saving, setSaving] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

  const handleOpen = () => {
    const { id: _id, ...rest } = about;
    setForm(rest);
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(form);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const field = (
    label: string,
    key: keyof Omit<AboutContent, "id">,
    multiline = false,
  ) => (
    <div className="space-y-1">
      <label className="text-xs font-bold text-slate-600">{label}</label>
      {multiline ? (
        <textarea
          rows={3}
          className={inputClass}
          value={String(form[key])}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
        />
      ) : (
        <input
          className={inputClass}
          value={String(form[key])}
          onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.value }))}
        />
      )}
    </div>
  );

  return (
    <section className="p-6 bg-slate-50/50 min-h-screen">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Página About
        </h2>
        <p className="text-slate-500">
          Edita el contenido de la sección "About" que ven los visitantes.
        </p>
      </header>

      <article className="max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Info size={20} />
          </div>
          <div>
            <p className="font-bold text-slate-900">{about.label}</p>
            <p className="text-sm text-slate-600 mt-1 line-clamp-2">
              {about.title}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm text-slate-500">
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="font-bold text-slate-800 truncate">
              {about.pillar_one_title}
            </p>
            <p className="text-xs mt-1">Pilar 1</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="font-bold text-slate-800 truncate">
              {about.pillar_two_title}
            </p>
            <p className="text-xs mt-1">Pilar 2</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 text-center">
            <p className="font-bold text-slate-800 truncate">
              {about.pillar_three_title}
            </p>
            <p className="text-xs mt-1">Pilar 3</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 active:scale-95"
        >
          <Save size={18} />
          Editar contenido
        </button>
      </article>

      <AdminBaseModal
        open={modalOpen}
        title="Editar página About"
        onClose={() => setModalOpen(false)}
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 max-h-[70vh] overflow-y-auto pr-1"
        >
          {field("Etiqueta (badge)", "label")}
          {field("Título completo", "title")}
          {field("Texto destacado (parte del título)", "title_highlight")}
          {field("Descripción principal", "description", true)}

          <div className="border-t border-slate-100 pt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Pilares
            </p>
            <div className="grid gap-4">
              {field("Pilar 1 — Título", "pillar_one_title")}
              {field("Pilar 1 — Descripción", "pillar_one_desc", true)}
              {field("Pilar 2 — Título", "pillar_two_title")}
              {field("Pilar 2 — Descripción", "pillar_two_desc", true)}
              {field("Pilar 3 — Título", "pillar_three_title")}
              {field("Pilar 3 — Descripción", "pillar_three_desc", true)}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 disabled:opacity-50 active:scale-95"
          >
            <Save size={18} />
            {saving ? "Guardando..." : "Guardar cambios"}
          </button>
        </form>
      </AdminBaseModal>
    </section>
  );
}
