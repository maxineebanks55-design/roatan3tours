import {
  Settings,
  ShieldCheck,
  UploadCloud,
  Mail,
  Phone,
  CreditCard,
  Link,
  Lock,
  Save,
  KeyRound,
  Image as ImageIcon,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import type { SiteConfig } from "../../../types";
import { AdminBaseModal } from "../modals/AdminBaseModal";

export interface PasswordFormState {
  username: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

type EditableConfigField =
  | "logo_url"
  | "email"
  | "phone"
  | "facebook_url"
  | "instagram_url"
  | "paypal_client_id"
  | "receipt_webhook_url"
  | "affiliate_url"
  | "payments_enabled";

interface SettingsSectionProps {
  config: SiteConfig;
  onSubmitConfig: (
    event: FormEvent<HTMLFormElement>,
  ) => Promise<boolean> | boolean;
  onConfigFieldChange: (
    field: EditableConfigField,
    value: string | boolean,
  ) => void;
  onUploadLogo: (file: File) => Promise<void>;
  passwordForm: PasswordFormState;
  passwordMessage: string;
  onSubmitPassword: (
    event: FormEvent<HTMLFormElement>,
  ) => Promise<boolean> | boolean;
  onPasswordFieldChange: (
    field: keyof PasswordFormState,
    value: string,
  ) => void;
}

export function SettingsSection({
  config,
  onSubmitConfig,
  onConfigFieldChange,
  onUploadLogo,
  passwordForm,
  passwordMessage,
  onSubmitPassword,
  onPasswordFieldChange,
}: SettingsSectionProps) {
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);

  // Estilo base para los inputs para mantener consistencia
  const inputBaseClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

  return (
    <div className="grid gap-8 lg:grid-cols-2 items-start p-1">
      <article className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Configuración de la marca
              </h2>
              <p className="text-sm text-slate-500">
                Administra los detalles de contacto y pagos de tu sitio.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Correo
              </p>
              <p className="text-sm font-medium text-slate-800">
                {config.email}
              </p>
            </div>
            <Mail size={16} className="mt-0.5 text-slate-400" />
          </div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Teléfono
              </p>
              <p className="text-sm font-medium text-slate-800">
                {config.phone}
              </p>
            </div>
            <Phone size={16} className="mt-0.5 text-slate-400" />
          </div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                Pagos
              </p>
              <p className="text-sm font-medium text-slate-800">
                {config.payments_enabled ? "Habilitados" : "Deshabilitados"}
              </p>
            </div>
            <CreditCard size={16} className="mt-0.5 text-slate-400" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfigModalOpen(true)}
          className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95"
        >
          <Save size={18} />
          Actualizar configuración
        </button>
      </article>

      <article className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Seguridad</h2>
              <p className="text-sm text-slate-500">
                Actualiza tus credenciales de administrador.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Usuario actual
          </p>
          <p className="text-sm font-medium text-slate-800">
            {passwordForm.username || "admin"}
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Lock size={14} />
            <span>Tu contraseña se actualiza de forma manual y segura.</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSecurityModalOpen(true)}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-300 active:scale-95"
        >
          <KeyRound size={18} />
          Cambiar credenciales
        </button>
      </article>

      <AdminBaseModal
        open={configModalOpen}
        title="Actualizar configuración"
        onClose={() => setConfigModalOpen(false)}
      >
        <form
          onSubmit={async (event) => {
            const success = await onSubmitConfig(event);
            if (success) {
              setConfigModalOpen(false);
            }
          }}
          className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Settings size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Configuración de la marca
                </h2>
                <p className="text-sm text-slate-500">
                  Administra los detalles de contacto y pagos de tu sitio.
                </p>
              </div>
            </div>
          </div>

          {/* LOGO UPLOAD */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Logotipo
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              {config.logo_url ? (
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border-2 border-white shadow-sm">
                  <img
                    src={config.logo_url}
                    alt="Logo"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-400">
                  <ImageIcon size={32} />
                </div>
              )}

              <div className="flex w-full flex-col gap-2">
                <input
                  className={inputBaseClass}
                  placeholder="URL de la imagen del Logo"
                  value={config.logo_url}
                  onChange={(e) =>
                    onConfigFieldChange("logo_url", e.target.value)
                  }
                />
                <label className="relative flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-100 transition-colors">
                  <UploadCloud size={18} />
                  <span>Subir archivo desde PC</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      await onUploadLogo(file);
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Correo Electrónico
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="ejemplo@correo.com"
                  value={config.email}
                  onChange={(e) => onConfigFieldChange("email", e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Teléfono
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="+1 234 567 890"
                  value={config.phone}
                  onChange={(e) => onConfigFieldChange("phone", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* INTEGRATIONS */}
          <div className="space-y-4 rounded-2xl bg-slate-50 p-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                PayPal Client ID
              </label>
              <div className="relative">
                <CreditCard
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="Ingresa el Client ID de PayPal"
                  value={config.paypal_client_id}
                  onChange={(e) =>
                    onConfigFieldChange("paypal_client_id", e.target.value)
                  }
                  required
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Webhook URL (Opcional)
              </label>
              <div className="relative">
                <Link
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="URL de Google Apps Script u otro"
                  value={config.receipt_webhook_url}
                  onChange={(e) =>
                    onConfigFieldChange("receipt_webhook_url", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                URL de Facebook
              </label>
              <div className="relative">
                <Link
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="https://facebook.com/tu-pagina"
                  value={config.facebook_url}
                  onChange={(e) =>
                    onConfigFieldChange("facebook_url", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                URL de Instagram
              </label>
              <div className="relative">
                <Link
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="https://instagram.com/tu-usuario"
                  value={config.instagram_url}
                  onChange={(e) =>
                    onConfigFieldChange("instagram_url", e.target.value)
                  }
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                URL Agencia Afiliada
              </label>
              <div className="relative">
                <Link
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  className={`${inputBaseClass} pl-10`}
                  placeholder="https://www.evotravelagent.com/maxscott"
                  value={config.affiliate_url ?? ""}
                  onChange={(e) =>
                    onConfigFieldChange("affiliate_url", e.target.value)
                  }
                />
              </div>
            </div>
          </div>

          {/* TOGGLE & SUBMIT */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                className="peer sr-only"
                checked={config.payments_enabled}
                onChange={(e) =>
                  onConfigFieldChange("payments_enabled", e.target.checked)
                }
              />
              <div className="peer h-6 w-11 rounded-full bg-slate-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-emerald-500 peer-checked:after:translate-x-full peer-checked:after:border-white focus:outline-none focus:ring-4 focus:ring-emerald-500/20"></div>
              <span className="ml-3 text-sm font-semibold text-slate-700">
                Módulo de pagos
              </span>
            </label>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 active:scale-95">
              <Save size={18} />
              Guardar
            </button>
          </div>
        </form>
      </AdminBaseModal>

      <AdminBaseModal
        open={securityModalOpen}
        title="Actualizar credenciales"
        onClose={() => setSecurityModalOpen(false)}
      >
        <form
          onSubmit={async (event) => {
            const success = await onSubmitPassword(event);
            if (success) {
              setSecurityModalOpen(false);
            }
          }}
          className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Seguridad</h2>
                <p className="text-sm text-slate-500">
                  Actualiza tus credenciales de administrador.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Usuario
              </label>
              <input
                value={passwordForm.username}
                onChange={(e) =>
                  onPasswordFieldChange("username", e.target.value)
                }
                className={inputBaseClass}
                placeholder="Nombre de usuario"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Contraseña Actual
              </label>
              <input
                type="password"
                value={passwordForm.currentPassword}
                onChange={(e) =>
                  onPasswordFieldChange("currentPassword", e.target.value)
                }
                className={inputBaseClass}
                placeholder="••••••••"
                required
              />
            </div>

            <div className="my-2 h-px w-full bg-slate-100" />

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Nueva Contraseña
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="password"
                  value={passwordForm.newPassword}
                  onChange={(e) =>
                    onPasswordFieldChange("newPassword", e.target.value)
                  }
                  className={`${inputBaseClass} pl-10`}
                  placeholder="Mínimo 8 caracteres"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-600">
                Confirmar Nueva Contraseña
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  type="password"
                  value={passwordForm.confirmPassword}
                  onChange={(e) =>
                    onPasswordFieldChange("confirmPassword", e.target.value)
                  }
                  className={`${inputBaseClass} pl-10`}
                  placeholder="Repite la nueva contraseña"
                  required
                />
              </div>
            </div>
          </div>

          {/* MENSAJE DE FEEDBACK */}
          {passwordMessage && (
            <div className="rounded-xl bg-slate-50 p-3 text-center text-sm font-medium text-slate-700 border border-slate-200">
              {passwordMessage}
            </div>
          )}

          <div className="pt-2 text-right">
            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-300 active:scale-95 w-full sm:w-auto">
              <KeyRound size={18} />
              Cambiar Contraseña
            </button>
          </div>
        </form>
      </AdminBaseModal>
    </div>
  );
}
