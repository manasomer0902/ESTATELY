
import { supabase } from "../lib/supabaseClient";

export const DEFAULT_SITE_SETTINGS = {
  general: {
    siteName: "ESTATELY",
    tagline: "Real Estate, Redefined.",
    description:
      "Discover premium residential properties across Delhi NCR with ESTATELY.",
    serviceRegion: "Delhi NCR, India",
  },
  contact: {
    email: "manasomer09@gmail.com",
    phone: "7007527711",
    whatsapp: "7007527711",
    address: "Delhi NCR, India",
  },
  social: {
    instagram: "https://www.instagram.com/manasomer09/",
    facebook: "https://www.facebook.com/manasomer09/",
    linkedin: "https://www.linkedin.com/in/manas-omer-6066b5287/",
  },
  seo: {
    title: "ESTATELY | Premium Real Estate in Delhi NCR",
    description:
      "Explore premium residential properties across Delhi NCR with ESTATELY.",
  },
};

export function mergeSettings(saved = {}) {
  return {
    general: {
      ...DEFAULT_SITE_SETTINGS.general,
      ...(saved.general || {}),
    },
    contact: {
      ...DEFAULT_SITE_SETTINGS.contact,
      ...(saved.contact || {}),
    },
    social: {
      ...DEFAULT_SITE_SETTINGS.social,
      ...(saved.social || {}),
    },
    seo: {
      ...DEFAULT_SITE_SETTINGS.seo,
      ...(saved.seo || {}),
    },
  };
}

export async function getSiteSettings() {
  const { data, error } = await supabase
    .from("site_settings")
    .select("settings, updated_at")
    .eq("id", true)
    .maybeSingle();

  if (error) throw error;

  return {
    settings: mergeSettings(data?.settings),
    updatedAt: data?.updated_at || null,
  };
}

export async function updateSiteSettings(settings) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("Administrator session not found.");

  const { error } = await supabase
    .from("site_settings")
    .upsert(
      {
        id: true,
        settings: mergeSettings(settings),
        updated_at: new Date().toISOString(),
        updated_by: user.id,
      },
      { onConflict: "id" }
    );

  if (error) throw error;

  return getSiteSettings();
}


export async function updateAdminPassword(currentPassword, newPassword) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user?.email) {
    throw new Error("Administrator account not found.");
  }

  // Verify the current password
  const { error: verifyError } = await supabase.auth.signInWithPassword({
    email: user.email,
    password: currentPassword,
  });

  if (verifyError) {
    throw new Error("Current password is incorrect.");
  }

  // Update to the new password
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) throw error;

  return data;
}
