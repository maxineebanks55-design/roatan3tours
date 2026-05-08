import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  createExperience,
  createService,
  createTour,
  deleteExperience,
  deleteService,
  deleteTour,
  getConfig,
  listExperiences,
  listServices,
  listTours,
  updateConfig,
  updateExperience,
  updateService,
  updateTour,
} from "../lib/cms";
import {
  defaultHomeContent,
  getHomeContent,
  updateHomeContent,
} from "../lib/homeContent";
import {
  defaultAboutContent,
  getAboutContent,
  updateAboutContent,
} from "../lib/aboutContent";
import { uploadImageToBucket } from "../lib/storage";
import { changeAdminPasswordPlain } from "../lib/adminAuth";
import { ToursSection } from "../components/admin/sections/ToursSection";
import { ExperiencesSection } from "../components/admin/sections/ExperiencesSection";
import { ServicesSection } from "../components/admin/sections/ServicesSection";
import { HomeSection } from "../components/admin/sections/HomeSection";
import {
  SettingsSection,
  type PasswordFormState,
} from "../components/admin/sections/SettingsSection";
import { AboutSection } from "../components/admin/sections/AboutSection";
import { EntityModal } from "../components/admin/modals/EntityModal";
import { DetailsModal } from "../components/admin/modals/DetailsModal";
import { HomeEditorModal } from "../components/admin/modals/HomeEditorModal";
import { HomePreviewModal } from "../components/admin/modals/HomePreviewModal";
import type {
  AboutContent,
  AdditionalService,
  Experience,
  HomeContent,
  SiteConfig,
  Tour,
} from "../types";

type TabKey =
  | "tours"
  | "experiencias"
  | "servicios"
  | "home"
  | "about"
  | "configuracion";

type EntityType = "tours" | "experiencias" | "servicios";

const tabList: { key: TabKey; label: string }[] = [
  { key: "tours", label: "Tours" },
  { key: "experiencias", label: "Experiencias" },
  { key: "servicios", label: "Servicios" },
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "configuracion", label: "Configuración" },
];

function emptyTour() {
  return {
    title: "",
    description: "",
    location: "",
    duration: "",
    price: 0,
    image_url: "",
  };
}

function emptyExperience() {
  return {
    title: "",
    description: "",
    category: "",
    image_url: "",
  };
}

function emptyService() {
  return {
    name: "",
    description: "",
    price: 0,
  };
}

function formatFieldLabel(key: string) {
  const labelMap: Record<string, string> = {
    ctaPrimary: "Botón principal",
    ctaSecondary: "Botón secundario",
    ctaText: "Texto de botón",
    ctaLink: "Enlace de botón",
    title: "Título",
    subtitle: "Subtítulo",
    description: "Descripción",
    text: "Texto",
    image: "Imagen",
    imageUrl: "URL de imagen",
    logo: "Logo",
    icon: "Icono",
    items: "Elementos",
    label: "Etiqueta",
    value: "Valor",
    name: "Nombre",
    role: "Rol",
    quote: "Cita",
    author: "Autor",
    location: "Ubicación",
  };

  if (labelMap[key]) return labelMap[key];

  const pretty = key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .trim();

  return pretty.charAt(0).toUpperCase() + pretty.slice(1);
}

export function AdminDashboardModernPage() {
  const { logout } = useAuth();
  const [tab, setTab] = useState<TabKey>("tours");

  const [tours, setTours] = useState<Tour[]>([]);
  const [tourForm, setTourForm] = useState(emptyTour());
  const [editingTourId, setEditingTourId] = useState<string | null>(null);

  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [experienceForm, setExperienceForm] = useState(emptyExperience());
  const [editingExperienceId, setEditingExperienceId] = useState<string | null>(
    null,
  );

  const [services, setServices] = useState<AdditionalService[]>([]);
  const [serviceForm, setServiceForm] = useState(emptyService());
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);

  const [homeContent, setHomeContent] =
    useState<HomeContent>(defaultHomeContent);

  const [aboutContent, setAboutContent] =
    useState<AboutContent>(defaultAboutContent);

  const [config, setConfig] = useState<SiteConfig | null>(null);

  const [entityModalOpen, setEntityModalOpen] = useState(false);
  const [entityModalType, setEntityModalType] = useState<EntityType>("tours");

  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailsItem, setDetailsItem] = useState<
    Tour | Experience | AdditionalService | null
  >(null);

  const [homeEditorOpen, setHomeEditorOpen] = useState(false);
  const [homePreviewOpen, setHomePreviewOpen] = useState(false);
  const [homeSectionKey, setHomeSectionKey] =
    useState<keyof HomeContent>("hero");
  const [homeSectionDraft, setHomeSectionDraft] = useState<unknown>(
    defaultHomeContent.hero,
  );

  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const [passwordForm, setPasswordForm] = useState<PasswordFormState>({
    username: "admin",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");

  const isEditingTour = useMemo(() => Boolean(editingTourId), [editingTourId]);
  const isEditingExperience = useMemo(
    () => Boolean(editingExperienceId),
    [editingExperienceId],
  );
  const isEditingService = useMemo(
    () => Boolean(editingServiceId),
    [editingServiceId],
  );

  useEffect(() => {
    refreshAll();
  }, []);

  const refreshAll = () => {
    Promise.all([
      listTours(),
      listExperiences(),
      listServices(),
      getHomeContent(),
      getConfig(),
      getAboutContent(),
    ])
      .then(
        ([
          tourRows,
          experienceRows,
          serviceRows,
          homeRows,
          configRow,
          aboutRow,
        ]) => {
          setTours(tourRows);
          setExperiences(experienceRows);
          setServices(serviceRows);
          setHomeContent(homeRows);
          setConfig(configRow);
          setAboutContent(aboutRow);
        },
      )
      .catch((error) => {
        const message = String(
          (error as { message?: string })?.message ?? "",
        ).toLowerCase();

        if (
          message.includes("row-level security") ||
          message.includes("unauthorized") ||
          message.includes("forbidden")
        ) {
          setStatusMessage(
            "Supabase bloqueó acceso por permisos (RLS). Ejecuta la migración completa de schema.sql en tu proyecto.",
          );
          return;
        }

        setStatusMessage(
          "No se pudieron cargar todos los datos del panel. Revisa conexión con Supabase.",
        );
      });
  };

  const openEntityModal = (type: EntityType) => {
    setEntityModalType(type);
    setEntityModalOpen(true);
    setStatusMessage("");
  };

  const openTourCreate = () => {
    setEditingTourId(null);
    setTourForm(emptyTour());
    openEntityModal("tours");
  };

  const openTourEdit = (item: Tour) => {
    setEditingTourId(item.id);
    setTourForm({
      title: item.title,
      description: item.description,
      location: item.location,
      duration: item.duration,
      price: item.price,
      image_url: item.image_url,
    });
    openEntityModal("tours");
  };

  const openExperienceCreate = () => {
    setEditingExperienceId(null);
    setExperienceForm(emptyExperience());
    openEntityModal("experiencias");
  };

  const openExperienceEdit = (item: Experience) => {
    setEditingExperienceId(item.id);
    setExperienceForm({
      title: item.title,
      description: item.description,
      category: item.category,
      image_url: item.image_url,
    });
    openEntityModal("experiencias");
  };

  const openServiceCreate = () => {
    setEditingServiceId(null);
    setServiceForm(emptyService());
    openEntityModal("servicios");
  };

  const openServiceEdit = (item: AdditionalService) => {
    setEditingServiceId(item.id);
    setServiceForm({
      name: item.name,
      description: item.description,
      price: item.price,
    });
    openEntityModal("servicios");
  };

  const handleDeleteTour = async (id: string) => {
    await deleteTour(id);
    refreshAll();
  };

  const handleDeleteExperience = async (id: string) => {
    await deleteExperience(id);
    refreshAll();
  };

  const handleDeleteService = async (id: string) => {
    await deleteService(id);
    refreshAll();
  };

  const submitTour = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingTourId) {
      await updateTour(editingTourId, tourForm);
      setEditingTourId(null);
    } else {
      await createTour(tourForm);
    }
    setTourForm(emptyTour());
    setEntityModalOpen(false);
    refreshAll();
  };

  const submitExperience = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingExperienceId) {
      await updateExperience(editingExperienceId, experienceForm);
      setEditingExperienceId(null);
    } else {
      await createExperience(experienceForm);
    }
    setExperienceForm(emptyExperience());
    setEntityModalOpen(false);
    refreshAll();
  };

  const submitService = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingServiceId) {
      await updateService(editingServiceId, serviceForm);
      setEditingServiceId(null);
    } else {
      await createService(serviceForm);
    }
    setServiceForm(emptyService());
    setEntityModalOpen(false);
    refreshAll();
  };

  const saveConfig = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!config) return false;

    try {
      await updateConfig(config);
      setStatusMessage("Configuración guardada.");
      refreshAll();
      return true;
    } catch (error) {
      const message = String(
        (error as { message?: string; status?: number })?.message ?? "",
      ).toLowerCase();
      const status = (error as { status?: number })?.status;

      if (
        status === 401 ||
        status === 403 ||
        message.includes("invalid api key") ||
        message.includes("apikey") ||
        message.includes("jwt")
      ) {
        setStatusMessage(
          "No autorizado por Supabase (401). Verifica VITE_SUPABASE_ANON_KEY y vuelve a iniciar el servidor.",
        );
        return false;
      }

      setStatusMessage(
        "No se pudo guardar la configuración. Intenta nuevamente.",
      );
      return false;
    }
  };

  const savePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordMessage("La confirmación de contraseña no coincide.");
      return false;
    }

    const ok = await changeAdminPasswordPlain(
      passwordForm.username,
      passwordForm.currentPassword,
      passwordForm.newPassword,
    );

    if (!ok) {
      setPasswordMessage(
        "No se pudo cambiar la contraseña. Verifica la actual.",
      );
      return false;
    }

    setPasswordMessage("Contraseña actualizada correctamente.");
    setPasswordForm((prev) => ({
      ...prev,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    return true;
  };

  const openDetails = (item: Tour | Experience | AdditionalService) => {
    setDetailsItem(item);
    setDetailsModalOpen(true);
  };

  const resolveImageUrl = (item: Tour | Experience | AdditionalService) => {
    if ("image_url" in item) {
      return item.image_url;
    }
    return "";
  };

  const uploadFile = async (file: File, folder: string) => {
    setUploading(true);
    setStatusMessage("");
    try {
      const url = await uploadImageToBucket(file, folder);
      setUploading(false);
      return url;
    } catch {
      setUploading(false);
      setStatusMessage("No se pudo subir la imagen al bucket images.");
      return "";
    }
  };

  const editHomeSection = (sectionKey: keyof HomeContent) => {
    setHomeSectionKey(sectionKey);
    setHomeSectionDraft(structuredClone(homeContent[sectionKey]));
    setHomeEditorOpen(true);
  };

  const previewHomeSection = (sectionKey: keyof HomeContent) => {
    setHomeSectionKey(sectionKey);
    setHomeSectionDraft(homeContent[sectionKey]);
    setHomePreviewOpen(true);
  };

  const handleConfigFieldChange = (
    field:
      | "logo_url"
      | "email"
      | "phone"
      | "facebook_url"
      | "instagram_url"
      | "paypal_client_id"
      | "receipt_webhook_url"
      | "affiliate_url"
      | "payments_enabled",
    value: string | boolean,
  ) => {
    setConfig((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  const handleLogoUpload = async (file: File) => {
    const uploaded = await uploadFile(file, "branding/logo");
    if (!uploaded) return;
    setConfig((prev) => (prev ? { ...prev, logo_url: uploaded } : prev));
  };

  const handlePasswordFieldChange = (
    field: keyof PasswordFormState,
    value: string,
  ) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
  };

  const saveHomeSection = async () => {
    const next = {
      ...homeContent,
      [homeSectionKey]: homeSectionDraft,
    } as HomeContent;
    await updateHomeContent(next);
    setHomeContent(next);
    setHomeEditorOpen(false);
    setStatusMessage("Sección del Home guardada en Supabase.");
  };

  const updateDraftValue = (path: (string | number)[], value: unknown) => {
    const clone = structuredClone(homeSectionDraft) as any;
    let pointer = clone;

    for (let index = 0; index < path.length - 1; index += 1) {
      pointer = pointer[path[index]];
    }

    pointer[path[path.length - 1]] = value;
    setHomeSectionDraft(clone);
  };

  const addArrayItem = (path: (string | number)[]) => {
    const clone = structuredClone(homeSectionDraft) as any;
    let pointer = clone;
    for (let index = 0; index < path.length; index += 1) {
      pointer = pointer[path[index]];
    }

    const nextItem =
      pointer.length > 0 && typeof pointer[0] === "object"
        ? Object.fromEntries(
            Object.keys(pointer[0]).map((key) => {
              const current = pointer[0][key];
              if (typeof current === "number") return [key, 0];
              if (typeof current === "boolean") return [key, false];
              return [key, ""];
            }),
          )
        : "";

    pointer.push(nextItem);
    setHomeSectionDraft(clone);
  };

  const removeArrayItem = (
    path: (string | number)[],
    indexToRemove: number,
  ) => {
    const clone = structuredClone(homeSectionDraft) as any;
    let pointer = clone;
    for (let index = 0; index < path.length; index += 1) {
      pointer = pointer[path[index]];
    }
    pointer.splice(indexToRemove, 1);
    setHomeSectionDraft(clone);
  };

  const renderDynamicEditor = (value: any, path: (string | number)[] = []) => {
    if (typeof value === "string") {
      const key = String(path[path.length - 1] ?? "campo");
      const isLong =
        key.includes("description") ||
        key.includes("text") ||
        value.length > 80;
      const isImage = key.includes("image") || key.includes("logo");

      return (
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {key}
          </label>
          {isLong ? (
            <textarea
              value={value}
              onChange={(event) => updateDraftValue(path, event.target.value)}
              className="min-h-[84px] w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          ) : (
            <input
              value={value}
              onChange={(event) => updateDraftValue(path, event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          )}

          {isImage ? (
            <div className="space-y-2">
              {value ? (
                <img
                  src={value}
                  alt={key}
                  className="h-36 w-full rounded-xl border border-slate-200 object-cover"
                />
              ) : null}
              <input
                type="file"
                accept="image/*"
                onChange={async (event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  const uploaded = await uploadFile(
                    file,
                    `home/${String(homeSectionKey)}`,
                  );
                  if (uploaded) {
                    updateDraftValue(path, uploaded);
                  }
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>
          ) : null}
        </div>
      );
    }

    if (typeof value === "number") {
      return (
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {String(path[path.length - 1] ?? "valor")}
          </label>
          <input
            type="number"
            value={value}
            onChange={(event) =>
              updateDraftValue(path, Number(event.target.value))
            }
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      );
    }

    if (typeof value === "boolean") {
      return (
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={value}
            onChange={(event) => updateDraftValue(path, event.target.checked)}
          />
          {String(path[path.length - 1] ?? "toggle")}
        </label>
      );
    }

    if (Array.isArray(value)) {
      const isObjectArray =
        value.length === 0 ? false : typeof value[0] === "object";
      return (
        <div className="space-y-3 rounded-2xl border border-slate-200 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {String(path[path.length - 1] ?? "items")}
            </p>
            <button
              type="button"
              onClick={() => addArrayItem(path)}
              className="rounded-lg bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-700"
            >
              Agregar item
            </button>
          </div>

          {value.map((item, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-xl border border-slate-200 p-3"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-slate-500">
                  Item {idx + 1}
                </p>
                <button
                  type="button"
                  onClick={() => removeArrayItem(path, idx)}
                  className="rounded-md bg-red-100 px-2 py-1 text-xs text-red-700"
                >
                  Eliminar
                </button>
              </div>
              {isObjectArray
                ? Object.entries(item).map(([key, nested]) => (
                    <div key={key}>
                      {renderDynamicEditor(nested, [...path, idx, key])}
                    </div>
                  ))
                : renderDynamicEditor(item, [...path, idx])}
            </div>
          ))}
        </div>
      );
    }

    if (value && typeof value === "object") {
      return (
        <div className="grid gap-3 md:grid-cols-2">
          {Object.entries(value).map(([key, nested]) => (
            <div key={key} className="rounded-2xl border border-slate-200 p-3">
              {renderDynamicEditor(nested, [...path, key])}
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  const renderFriendlyPreview = (
    value: unknown,
    keyPath: (string | number)[] = [],
  ): ReactNode => {
    const currentKey = String(keyPath[keyPath.length - 1] ?? "");
    const label = currentKey ? formatFieldLabel(currentKey) : "Contenido";

    if (typeof value === "string") {
      const isImage = /image|logo|icon|foto|banner|cover/i.test(currentKey);
      const isUrlImage =
        /^https?:\/\/.+\.(png|jpe?g|webp|gif|svg)(\?.*)?$/i.test(value);

      if ((isImage || isUrlImage) && value) {
        return (
          <div className="space-y-2 rounded-2xl border border-slate-200 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </p>
            <img
              src={value}
              alt={label}
              className="h-44 w-full rounded-xl border border-slate-200 object-cover"
            />
          </div>
        );
      }

      return (
        <div className="space-y-1 rounded-2xl border border-slate-200 bg-white p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {label}
          </p>
          <p className="whitespace-pre-wrap text-sm text-slate-700">
            {value || "—"}
          </p>
        </div>
      );
    }

    if (typeof value === "number" || typeof value === "boolean") {
      return (
        <div className="space-y-1 rounded-2xl border border-slate-200 bg-white p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {label}
          </p>
          <p className="text-sm text-slate-700">{String(value)}</p>
        </div>
      );
    }

    if (Array.isArray(value)) {
      if (value.length === 0) {
        return (
          <div className="rounded-2xl border border-slate-200 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </p>
            <p className="text-sm text-slate-500">Sin elementos.</p>
          </div>
        );
      }

      return (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {label}
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {value.map((item, idx) => (
              <div
                key={`${currentKey}-${idx}`}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <p className="mb-2 text-xs font-semibold text-slate-500">
                  Elemento {idx + 1}
                </p>
                <div className="space-y-2">
                  {renderFriendlyPreview(item, [...keyPath, idx])}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (value && typeof value === "object") {
      const entries = Object.entries(value as Record<string, unknown>);

      return (
        <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-3">
          {currentKey ? (
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </p>
          ) : null}
          <div className="grid gap-3 md:grid-cols-2">
            {entries.map(([key, nested]) => (
              <div key={key}>
                {renderFriendlyPreview(nested, [...keyPath, key])}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-500">
        Sin contenido para mostrar.
      </div>
    );
  };

  const entityModalTitle =
    entityModalType === "tours"
      ? isEditingTour
        ? "Editar Tour"
        : "Nuevo Tour"
      : entityModalType === "experiencias"
        ? isEditingExperience
          ? "Editar Experiencia"
          : "Nueva Experiencia"
        : isEditingService
          ? "Editar Servicio"
          : "Nuevo Servicio";

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-white/60 bg-white/70 p-4 shadow-sm backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Panel Administrativo</h1>
            <p className="text-sm text-slate-600">
              Gestión visual completa con modales, detalles e imágenes desde
              bucket.
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {statusMessage ? (
        <div className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {statusMessage}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {tabList.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              tab === item.key
                ? "bg-cyan-700 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "tours" ? (
        <ToursSection
          tours={tours}
          onCreate={openTourCreate}
          onView={openDetails}
          onEdit={openTourEdit}
          onDelete={handleDeleteTour}
        />
      ) : null}

      {tab === "experiencias" ? (
        <ExperiencesSection
          experiences={experiences}
          onCreate={openExperienceCreate}
          onView={openDetails}
          onEdit={openExperienceEdit}
          onDelete={handleDeleteExperience}
        />
      ) : null}

      {tab === "servicios" ? (
        <ServicesSection
          services={services}
          onCreate={openServiceCreate}
          onView={openDetails}
          onEdit={openServiceEdit}
          onDelete={handleDeleteService}
        />
      ) : null}

      {tab === "home" ? (
        <HomeSection onPreview={previewHomeSection} onEdit={editHomeSection} />
      ) : null}

      {tab === "about" ? (
        <AboutSection
          about={aboutContent}
          onSave={async (patch) => {
            const updated = await updateAboutContent(patch);
            setAboutContent(updated);
          }}
        />
      ) : null}

      {tab === "configuracion" && config ? (
        <SettingsSection
          config={config}
          onSubmitConfig={saveConfig}
          onConfigFieldChange={handleConfigFieldChange}
          onUploadLogo={handleLogoUpload}
          passwordForm={passwordForm}
          passwordMessage={passwordMessage}
          onSubmitPassword={savePassword}
          onPasswordFieldChange={handlePasswordFieldChange}
        />
      ) : null}

      <EntityModal
        open={entityModalOpen}
        entityType={entityModalType}
        title={entityModalTitle}
        onClose={() => setEntityModalOpen(false)}
        tourForm={tourForm}
        experienceForm={experienceForm}
        serviceForm={serviceForm}
        onChangeTourForm={setTourForm}
        onChangeExperienceForm={setExperienceForm}
        onChangeServiceForm={setServiceForm}
        onSubmitTour={submitTour}
        onSubmitExperience={submitExperience}
        onSubmitService={submitService}
        onUploadFile={uploadFile}
        uploading={uploading}
      />

      <DetailsModal
        open={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        item={detailsItem}
        resolveImageUrl={resolveImageUrl}
      />

      <HomeEditorModal
        open={homeEditorOpen}
        title={`Editar sección: ${String(homeSectionKey)}`}
        onClose={() => setHomeEditorOpen(false)}
        editorContent={renderDynamicEditor(homeSectionDraft)}
        onSave={saveHomeSection}
        onRestore={() =>
          setHomeSectionDraft(structuredClone(homeContent[homeSectionKey]))
        }
        savingDisabled={uploading}
      />

      <HomePreviewModal
        open={homePreviewOpen}
        title={`Previsualización: ${String(homeSectionKey)}`}
        onClose={() => setHomePreviewOpen(false)}
        previewContent={renderFriendlyPreview(homeContent[homeSectionKey], [
          String(homeSectionKey),
        ])}
        onEditSection={() => {
          setHomePreviewOpen(false);
          editHomeSection(homeSectionKey);
        }}
      />
    </section>
  );
}
