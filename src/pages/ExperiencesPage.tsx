import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Loader2, Layers, Sparkles } from "lucide-react";
import { listExperiences } from "../lib/cms";
import type { Experience } from "../types";

// Variantes de Framer Motion para animaciones escalonadas
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Tiempo entre la aparición de cada tarjeta
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 300, damping: 24 },
  },
};

export function ExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulamos/Ejecutamos la carga de datos
    listExperiences()
      .then((data) => {
        setExperiences(data);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.3 }}
      className="space-y-8 py-6"
    >
      {/* Encabezado de la página */}
      <div className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
          Nuestras Experiencias
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl">
          Descubre colecciones únicas y actividades diseñadas para crear
          recuerdos inolvidables.
        </p>
      </div>

      {/* Manejo de Estados: Loading, Empty, Data */}
      {isLoading ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 text-slate-400">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
          <p className="text-sm font-medium">Cargando experiencias...</p>
        </div>
      ) : experiences.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50/50 text-center">
          <div className="mb-4 rounded-full bg-slate-100 p-4 text-slate-400">
            <Sparkles size={40} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            No hay experiencias disponibles
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Vuelve más tarde para descubrir nuevas aventuras.
          </p>
        </div>
      ) : (
        /* Grid de Resultados */
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {experiences.map((exp) => (
            <motion.article
              key={exp.id}
              variants={itemVariants}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
            >
              {/* Contenedor de Imagen y Badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={exp.image_url}
                  alt={exp.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Capa de gradiente sutil para que el badge siempre se lea bien */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Badge de Categoría Flotante */}
                <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 shadow-sm backdrop-blur-md">
                  <Layers size={14} strokeWidth={2.5} />
                  {exp.category}
                </div>
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-indigo-600">
                  {exp.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                  {exp.description}
                </p>

                {/* Empuja el siguiente elemento al fondo si hubiera botones (flex-1) */}
                <div className="flex-1" />

                {/* 
                  Aquí podrías añadir un botón de "Ver más" o "Reservar" 
                  en el futuro si lo necesitas.
                */}
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
