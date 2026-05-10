import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ChevronRight,
  Star,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Zap,
  Loader2,
  Quote,
  CheckCircle2,
} from "lucide-react";

import { listTours } from "../lib/cms";
import { useCart } from "../context/CartContext";
import type { HomeBenefitIcon, HomeContent, Tour } from "../types";
import { defaultHomeContent, getHomeContent } from "../lib/homeContent";

// --- Animaciones Reutilizables ---
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
} as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
} as const;

// --- Helpers ---
function benefitIcon(icon: HomeBenefitIcon) {
  if (icon === "zap") return <Zap className="text-orange-500" size={28} />;
  if (icon === "shield")
    return <ShieldCheck className="text-blue-500" size={28} />;
  return <Star className="text-emerald-500" size={28} />;
}

function SmartLink({
  target,
  className,
  children,
}: {
  target: string;
  className: string;
  children: React.ReactNode;
}) {
  if (target.startsWith("/") && !target.startsWith("//")) {
    return (
      <Link to={target} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={target}
      className={className}
      target={target.startsWith("http") ? "_blank" : "_self"}
      rel="noreferrer"
    >
      {children}
    </a>
  );
}

export function HomePage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [homeContent, setHomeContent] =
    useState<HomeContent>(defaultHomeContent);
  const [isLoading, setIsLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    Promise.all([listTours(), getHomeContent()])
      .then(([tourRows, homeRows]) => {
        setTours(tourRows);
        setHomeContent(homeRows);
      })
      .catch((error) => console.error("Error loading home data:", error))
      .finally(() => setIsLoading(false));
  }, []);

  // --- Estado de Carga Global ---
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white">
        <Loader2 size={48} className="animate-spin text-orange-500 mb-4" />
        <h2 className="text-xl font-bold tracking-widest text-slate-300 uppercase animate-pulse">
          Preparando tu aventura...
        </h2>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="bg-slate-50 selection:bg-orange-500 selection:text-white"
      >
        {/* =========================================
            1. HERO SECTION (Full Screen Immersive)
        ========================================== */}
        <section className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-slate-900">
          <div className="absolute inset-0 z-0">
            <motion.img
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: "easeOut" }}
              src={homeContent.hero.background_image_url}
              className="h-full w-full object-cover"
              alt="Hero Background"
            />
            {/* Gradientes Premium para garantizar legibilidad del texto */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-blue-950/50 to-slate-950/95" />
          </div>

          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.2em] text-white shadow-2xl backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
              </span>
              {homeContent.hero.badge_text}
            </motion.div>

            <motion.h1
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-6 text-5xl font-black leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl"
            >
              {homeContent.hero.title_prefix} <br className="hidden md:block" />
              {homeContent.hero.title_suffix}{" "}
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-orange-500 bg-clip-text text-transparent">
                {homeContent.hero.title_highlight}
              </span>
            </motion.h1>

            <motion.p
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mx-auto mb-10 max-w-2xl text-lg text-slate-300 md:text-xl md:leading-relaxed"
            >
              {homeContent.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <SmartLink
                target={homeContent.hero.primary_cta_target}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 px-8 py-4 text-lg font-bold text-white shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)] transition-all hover:bg-orange-600 hover:shadow-[0_0_60px_-15px_rgba(249,115,22,0.6)] active:scale-95 sm:w-auto"
              >
                {homeContent.hero.primary_cta_label}
                <ArrowRight
                  className="transition-transform group-hover:translate-x-1"
                  size={20}
                />
              </SmartLink>

              <SmartLink
                target={homeContent.hero.secondary_cta_target}
                className="w-full rounded-2xl border border-white/20 bg-white/5 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95 sm:w-auto"
              >
                {homeContent.hero.secondary_cta_label}
              </SmartLink>
            </motion.div>
          </div>

          {/* Indicador de Scroll Magnético */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-white/50"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
              {homeContent.hero.scroll_text}
            </span>
            <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/20 p-1">
              <motion.div
                animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-2 w-1.5 rounded-full bg-white/60"
              />
            </div>
          </motion.div>
        </section>

        {/* =========================================
            2. BENEFITS (Social Proof & Trust)
        ========================================== */}
        <section className="relative z-20 mx-auto -mt-16 max-w-7xl px-4 sm:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6 md:grid-cols-3"
          >
            {homeContent.benefits.items.map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariants}
                className="group relative flex flex-col items-center overflow-hidden rounded-3xl border border-slate-200/50 bg-white/90 p-8 text-center shadow-xl shadow-slate-200/40 backdrop-blur-xl transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-200/50"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-900 shadow-inner group-hover:scale-110 transition-transform duration-500">
                  {benefitIcon(feature.icon)}
                </div>
                <h3 className="mb-3 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* =========================================
            3. HOW IT WORKS (Steps)
        ========================================== */}
        <section className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
              {homeContent.steps.title}
            </h2>
          </motion.div>

          <div className="relative grid gap-12 md:grid-cols-3">
            {/* Línea conectora decorativa oculta en móvil */}
            <div className="absolute left-0 top-12 -z-10 hidden h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block" />

            {homeContent.steps.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border-8 border-slate-50 bg-white shadow-xl shadow-slate-200/50">
                  <span className="bg-gradient-to-br from-orange-400 to-orange-600 bg-clip-text text-4xl font-black text-transparent">
                    {item.step}
                  </span>
                </div>
                <h4 className="mb-3 text-2xl font-bold text-slate-900">
                  {item.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* =========================================
            4. TOURS SHOWCASE (E-commerce Grid)
        ========================================== */}
        <section id="tours" className="mx-auto max-w-7xl px-6 py-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUpVariants}
            className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <div className="max-w-2xl">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
                {homeContent.toursIntro.eyebrow}
              </h2>
              <h3 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
                {homeContent.toursIntro.title}
              </h3>
            </div>
            <p className="max-w-md text-lg text-slate-500">
              {homeContent.toursIntro.description}
            </p>
          </motion.div>

          {tours.length > 0 ? (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {tours.map((tour) => (
                <motion.article
                  key={tour.id}
                  variants={fadeUpVariants}
                  className="group flex flex-col overflow-hidden rounded-[2rem] bg-white border border-slate-100 shadow-lg shadow-slate-200/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-300/50 hover:border-blue-100"
                >
                  {/* Imagen y Badges */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={tour.image_url}
                      alt={tour.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute right-4 top-4 rounded-xl bg-white/95 px-4 py-2 font-black text-slate-900 shadow-sm backdrop-blur-md">
                      ${tour.price}
                    </div>
                    {/* Gradiente inferior para visibilidad del texto */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 to-transparent p-5 pt-12">
                      <div className="flex items-center gap-2 text-sm font-medium text-white/90">
                        <MapPin size={16} className="text-orange-400" />
                        <span className="truncate">{tour.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Contenido de la Tarjeta */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1.5 text-orange-500">
                        <Star size={16} fill="currentColor" />
                        <span className="font-bold text-slate-700">4.9</span>
                        <span className="text-slate-400">(+120)</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                        <Clock size={16} />
                        {tour.duration}
                      </div>
                    </div>

                    <h3 className="mb-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600 line-clamp-1">
                      {tour.title}
                    </h3>
                    <p className="mb-6 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
                      {tour.description}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          id: tour.id,
                          title: tour.title,
                          price: tour.price,
                          kind: "tour",
                        })
                      }
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-orange-500 active:scale-95 focus:ring-4 focus:ring-orange-500/20"
                    >
                      Reservar Ahora <ChevronRight size={18} />
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="flex h-64 items-center justify-center rounded-[2rem] border-2 border-dashed border-slate-200 bg-slate-50">
              <p className="text-slate-500 font-medium">
                No hay tours disponibles en este momento.
              </p>
            </div>
          )}
        </section>

        {/* =========================================
            5. DIFERENCIADORES (Why Choose Us)
        ========================================== */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-[3rem] bg-slate-900 text-white shadow-2xl">
              <div className="grid md:grid-cols-2 items-center gap-12 p-10 md:p-16 lg:p-20">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeUpVariants}
                  className="space-y-10"
                >
                  <h2 className="text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
                    {homeContent.differentiators.title_prefix}{" "}
                    <span className="text-orange-500">
                      {homeContent.differentiators.title_highlight}
                    </span>
                  </h2>
                  <div className="space-y-8">
                    {homeContent.differentiators.items.map((item, i) => (
                      <div key={i} className="flex gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-500/20 text-orange-500">
                          <CheckCircle2 size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold">{item.title}</h4>
                          <p className="mt-2 text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="grid grid-cols-2 gap-4 md:gap-6"
                >
                  <img
                    src={homeContent.differentiators.image_one_url}
                    alt="Experiencia 1"
                    className="h-full min-h-[250px] w-full rounded-[2rem] object-cover shadow-2xl"
                    loading="lazy"
                  />
                  <img
                    src={homeContent.differentiators.image_two_url}
                    alt="Experiencia 2"
                    className="mt-12 h-full min-h-[250px] w-full rounded-[2rem] object-cover shadow-2xl"
                    loading="lazy"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================
            6. CATEGORIES (Visual Grids)
        ========================================== */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUpVariants}
            className="mb-16 text-center"
          >
            <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              {homeContent.categories.eyebrow}
            </h2>
            <h3 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
              {homeContent.categories.title}
            </h3>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {homeContent.categories.items.map((cat, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariants}
                className="group relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-slate-900 cursor-pointer shadow-lg"
              >
                <img
                  src={cat.image_url}
                  alt={cat.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-70" />

                <div className="absolute bottom-0 left-0 w-full p-8 transition-transform duration-300 group-hover:-translate-y-2">
                  <span className="mb-2 inline-block rounded-full bg-orange-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {cat.count_label}
                  </span>
                  <h4 className="text-2xl font-black text-white">
                    {cat.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* =========================================
            7. SUSTAINABILITY (Impact)
        ========================================== */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariants}
            className="relative overflow-hidden rounded-[3rem] bg-emerald-900 shadow-2xl"
          >
            {/* Elementos decorativos orgánicos */}
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-800/50 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

            <div className="relative grid items-center gap-12 p-8 md:grid-cols-2 md:p-16 lg:p-20">
              <div className="order-2 md:order-1 space-y-8">
                <div className="inline-flex items-center justify-center rounded-2xl bg-emerald-800/50 p-4 border border-emerald-700/50 shadow-inner">
                  <ShieldCheck size={32} className="text-emerald-400" />
                </div>
                <h3 className="text-4xl font-black leading-tight text-white md:text-5xl">
                  {homeContent.sustainability.title_prefix}{" "}
                  <span className="text-emerald-400">
                    {homeContent.sustainability.title_highlight}
                  </span>
                </h3>
                <p className="text-lg leading-relaxed text-emerald-100/90">
                  {homeContent.sustainability.description}
                </p>
                <div className="flex flex-wrap gap-8 pt-4 border-t border-emerald-800/50">
                  <div>
                    <p className="text-4xl font-black text-white mb-1">
                      {homeContent.sustainability.stat_one_value}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {homeContent.sustainability.stat_one_label}
                    </p>
                  </div>
                  <div>
                    <p className="text-4xl font-black text-white mb-1">
                      {homeContent.sustainability.stat_two_value}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      {homeContent.sustainability.stat_two_label}
                    </p>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src={homeContent.sustainability.image_url}
                  alt="Sostenibilidad"
                  className="w-full rounded-[2rem] object-cover shadow-2xl transition-transform duration-700 hover:rotate-0 md:rotate-2"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* =========================================
            8. TEAM (Trust & Human Connection)
        ========================================== */}
        {/* =========================================
            8. TEAM (Trust & Human Connection)
        ========================================== */}
        <section className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 overflow-hidden">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* --- LADO IZQUIERDO: Texto y Cita --- */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col space-y-8"
            >
              {/* Etiqueta (Badge) */}
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-orange-600 ring-1 ring-inset ring-orange-500/20 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                </span>
                {homeContent.team.eyebrow}
              </div>

              {/* Título Principal */}
              <h3 className="text-4xl font-black leading-[1.1] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                {homeContent.team.title_prefix}{" "}
                <span className="relative inline-block text-orange-500">
                  {homeContent.team.title_highlight}
                  <span className="absolute bottom-1 left-0 -z-10 h-3 w-full bg-orange-100 opacity-70"></span>
                </span>
              </h3>

              {/* Descripción */}
              <p className="text-lg leading-relaxed text-slate-600">
                {homeContent.team.description}
              </p>

              {/* Cita Destacada (Blockquote) */}
              <blockquote className="relative mt-4 rounded-3xl bg-slate-50 p-8 ring-1 ring-inset ring-slate-100 sm:p-10">
                <Quote
                  className="absolute left-6 top-6 h-16 w-16 -rotate-12 text-slate-200/50"
                  strokeWidth={1}
                />
                <div className="relative z-10">
                  <p className="text-lg font-medium italic leading-relaxed text-slate-800">
                    "{homeContent.team.quote}"
                  </p>
                  <footer className="mt-6 flex items-center gap-4 border-t border-slate-200 pt-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-orange-100 text-lg font-black text-orange-600">
                      {homeContent.team.quote_author.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900">
                        {homeContent.team.quote_author}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Equipo Local
                      </span>
                    </div>
                  </footer>
                </div>
              </blockquote>
            </motion.div>

            {/* --- LADO DERECHO: Imagen Editorial --- */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              {/* Decoración de fondo (Sombra desplazada) */}
              <div className="absolute -bottom-6 -right-6 h-full w-full rounded-[2.5rem] bg-orange-100 transition-transform duration-500 hover:translate-x-2 hover:translate-y-2 hidden sm:block" />

              {/* Contenedor de la Imagen */}
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2.5rem] shadow-2xl ring-1 ring-black/5 bg-slate-100">
                <img
                  src={homeContent.team.image_url}
                  alt="Equipo local"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Degradado para dar profundidad a la imagen */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </motion.div>
          </div>
        </section>
        {/* =========================================
            9. FINAL CTA (The Ultimate Hook)
        ========================================== */}
        <section className="bg-white px-4 py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Imagen Impacto Visual */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative h-[500px] overflow-hidden rounded-[3rem] lg:col-span-7 shadow-2xl"
              >
                <img
                  src={homeContent.cta.image_url}
                  alt="Llamado a la acción"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/60 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 md:p-14 text-white">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 shadow-xl shadow-orange-500/50">
                    <Star size={32} fill="currentColor" />
                  </div>
                  <h3 className="text-4xl font-black leading-tight md:text-5xl">
                    {homeContent.cta.visual_title_prefix} <br />
                    <span className="text-orange-400">
                      {homeContent.cta.visual_title_highlight}
                    </span>
                  </h3>
                </div>
              </motion.div>

              {/* Caja de Conversión */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative flex flex-col justify-center overflow-hidden rounded-[3rem] bg-slate-900 p-10 shadow-2xl lg:col-span-5 md:p-14"
              >
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative z-10 space-y-8">
                  <div>
                    <span className="mb-3 block text-xs font-black uppercase tracking-[0.2em] text-orange-500">
                      {homeContent.cta.eyebrow}
                    </span>
                    <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                      {homeContent.cta.title_prefix} <br />
                      <span className="text-blue-400">
                        {homeContent.cta.title_highlight}
                      </span>
                    </h2>
                  </div>

                  <p className="text-lg leading-relaxed text-slate-400">
                    {homeContent.cta.description}
                  </p>

                  <div className="space-y-4">
                    <a
                      href={homeContent.cta.primary_button_target}
                      className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-orange-500 py-5 text-xl font-black text-white shadow-xl shadow-orange-500/30 transition-all hover:bg-orange-600 hover:shadow-orange-500/50 active:scale-95"
                    >
                      {homeContent.cta.primary_button_label}
                      <ArrowRight
                        className="transition-transform group-hover:translate-x-1"
                        size={24}
                      />
                    </a>

                    <a
                      href={homeContent.cta.secondary_button_target}
                      target="_blank"
                      rel="noreferrer"
                      className="flex w-full items-center justify-center gap-3 rounded-2xl border-2 border-green-500/30 bg-green-500/5 py-4 text-lg font-bold text-green-500 transition-all hover:bg-green-500/10 active:scale-95"
                    >
                      {homeContent.cta.secondary_button_label}
                    </a>
                  </div>

                  <div className="flex items-center gap-4 border-t border-slate-800 pt-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-800 text-slate-400">
                      <ShieldCheck size={24} />
                    </div>
                    <p className="text-sm font-medium text-slate-500 leading-tight">
                      {homeContent.cta.guarantee_text} <br />
                      <span className="text-white">
                        {homeContent.cta.guarantee_highlight}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </motion.div>
    </AnimatePresence>
  );
}
