import { isSupabaseConfigured, supabase } from "./supabase";

export function loginAdminPlain(username: string, password: string) {
  if (!isSupabaseConfigured || !supabase) {
    return Promise.resolve(username === "admin" && password === "maximine123");
  }

  return supabase
    .rpc("admin_login_plain", {
      p_username: username,
      p_password: password,
    })
    .then(({ data, error }) => {
      if (error) throw error;
      return Boolean(data);
    });
}

export function changeAdminPasswordPlain(
  username: string,
  currentPassword: string,
  newPassword: string,
) {
  if (!isSupabaseConfigured || !supabase) {
    if (username === "admin" && currentPassword === "maximine123") {
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  return supabase
    .rpc("admin_change_password_plain", {
      p_username: username,
      p_current_password: currentPassword,
      p_new_password: newPassword,
    })
    .then(({ data, error }) => {
      if (error) throw error;
      return Boolean(data);
    });
}
