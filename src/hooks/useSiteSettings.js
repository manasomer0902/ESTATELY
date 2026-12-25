
import { useEffect, useState } from "react";
import {
  getSiteSettings,
  DEFAULT_SITE_SETTINGS,
} from "../services/settingsService";

export function useSiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    let active = true;

    getSiteSettings()
      .then(({ settings: data }) => {
        if (active) setSettings(data);
      })
      .catch((error) => {
        console.error("Website settings loading failed:", error);
      });

    return () => {
      active = false;
    };
  }, []);

  return settings;
}
