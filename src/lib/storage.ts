import { supabase, isSupabaseConfigured } from "./supabase";

const BUCKET_NAME = "images";

function normalizeFileName(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .toLowerCase();
}

export async function uploadImageToBucket(file: File, folder: string) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error("Supabase no está configurado.");
  }

  const safeName = normalizeFileName(file.name);
  const path = `${folder}/${Date.now()}-${safeName}`;

  const upload = await supabase.storage.from(BUCKET_NAME).upload(path, file, {
    cacheControl: "3600",
    upsert: true,
  });

  if (upload.error) {
    throw upload.error;
  }

  const { data } = supabase.storage.from(BUCKET_NAME).getPublicUrl(path);
  return data.publicUrl;
}
