import { FormEvent, useEffect, useMemo, useState } from "react";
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
import type {
  AdditionalService,
  Experience,
  HomeContent,
  SiteConfig,
  Tour,
} from "../types";

type TabKey = "tours" | "experiencias" | "servicios" | "home" | "configuracion";

const tabList: { key: TabKey; label: string }[] = [
  { key: "tours", label: "Tours" },
  { key: "experiencias", label: "Experiencias" },
  { key: "servicios", label: "Servicios" },
  { key: "home", label: "Home" },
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

export function AdminDashboardPage() {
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
  const [homeEditor, setHomeEditor] = useState(
    JSON.stringify(defaultHomeContent, null, 2),
  );
  const [homeError, setHomeError] = useState("");

  const [config, setConfig] = useState<SiteConfig | null>(null);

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
    Promise.all([
      listTours(),
      listExperiences(),
      listServices(),
      getHomeContent(),
      getConfig(),
    ]).then(([tourRows, experienceRows, serviceRows, homeRows, configRow]) => {
      setTours(tourRows);
      setExperiences(experienceRows);
      setServices(serviceRows);
      setHomeContent(homeRows);
      setHomeEditor(JSON.stringify(homeRows, null, 2));
      setConfig(configRow);
    });
  }, []);

  const refreshAll = () => {
    listTours().then(setTours);
    listExperiences().then(setExperiences);
    listServices().then(setServices);
    getHomeContent().then((rows) => {
      setHomeContent(rows);
      setHomeEditor(JSON.stringify(rows, null, 2));
    });
    getConfig().then(setConfig);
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
    refreshAll();
  };

  const saveConfig = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!config) return;
    await updateConfig(config);
    refreshAll();
  };

  const saveHome = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const parsed = JSON.parse(homeEditor) as HomeContent;
      setHomeError("");
      await updateHomeContent(parsed);
      setHomeContent(parsed);
      refreshAll();
    } catch {
      setHomeError("El JSON del Home no es válido.");
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/70 p-4 backdrop-blur-xl">
        <h1 className="text-2xl font-bold">Panel Administrativo</h1>
        <button
          type="button"
          onClick={logout}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white"
        >
          Cerrar sesión
        </button>
      </div>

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
        <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
          <form
            onSubmit={submitTour}
            className="space-y-2 rounded-2xl bg-white p-4 shadow-sm"
          >
            <h2 className="font-semibold">
              {isEditingTour ? "Editar Tour" : "Nuevo Tour"}
            </h2>
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Título"
              value={tourForm.title}
              onChange={(event) =>
                setTourForm((v) => ({ ...v, title: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Ubicación"
              value={tourForm.location}
              onChange={(event) =>
                setTourForm((v) => ({ ...v, location: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Duración"
              value={tourForm.duration}
              onChange={(event) =>
                setTourForm((v) => ({ ...v, duration: event.target.value }))
              }
              required
            />
            <input
              type="number"
              className="w-full rounded-lg border p-2"
              placeholder="Precio"
              value={tourForm.price}
              onChange={(event) =>
                setTourForm((v) => ({
                  ...v,
                  price: Number(event.target.value),
                }))
              }
              required
            />
            <input
              className="w-full rounded-lg border p-2"
              placeholder="URL imagen"
              value={tourForm.image_url}
              onChange={(event) =>
                setTourForm((v) => ({ ...v, image_url: event.target.value }))
              }
              required
            />
            <textarea
              className="w-full rounded-lg border p-2"
              placeholder="Descripción"
              value={tourForm.description}
              onChange={(event) =>
                setTourForm((v) => ({ ...v, description: event.target.value }))
              }
              required
            />
            <button className="w-full rounded-lg bg-cyan-700 px-3 py-2 text-sm font-semibold text-white">
              Guardar
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {tours.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-slate-600">
                  ${item.price} · {item.location}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs"
                    onClick={() => {
                      setEditingTourId(item.id);
                      setTourForm({
                        title: item.title,
                        description: item.description,
                        location: item.location,
                        duration: item.duration,
                        price: item.price,
                        image_url: item.image_url,
                      });
                    }}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-red-100 px-3 py-1 text-xs text-red-700"
                    onClick={async () => {
                      await deleteTour(item.id);
                      refreshAll();
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "experiencias" ? (
        <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
          <form
            onSubmit={submitExperience}
            className="space-y-2 rounded-2xl bg-white p-4 shadow-sm"
          >
            <h2 className="font-semibold">
              {isEditingExperience ? "Editar Experiencia" : "Nueva Experiencia"}
            </h2>
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Título"
              value={experienceForm.title}
              onChange={(event) =>
                setExperienceForm((v) => ({ ...v, title: event.target.value }))
              }
              required
            />
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Categoría"
              value={experienceForm.category}
              onChange={(event) =>
                setExperienceForm((v) => ({
                  ...v,
                  category: event.target.value,
                }))
              }
              required
            />
            <input
              className="w-full rounded-lg border p-2"
              placeholder="URL imagen"
              value={experienceForm.image_url}
              onChange={(event) =>
                setExperienceForm((v) => ({
                  ...v,
                  image_url: event.target.value,
                }))
              }
              required
            />
            <textarea
              className="w-full rounded-lg border p-2"
              placeholder="Descripción"
              value={experienceForm.description}
              onChange={(event) =>
                setExperienceForm((v) => ({
                  ...v,
                  description: event.target.value,
                }))
              }
              required
            />
            <button className="w-full rounded-lg bg-cyan-700 px-3 py-2 text-sm font-semibold text-white">
              Guardar
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-slate-600">{item.category}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs"
                    onClick={() => {
                      setEditingExperienceId(item.id);
                      setExperienceForm({
                        title: item.title,
                        description: item.description,
                        category: item.category,
                        image_url: item.image_url,
                      });
                    }}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-red-100 px-3 py-1 text-xs text-red-700"
                    onClick={async () => {
                      await deleteExperience(item.id);
                      refreshAll();
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "servicios" ? (
        <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
          <form
            onSubmit={submitService}
            className="space-y-2 rounded-2xl bg-white p-4 shadow-sm"
          >
            <h2 className="font-semibold">
              {isEditingService ? "Editar Servicio" : "Nuevo Servicio"}
            </h2>
            <input
              className="w-full rounded-lg border p-2"
              placeholder="Nombre"
              value={serviceForm.name}
              onChange={(event) =>
                setServiceForm((v) => ({ ...v, name: event.target.value }))
              }
              required
            />
            <input
              type="number"
              className="w-full rounded-lg border p-2"
              placeholder="Precio"
              value={serviceForm.price}
              onChange={(event) =>
                setServiceForm((v) => ({
                  ...v,
                  price: Number(event.target.value),
                }))
              }
              required
            />
            <textarea
              className="w-full rounded-lg border p-2"
              placeholder="Descripción"
              value={serviceForm.description}
              onChange={(event) =>
                setServiceForm((v) => ({
                  ...v,
                  description: event.target.value,
                }))
              }
              required
            />
            <button className="w-full rounded-lg bg-cyan-700 px-3 py-2 text-sm font-semibold text-white">
              Guardar
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-slate-600">${item.price}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg bg-slate-100 px-3 py-1 text-xs"
                    onClick={() => {
                      setEditingServiceId(item.id);
                      setServiceForm({
                        name: item.name,
                        description: item.description,
                        price: item.price,
                      });
                    }}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-red-100 px-3 py-1 text-xs text-red-700"
                    onClick={async () => {
                      await deleteService(item.id);
                      refreshAll();
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "configuracion" && config ? (
        <form
          onSubmit={saveConfig}
          className="space-y-3 rounded-2xl bg-white p-4 shadow-sm"
        >
          <h2 className="font-semibold">Configuración de la marca</h2>
          <input
            className="w-full rounded-lg border p-2"
            placeholder="Logo URL"
            value={config.logo_url}
            onChange={(event) =>
              setConfig((prev) =>
                prev ? { ...prev, logo_url: event.target.value } : prev,
              )
            }
          />
          <input
            className="w-full rounded-lg border p-2"
            placeholder="Correo"
            value={config.email}
            onChange={(event) =>
              setConfig((prev) =>
                prev ? { ...prev, email: event.target.value } : prev,
              )
            }
            required
          />
          <input
            className="w-full rounded-lg border p-2"
            placeholder="Teléfono"
            value={config.phone}
            onChange={(event) =>
              setConfig((prev) =>
                prev ? { ...prev, phone: event.target.value } : prev,
              )
            }
            required
          />
          <input
            className="w-full rounded-lg border p-2"
            placeholder="PayPal Client ID"
            value={config.paypal_client_id}
            onChange={(event) =>
              setConfig((prev) =>
                prev ? { ...prev, paypal_client_id: event.target.value } : prev,
              )
            }
            required
          />
          <input
            className="w-full rounded-lg border p-2"
            placeholder="URL Web App de Google Apps Script (opcional)"
            value={config.receipt_webhook_url}
            onChange={(event) =>
              setConfig((prev) =>
                prev
                  ? { ...prev, receipt_webhook_url: event.target.value }
                  : prev,
              )
            }
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={config.payments_enabled}
              onChange={(event) =>
                setConfig((prev) =>
                  prev
                    ? { ...prev, payments_enabled: event.target.checked }
                    : prev,
                )
              }
            />
            Habilitar módulo de pagos
          </label>
          <button className="rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white">
            Guardar configuración
          </button>
        </form>
      ) : null}

      {tab === "home" ? (
        <form
          onSubmit={saveHome}
          className="space-y-4 rounded-2xl bg-white p-4 shadow-sm"
        >
          <div>
            <h2 className="font-semibold">Editor del Home</h2>
            <p className="mt-1 text-sm text-slate-600">
              Este contenido se guarda en tablas separadas de Supabase por cada
              sección del Home.
            </p>
          </div>

          <textarea
            value={homeEditor}
            onChange={(event) => setHomeEditor(event.target.value)}
            className="min-h-[520px] w-full rounded-xl border border-slate-300 p-3 font-mono text-xs"
          />

          {homeError ? (
            <p className="text-sm text-red-600">{homeError}</p>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <button className="rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white">
              Guardar Home en Supabase
            </button>
            <button
              type="button"
              onClick={() =>
                setHomeEditor(JSON.stringify(homeContent, null, 2))
              }
              className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700"
            >
              Restaurar editor actual
            </button>
          </div>
        </form>
      ) : null}
    </section>
  );
}
