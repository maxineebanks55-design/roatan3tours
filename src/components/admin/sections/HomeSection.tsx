import {
  Layout,
  Sparkles,
  Footprints,
  Map,
  MessageSquare,
  Target,
  MapPin,
  Layers,
  Leaf,
  Users,
  Rocket,
  Eye,
  Edit3,
} from "lucide-react"; // Asumiendo el uso de lucide-react para iconos
import type { HomeContent } from "../../../types";

interface HomeSectionDefinition {
  key: keyof HomeContent;
  title: string;
  description: string;
  icon: React.ElementType;
}

const homeSections: HomeSectionDefinition[] = [
  {
    key: "hero",
    title: "Hero",
    description: "Encabezado principal y CTAs",
    icon: Layout,
  },
  {
    key: "benefits",
    title: "Beneficios",
    description: "Bloques de interés",
    icon: Sparkles,
  },
  {
    key: "steps",
    title: "Pasos",
    description: "Proceso de reserva",
    icon: Footprints,
  },
  {
    key: "toursIntro",
    title: "Intro Tours",
    description: "Encabezado de catálogo",
    icon: Map,
  },
  {
    key: "testimonials",
    title: "Testimonios",
    description: "Opiniones de clientes",
    icon: MessageSquare,
  },
  {
    key: "differentiators",
    title: "Diferenciadores",
    description: "Propuesta de valor",
    icon: Target,
  },
  {
    key: "location",
    title: "Ubicación",
    description: "Información geográfica",
    icon: MapPin,
  },
  {
    key: "categories",
    title: "Categorías",
    description: "Estilos de aventura",
    icon: Layers,
  },
  {
    key: "sustainability",
    title: "Sostenibilidad",
    description: "Impacto ambiental",
    icon: Leaf,
  },
  {
    key: "team",
    title: "Equipo",
    description: "Anfitriones locales",
    icon: Users,
  },
  {
    key: "cta",
    title: "CTA final",
    description: "Cierre de conversión",
    icon: Rocket,
  },
];

interface HomeSectionProps {
  onPreview: (section: keyof HomeContent) => void;
  onEdit: (section: keyof HomeContent) => void;
}

export function HomeSection({ onPreview, onEdit }: HomeSectionProps) {
  return (
    <section className="p-6 bg-slate-50/50 min-h-screen">
      <header className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
          Gestión de Secciones
        </h2>
        <p className="text-slate-500">
          Personaliza el contenido de tu página de inicio de forma modular.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {homeSections.map((section) => {
          const Icon = section.icon;
          return (
            <article
              key={section.key}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1"
            >
              <div>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Icon size={20} />
                </div>

                <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {section.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {section.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-50 pt-4">
                <button
                  type="button"
                  onClick={() => onPreview(section.key)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition-all hover:bg-slate-100 active:scale-95"
                >
                  <Eye size={14} />
                  Vista previa
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(section.key)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600 transition-all hover:bg-indigo-600 hover:text-white active:scale-95 shadow-sm shadow-indigo-100"
                >
                  <Edit3 size={14} />
                  Editar
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
