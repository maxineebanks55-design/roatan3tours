import type { AdditionalService, Experience, SiteConfig, Tour } from "../types";
import { isSupabaseConfigured, supabase } from "./supabase";

const STORAGE_KEYS = {
  tours: "r3s_tours",
  experiences: "r3s_experiences",
  services: "r3s_services",
  config: "r3s_config",
};

const defaultTours: Tour[] = [
  {
    id: crypto.randomUUID(),
    title: "Snorkel en West Bay",
    description: "Tour guiado con equipo completo en arrecifes cristalinos.",
    location: "West Bay, Roatán",
    duration: "3 horas",
    price: 65,
    image_url:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Aventura en Cuatrimoto",
    description: "Ruta panorámica por montaña y costa con guía local.",
    location: "French Harbour",
    duration: "2.5 horas",
    price: 95,
    image_url:
      "https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Tour de Islas y Manglares",
    description:
      "Recorrido en lancha por canales naturales y comunidades garífunas.",
    location: "Oak Ridge",
    duration: "4 horas",
    price: 85,
    image_url:
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Buceo para Principiantes",
    description: "Primera inmersión certificada con instructor profesional.",
    location: "Sandy Bay",
    duration: "3 horas",
    price: 120,
    image_url:
      "https://images.unsplash.com/photo-1682686581413-0a0ec9bb35bb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Día de Playa VIP",
    description: "Acceso exclusivo, almuerzo premium y bebidas incluidas.",
    location: "Camp Bay",
    duration: "Todo el día",
    price: 110,
    image_url:
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Tour Cultural Garífuna",
    description:
      "Música, gastronomía y tradición local con anfitriones expertos.",
    location: "Punta Gorda",
    duration: "5 horas",
    price: 70,
    image_url:
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=80",
  },
];

const defaultExperiences: Experience[] = [
  {
    id: crypto.randomUUID(),
    title: "Atardecer en Catamarán",
    description: "Navegación al atardecer con música y aperitivos.",
    category: "Náutica",
    image_url:
      "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: crypto.randomUUID(),
    title: "Encuentro con Fauna Local",
    description: "Visita guiada para conocer especies emblemáticas de la isla.",
    category: "Naturaleza",
    image_url:
      "https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1200&q=80",
  },
];

const defaultServices: AdditionalService[] = [
  {
    id: crypto.randomUUID(),
    name: "Traslado Aeropuerto",
    description: "Transporte privado ida/vuelta.",
    price: 35,
  },
  {
    id: crypto.randomUUID(),
    name: "Seguro de Viaje",
    description: "Cobertura por actividad y traslados.",
    price: 25,
  },
];

const defaultConfig: SiteConfig = {
  id: 1,
  logo_url: "",
  email: "booking@roatan3stours.com",
  phone: "+504 99226071",
  facebook_url: "https://facebook.com",
  instagram_url: "https://instagram.com",
  payments_enabled: true,
  paypal_client_id: "",
  receipt_webhook_url: "",
  affiliate_url: "https://www.evotravelagent.com/maxscott",
};

function readLocal<T>(key: string, seedValue: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(seedValue));
    return seedValue;
  }

  return JSON.parse(raw) as T;
}

function writeLocal<T>(key: string, value: T): T {
  localStorage.setItem(key, JSON.stringify(value));
  return value;
}

function maybe<T>(_fallback: () => T, remote: () => Promise<T>): Promise<T> {
  if (!isSupabaseConfigured || !supabase) {
    return Promise.reject(
      new Error(
        "Supabase no está configurado. Define VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.",
      ),
    );
  }

  return remote();
}

export function listTours() {
  return maybe(
    () => readLocal(STORAGE_KEYS.tours, defaultTours),
    async () => {
      const { data, error } = await supabase!
        .from("tours")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Tour[];
    },
  );
}

export function createTour(input: Omit<Tour, "id">) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.tours, defaultTours);
      const next: Tour = { id: crypto.randomUUID(), ...input };
      return writeLocal(STORAGE_KEYS.tours, [next, ...current]);
    },
    async () => {
      const { error } = await supabase!.from("tours").insert(input);
      if (error) throw error;
      return listTours();
    },
  );
}

export function updateTour(id: string, patch: Partial<Omit<Tour, "id">>) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.tours, defaultTours);
      const updated = current.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      );
      return writeLocal(STORAGE_KEYS.tours, updated);
    },
    async () => {
      const { error } = await supabase!
        .from("tours")
        .update(patch)
        .eq("id", id);
      if (error) throw error;
      return listTours();
    },
  );
}

export function deleteTour(id: string) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.tours, defaultTours);
      return writeLocal(
        STORAGE_KEYS.tours,
        current.filter((item) => item.id !== id),
      );
    },
    async () => {
      const { error } = await supabase!.from("tours").delete().eq("id", id);
      if (error) throw error;
      return listTours();
    },
  );
}

export function listExperiences() {
  return maybe(
    () => readLocal(STORAGE_KEYS.experiences, defaultExperiences),
    async () => {
      const { data, error } = await supabase!
        .from("experiencias")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as Experience[];
    },
  );
}

export function createExperience(input: Omit<Experience, "id">) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.experiences, defaultExperiences);
      const next: Experience = { id: crypto.randomUUID(), ...input };
      return writeLocal(STORAGE_KEYS.experiences, [next, ...current]);
    },
    async () => {
      const { error } = await supabase!.from("experiencias").insert(input);
      if (error) throw error;
      return listExperiences();
    },
  );
}

export function updateExperience(
  id: string,
  patch: Partial<Omit<Experience, "id">>,
) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.experiences, defaultExperiences);
      const updated = current.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      );
      return writeLocal(STORAGE_KEYS.experiences, updated);
    },
    async () => {
      const { error } = await supabase!
        .from("experiencias")
        .update(patch)
        .eq("id", id);
      if (error) throw error;
      return listExperiences();
    },
  );
}

export function deleteExperience(id: string) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.experiences, defaultExperiences);
      return writeLocal(
        STORAGE_KEYS.experiences,
        current.filter((item) => item.id !== id),
      );
    },
    async () => {
      const { error } = await supabase!
        .from("experiencias")
        .delete()
        .eq("id", id);
      if (error) throw error;
      return listExperiences();
    },
  );
}

export function listServices() {
  return maybe(
    () => readLocal(STORAGE_KEYS.services, defaultServices),
    async () => {
      const { data, error } = await supabase!
        .from("servicios_adicionales")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data as AdditionalService[];
    },
  );
}

export function createService(input: Omit<AdditionalService, "id">) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.services, defaultServices);
      const next: AdditionalService = { id: crypto.randomUUID(), ...input };
      return writeLocal(STORAGE_KEYS.services, [next, ...current]);
    },
    async () => {
      const { error } = await supabase!
        .from("servicios_adicionales")
        .insert(input);
      if (error) throw error;
      return listServices();
    },
  );
}

export function updateService(
  id: string,
  patch: Partial<Omit<AdditionalService, "id">>,
) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.services, defaultServices);
      const updated = current.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      );
      return writeLocal(STORAGE_KEYS.services, updated);
    },
    async () => {
      const { error } = await supabase!
        .from("servicios_adicionales")
        .update(patch)
        .eq("id", id);
      if (error) throw error;
      return listServices();
    },
  );
}

export function deleteService(id: string) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.services, defaultServices);
      return writeLocal(
        STORAGE_KEYS.services,
        current.filter((item) => item.id !== id),
      );
    },
    async () => {
      const { error } = await supabase!
        .from("servicios_adicionales")
        .delete()
        .eq("id", id);
      if (error) throw error;
      return listServices();
    },
  );
}

export function getConfig() {
  return maybe(
    () => {
      const raw = readLocal(
        STORAGE_KEYS.config,
        defaultConfig,
      ) as Partial<SiteConfig>;
      const normalized = { ...defaultConfig, ...raw };
      return writeLocal(STORAGE_KEYS.config, normalized);
    },
    async () => {
      const { data, error } = await supabase!
        .from("configuracion")
        .select("*")
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      if (!data) {
        const { data: inserted, error: insertError } = await supabase!
          .from("configuracion")
          .insert(defaultConfig)
          .select("*")
          .single();
        if (insertError) throw insertError;
        const insertedRow = inserted as Record<string, unknown>;
        const normalizedInserted = {
          ...defaultConfig,
          ...(inserted as Partial<SiteConfig>),
        };

        if (
          !normalizedInserted.paypal_client_id &&
          typeof insertedRow.paypal_url === "string"
        ) {
          normalizedInserted.paypal_client_id = insertedRow.paypal_url;
        }

        return normalizedInserted;
      }

      const row = data as Record<string, unknown>;
      const normalized = { ...defaultConfig, ...(data as Partial<SiteConfig>) };

      if (!normalized.paypal_client_id && typeof row.paypal_url === "string") {
        normalized.paypal_client_id = row.paypal_url;
      }

      if (!normalized.facebook_url && typeof row.facebook_url === "string") {
        normalized.facebook_url = row.facebook_url;
      }

      if (!normalized.instagram_url && typeof row.instagram_url === "string") {
        normalized.instagram_url = row.instagram_url;
      }

      return normalized;
    },
  );
}

export function updateConfig(patch: Partial<SiteConfig>) {
  return maybe(
    () => {
      const current = readLocal(STORAGE_KEYS.config, defaultConfig);
      return writeLocal(STORAGE_KEYS.config, { ...current, ...patch });
    },
    async () => {
      const base = await getConfig();
      const merged = { ...base, ...patch };

      const { data, error } = await supabase!
        .from("configuracion")
        .update(merged)
        .eq("id", base.id)
        .select("*")
        .single();

      if (!error) {
        return { ...defaultConfig, ...(data as Partial<SiteConfig>) };
      }

      const errorMessage = String(
        (error as { message?: string })?.message ?? "",
      ).toLowerCase();
      const missingModernColumns =
        errorMessage.includes("paypal_client_id") ||
        errorMessage.includes("receipt_webhook_url") ||
        errorMessage.includes("column");

      if (!missingModernColumns) {
        throw error;
      }

      const legacyPayload = {
        logo_url: merged.logo_url,
        email: merged.email,
        phone: merged.phone,
        payments_enabled: merged.payments_enabled,
        paypal_url: merged.paypal_client_id,
        affiliate_url: merged.affiliate_url,
      };

      const { data: legacyData, error: legacyError } = await supabase!
        .from("configuracion")
        .update(legacyPayload)
        .eq("id", base.id)
        .select("*")
        .single();

      if (legacyError) {
        throw legacyError;
      }

      const normalizedLegacy = {
        ...defaultConfig,
        ...(legacyData as Partial<SiteConfig>),
        facebook_url: merged.facebook_url,
        instagram_url: merged.instagram_url,
        paypal_client_id: merged.paypal_client_id,
        receipt_webhook_url: merged.receipt_webhook_url,
        affiliate_url: merged.affiliate_url,
      };

      return normalizedLegacy;
    },
  );
}
