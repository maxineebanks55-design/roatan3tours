import type {
  HomeBenefitItem,
  HomeBenefits,
  HomeCategories,
  HomeCategoryItem,
  HomeContent,
  HomeCta,
  HomeDifferentiatorItem,
  HomeDifferentiators,
  HomeHero,
  HomeLocation,
  HomeNewsletter,
  HomeStepItem,
  HomeSteps,
  HomeSustainability,
  HomeTeam,
  HomeTestimonialItem,
  HomeTestimonials,
  HomeToursIntro,
} from "../types";
import { isSupabaseConfigured, supabase } from "./supabase";

const STORAGE_KEY = "r3s_home";

const defaultHero: HomeHero = {
  badge_text: "EXPERIENCIA 3S • ROATÁN",
  title_prefix: "No es un viaje.",
  title_highlight: "tu próxima gran historia",
  title_suffix: "Es",
  subtitle:
    "Explora Roatán con guías locales expertos, servicios premium y momentos que recordarás toda la vida.",
  primary_cta_label: "Explorar Tours",
  primary_cta_target: "#tours",
  secondary_cta_label: "Ver Experiencias",
  secondary_cta_target: "/experiencias",
  background_image_url:
    "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&q=85",
  scroll_text: "DESPLAZA PARA DESCUBRIR",
};

const defaultBenefits: HomeBenefits = {
  items: [
    {
      icon: "zap",
      title: "Reserva Instantánea",
      description: "Sin esperas. Tu aventura comienza con un clic.",
    },
    {
      icon: "shield",
      title: "Seguridad Garantizada",
      description: "Pagos protegidos y operadores certificados.",
    },
    {
      icon: "star",
      title: "Calidad 5 Estrellas",
      description: "Experiencias curadas por expertos locales en Roatán.",
    },
  ],
};

const defaultSteps: HomeSteps = {
  title: "Reserva tu aventura en 3 pasos",
  items: [
    {
      step: "01",
      title: "Selecciona tu Tour",
      description: "Explora nuestro catálogo y elige tu experiencia favorita.",
    },
    {
      step: "02",
      title: "Personaliza",
      description:
        "Agrega servicios extra o transporte privado si lo prefieres.",
    },
    {
      step: "03",
      title: "¡Vive Roatán!",
      description:
        "Recibe tu confirmación al instante y prepárate para disfrutar.",
    },
  ],
};

const defaultToursIntro: HomeToursIntro = {
  eyebrow: "Nuestro Catálogo",
  title: "Tours que despiertan sentidos",
  description:
    "Seleccionamos cuidadosamente cada ruta para garantizar que vivas la verdadera esencia de la isla.",
};

const defaultTestimonials: HomeTestimonials = {
  eyebrow: "Testimonios",
  title: "Lo que dicen nuestros viajeros",
  items: [
    {
      name: "Sarah Johnson",
      text: "El tour de snorkel fue increíble. Vimos tortugas y el guía fue súper amable. ¡100% recomendado!",
      origin: "USA",
    },
    {
      name: "Carlos Méndez",
      text: "Excelente puntualidad y el transporte muy cómodo. Roatán 3S Tours es la mejor opción en la isla.",
      origin: "México",
    },
    {
      name: "Emma Wilson",
      text: "Reservar fue muy fácil. La atención por WhatsApp fue inmediata y aclararon todas mis dudas.",
      origin: "Canada",
    },
  ],
};

const defaultDifferentiators: HomeDifferentiators = {
  title_prefix: "La diferencia de viajar con",
  title_highlight: "Profesionales",
  items: [
    {
      title: "Precios Transparentes",
      description: "Sin cargos ocultos ni sorpresas de último minuto.",
    },
    {
      title: "Guías Locales Certificados",
      description: "Nativos de la isla que conocen cada rincón secreto.",
    },
    {
      title: "Seguridad Primero",
      description:
        "Seguro de viaje y protocolos de rescate en todas las actividades.",
    },
  ],
  image_one_url:
    "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?auto=format&fit=crop&q=80",
  image_two_url:
    "https://images.unsplash.com/photo-1506929199175-6093a427fbe7?auto=format&fit=crop&q=80",
};

const defaultNewsletter: HomeNewsletter = {
  title: "¿Quieres tips exclusivos de Roatán?",
  description:
    'Suscríbete para recibir ofertas relámpago y nuestra guía de "Los 5 lugares secretos de la isla".',
  input_placeholder: "Tu correo electrónico",
  button_label: "Unirme",
};

const defaultLocation: HomeLocation = {
  badge: "Roatán, Islas de la Bahía",
  title: "Estamos en el corazón del paraíso",
  description:
    "Nuestra oficina operativa se encuentra estratégicamente cerca de los muelles principales. Ofrecemos recojo gratuito en:",
  pickup_points: ["Mahogany Bay", "Town Center", "West End", "West Bay"],
  map_placeholder: "Google Maps Interactivo Aquí",
};

const defaultCategories: HomeCategories = {
  eyebrow: "Encuentra tu estilo",
  title: "Aventuras para todos",
  items: [
    {
      title: "Snorkel & Mar",
      image_url:
        "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=400",
      count_label: "12 Tours",
    },
    {
      title: "Aventura Extrema",
      image_url:
        "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400",
      count_label: "5 Tours",
    },
    {
      title: "Cultura Local",
      image_url:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=400",
      count_label: "8 Tours",
    },
    {
      title: "Relax total",
      image_url:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400",
      count_label: "10 Tours",
    },
  ],
};

const defaultSustainability: HomeSustainability = {
  title_prefix: "Viaja con propósito, cuida el",
  title_highlight: "Arrecife",
  description:
    "En Roatán 3S Tours estamos comprometidos con la preservación del Sistema Arrecifal Mesoamericano. El 5% de tu reserva se destina a programas de limpieza de playas y protección de corales.",
  stat_one_value: "100%",
  stat_one_label: "Libre de Plástico",
  stat_two_value: "+2k",
  stat_two_label: "Corales Plantados",
  image_url:
    "https://images.unsplash.com/photo-1546026423-cc4642628f2b?q=80&w=600",
};

const defaultTeam: HomeTeam = {
  eyebrow: "Anfitriones Locales",
  title_prefix: "Más que guías, seremos tus",
  title_highlight: "Amigos en la Isla",
  description:
    "Nacidos y criados en Roatán, nuestros guías bilingües conocen las historias que no están en los libros y los rincones que no aparecen en GPS. Te garantizamos una inmersión cultural auténtica.",
  quote:
    "Nuestra misión es que te vayas de Roatán amando esta isla tanto como nosotros.",
  quote_author: "El Equipo de 3S Tours",
  image_url:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600",
};

const defaultCta: HomeCta = {
  eyebrow: "Disponibilidad Inmediata",
  visual_title_prefix: "No compres un tour,",
  visual_title_highlight: "invierte en un recuerdo.",
  title_prefix: "Reserva tu espacio en el",
  title_highlight: "paraíso",
  description:
    "Nuestros guías están listos para recibirte. Asegura tu fecha hoy y paga de forma segura mediante PayPal.",
  image_url:
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80",
  primary_button_label: "RESERVAR AHORA",
  primary_button_target: "/checkout",
  secondary_button_label: "Escríbenos por WhatsApp",
  secondary_button_target: "https://wa.me/50499226071",
  guarantee_text: "Cancelación gratuita hasta 24 horas antes del tour.",
  guarantee_highlight: "Seguridad Roatán 3S Tours.",
};

export const defaultHomeContent: HomeContent = {
  hero: defaultHero,
  benefits: defaultBenefits,
  steps: defaultSteps,
  toursIntro: defaultToursIntro,
  testimonials: defaultTestimonials,
  differentiators: defaultDifferentiators,
  newsletter: defaultNewsletter,
  location: defaultLocation,
  categories: defaultCategories,
  sustainability: defaultSustainability,
  team: defaultTeam,
  cta: defaultCta,
};

function readLocal<T>(seedValue: T): T {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedValue));
    return seedValue;
  }
  return JSON.parse(raw) as T;
}

function writeLocal<T>(value: T): T {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  return value;
}

function normalizeSingleton<T>(row: Record<string, unknown>) {
  const { id, updated_at, created_at, ...rest } = row;
  return rest as T;
}

function isRlsOrAuthError(error: unknown) {
  const maybeError = error as {
    status?: number;
    code?: string;
    message?: string;
  };

  const status = maybeError?.status;
  const code = String(maybeError?.code ?? "").toUpperCase();
  const message = String(maybeError?.message ?? "").toLowerCase();

  if (status === 401 || status === 403) return true;
  if (code === "42501" || code === "401" || code === "403") return true;

  return (
    message.includes("row-level security") ||
    message.includes("violates row-level security") ||
    message.includes("unauthorized") ||
    message.includes("forbidden")
  );
}

async function getSingleton<T extends object>(table: string, defaults: T) {
  const { data, error } = await supabase!
    .from(table)
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  if (error) {
    if (isRlsOrAuthError(error)) {
      return structuredClone(defaults);
    }
    throw error;
  }

  if (!data) return structuredClone(defaults);

  return normalizeSingleton<T>(data as Record<string, unknown>);
}

async function updateSingleton<T extends object>(table: string, value: T) {
  const { data, error } = await supabase!
    .from(table)
    .upsert({ id: 1, ...value })
    .select("*")
    .single();
  if (error) throw error;
  return normalizeSingleton<T>(data as Record<string, unknown>);
}

export function getHomeContent() {
  if (!isSupabaseConfigured || !supabase) {
    return Promise.resolve(readLocal(defaultHomeContent));
  }

  return Promise.all([
    getSingleton<HomeHero>("home_hero", defaultHero),
    getSingleton<HomeBenefits>("home_benefits", defaultBenefits),
    getSingleton<HomeSteps>("home_steps", defaultSteps),
    getSingleton<HomeToursIntro>("home_tours_intro", defaultToursIntro),
    getSingleton<HomeTestimonials>("home_testimonials", defaultTestimonials),
    getSingleton<HomeDifferentiators>(
      "home_differentiators",
      defaultDifferentiators,
    ),
    getSingleton<HomeNewsletter>("home_newsletter", defaultNewsletter),
    getSingleton<HomeLocation>("home_location", defaultLocation),
    getSingleton<HomeCategories>("home_categories", defaultCategories),
    getSingleton<HomeSustainability>(
      "home_sustainability",
      defaultSustainability,
    ),
    getSingleton<HomeTeam>("home_team", defaultTeam),
    getSingleton<HomeCta>("home_cta", defaultCta),
  ]).then(
    ([
      hero,
      benefits,
      steps,
      toursIntro,
      testimonials,
      differentiators,
      newsletter,
      location,
      categories,
      sustainability,
      team,
      cta,
    ]) =>
      ({
        hero,
        benefits,
        steps,
        toursIntro,
        testimonials,
        differentiators,
        newsletter,
        location,
        categories,
        sustainability,
        team,
        cta,
      }) satisfies HomeContent,
  );
}

export function updateHomeContent(content: HomeContent) {
  if (!isSupabaseConfigured || !supabase) {
    return Promise.resolve(writeLocal(content));
  }

  return Promise.all([
    updateSingleton<HomeHero>("home_hero", content.hero),
    updateSingleton<HomeBenefits>("home_benefits", content.benefits),
    updateSingleton<HomeSteps>("home_steps", content.steps),
    updateSingleton<HomeToursIntro>("home_tours_intro", content.toursIntro),
    updateSingleton<HomeTestimonials>(
      "home_testimonials",
      content.testimonials,
    ),
    updateSingleton<HomeDifferentiators>(
      "home_differentiators",
      content.differentiators,
    ),
    updateSingleton<HomeNewsletter>("home_newsletter", content.newsletter),
    updateSingleton<HomeLocation>("home_location", content.location),
    updateSingleton<HomeCategories>("home_categories", content.categories),
    updateSingleton<HomeSustainability>(
      "home_sustainability",
      content.sustainability,
    ),
    updateSingleton<HomeTeam>("home_team", content.team),
    updateSingleton<HomeCta>("home_cta", content.cta),
  ]).then(
    ([
      hero,
      benefits,
      steps,
      toursIntro,
      testimonials,
      differentiators,
      newsletter,
      location,
      categories,
      sustainability,
      team,
      cta,
    ]) =>
      ({
        hero,
        benefits,
        steps,
        toursIntro,
        testimonials,
        differentiators,
        newsletter,
        location,
        categories,
        sustainability,
        team,
        cta,
      }) satisfies HomeContent,
  );
}

export function emptyBenefit(): HomeBenefitItem {
  return { icon: "star", title: "", description: "" };
}

export function emptyStep(): HomeStepItem {
  return { step: "00", title: "", description: "" };
}

export function emptyTestimonial(): HomeTestimonialItem {
  return { name: "", text: "", origin: "" };
}

export function emptyDifferentiator(): HomeDifferentiatorItem {
  return { title: "", description: "" };
}

export function emptyCategory(): HomeCategoryItem {
  return { title: "", image_url: "", count_label: "" };
}
