import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Compass, Smartphone, Target } from "lucide-react";
import { defaultAboutContent, getAboutContent } from "../lib/aboutContent";
import type { AboutContent } from "../types";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
  exit: { opacity: 0, x: -16, transition: { duration: 0.2 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
} as const;

export function AboutPage() {
  const [about, setAbout] = useState<AboutContent>(defaultAboutContent);

  useEffect(() => {
    getAboutContent().then(setAbout);
  }, []);

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/70 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-xl sm:p-12 md:p-16"
    >
      <div className="flex flex-col gap-12">
        <motion.div variants={itemVariants} className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
            </span>
            {about.label}
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            {about.title.replace(about.title_highlight, "")}
            <span className="text-orange-500">{about.title_highlight}</span>
          </h1>

          <p className="text-lg leading-relaxed text-slate-600">
            {about.description}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="grid gap-6 sm:grid-cols-3"
        >
          <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-orange-100">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-colors group-hover:bg-orange-500 group-hover:text-white">
              <Compass size={24} />
            </div>
            <h3 className="mb-2 font-bold text-slate-900">
              {about.pillar_one_title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              {about.pillar_one_desc}
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-blue-100">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white">
              <Smartphone size={24} />
            </div>
            <h3 className="mb-2 font-bold text-slate-900">
              {about.pillar_two_title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              {about.pillar_two_desc}
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-emerald-100">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
              <Target size={24} />
            </div>
            <h3 className="mb-2 font-bold text-slate-900">
              {about.pillar_three_title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-500">
              {about.pillar_three_desc}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
