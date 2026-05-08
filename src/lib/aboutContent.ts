import type { AboutContent } from "../types";
import { isSupabaseConfigured, supabase } from "./supabase";

export const defaultAboutContent: AboutContent = {
  id: 1,
  label: "Our Core",
  title: "Connecting travelers with authentic experiences.",
  title_highlight: "authentic experiences.",
  description:
    "Roatan 3S Tours was born with a clear purpose: to redefine the way you discover Honduras. We design a flawless travel narrative from the first click to the final booking.",
  pillar_one_title: "Local Hospitality",
  pillar_one_desc:
    "We bring you closer to the true essence of Roatan with passionate guides and unforgettable destinations.",
  pillar_two_title: "Modern Platform",
  pillar_two_desc:
    "Backed by agile technology, we offer a fast, flexible, and highly intuitive digital experience.",
  pillar_three_title: "Strategic Approach",
  pillar_three_desc:
    "Every step is optimized for conversion, ensuring a seamless and frictionless booking process.",
};

export async function getAboutContent(): Promise<AboutContent> {
  if (!isSupabaseConfigured || !supabase) return { ...defaultAboutContent };

  try {
    const { data, error } = await supabase
      .from("about_content")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error || !data) return { ...defaultAboutContent };

    return { ...defaultAboutContent, ...(data as Partial<AboutContent>) };
  } catch {
    return { ...defaultAboutContent };
  }
}

export async function updateAboutContent(
  patch: Partial<Omit<AboutContent, "id">>,
): Promise<AboutContent> {
  if (!isSupabaseConfigured || !supabase) {
    return { ...defaultAboutContent, ...patch };
  }

  const { data, error } = await supabase
    .from("about_content")
    .update(patch)
    .eq("id", 1)
    .select("*")
    .single();

  if (error) throw error;

  return { ...defaultAboutContent, ...(data as Partial<AboutContent>) };
}
